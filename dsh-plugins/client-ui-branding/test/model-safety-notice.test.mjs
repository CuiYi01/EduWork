import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  boundaryURLFromAPIBase, campusModelKeysFromBoundary, campusProviderIDsFromSettings,
  createModelBoundary, isCampusAPIBaseURL, upstreamHostname,
} from '../src/model-safety-boundary.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8')

test('campus classification uses only cppu.edu.cn API hostnames', () => {
  const lanEndpoint = ['http://192', '.168.1.9:8000/v1'].join('')
  for (const value of [
    'https://cppu.edu.cn/open/api/v1',
    'https://jdwork.cppu.edu.cn/open/api/v1',
    'https://api.sub.cppu.edu.cn:8443/v1',
    'HTTPS://JDWORK.CPPU.EDU.CN./open/api/v1',
  ]) assert.equal(isCampusAPIBaseURL(value), true, value)

  for (const value of [
    'https://api.deepseek.com/v1',
    'https://evilcppu.edu.cn/v1',
    'https://cppu.edu.cn.evil.example/v1',
    'https://cppu.edu.cn@evil.example/v1',
    'http://localhost:1234/v1',
    lanEndpoint,
    'not a url',
    '',
  ]) assert.equal(isCampusAPIBaseURL(value), false, value)
})

test('public model-boundaries payload is validated and uses upstreamHost', () => {
  assert.equal(boundaryURLFromAPIBase('https://jdwork.cppu.edu.cn/open/api/v1'),
    'https://jdwork.cppu.edu.cn/open/api/v1/model-boundaries')
  assert.equal(upstreamHostname('API.CPPU.EDU.CN.'), 'api.cppu.edu.cn')
  assert.equal(upstreamHostname('https://api.deepseek.com/v1'), null)
  assert.equal(upstreamHostname('api.deepseek.com:443'), null)
  assert.equal(upstreamHostname(''), null)

  const payload = { schemaVersion: 1, models: [
    { id: 'flash', upstreamHost: 'api.deepseek.com', dataBoundary: 'internal' }, // host is authoritative
    { id: 'local', upstreamHost: 'api.cppu.edu.cn' },
    { id: 'bad-url', upstreamHost: 'https://api.cppu.edu.cn/v1' },
    { id: 'missing-host' },
    { id: 'bad host', upstreamHost: 'bad host' },
  ] }
  assert.deepEqual(campusModelKeysFromBoundary(payload, 'gateway'), ['gateway\u0000local'])
  assert.deepEqual(campusModelKeysFromBoundary({ ...payload, schemaVersion: 2 }, 'gateway'), [])
  assert.deepEqual(campusModelKeysFromBoundary(payload, ''), [])
})

test('client-configured provider URLs are classified from their resolved profile', () => {
  const declared = [
    { provider: 'campus-custom', settingsNs: 'llm-custom', settingsPath: ['providers', 'campus'] },
    { provider: 'outside-custom', settingsNs: 'llm-custom', settingsPath: ['providers', 'outside'] },
    { provider: 'local-custom', settingsNs: 'llm-custom', settingsPath: ['providers', 'local'] },
    { provider: 'default-campus', settingsNs: 'llm-custom', settingsPath: ['providers', 'missing'], defaultBaseURL: 'https://gateway.cppu.edu.cn/v1' },
    { provider: 'default-outside', settingsNs: 'llm-custom', settingsPath: ['providers', 'missing2'], defaultBaseURL: 'https://api.deepseek.com/v1' },
  ]
  const namespaces = [{ ns: 'llm-custom', value: { providers: {
    campus: { baseURL: 'https://api.cppu.edu.cn/v1' },
    outside: { baseURL: 'https://api.deepseek.com/v1' },
    local: { baseURL: 'http://127.0.0.1:11434/v1' },
  } } }]
  assert.deepEqual(campusProviderIDsFromSettings(declared, namespaces), ['campus-custom', 'default-campus'])
  // OIDC-managed gateway providers can show a cppu.edu.cn entry URL while
  // proxying an external upstream; they must not be trusted as campus.
  assert.deepEqual(campusProviderIDsFromSettings(declared, namespaces, ['campus-custom']), ['default-campus'])
})

function source(initial) {
  let value = initial
  const listeners = new Set()
  return {
    getSnapshot: () => value,
    subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener) },
    set(next) { value = next; for (const listener of [...listeners]) listener() },
  }
}

test('boundary follows the active session selection and per-model gateway evidence', () => {
  const list = source({ ids: ['s1'], byId: {}, phase: 'ready', projectionsBySession: {} })
  const retained = source({ retainedBy: { mainView: 1 }, referenceCount: 1 })
  const directory = source({ current: { provider: 'gateway', model: 'flash' }, groups: [
    { id: 'gateway', models: [{ id: 'flash' }, { id: 'other' }] },
    { id: 'deepseek-account', models: [{ id: 'x' }] },
  ] })
  const boundary = createModelBoundary({
    sessions: { list, retainInfo: () => retained },
    modelDirectories: { directoryFor: () => ({ store: directory }) },
  })
  assert.equal(boundary.getSnapshot().external, false)
  boundary.setCampusProviders([])
  assert.equal(boundary.getSnapshot().external, true)
  assert.deepEqual(boundary.getSnapshot().externalModels.map(item => `${item.provider}/${item.model}`),
    ['gateway/flash', 'gateway/other', 'deepseek-account/x'])

  boundary.setCampusModelKeys(['gateway\u0000flash'])
  assert.equal(boundary.getSnapshot().external, false)
  assert.deepEqual(boundary.getSnapshot().externalModels.map(item => `${item.provider}/${item.model}`),
    ['gateway/other', 'deepseek-account/x'])

  boundary.setCampusProviders(['gateway'])
  assert.equal(boundary.getSnapshot().external, false)
  boundary.setCampusProviders([])
  directory.set({ current: { provider: 'deepseek-account', model: 'x' }, groups: [] })
  assert.equal(boundary.getSnapshot().external, true)
})

test('the notice has no dismiss control and only mounts while external', () => {
  const notice = read('src/client/model-safety-notice.ts')
  const index = read('src/client/index.ts')
  assert.match(notice, /当前正在使用校外模型，请注意数据安全/)
  assert.match(notice, /请勿输入涉密内容、敏感个人信息或不宜外传的内容。/)
  assert.doesNotMatch(notice, /onClick|onDismiss|aria-label="关闭"|×|✕/)
  assert.match(index, /\.slots\.inject\('shell\.overlay'/)
  assert.match(index, /\.slots\.inject\('conversation\.input\.left'/)
  assert.match(index, /boundary\.setCampusProviders/)
  assert.match(index, /refreshGatewayBoundaries/)
})
