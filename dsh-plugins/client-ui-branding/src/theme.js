export const VISUAL_STYLES = Object.freeze(['dsh', 'ecnu-liwa', 'cppu-navy', 'cppu-pine', 'cppu-osmanthus', 'cppu-wisteria', 'cppu-maple'])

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

// CPPU · 藏蓝·月白：保留 #1c3f70 主色，只把浅色底换成更亮的冷白；深色沿用原夜空底。

export const CPPU_NAVY_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#fbfdff', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#ffffff', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#f1f6fc', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#e4eef9', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#f1f6fc', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#ffffff', '#212932'),
  '--dsw-alias-border-l1': pair('#dde9f5', '#3b4754'),
  '--dsw-alias-border-l2': pair('#cbdcee', '#4a5868'),
  '--dsw-alias-border-l3': pair('#b3c6db', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#1c3f70', '#8fb3e0'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#1c3f70', '#8fb3e0'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#1c3f70', '#9dbde6'),
  '--dsw-alias-button-info-fill': pair('#375681', '#85a9d8'),
  '--dsw-alias-button-info-hover': pair('#15345f', '#a6c4ea'),
  '--dsw-alias-button-primary-fill': pair('#1c3f70', '#4a7ab0'),
  '--dsw-alias-button-primary-hover': pair('#15345f', '#6f9fd0'),
  '--dsw-alias-button-primary-dimmed': pair('#c4cdda', '#3c5876'),
  '--dsw-alias-interactive-bg-active': pair('#dbe9f7', '#2b3b4f'),
  '--dsw-alias-interactive-bg-hover': pair('#f0f6fd', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#e6f0fa', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#152333', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#1c3f70', '#9dbde6'),
  '--dsw-alias-label-secondary': pair('#53667d', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#7b8da3', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#254776', '#8fb3e0'),
  '--dsw-alias-state-business-tertiary': pair('#dbe9f7', '#2b3b4f'),
  '--dsw-alias-markdown-code-block': pair('#f1f6fc', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#e4eef9', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#f4f9fe', '#191f28'),
  '--dsw-specific-bubble': pair('#e3eefa', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#d2e2f4', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#dbe9f7', '#2b3b4f'),
  '--dsw-specific-sidebar-nav-item-active': pair('#e3eef9', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#f0f6fd', '#202b38')
})

// CPPU · 松青：cppu-pine（浅色概念稿按 theme-concepts 实现；深色沿用夜空底 + 主题强调色）。

export const CPPU_PINE_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#f8fcfa', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#ffffff', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#ecf7f1', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#dcefe5', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#ecf7f1', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#ffffff', '#212932'),
  '--dsw-alias-border-l1': pair('#d7ece1', '#3b4754'),
  '--dsw-alias-border-l2': pair('#bedccd', '#4a5868'),
  '--dsw-alias-border-l3': pair('#a4c8b7', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#176b58', '#7fcab5'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#176b58', '#7fcab5'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#15624f', '#92d6c2'),
  '--dsw-alias-button-info-fill': pair('#337d6c', '#6fbca5'),
  '--dsw-alias-button-info-hover': pair('#0f5343', '#93d6c2'),
  '--dsw-alias-button-primary-fill': pair('#176b58', '#2f8e77'),
  '--dsw-alias-button-primary-hover': pair('#0f5343', '#4ca58e'),
  '--dsw-alias-button-primary-dimmed': pair('#c3d9d4', '#2b5c50'),
  '--dsw-alias-interactive-bg-active': pair('#d3ebde', '#24433b'),
  '--dsw-alias-interactive-bg-hover': pair('#e8f5ee', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#def0e6', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#152b22', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#15624f', '#92d6c2'),
  '--dsw-alias-label-secondary': pair('#4b675a', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#7b9385', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#20715f', '#7fcab5'),
  '--dsw-alias-state-business-tertiary': pair('#d3ebde', '#24433b'),
  '--dsw-alias-markdown-code-block': pair('#ecf7f1', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#def0e6', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#f1faf5', '#191f28'),
  '--dsw-specific-bubble': pair('#def1e8', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#cae7d9', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#d3ebde', '#24433b'),
  '--dsw-specific-sidebar-nav-item-active': pair('#ddefe5', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#e8f5ee', '#202b38')
})

// CPPU · 桂金：cppu-osmanthus（浅色概念稿按 theme-concepts 实现；深色沿用夜空底 + 主题强调色）。

export const CPPU_OSMANTHUS_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#fefbf3', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#ffffff', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#f9f0dc', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#f2e5c8', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#f9f0dc', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#ffffff', '#212932'),
  '--dsw-alias-border-l1': pair('#ebdcc0', '#3b4754'),
  '--dsw-alias-border-l2': pair('#dfcfab', '#4a5868'),
  '--dsw-alias-border-l3': pair('#d0b98e', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#8a5b14', '#ddbb78'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#8a5b14', '#ddbb78'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#7d4f0a', '#e6c88a'),
  '--dsw-alias-button-info-fill': pair('#986f30', '#cba55f'),
  '--dsw-alias-button-info-hover': pair('#6e4509', '#e6c88a'),
  '--dsw-alias-button-primary-fill': pair('#8a5b14', '#8a5b14'),
  '--dsw-alias-button-primary-hover': pair('#6e4509', '#a27224'),
  '--dsw-alias-button-primary-dimmed': pair('#e1d4c2', '#4d3a1b'),
  '--dsw-alias-interactive-bg-active': pair('#f0e1bf', '#3e3220'),
  '--dsw-alias-interactive-bg-hover': pair('#faf2df', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#f5eacf', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#2c2316', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#7d4f0a', '#e6c88a'),
  '--dsw-alias-label-secondary': pair('#6a5736', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#8c7a56', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#8f621d', '#ddbb78'),
  '--dsw-alias-state-business-tertiary': pair('#f0e1bf', '#3e3220'),
  '--dsw-alias-markdown-code-block': pair('#f9f0dc', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#f4e8cf', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#fbf5e7', '#191f28'),
  '--dsw-specific-bubble': pair('#f8edd2', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#efddb8', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#f0e1bf', '#3e3220'),
  '--dsw-specific-sidebar-nav-item-active': pair('#f3e8cd', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#faf2df', '#202b38')
})

// CPPU · 紫藤：cppu-wisteria（浅色概念稿按 theme-concepts 实现；深色沿用夜空底 + 主题强调色）。

export const CPPU_WISTERIA_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#fcfaff', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#ffffff', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#f1ecfa', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#e5dcf5', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#f1ecfa', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#ffffff', '#212932'),
  '--dsw-alias-border-l1': pair('#e1d7f0', '#3b4754'),
  '--dsw-alias-border-l2': pair('#cdbfe4', '#4a5868'),
  '--dsw-alias-border-l3': pair('#b6a6d1', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#5f478a', '#b8a2e0'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#5f478a', '#b8a2e0'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#553b80', '#c7b5e9'),
  '--dsw-alias-button-info-fill': pair('#725d98', '#a991d4'),
  '--dsw-alias-button-info-hover': pair('#4c3673', '#c7b5e9'),
  '--dsw-alias-button-primary-fill': pair('#5f478a', '#745aa5'),
  '--dsw-alias-button-primary-hover': pair('#4c3673', '#8b70bc'),
  '--dsw-alias-button-primary-dimmed': pair('#d5cfe1', '#4b3d66'),
  '--dsw-alias-interactive-bg-active': pair('#e5daf5', '#3b3150'),
  '--dsw-alias-interactive-bg-hover': pair('#f1ecfa', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#ebe3f8', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#211d30', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#553b80', '#c7b5e9'),
  '--dsw-alias-label-secondary': pair('#60556f', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#827798', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#654e8f', '#b8a2e0'),
  '--dsw-alias-state-business-tertiary': pair('#e5daf5', '#3b3150'),
  '--dsw-alias-markdown-code-block': pair('#f1ecfa', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#ece3f8', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#f5f1fd', '#191f28'),
  '--dsw-specific-bubble': pair('#eae2f8', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#dacdf0', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#e5daf5', '#3b3150'),
  '--dsw-specific-sidebar-nav-item-active': pair('#ebe2f7', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#f1ecfa', '#202b38')
})

// CPPU · 丹枫：cppu-maple（浅色概念稿按 theme-concepts 实现；深色沿用夜空底 + 主题强调色）。

export const CPPU_MAPLE_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': pair('#fffaf8', '#14181f'),
  '--dsw-alias-bg-layer-1': pair('#ffffff', '#1b2129'),
  '--dsw-alias-bg-layer-2': pair('#f9ede7', '#232b35'),
  '--dsw-alias-bg-layer-3': pair('#f3ddd4', '#2b3541'),
  '--dsw-alias-bg-module-platform': pair('#f9ede7', '#232b35'),
  '--dsw-alias-bg-overlay': pair('#ffffff', '#212932'),
  '--dsw-alias-border-l1': pair('#ecd5cd', '#3b4754'),
  '--dsw-alias-border-l2': pair('#e1c0b5', '#4a5868'),
  '--dsw-alias-border-l3': pair('#d1a89b', '#5d6d7f'),
  '--dsw-alias-brand-primary': pair('#9e3c30', '#e6a294'),
  '--dsw-alias-brand-primary-new-colorprimary-new-color': pair('#9e3c30', '#e6a294'),
  '--dsw-alias-brand-primary-invert': pair('#ffffff', '#131820'),
  '--dsw-alias-brand-text': pair('#8f3025', '#efb9ae'),
  '--dsw-alias-button-info-fill': pair('#aa5349', '#d58477'),
  '--dsw-alias-button-info-hover': pair('#833025', '#efb9ae'),
  '--dsw-alias-button-primary-fill': pair('#9e3c30', '#9e3c30'),
  '--dsw-alias-button-primary-hover': pair('#833025', '#b85849'),
  '--dsw-alias-button-primary-dimmed': pair('#e6ccc9', '#66433d'),
  '--dsw-alias-interactive-bg-active': pair('#f2dad2', '#4a3330'),
  '--dsw-alias-interactive-bg-hover': pair('#fbede8', '#232f3e'),
  '--dsw-alias-interactive-bg-hover-accent': pair('#f6e4dd', '#2f3f53'),
  '--dsw-alias-label-primary': pair('#2c1e1a', '#eef1f5'),
  '--dsw-alias-label-primary-bluish': pair('#8f3025', '#efb9ae'),
  '--dsw-alias-label-secondary': pair('#6d544d', '#b5bfcc'),
  '--dsw-alias-label-tertiary': pair('#92766e', '#8d98a8'),
  '--dsw-alias-state-business-primary': pair('#a24438', '#e6a294'),
  '--dsw-alias-state-business-tertiary': pair('#f2dad2', '#4a3330'),
  '--dsw-alias-markdown-code-block': pair('#f9ede7', '#1d242e'),
  '--dsw-alias-markdown-inline-code': pair('#f5e3dd', '#2c3642'),
  '--dsw-specific-sidebar-fill': pair('#fcf3ee', '#191f28'),
  '--dsw-specific-bubble': pair('#f8e5de', '#25344a'),
  '--dsw-specific-bubble-highlight': pair('#f0d0c4', '#34496a'),
  '--dsw-specific-sidebar-nav-item-active-accent': pair('#f2dad2', '#4a3330'),
  '--dsw-specific-sidebar-nav-item-active': pair('#f5e2dc', '#263548'),
  '--dsw-specific-sidebar-nav-item-hover': pair('#fbede8', '#202b38')
})

const CPPU_TOKENS = Object.freeze({
  'cppu-navy': CPPU_NAVY_TOKENS,
  'cppu-pine': CPPU_PINE_TOKENS,
  'cppu-osmanthus': CPPU_OSMANTHUS_TOKENS,
  'cppu-wisteria': CPPU_WISTERIA_TOKENS,
  'cppu-maple': CPPU_MAPLE_TOKENS
})

// Accent used for the generic SVG mark / --chatecnu-logo-accent.
export const VISUAL_STYLE_ACCENTS = Object.freeze({
  dsh: '#2575ff',
  'ecnu-liwa': '#9f2636',
  'cppu-navy': '#1c3f70',
  'cppu-pine': '#176b58',
  'cppu-osmanthus': '#8a5b14',
  'cppu-wisteria': '#5f478a',
  'cppu-maple': '#9e3c30'
})

export function visualStyleAccent(value) {
  return VISUAL_STYLE_ACCENTS[normalizeVisualStyle(value)]
}

export function tokensForVisualStyle(value) {
  const style = normalizeVisualStyle(value)
  return style === 'ecnu-liwa' ? ECNU_LIWA_TOKENS : CPPU_TOKENS[style] ?? null
}

// Neutral public exports. null means use the official DSH blue tokens; no
// duplicated theme engine. The historical export/key remains for saved prefs.
export const BLUE_TOKENS = null
export const RED_TOKENS = ECNU_LIWA_TOKENS
export const COLOR_SCHEME_TOKENS = Object.freeze({ blue: BLUE_TOKENS, red: RED_TOKENS })
