import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8')

test('external-model notice is always mounted in global and composer slots', () => {
  const index = read('src/client/index.ts')
  const notice = read('src/client/model-safety-notice.ts')
  assert.match(index, /ctx\.slots\.inject\('shell\.overlay'/)
  assert.match(index, /ctx\.slots\.inject\('conversation\.input\.left'/)
  assert.match(index, /ModelSafetyBanner/)
  assert.match(index, /ModelSafetyComposerHint/)
  assert.match(notice, /当前正在使用校外模型，请注意数据安全/)
  assert.match(notice, /请勿输入涉密内容、敏感个人信息或不宜外传的内容。/)
  assert.match(notice, /\[data-provider-id\]\[data-model-id\]::after/)
  assert.match(notice, /role: 'status'/)
  assert.match(notice, /pointerEvents: 'none'/)
  assert.match(notice, /dsh-frame-top-clearance/)
})

test('notice has no dismiss control', () => {
  const notice = read('src/client/model-safety-notice.ts')
  assert.doesNotMatch(notice, /onClick|onDismiss|aria-label="关闭"|×|✕/)
})
