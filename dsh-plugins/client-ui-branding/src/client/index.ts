import React, { useSyncExternalStore } from 'react'
import { normalizeVisualStyle, tokensForVisualStyle, visualStyleAccent } from '../theme.js'
import { genericMarkSVG, productIdentity } from '../identity.js'
import { installProductIdentity } from './product-identity.js'
import { bindDesktopAction, bindSettingsOpenAction } from './desktop-actions.js'
import { registerSettingsIcons } from './settings-icons.js'
import { ModelSafetyBanner, ModelSafetyComposerHint } from './model-safety-notice.js'
import {
  boundaryURLFromAPIBase, campusModelKeysFromBoundary, campusProviderIDsFromSettings, createModelBoundary,
} from '../model-safety-boundary.js'

export const inject = ['slots', 'theme', 'sessions', 'configForms']

const h = React.createElement
const SETTINGS_NAMESPACE = 'chatecnu-brand'
const TOKEN_SOURCE = '@chatecnu-work/dsh-client-ui-branding'
const choices = Object.freeze([
  { id: 'dsh', description: '清爽的蓝灰视觉。', colors: ['#f6f8fb', '#4d6bfe'] },
  { id: 'ecnu-liwa', description: '白底、枣红与暖灰视觉。', colors: ['#fffaf7', '#9f2636'] },
  { id: 'cppu-navy', description: '月白底、藏蓝视觉。', colors: ['#fbfdff', '#1c3f70'] },
  { id: 'cppu-pine', description: '松青底、松针绿视觉。', colors: ['#f8fcfa', '#176b58'] },
  { id: 'cppu-osmanthus', description: '桂金底、暖金视觉。', colors: ['#fefbf3', '#8a5b14'] },
  { id: 'cppu-wisteria', description: '紫藤底、紫藤色视觉。', colors: ['#fcfaff', '#5f478a'] },
  { id: 'cppu-maple', description: '丹枫底、暖红视觉。', colors: ['#fffaf8', '#9e3c30'] },
])

function ProductMark({ size = 22, className, service }) {
  const snapshot = useBrandSnapshot(service)
  const { logoUrl } = productIdentity(snapshot)
  const style = normalizeVisualStyle(snapshot.value?.visualStyle)
  const color = visualStyleAccent(style)
  return h('img', {
    width: size, height: size, className, alt: '', 'aria-hidden': true,
    src: logoUrl || `data:image/svg+xml,${encodeURIComponent(genericMarkSVG(color))}`,
    style: { objectFit: 'contain', flexShrink: 0 },
  })
}

// JDwork: 左上角（侧栏）用公版图标（纯 SVG，颜色跟随主题色），不用白底校徽；hero / 关于页仍用 logoFile。
function GenericProductMark({ size = 22, className, service }) {
  const snapshot = useBrandSnapshot(service)
  const style = normalizeVisualStyle(snapshot.value?.visualStyle)
  const color = visualStyleAccent(style)
  return h('img', {
    width: size, height: size, className, alt: '', 'aria-hidden': true,
    src: `data:image/svg+xml,${encodeURIComponent(genericMarkSVG(color))}`,
    style: { objectFit: 'contain', flexShrink: 0 },
  })
}

function useBrandSnapshot(service) {
  return useSyncExternalStore(
    listener => service.subscribe(listener),
    () => service.getSnapshot(),
    () => service.getSnapshot(),
  )
}

function VisualStyleRow({ service }) {
  const snapshot = useSyncExternalStore(
    listener => service.subscribe(listener),
    () => service.getSnapshot(),
    () => service.getSnapshot(),
  )
  const selected = normalizeVisualStyle(snapshot.value?.visualStyle)
  const { styleLabels } = productIdentity(snapshot)
  return h('section', { style: { padding: '16px 0', borderBottom: '1px solid var(--dsw-alias-border-l2)' } },
    h('div', { style: { marginBottom: 8, color: 'var(--dsw-alias-label-primary)', fontSize: 14 } }, '配色'),
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 } },
      ...choices.map(choice => h('button', {
        key: choice.id,
        type: 'button',
        'aria-pressed': selected === choice.id,
        disabled: snapshot.writable !== true,
        onClick: () => { void service.set('visualStyle', choice.id) },
        style: {
          display: 'grid', gridTemplateColumns: '42px 1fr', alignItems: 'center', gap: 12,
          minHeight: 78, padding: '13px 15px', borderRadius: 14, textAlign: 'left', cursor: 'pointer',
          border: `1px solid ${selected === choice.id ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-border-l2)'}`,
          background: selected === choice.id ? 'var(--dsw-alias-bg-module-platform)' : 'transparent',
          color: 'var(--dsw-alias-label-primary)',
        },
      },
      h('span', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', width: 40, height: 40, border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 10 } },
        ...choice.colors.map(color => h('span', { key: color, style: { background: color } })),
      ),
      h('span', null,
        h('strong', { style: { display: 'block', fontSize: 14, lineHeight: 1.5 } }, styleLabels[choice.id]),
        h('span', { style: { display: 'block', marginTop: 2, color: 'var(--dsw-alias-label-secondary)', fontSize: 12, lineHeight: 1.45 } }, choice.description),
      ))),
    ),
  )
}

function useQuotaSnapshot(service) {
  return useSyncExternalStore(
    listener => service.subscribe(listener),
    () => service.getSnapshot(),
    () => service.getSnapshot(),
  )
}

function quotaPct(used, limit) {
  if (!(limit > 0)) return 0
  return Math.min(100, Math.max(0, Math.round((used / limit) * 100)))
}

function quotaResetLabel(resetAt) {
  const text = String(resetAt || '')
  return text ? text.slice(0, 10) : ''
}

function QuotaDetails({ service }) {
  const snapshot = useQuotaSnapshot(service)
  const v = snapshot?.value
  if (!v || v.ready !== true) return null
  const used = Number(v.usedPoints) || 0
  const limit = Number(v.effectiveLimit) || 0
  const remain = Number(v.remainingPoints) || 0
  const tokens = Number(v.usedTokens) || 0
  return h('div', {
    style: {
      margin: '6px 12px 8px', padding: '10px 12px', borderRadius: 10,
      background: 'var(--dsw-alias-bg-layer-2)', border: '1px solid var(--dsw-alias-border-l2)',
      fontSize: 12, lineHeight: 1.6, color: 'var(--dsw-alias-label-primary)',
    },
  },
    h('div', { style: { fontWeight: 600 } }, `今日积分 ${used.toFixed(2)} / ${limit.toFixed(0)} 点`),
    h('div', { style: { color: 'var(--dsw-alias-label-secondary)' } }, `剩余 ${remain.toFixed(2)} 点 · 已用 ${(tokens / 10000).toFixed(1)} 万 tokens`),
    h('div', { style: { height: 4, marginTop: 6, borderRadius: 999, overflow: 'hidden', background: 'var(--dsw-alias-border-l2)' } },
      h('div', { style: { width: `${quotaPct(used, limit)}%`, height: '100%', background: 'var(--dsw-alias-brand-primary)' } })),
  )
}

function QuotaSettingsRow({ service }) {
  const snapshot = useQuotaSnapshot(service)
  const v = snapshot?.value
  if (!v || v.ready !== true) return null
  const used = Number(v.usedPoints) || 0
  const limit = Number(v.effectiveLimit) || 0
  const remain = Number(v.remainingPoints) || 0
  const tokens = Number(v.usedTokens) || 0
  return h('section', { style: { padding: '16px 0', borderBottom: '1px solid var(--dsw-alias-border-l2)' } },
    h('div', { style: { marginBottom: 8, color: 'var(--dsw-alias-label-primary)', fontSize: 14 } }, '今日积分与用量'),
    h('div', { style: { display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 8 } },
      h('div', { style: { color: 'var(--dsw-alias-label-primary)', fontSize: 13 } },
        `已用 ${used.toFixed(2)} / ${limit.toFixed(0)} 点 · 剩余 ${remain.toFixed(2)} 点`),
      h('div', { style: { color: 'var(--dsw-alias-label-secondary)', fontSize: 12 } }, `${(tokens / 10000).toFixed(1)} 万 tokens`)),
    h('div', { style: { height: 4, marginTop: 8, borderRadius: 999, overflow: 'hidden', background: 'var(--dsw-alias-border-l2)' } },
      h('div', { style: { width: `${quotaPct(used, limit)}%`, height: '100%', background: 'var(--dsw-alias-brand-primary)' } })),
    h('div', { style: { marginTop: 6, color: 'var(--dsw-alias-label-secondary)', fontSize: 12 } },
      `每天 100 点 · 周期 ${v.period || '-'}${quotaResetLabel(v.resetAt) ? ` · ${quotaResetLabel(v.resetAt)} 重置` : ''}`),
  )
}

function ProductBrandName({ service }) {
  const identity = productIdentity(useBrandSnapshot(service))
  return h('span', {
    style: {
      color: 'var(--dsw-alias-label-primary)', fontSize: 15, fontWeight: 650,
      letterSpacing: '-0.01em', whiteSpace: 'nowrap',
    },
  }, identity.name)
}


export function apply(ctx) {
  registerSettingsIcons(ctx)
  ctx.inject(['uiWorkspace'], context => context.effect(() =>
    bindDesktopAction('new-session', () => context.uiWorkspace.startSession()), 'eduwork: tray new session'))
  // The settings entry declares this child slot together with its shell store,
  // so an early queued action is drained only after the idempotent owner action exists.
  ctx.slots.inject('settings.trigger', () =>
    bindSettingsOpenAction({
      slots: ctx.slots,
      sessions: ctx.sessions.list,
      isOnboardingVisible: () => Boolean(document.querySelector('#root[inert]'))
        || [...document.querySelectorAll('[role="dialog"]')]
          .some(element => element.getAttribute('data-shortcut-modal') !== 'settings'),
      onFallback: () => { console.warn('[eduwork] session list not ready after 5 seconds; waiting for onboarding/modal to settle before opening settings') },
    }))
  const scope = ctx.configForms.get(SETTINGS_NAMESPACE)
  let clearTokens = () => {}
  const adopt = () => {
    clearTokens()
    clearTokens = () => {}
    const visualStyle = normalizeVisualStyle(scope.getSnapshot().value?.visualStyle)
    if (scope.getSnapshot().status !== 'loading') document.documentElement.dataset.chatecnuVisualStyle = visualStyle
    const logoAccent = visualStyleAccent(visualStyle)
    document.documentElement.style.setProperty('--chatecnu-logo-accent', logoAccent)
    const tokens = tokensForVisualStyle(visualStyle)
    if (tokens !== null) clearTokens = ctx.theme.overrideTokens(TOKEN_SOURCE, tokens)
  }
  adopt()
  ctx.effect(() => scope.subscribe(adopt), 'chatecnu-work: visual-style adoption')
  ctx.effect(() => () => {
    clearTokens()
    delete document.documentElement.dataset.chatecnuVisualStyle
    document.documentElement.style.removeProperty('--chatecnu-logo-accent')
  }, 'chatecnu-work: visual-style tokens')
  ctx.effect(() => installProductIdentity(scope), 'eduwork: document identity')

  ctx.slots.inject('settings.about.brand', () => ctx.slots.register({
    name: 'settings.about.brand', inject: () => ({ service: scope }),
  }, GenericProductMark))

  ctx.slots.inject('sidebar.brand.mark', () =>
    ctx.slots.inject('sidebar.brand.name', () =>
      ctx.slots.inject('conversation.hero.brand.mark', function* () {
        yield ctx.slots.register({ name: 'sidebar.brand.mark', inject: () => ({ service: scope }) }, GenericProductMark)
        yield ctx.slots.register({ name: 'sidebar.brand.name', inject: () => ({ service: scope }) }, ProductBrandName)
        yield ctx.slots.register({ name: 'conversation.hero.brand.mark', inject: () => ({ service: scope }) }, GenericProductMark)
      })))

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item', id: 'chatecnu-visual-style', order: 15,
    inject: () => ({ service: scope }),
  }, VisualStyleRow))

  // JDwork: 用户自行配置的 API 以 Base URL 的域名判断：cppu.edu.cn 及其
  // 子域是校内，其余（含本机/局域网）都是校外。OIDC 网关的上游客户端看不到，
  // 在后台给出边界标记前保守按校外处理。提示不可关闭。
  ctx.inject(['modelDirectories', 'remote.llm', 'remote.oidcAccounts'], (surface) => {
    const boundary = createModelBoundary({
      sessions: ctx.sessions,
      modelDirectories: surface.modelDirectories,
    })
    surface.effect(() => () => boundary.dispose(), 'jdwork: model-safety boundary')
    const described = ctx.configForms.describe()
    let refreshGeneration = 0
    let boundaryFetchKey = ''
    let boundaryFetchGeneration = 0
    const refreshGatewayBoundaries = (profiles) => {
      const targets = (profiles ?? [])
        .filter(profile => typeof profile?.providerID === 'string' && profile.providerID !== ''
          && typeof profile.baseURL === 'string' && profile.baseURL !== '')
        .map(profile => ({ provider: profile.providerID, url: boundaryURLFromAPIBase(profile.baseURL) }))
        .filter(target => target.url !== null)
      const key = JSON.stringify(targets.map(target => [target.provider, target.url]))
      if (key === boundaryFetchKey) return
      boundaryFetchKey = key
      const fetchGeneration = ++boundaryFetchGeneration
      if (targets.length === 0) { boundary.setCampusModelKeys([]); return }
      const readBoundary = async target => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 2500)
        try {
          const response = await fetch(target.url, { cache: 'no-store', signal: controller.signal })
          if (!response.ok) return []
          return campusModelKeysFromBoundary(await response.json(), target.provider)
        } catch {
          return []
        } finally {
          clearTimeout(timer)
        }
      }
      void Promise.all(targets.map(readBoundary)).then(groups => {
        if (fetchGeneration !== boundaryFetchGeneration) return
        boundary.setCampusModelKeys(groups.flat())
      })
    }
    const refreshProviderSources = () => {
      const generation = ++refreshGeneration
      Promise.resolve()
        .then(async () => {
          const [declared, management] = await Promise.all([
            surface.remote.llm.listConfigurableProviders(),
            surface.remote.oidcAccounts.management(),
            described.ensure(),
          ])
          if (generation !== refreshGeneration) return
          if (management?.ok !== true) throw new Error(management?.error?.message || 'OIDC management unavailable')
          const managedProviderIDs = (management.value?.profiles ?? [])
            .map(profile => profile?.providerID)
            .filter(id => typeof id === 'string' && id !== '')
          const view = described.getSnapshot().view
          const entries = declared?.ok === true ? declared.value : []
          boundary.setCampusProviders(campusProviderIDsFromSettings(entries, view?.namespaces, managedProviderIDs))
          refreshGatewayBoundaries(management.value?.profiles)
        })
        .catch(error => {
          if (generation !== refreshGeneration) return
          // 无法确认时按校外处理，避免漏掉提示。
          boundary.setCampusProviders([])
          boundary.setCampusModelKeys([])
          console.warn('[eduwork] model API source classification unavailable', error)
        })
    }
    surface.effect(() => described.subscribe(refreshProviderSources), 'jdwork: model-safety settings')
    refreshProviderSources()
    surface.slots.inject('shell.overlay', () => surface.slots.register({
      name: 'shell.overlay', id: 'jdwork-model-safety-banner', order: 50,
      inject: () => ({ boundary }),
    }, ModelSafetyBanner))
    surface.slots.inject('conversation.input.left', () => surface.slots.register({
      name: 'conversation.input.left', id: 'jdwork-model-safety-hint', order: 30,
      inject: () => ({ boundary }),
    }, ModelSafetyComposerHint))
  })

  // JDwork: 今日积分 / 用量（host 侧 cppu-quota settings 命名空间，cppu-data-query 插件定时写入）
  try {
    const quotaScope = ctx.configForms.get('cppu-data-query')
    ctx.slots.inject('oidc.account.menu.details', () => ctx.slots.register({
      name: 'oidc.account.menu.details', id: 'cppu-quota', order: 20,
      inject: () => ({ service: quotaScope }),
    }, QuotaDetails))
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
      name: 'settings.general.item', id: 'cppu-quota', order: 16,
      inject: () => ({ service: quotaScope }),
    }, QuotaSettingsRow))
  } catch (error) {
    console.warn('[eduwork] quota display unavailable', error)
  }
}

export { ProductBrandName, ProductMark }
