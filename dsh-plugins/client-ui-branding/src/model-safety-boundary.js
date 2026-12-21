/**
 * JDwork model data-boundary classification.
 *
 * The only campus model APIs are those whose URL host is cppu.edu.cn or a
 * subdomain of it. Everything else is outside. The address comes from the
 * resolved OIDC-gateway management profile, not from a display name.
 */

export function isCampusAPIBaseURL(value) {
  if (typeof value !== 'string' || value === '') return false
  let host
  try {
    host = new URL(value).hostname.toLowerCase().replace(/\.$/, '')
  } catch {
    return false
  }
  return host === 'cppu.edu.cn' || host.endsWith('.cppu.edu.cn')
}

/** Provider id → resolved API base URL from oidcAccounts.management(). */
export function providerDomainsFromManagement(management) {
  const domains = new Map()
  for (const profile of management?.profiles ?? []) {
    if (typeof profile?.providerID === 'string' && profile.providerID !== ''
      && typeof profile.baseURL === 'string' && profile.baseURL !== '') {
      domains.set(profile.providerID, profile.baseURL)
    }
  }
  return domains
}

/**
 * Follow the session currently retained by the main view and its model
 * directory. A null/missing API address is not provably campus, so it is
 * classified as external.
 */
export function createModelBoundary({ sessions, modelDirectories, oidcAccounts }) {
  let disposed = false
  let domainsReady = false
  let domains = new Map()
  const listeners = new Set()
  let snapshot = {
    ready: false, external: false, provider: null, model: null, apiBase: null, externalProviders: [],
  }

  let retainedStops = new Map()
  let stopList = null
  let directoryId = null
  let stopDirectory = null

  const apiBaseFor = provider => provider && domains.has(provider) ? domains.get(provider) : null
  const isExternalProvider = provider => domainsReady
    && (() => {
      const url = apiBaseFor(provider)
      return url === null || !isCampusAPIBaseURL(url)
    })()

  const evaluate = () => {
    if (disposed) return
    let activeId = null
    for (const id of sessions.list.getSnapshot().ids) {
      const info = sessions.retainInfo(id).getSnapshot()
      if ((info?.retainedBy?.mainView ?? 0) > 0) { activeId = id; break }
    }
    if (activeId !== directoryId) {
      if (stopDirectory !== null) stopDirectory()
      directoryId = activeId
      stopDirectory = null
      if (activeId !== null) {
        try {
          stopDirectory = modelDirectories.directoryFor(activeId).store.subscribe(evaluate)
        } catch { /* a disappearing binding is republished by the next list event */ }
      }
    }
    let state = null
    try {
      state = activeId === null ? null : modelDirectories.directoryFor(activeId).store.getSnapshot()
    } catch { /* scoped directory not available yet */ }
    const current = state?.current ?? null
    const provider = current?.provider ?? null
    const apiBase = apiBaseFor(provider)
    const external = domainsReady && current !== null && provider !== null
      && (apiBase === null || !isCampusAPIBaseURL(apiBase))
    const externalProviders = domainsReady && state
      ? state.groups.map(group => group.id).filter(isExternalProvider)
      : []
    snapshot = { ready: domainsReady, external, provider, model: current?.model ?? null, apiBase, externalProviders }
    for (const listener of [...listeners]) listener()
  }

  const subscribeRetained = () => {
    const ids = sessions.list.getSnapshot().ids
    const present = new Set(ids)
    for (const [id, stop] of retainedStops) {
      if (!present.has(id)) { stop(); retainedStops.delete(id) }
    }
    for (const id of ids) {
      if (!retainedStops.has(id)) retainedStops.set(id, sessions.retainInfo(id).subscribe(evaluate))
    }
  }

  const onList = () => { subscribeRetained(); evaluate() }
  stopList = sessions.list.subscribe(onList)
  subscribeRetained()
  evaluate()

  Promise.resolve().then(() => oidcAccounts.management()).then(management => {
    if (disposed) return
    domains = providerDomainsFromManagement(management)
    domainsReady = true
    evaluate()
  }).catch(error => {
    if (disposed) return
    // No proof that a provider is within cppu.edu.cn: stay conservative.
    domainsReady = true
    evaluate()
    console.warn('[eduwork] model API domain classification unavailable; treating providers as external', error)
  })

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    dispose() {
      if (disposed) return
      disposed = true
      stopList?.()
      stopDirectory?.()
      for (const stop of retainedStops.values()) stop()
      retainedStops = new Map()
      listeners.clear()
    },
  }
}
