import test from 'node:test'
import assert from 'node:assert/strict'
import { isDsh020, isDsh030Public, isDsh030PublicInput, rebuiltDshPeers, rebuiltDshPeerRange, qualifiedDesktopBaseline } from '../dsh-compatibility.mjs'

test('API family matching accepts subsequent candidates without accepting another minor or invalid versions', () => {
  for (const version of ['0.2.0-rc.1', '0.2.0-rc.3', '0.2.0', '0.2.1', '0.2.1-rc.1', '0.2.0+build.1']) assert.equal(isDsh020(version), true)
  for (const version of [undefined, 'bad', '0.2.0-rc.01', '0.2.0-beta.1', '0.1.7-rc.2', '0.3.0-alpha.1', '0.3.0', '9.0.0']) assert.equal(isDsh020(version), false)
})

test('only owned rebuilt plugins receive the native API range; other peers and source metadata remain intact', () => {
  const source = { name: '@eduwork/example', peerDependencies: { '@deepseek-ai/dsh': '0.1.5-rc.1', '@deepseek-ai/dsh-tools': '0.1.5-rc.1', '@deepseek-ai/cordis': '^4.0.2', '@deepseek-ai/dsh-other-toolkit': '0.1.5-rc.1', 'other': '^2.0.0' } }
  const before = structuredClone(source)
  for (const version of ['0.2.0-rc.2', '0.2.0-rc.3', '0.2.0', '0.2.1', '0.2.2-rc.1']) {
    const peers = rebuiltDshPeers(source, version)
    assert.equal(peers['@deepseek-ai/dsh'], rebuiltDshPeerRange)
    assert.equal(peers['@deepseek-ai/dsh-tools'], rebuiltDshPeerRange)
    assert.equal(peers['@deepseek-ai/cordis'], '^4.0.2')
    assert.equal(peers.other, '^2.0.0')
  }
  assert.deepEqual(source, before)
  assert.equal(rebuiltDshPeers(source, '0.1.5-rc.1')['@deepseek-ai/dsh'], '0.1.5-rc.1')
  for (const version of ['0.2.0-rc.1', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0-rc.3', '0.3.0-rc.4', '0.3.0', '9.0.0']) assert.throws(() => rebuiltDshPeers(source, version), /qualification/)
  assert.throws(() => rebuiltDshPeers({ ...source, name: '@third-party/example' }, '0.2.0-rc.2'), /distribution-owned/)
  assert.equal(rebuiltDshPeers({ ...source, name: '@ustc/tokenworks-bootstrap' }, '0.2.0-rc.2', { editionOwned: true })['@deepseek-ai/dsh'], rebuiltDshPeerRange)
  for (const name of ['@deepseek-ai/dsh-tools', 'unscoped', undefined]) assert.throws(() => rebuiltDshPeers({ ...source, name }, '0.2.0-rc.2', { editionOwned: true }), /distribution-owned/)
  const cppu = { name: '@cppu/dsh-tool-knowledge-search', peerDependencies: { '@deepseek-ai/dsh-tools': '0.1.2-rc.1', '@deepseek-ai/cordis': '4.0.2', '@deepseek-ai/schemastery': '3.18.0', other: '^2.0.0' } }
  const qualified = rebuiltDshPeers(cppu, '0.3.0-rc.4', { editionOwned: true })
  assert.equal(qualified['@deepseek-ai/dsh-tools'], '0.3.0-rc.4')
  assert.equal(qualified['@deepseek-ai/cordis'], '4.2.1')
  assert.equal(qualified['@deepseek-ai/schemastery'], '3.20.1')
  assert.equal(qualified.other, '^2.0.0')
  assert.throws(() => rebuiltDshPeers({ ...cppu, name: '@cppu/unreviewed' }, '0.3.0-rc.4', { editionOwned: true }), /qualification/)
  assert.throws(() => rebuiltDshPeers(cppu, '0.3.0-rc.5', { editionOwned: true }), /qualification/)
})

test('broader peer ranges do not qualify an unknown or mixed desktop kernel', () => {
  const identity = { dshVersion: '0.2.0-rc.2', dshCommit: '639ed015397290b3745d163aafe02ffee4aa3f84' }
  const baseline = qualifiedDesktopBaseline(identity)
  assert.equal(baseline.native, true)
  assert.equal(baseline.configurableSubagents, true)
  assert.equal(baseline.upstreamReveal, true)
  assert.equal(baseline.migrateSchedule, true)
  baseline.native = false
  assert.equal(qualifiedDesktopBaseline(identity).native, true)
  for (const invalid of [{ ...identity, dshCommit: 'wrong' }, { ...identity, dshVersion: '0.2.0-rc.3' }, {}, undefined, { dshVersion: '__proto__' }]) assert.equal(qualifiedDesktopBaseline(invalid), undefined)
})

test('the JDwork institution identity qualifies for the DSH 0.3 public npm-plugin desktop checks', () => {
  const identity = {
    kind: 'eduwork-web', distribution: 'jdwork', published: false, pluginMode: 'npm', runtimeMode: 'npm',
    dshVersion: '0.3.0-rc.4', dshCommit: '22a53e17f6b4c38096bfa655da76c46f2f9887b3',
    pluginInstallLockSHA256: 'a'.repeat(64), externalPackages: [{ source: 'npm' }], automaticUpdates: true,
    version: '0.1.0-dev.20261224.1', sourceRelease: false, sourceAlpha: true, releaseChannel: 'development',
  }
  assert.equal(isDsh030PublicInput(identity), true)
  assert.equal(isDsh030Public(identity), true)
  assert.equal(isDsh030PublicInput({ ...identity, distribution: 'other' }), false)
})
