import React from 'react'

/**
 * JDwork: the notice is driven by the resolved API address behind the model
 * currently selected in the main session. Only a cppu.edu.cn API host is
 * campus-hosted; every other or unknown address is external.
 */
export const MODEL_SAFETY_NOTICE = '当前正在使用校外模型，请注意数据安全'
export const MODEL_SAFETY_DETAIL = '请勿输入涉密内容、敏感个人信息或不宜外传的内容。'
export const MODEL_SAFETY_HEIGHT = 36

const h = React.createElement
const useBoundary = boundary => React.useSyncExternalStore(
  boundary.subscribe, boundary.getSnapshot, boundary.getSnapshot,
)

function WarningIcon({ size = 16 }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    'aria-hidden': true, style: { flexShrink: 0 },
  },
  h('path', {
    d: 'M12 3.5 22 20H2L12 3.5Z',
    stroke: 'currentColor', strokeWidth: 1.8, strokeLinejoin: 'round',
  }),
  h('path', {
    d: 'M12 9.5v4.7M12 17.2v.1',
    stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round',
  }))
}

const cssQuoted = value => '"' + String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'

// The official model-selection component marks each rendered model label with
// these two data attributes. A CSS-only badge preserves its model name and
// provider badge for every placement (trigger, menu row and selector row).
function modelTagCSS(models) {
  if (models.length === 0) return ''
  const selectors = models.map(({ provider, model }) => `[data-provider-id=${cssQuoted(provider)}][data-model-id=${cssQuoted(model)}]::after`).join(',\n')
  return `${selectors} {
  content: '校外';
  display: inline-block;
  margin-left: 6px;
  padding: 0 5px;
  border-radius: 4px;
  background: #FFF0BF;
  color: #654800;
  font-size: 10px;
  font-weight: 600;
  line-height: 16px;
  vertical-align: 1px;
  letter-spacing: 0;
}
`
}

/**
 * Full-width, always-on notice for an external API. It is mounted in the
 * frame-wide `shell.overlay` seat and reserves its own height in the frame,
 * so it never hides conversation content or controls underneath it.
 */
export function ModelSafetyBanner({ boundary }) {
  const state = useBoundary(boundary)
  React.useEffect(() => {
    if (!state.external) return
    const layer = document.querySelector('[data-shell-overlay]')
    const frame = layer?.parentElement
    if (!frame) return
    const previous = frame.style.paddingTop
    frame.style.paddingTop = `calc(var(--dsh-frame-top-clearance, 0px) + ${MODEL_SAFETY_HEIGHT}px)`
    return () => { frame.style.paddingTop = previous }
  }, [state.external])

  const tagCSS = state.externalModels.length > 0 ? h('style', { key: 'model-tag-style' }, modelTagCSS(state.externalModels)) : null
  if (!state.external) return tagCSS

  return h(React.Fragment, null,
    tagCSS,
    h('div', {
      key: 'model-safety-banner',
      role: 'status',
      'aria-label': MODEL_SAFETY_NOTICE,
      'data-jdwork-model-safety-banner': '',
      title: MODEL_SAFETY_DETAIL,
      style: {
        position: 'absolute', top: 'var(--dsh-frame-top-clearance, 0px)', left: 0, right: 0,
        height: MODEL_SAFETY_HEIGHT, zIndex: 1, boxSizing: 'border-box',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
        padding: '0 16px', borderBottom: '1px solid #E8C266', background: '#FFF4CC',
        color: '#654800', fontSize: 13, fontWeight: 600, lineHeight: '20px',
        textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', pointerEvents: 'none',
      },
    },
    h(WarningIcon),
    h('span', null, MODEL_SAFETY_NOTICE)))
}

/** Compact reminder beside the composer controls for an external model. */
export function ModelSafetyComposerHint({ boundary }) {
  const state = useBoundary(boundary)
  if (!state.external) return null
  return h('span', {
    'data-jdwork-model-safety-hint': '',
    title: MODEL_SAFETY_DETAIL,
    style: {
      display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 8,
      color: '#7A5600', fontSize: 12, lineHeight: '18px', whiteSpace: 'nowrap',
    },
  }, h(WarningIcon, { size: 14 }), MODEL_SAFETY_NOTICE)
}
