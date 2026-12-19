export const VISUAL_STYLES = Object.freeze(['dsh', 'ecnu-liwa', 'cppu-navy', 'cppu-pine', 'cppu-osmanthus', 'cppu-wisteria', 'cppu-maple'])

export function normalizeVisualStyle(value) {
  return VISUAL_STYLES.includes(value) ? value : 'dsh'
}
