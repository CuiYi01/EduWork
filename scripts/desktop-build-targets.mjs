import { isMainModule } from './lib/build-util.mjs'

// Keep the existing ARM artifact identity for release/edition consumers.
// Intel uses the same macOS scripts, with a separate native runner and artifact.
export function desktopBuildTargets(selection = 'both', mode = 'node') {
  if (!['node', 'ps1'].includes(mode)) throw new Error('Unknown desktop build mode')
  if (selection === 'with-linux') return [...desktopBuildTargets('both', mode), ...desktopBuildTargets('linux', mode)]
  if (!['both', 'windows', 'linux', 'linux-arm64', 'macos', 'macos-arm64', 'macos-x64'].includes(selection)) throw new Error('Unknown desktop target')
  if (mode === 'ps1' && (selection === 'linux' || selection === 'linux-arm64')) throw new Error('Linux AppImage requires the Node build recipe')
  if (mode === 'ps1' && selection === 'macos-x64') throw new Error('Intel Mac requires the Node build recipe')
  const targets = [
    { platform: 'windows', script: 'windows', runner: 'windows-latest' },
    // linux-arm64 使用自托管 ARM runner，标签需与目标机器的 runner 注册标签一致。
    ...(selection === 'linux' || selection === 'linux-arm64' ? [{
      platform: selection === 'linux-arm64' ? 'linux-arm64' : 'linux',
      script: 'linux',
      arch: selection === 'linux-arm64' ? 'arm64' : 'x64',
      runner: selection === 'linux-arm64' ? ['self-hosted', 'linux', 'arm64'] : 'ubuntu-24.04',
    }] : []),
    { platform: 'macos', script: 'macos', runner: 'macos-26', compatibilityRunner: 'macos-15' },
    ...(mode === 'node' ? [{ platform: 'macos-x64', script: 'macos', runner: 'macos-26-intel', compatibilityRunner: 'macos-15-intel' }] : []),
  ]
  return targets.filter(target => selection === 'both'
    || (selection === 'macos' && target.script === 'macos')
    || target.platform === (selection === 'macos-arm64' ? 'macos' : selection))
}

if (isMainModule(import.meta.url)) console.log(JSON.stringify(desktopBuildTargets(...process.argv.slice(2))))
