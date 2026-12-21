/**
 * JDwork model data-boundary classification.
 *
 * A client-configured model API is campus-hosted only when its Base URL host
 * is cppu.edu.cn or a subdomain of it. Everything else, including localhost
 * and LAN addresses, is outside. An OIDC gateway hides its upstream and is
 * therefore not proven campus; it stays external until a server-provided
 * source boundary says otherwise.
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

/** Validate an upstreamHost field (hostname only, never a URL or path). */
export function upstreamHostname(value) {
  if (typeof value !== 'string') return null
  const host = value.trim().toLowerCase().replace(/\.$/, '')
  if (host === '' || !/^[a-z0-9.-]+$/.test(host)) return null
  try {
    if (new URL(`https://${host}`).hostname !== host) return null
  } catch {
    return null
  }
  return host
}

export function isCampusHostname(host) {
  return host === 'cppu.edu.cn' || host.endsWith('.cppu.edu.cn')
}

/** The public, read-only boundary endpoint next to a gateway's api_base. */
export function boundaryURLFromAPIBase(apiBase) {
  try {
    return new URL('model-boundaries', apiBase.endsWith('/') ? apiBase : `${apiBase}/`).href
  } catch {
    return null
  }
}

/**
 * Turn the gateway's public model-boundaries payload into campus keys for
 * this provider. `upstreamHost` is authoritative; a missing or malformed
 * value simply leaves the model in the external (fail-closed) set.
 */
export function campusModelKeysFromBoundary(payload, providerID) {
  if (payload?.schemaVersion !== 1 || !Array.isArray(payload?.models)
    || typeof providerID !== 'string' || providerID === '') return []
  const campus = []
  for (const item of payload.models) {
    if (typeof item?.id !== 'string' || item.id === '') continue
    const host = upstreamHostname(item.upstreamHost)
    if (host !== null && isCampusHostname(host)) campus.push(`${providerID}\u0000${item.id}`)
  }
  return campus
}

/** Read the value at a settings path without invoking property accessors. */
export function valueAtPath(root, path) {
  if (!Array.isArray(path)) return undefined
  let value = root
  for (const key of path) {
    if (value === null || typeof value !== 'object') return undefined
    value = value[key]
  }
  return value
}

/**
 * Provider routes whose *configured* Base URL is a cppu.edu.cn address.
 * `declared` is listConfigurableProviders().value; `namespaces` is
 * configForms.describe().getSnapshot().view.namespaces. A route without a
 * readable address is omitted, hence treated as external.
 */
export function campusProviderIDsFromSettings(declared, namespaces, excludedProviderIDs = []) {
  const byNamespace = new Map((namespaces ?? []).map(view => [view?.ns, view]))
  const excluded = new Set(excludedProviderIDs)
  const campus = []
  for (const entry of declared ?? []) {
    if (typeof entry?.provider !== 'string' || entry.provider === '') continue
    // OIDC gateway providers also appear in listConfigurableProviders, but their
    // visible baseURL is only the campus entry point; never trust it as proof
    // that the upstream model is campus-hosted.
    if (excluded.has(entry.provider)) continue
    const namespace = byNamespace.get(entry.settingsNs)
    const profile = valueAtPath(namespace?.value, entry.settingsPath)
    const configured = profile !== null && typeof profile === 'object'
      ? profile.baseURL
      : undefined
    const baseURL = typeof configured === 'string' && configured !== ''
      ? configured
      : entry.defaultBaseURL
    if (isCampusAPIBaseURL(baseURL)) campus.push(entry.provider)
  }
  return campus
}

/**
 * Follow the session currently retained by the main view and its model
 * directory. Only providers proven campus by the client settings are
 * internal; every other or unknown provider is external.
 */
export function createModelBoundary({ sessions, modelDirectories }) {
  let disposed = false
  let checked = false
  let campusProviders = new Set()
  let campusModels = new Set()
  const listeners = new Set()
  let snapshot = { ready: false, external: false, provider: null, model: null, externalModels: [] }

  let retainedStops = new Map()
  let stopList = null
  let directoryId = null
  let stopDirectory = null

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
    const campus = campusProviders.has(provider)
      || (provider !== null && current !== null && campusModels.has(`${provider}\u0000${current.model}`))
    const external = checked && current !== null && provider !== null && !campus
    const externalModels = checked && state
      ? state.groups.flatMap(group => (group.models ?? [])
        .filter(model => !campusProviders.has(group.id) && !campusModels.has(`${group.id}\u0000${model.id}`))
        .map(model => ({ provider: group.id, model: model.id })))
      : []
    snapshot = { ready: checked, external, provider, model: current?.model ?? null, externalModels }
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

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    setCampusProviders(providers) {
      if (disposed) return
      campusProviders = new Set(providers ?? [])
      checked = true
      evaluate()
    },
    setCampusModelKeys(keys) {
      if (disposed) return
      campusModels = new Set(keys ?? [])
      evaluate()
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
