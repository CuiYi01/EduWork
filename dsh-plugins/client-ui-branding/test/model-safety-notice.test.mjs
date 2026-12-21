import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  createModelBoundary, isCampusAPIBaseURL, providerDomainsFromManagement,
} from '../src/model-safety-boundary.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8')

test('external-model notice follows the API hostname, cppu.edu.cn only', () => {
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
    'not a url',
    '',
  ]) assert.equal(isCampusAPIBaseURL(value), false, value)

  const domains = providerDomainsFromManagement({ profiles: [
    { providerID: 'campus-gateway', baseURL: 'https://jdwork.cppu.edu.cn/open/api/v1' },
    { providerID: 'outside-gateway', baseURL: 'https://api.deepseek.com/v1' },
    { providerID: '', baseURL: 'https://ignored.example' },
  ] })
  assert.equal(domains.get('campus-gateway'), 'https://jdwork.cppu.edu.cn/open/api/v1')
  assert.equal(domains.get('outside-gateway'), 'https://api.deepseek.com/v1')
  assert.equal(domains.has(''), false)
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

function stubEnv(baseURL) {
  const list = source({ ids: ['s1'], byId: {}, phase: 'ready', projectionsBySession: {} })
  const retained = source({ retainedBy: { mainView: 1 }, referenceCount: 1 })
  const directory = source({ current: { provider: 'gateway', model: 'm1' }, groups: [{ id: 'gateway' }, { id: 'deepseek-account' }] })
  const sessions = {
    list,
    retainInfo: () => retained,
  }
  const modelDirectories = { directoryFor: () => ({ store: directory }) }
  const oidcAccounts = { management: async () => ({ profiles: [{ providerID: 'gateway', baseURL }] }) }
  return { boundary: createModelBoundary({ sessions, modelDirectories, oidcAccounts }), directory, list, retained }
}

const settle = () => new Promise(resolve => setImmediate(resolve))

test('boundary is external for cppu.edu.cn API and campus when it is internal', async () => {
  const inside = stubEnv('https://jdwork.cppu.edu.cn/open/api/v1')
  await settle()
  assert.equal(inside.boundary.getSnapshot().ready, true)
  assert.equal(inside.boundary.getSnapshot().external, false)
  assert.deepEqual(inside.boundary.getSnapshot().externalProviders, ['deepseek-account'])

  const outside = stubEnv('https://api.deepseek.com/v1')
  await settle()
  assert.equal(outside.boundary.getSnapshot().external, true)
  assert.equal(outside.boundary.getSnapshot().apiBase, 'https://api.deepseek.com/v1')
  assert.deepEqual(outside.boundary.getSnapshot().externalProviders, ['gateway', 'deepseek-account'])

  outside.directory.set({ current: { provider: 'deepseek-account', model: 'm2' }, groups: [] })
  assert.equal(outside.boundary.getSnapshot().external, true)

  const maybeCampus = stubEnv('https://cppu.edu.cn.evil.example/v1')
  await settle()
  assert.equal(maybeCampus.boundary.getSnapshot().external, true)
})
