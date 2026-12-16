export const VISUAL_STYLES = Object.freeze(['dsh', 'ecnu-liwa', 'cppu-navy'])

export function normalizeVisualStyle(value) {
  return VISUAL_STYLES.includes(value) ? value : 'dsh'
}

const pair = (light, dark) => Object.freeze({ light, dark })

// This is an alias-token layer, not a replacement theme engine. DSH still
// owns light/dark/system resolution and every layout/component rule.
export const ECNU_LIWA_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#fffdfb', '#1d1718'),
  '--dsw-alias-bg-layer-1': pair('#fffaf7', '#251d1f'),
  '--dsw-alias-bg-layer-2': pair('#fbf4ef', '#302426'),
  '--dsw-alias-bg-layer-3': pair('#f7ece7', '#3a2a2d'),
  '--dsw-alias-bg-module-platform': pair('#fbf4ef', '#302426'),
  '--dsw-alias-bg-overlay': pair('#fffdfb', '#2a2022'),
  '--dsw-alias-border-l1': pair('#efe3dc', '#49383c'),
  '--dsw-alias-border-l2': pair('#e5d4cc', '#594247'),
  '--dsw-alias-border-l3': pair('#d4bbb3', '#6d5056'),
  '--dsw-alias-brand-primary': pair('#9f2636', '#e57482'),
  // DSH deliberately keeps a second "business" accent for conversation,
  // workspace and trajectory chrome.  A product visual style must override
  // that family as well; otherwise the shell is Liwa red while send buttons,
  // active folders and preview badges remain DeepSeek blue.
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#9f2636', '#e57482'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#25181b'),
  '--dsw-alias-brand-text': pair('#8f1f30', '#f18a96'),
  '--dsw-alias-button-info-fill': pair('#a52d3d', '#d85d6c'),
  '--dsw-alias-button-info-hover': pair('#861c2b', '#e57482'),
  '--dsw-alias-button-primary-fill': pair('#9f2636', '#bf4555'),
  '--dsw-alias-button-primary-hover': pair('#861c2b', '#d55a69'),
  '--dsw-alias-button-primary-dimmed': pair('#dfb8bc', '#75414a'),
  '--dsw-alias-interactive-bg-active': pair('#f3dfe0', '#523037'),
  '--dsw-alias-interactive-bg-hover': pair('#f8eeea', '#35272a'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#f5e3e3', '#4a2c32'),
  '--dsw-alias-label-primary': pair('#241a18', '#f7eeee'),
  '--dsw-alias-label-primary-bluish': pair('#8f1f30', '#f18a96'),
  '--dsw-alias-label-secondary': pair('#6f5d57', '#cbbabd'),
  '--dsw-alias-label-tertiary': pair('#99847c', '#a99196'),
  '--dsw-alias-state-business-primary': pair('#9f2636', '#e57482'),
  '--dsw-alias-state-business-tertiary': pair('#f5e3e3', '#4a2c32'),
  '--dsw-alias-markdown-code-block': pair('#f8f1ed', '#241c1e'),
  '--dsw-alias-markdown-inline-code': pair('#f2e4df', '#3a292d'),
  '--dsw-specific-sidebar-fill': pair('#faf3ef', '#21191b'),
  '--dsw-specific-bubble': pair('#fbefee', '#432b30'),
  '--dsw-specific-bubble-highlight': pair('#efd5d7', '#663943'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#f3dfe0', '#523037'),
  '--dsw-specific-sidebar-nav-item-active': pair('#f0dfe0', '#492c32'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#f8eeea', '#35272a')
})


// CPPU · 藏蓝：藏蓝主色 + 米白暖灰底色（与 ECNU 红主题同构的整套 alias token）。
export const CPPU_NAVY_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#f9f8f4', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#fffefa', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#f3f1ea', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#eae7dd', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#f3f1ea', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#fffefa', '#212932'),
  '--dsw-alias-border-l1': pair('#e9e5d9', '#3b4754'),
  '--dsw-alias-border-l2': pair('#ddd8c9', '#4a5868'),
  '--dsw-alias-border-l3': pair('#c8c2ae', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#1c3f70', '#8fb3e0'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#1c3f70', '#8fb3e0'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#1b3f72', '#9dbde6'),
  '--dsw-alias-button-info-fill': pair('#244a7d', '#85a9d8'),
  '--dsw-alias-button-info-hover': pair('#1a3860', '#a6c4ea'),
  '--dsw-alias-button-primary-fill': pair('#1c3f70', '#4a7ab0'),
  '--dsw-alias-button-primary-hover': pair('#15325a', '#6f9fd0'),
  '--dsw-alias-button-primary-dimmed': pair('#b8c6da', '#3c5876'),
  '--dsw-alias-interactive-bg-active': pair('#e3e9f2', '#2c3c50'),
  '--dsw-alias-interactive-bg-hover': pair('#eef1f6', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#e9eef6', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#1b2430', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#1b3f72', '#9dbde6'),
  '--dsw-alias-label-secondary': pair('#5b6572', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#8a93a0', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#1b4a82', '#8fb3e0'),
  '--dsw-alias-state-business-tertiary': pair('#e4ebf5', '#2b3b4f'),
  '--dsw-alias-markdown-code-block': pair('#f1efe8', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#e9e7de', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#f1efe7', '#191f28'),
  '--dsw-specific-bubble': pair('#e9eef6', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#d9e3f1', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#e0e8f3', '#2c3e55'),
  '--dsw-specific-sidebar-nav-item-active': pair('#e7edf5', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#eff2f7', '#202b38')
})

export function tokensForVisualStyle(value) {
  const style = normalizeVisualStyle(value)
  return style === 'ecnu-liwa' ? ECNU_LIWA_TOKENS : style === 'cppu-navy' ? CPPU_NAVY_TOKENS : null
}

// Neutral public exports. null means use the official DSH blue tokens; no
// duplicated theme engine. The historical export/key remains for saved prefs.
export const BLUE_TOKENS = null
export const RED_TOKENS = ECNU_LIWA_TOKENS
export const COLOR_SCHEME_TOKENS = Object.freeze({ blue: BLUE_TOKENS, red: RED_TOKENS })
