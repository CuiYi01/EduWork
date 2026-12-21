import React from 'react'

/**
 * JDwork: until a campus-hosted model is available, every model in the
 * distribution is provided outside the campus network. Keep this copy in one
 * place; the banner and composer hint must say the same thing.
 */
export const MODEL_SAFETY_NOTICE = '当前正在使用校外模型，请注意数据安全'
export const MODEL_SAFETY_DETAIL = '请勿输入涉密内容、敏感个人信息或不宜外传的内容。'
export const MODEL_SAFETY_HEIGHT = 36

const h = React.createElement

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

// The official model-selection component marks each rendered model label with
// these two data attributes. A CSS-only badge preserves its model name and
// provider badge for every placement (trigger, menu row and selector row).
const MODEL_TAG_CSS = `
[data-provider-id][data-model-id]::after {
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

/**
 * Full-width, always-on notice. It is mounted in the frame-wide
 * `shell.overlay` seat and reserves its own height in the frame, so it never
 * hides conversation content or controls underneath it.
 */
export function ModelSafetyBanner() {
  React.useEffect(() => {
    const layer = document.querySelector('[data-shell-overlay]')
    const frame = layer?.parentElement
    if (!frame) return
    const previous = frame.style.paddingTop
    frame.style.paddingTop = `calc(var(--dsh-frame-top-clearance, 0px) + ${MODEL_SAFETY_HEIGHT}px)`
    return () => { frame.style.paddingTop = previous }
  }, [])

  return h('div', {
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
  h('span', null, MODEL_SAFETY_NOTICE),
  h('style', null, MODEL_TAG_CSS))
}

/** Compact reminder beside the composer controls. */
export function ModelSafetyComposerHint() {
  return h('span', {
    'data-jdwork-model-safety-hint': '',
    title: MODEL_SAFETY_DETAIL,
    style: {
      display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 8,
      color: '#7A5600', fontSize: 12, lineHeight: '18px', whiteSpace: 'nowrap',
    },
  }, h(WarningIcon, { size: 14 }), MODEL_SAFETY_NOTICE)
}
