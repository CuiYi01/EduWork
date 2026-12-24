import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// DSH 0.3 added required image-request budget fields to PiAiAdapter profiles
// and renamed the ImageRequestTarget byte fields. @eduwork/dsh-oidc@0.3.6
// predates both contracts: its enterprise profile omitted the new defaults
// (making maxImageBytes NaN) and its fallback target still used maxBytes.
// Apply to the locked npm bytes with exact before/after hashes. Retire when
// upstream publishes the equivalent dsh-oidc fix.
const specs = [
  {
    id: 'cppu-oidc-image-budget-v1', package: '@eduwork/dsh-oidc', version: '0.3.6',
    file: 'lib/provider/index.js',
    beforeSHA256: 'a751f48a5c93216354c3a5f12333663f973c76619d353a77dd91dc13ed0de615',
    afterSHA256: 'e3a069875005fde7d270459ce163e27bb2d308180ae030d0e0b0415515ff5a57',
    search: '      requestImageMaxBytes: route.requestImageMaxBytes,\n      streamIdleTimeoutMs: route.streamIdleTimeoutMs,',
    replace: '      requestImageMaxBytes: route.requestImageMaxBytes,\n      maxImageBytes: route.requestImageMaxBytes,\n      maxRequestImages: 50,\n      imageOffloadCountQuantum: 10,\n      requestImageBudgetCount: 20,\n      streamIdleTimeoutMs: route.streamIdleTimeoutMs,',
  },
  {
    id: 'cppu-oidc-image-budget-v1', package: '@eduwork/dsh-oidc', version: '0.3.6',
    file: 'lib/provider/authorization-scope.js',
    beforeSHA256: '3e536c1426e35e14af6946c2f7bda17e24ae04f92482e75e6f876cd38e8294e0',
    afterSHA256: 'ccc34f9aa989683b034e3836a56e775290044bd8d3cf646fa62c9724599d536b',
    search: '      ?? { width: image.width, height: image.height, maxBytes: image.bytes }',
    replace: '      ?? { width: image.width, height: image.height, maxImageBytes: image.bytes, imageTargetBytes: image.bytes }',
  },
  {
    id: 'cppu-oidc-image-budget-v1', package: '@eduwork/dsh-oidc', version: '0.3.6',
    file: 'lib/provider/transform-adapter.js',
    beforeSHA256: '9b8f2d5b725bdd8a63ecfb435be71e600855d82e7f6689891e13b99b8f7c428c',
    afterSHA256: 'e8e4591a10bc678c7f17648471d8f3d9e448bb0a099fed2e366adb152a9102cd',
    search: '      ?? { width: image.width, height: image.height, maxBytes: image.bytes }',
    replace: '      ?? { width: image.width, height: image.height, maxImageBytes: image.bytes, imageTargetBytes: image.bytes }',
  },
]

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

export const oidcImageBudgetPatchReceipts = Object.freeze(specs.map(({ search, replace, ...receipt }) => receipt))

export async function patchOidcImageBudgetRuntime(modules) {
  for (const patch of specs) {
    const path = join(modules, patch.package, patch.file)
    const input = await readFile(path)
    if (sha256(input) !== patch.beforeSHA256) throw new Error(`OIDC image budget input changed: ${patch.file}; review or retire the patch`)
    const source = input.toString('utf8')
    if (source.split(patch.search).length !== 2) throw new Error(`OIDC image budget anchor changed: ${patch.file}`)
    const output = source.replace(patch.search, patch.replace)
    if (sha256(output) !== patch.afterSHA256) throw new Error(`OIDC image budget output differs: ${patch.file}`)
    await writeFile(path, output)
  }
  return oidcImageBudgetPatchReceipts
}
