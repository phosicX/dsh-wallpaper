/**
 * Pure-color palettes, colour maths and the surface arithmetic shared by the
 * live app tokens, the settings preview and the validation script.
 */

export const OFFICIAL_PRESET_ID = 'official'
export const CUSTOM_PRESET_ID = 'custom'

/** App-chosen fill for the three menu-like masks (kept opaque unless glass is active). */
export const PALETTE_FIELDS = Object.freeze(['bg', 'surface', 'sidebar', 'text', 'accent'])

export const OFFICIAL_PALETTES = Object.freeze({
  light: Object.freeze({ bg: '#ffffff', surface: '#ffffff', sidebar: '#f9fafb', text: '#0f1115', accent: '#4176e6' }),
  dark: Object.freeze({ bg: '#151517', surface: '#232325', sidebar: '#1b1b1c', text: '#f9fafb', accent: '#7aaaff' }),
})

/**
 * Built-in palettes. Every palette carries a light and a dark variant; the
 * official pair mirrors the shipped design tokens closely but is only used for
 * previews and as the starting point for a custom palette.
 */
export const PRESETS = Object.freeze([
  Object.freeze({ id: 'official', light: OFFICIAL_PALETTES.light, dark: OFFICIAL_PALETTES.dark }),
  Object.freeze({
    id: 'paper',
    light: Object.freeze({ bg: '#f6f1e7', surface: '#fffdf7', sidebar: '#eee6d7', text: '#2b251c', accent: '#a9512b' }),
    dark: Object.freeze({ bg: '#191612', surface: '#24201a', sidebar: '#1e1a15', text: '#f3ecdf', accent: '#e0a26c' }),
  }),
  Object.freeze({
    id: 'mist',
    light: Object.freeze({ bg: '#eff4fa', surface: '#fbfdff', sidebar: '#e5edf7', text: '#142133', accent: '#2e66c9' }),
    dark: Object.freeze({ bg: '#0f1620', surface: '#182230', sidebar: '#121b26', text: '#e7eff9', accent: '#7fb4ff' }),
  }),
  Object.freeze({
    id: 'pine',
    light: Object.freeze({ bg: '#eef6f3', surface: '#fbfffd', sidebar: '#e1efeb', text: '#112623', accent: '#0d7f71' }),
    dark: Object.freeze({ bg: '#0d1716', surface: '#152321', sidebar: '#111e1c', text: '#e1f1ed', accent: '#56cbb8' }),
  }),
  Object.freeze({
    id: 'sakura',
    light: Object.freeze({ bg: '#fbf2f4', surface: '#fffafc', sidebar: '#f6e6ec', text: '#2d1a21', accent: '#bd3f70' }),
    dark: Object.freeze({ bg: '#1b1115', surface: '#28191f', sidebar: '#21151a', text: '#f8e8ee', accent: '#f08cb2' }),
  }),
  Object.freeze({
    id: 'wisteria',
    light: Object.freeze({ bg: '#f4f1fa', surface: '#fdfbff', sidebar: '#eae3f7', text: '#201934', accent: '#6845d0' }),
    dark: Object.freeze({ bg: '#14101e', surface: '#1f192e', sidebar: '#191426', text: '#ede7fa', accent: '#ad91ff' }),
  }),
  Object.freeze({
    id: 'moss',
    light: Object.freeze({ bg: '#f3f6ed', surface: '#fbfdf7', sidebar: '#e6ecdb', text: '#1d2616', accent: '#557523' }),
    dark: Object.freeze({ bg: '#131810', surface: '#1d2518', sidebar: '#171e13', text: '#e8f0de', accent: '#a4c66a' }),
  }),
  Object.freeze({
    id: 'amber',
    light: Object.freeze({ bg: '#fbf4e9', surface: '#fffdf7', sidebar: '#f4e7d3', text: '#2b2013', accent: '#a96215' }),
    dark: Object.freeze({ bg: '#1a150f', surface: '#261e15', sidebar: '#1f1811', text: '#f6ebda', accent: '#e3a55b' }),
  }),
])

export const PRESET_IDS = Object.freeze(PRESETS.map((preset) => preset.id))
export const PRESET_BY_ID = Object.freeze(Object.fromEntries(PRESETS.map((preset) => [preset.id, preset])))

/** Panel groups the advanced panel can style independently. */
export const COMPONENT_IDS = Object.freeze(['sidebar', 'header', 'titlebar', 'content', 'composer', 'rightbar', 'overlays'])

/** Palette field each component's glass surface is painted from. */
export const COMPONENT_COLOR_KEYS = Object.freeze({
  sidebar: 'sidebar',
  header: 'surface',
  // The Windows caption strip is filled by DSH with the sidebar colour.
  titlebar: 'sidebar',
  content: 'bg',
  composer: 'surface',
  rightbar: 'surface',
  overlays: 'surface',
})

/** Global background modes, in display order. */
export const EFFECT_MODES = Object.freeze(['none', 'frosted', 'liquid'])

/** Modes an individual component may opt into. `solid` is advanced-only. */
export const COMPONENT_EFFECT_MODES = Object.freeze(['solid', 'none', 'frosted', 'liquid'])

/**
 * Recommended parameters per mode. Choosing a mode in the UI resets the
 * parameters to these values, while the sliders then let the user customise.
 */
export const EFFECT_DEFAULTS = Object.freeze({
  solid: Object.freeze({ opacity: 1, blur: 0, saturation: 1, highlight: 0, border: 0, shadow: 0 }),
  none: Object.freeze({ opacity: 0.8, blur: 0, saturation: 1, highlight: 0, border: 0.16, shadow: 0.18 }),
  frosted: Object.freeze({ opacity: 0.78, blur: 18, saturation: 1.35, highlight: 0.12, border: 0.2, shadow: 0.26 }),
  liquid: Object.freeze({ opacity: 0.7, blur: 28, saturation: 1.65, highlight: 0.38, border: 0.3, shadow: 0.36 }),
})

export const EFFECT_RANGES = Object.freeze({
  opacity: Object.freeze({ min: 0.25, max: 1, step: 0.01 }),
  blur: Object.freeze({ min: 0, max: 40, step: 1 }),
  saturation: Object.freeze({ min: 1, max: 2.5, step: 0.05 }),
  highlight: Object.freeze({ min: 0, max: 1, step: 0.01 }),
  border: Object.freeze({ min: 0, max: 1, step: 0.01 }),
  shadow: Object.freeze({ min: 0, max: 1, step: 0.01 }),
})

export const PARAM_KEYS = Object.freeze(['opacity', 'blur', 'saturation', 'highlight', 'border', 'shadow'])

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

/** Accept #rgb / #rrggbb and return #rrggbb, or the supplied fallback. */
export function normalizeHex(value, fallback = '#000000') {
  if (typeof value !== 'string') return fallback
  const text = value.trim()
  if (/^#[0-9a-f]{6}$/i.test(text)) return text.toLowerCase()
  if (/^#[0-9a-f]{3}$/i.test(text)) {
    return `#${text[1]}${text[1]}${text[2]}${text[2]}${text[3]}${text[3]}`.toLowerCase()
  }
  return fallback
}

export function isHexColor(value) {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value.trim())
}

export function hexToRgb(hex) {
  const value = normalizeHex(hex)
  return [
    Number.parseInt(value.slice(1, 3), 16),
    Number.parseInt(value.slice(3, 5), 16),
    Number.parseInt(value.slice(5, 7), 16),
  ]
}

function byteToHex(value) {
  return clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0')
}

export function rgbToHex(rgb) {
  return `#${byteToHex(rgb[0])}${byteToHex(rgb[1])}${byteToHex(rgb[2])}`
}

export function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex)
  const a = Number(clamp(alpha, 0, 1).toFixed(3))
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

/** Linear blend of two hex colours; `amount` is the share of `b`. */
export function mix(a, b, amount) {
  const left = hexToRgb(a)
  const right = hexToRgb(b)
  const t = clamp(amount, 0, 1)
  return rgbToHex(left.map((value, index) => value + (right[index] - value) * t))
}

export function relativeLuminance(hex) {
  const channels = hexToRgb(hex).map((value) => {
    const channel = value / 255
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

export function contrastRatio(a, b) {
  const light = Math.max(relativeLuminance(a), relativeLuminance(b))
  const dark = Math.min(relativeLuminance(a), relativeLuminance(b))
  return (light + 0.05) / (dark + 0.05)
}

/**
 * Nudge a foreground colour toward black or white until it reaches `minimum`
 * contrast against the background, or until 32 small steps are exhausted.
 * Used for accent text and filled accent buttons so a playful custom accent
 * cannot silently make labels disappear.
 */
export function ensureContrast(foreground, background, minimum = 4.5) {
  let current = normalizeHex(foreground)
  for (let step = 0; step < 32 && contrastRatio(current, background) < minimum; step += 1) {
    const darker = mix(current, '#000000', 0.08)
    const lighter = mix(current, '#ffffff', 0.08)
    current = contrastRatio(darker, background) >= contrastRatio(lighter, background) ? darker : lighter
  }
  return current
}

export function sanitizePalette(palette, fallback) {
  const base = fallback ?? OFFICIAL_PALETTES.light
  const source = palette && typeof palette === 'object' ? palette : {}
  const result = {}
  for (const field of PALETTE_FIELDS) result[field] = normalizeHex(source[field], base[field])
  return result
}

export function clonePalettes(palettes) {
  return {
    light: { ...sanitizePalette(palettes?.light, OFFICIAL_PALETTES.light) },
    dark: { ...sanitizePalette(palettes?.dark, OFFICIAL_PALETTES.dark) },
  }
}

export function defaultCustomPalettes() {
  return clonePalettes(OFFICIAL_PALETTES)
}

export function resolvePreset(presetId) {
  return PRESET_BY_ID[presetId] ?? PRESET_BY_ID[OFFICIAL_PRESET_ID]
}

/** Resolve one scheme's palette for a preset or for the user's custom pair. */
export function resolvePalette(presetId, custom, scheme) {
  const mode = scheme === 'dark' ? 'dark' : 'light'
  if (presetId === CUSTOM_PRESET_ID) {
    return sanitizePalette(custom?.[mode], OFFICIAL_PALETTES[mode])
  }
  const preset = resolvePreset(presetId)
  return sanitizePalette(preset[mode], OFFICIAL_PALETTES[mode])
}

/** Text contrast of a palette against its three background fields. */
export function paletteContrast(palette) {
  const safe = sanitizePalette(palette, OFFICIAL_PALETTES.light)
  return {
    bg: contrastRatio(safe.text, safe.bg),
    surface: contrastRatio(safe.text, safe.surface),
    sidebar: contrastRatio(safe.text, safe.sidebar),
    minimum: Math.min(
      contrastRatio(safe.text, safe.bg),
      contrastRatio(safe.text, safe.surface),
      contrastRatio(safe.text, safe.sidebar),
    ),
  }
}

export function defaultEffectFor(mode) {
  return { mode, ...(EFFECT_DEFAULTS[mode] ?? EFFECT_DEFAULTS.frosted) }
}

export function normalizeEffect(effect, fallbackMode = 'frosted', allowSolid = false) {
  const allowed = allowSolid ? COMPONENT_EFFECT_MODES : EFFECT_MODES
  const mode = allowed.includes(effect?.mode) ? effect.mode : fallbackMode
  const defaults = EFFECT_DEFAULTS[mode] ?? EFFECT_DEFAULTS.frosted
  const result = { mode }
  for (const key of PARAM_KEYS) {
    const range = EFFECT_RANGES[key]
    const value = Number(effect?.[key])
    result[key] = Number.isFinite(value) ? clamp(value, range.min, range.max) : defaults[key]
  }
  return result
}

/** Resolve the effect that applies to one component, or the global effect. */
export function resolveEffect(settings, componentId) {
  const override = settings?.components?.[componentId]
  if (override && COMPONENT_EFFECT_MODES.includes(override.mode)) {
    return normalizeEffect(override, override.mode, true)
  }
  return normalizeEffect(settings?.effect, 'frosted', false)
}

export function componentColor(palette, componentId) {
  const key = COMPONENT_COLOR_KEYS[componentId] ?? 'surface'
  return normalizeHex(palette?.[key], OFFICIAL_PALETTES.light[key])
}

function fixed(value) {
  return Number(value.toFixed(3))
}

/**
 * Compute the CSS values for one component surface. Returned strings are used
 * verbatim in a React inline style (live preview) and as CSS custom properties
 * (the running app), so both surfaces stay identical.
 */
export function resolveSurface(scheme, palette, effect, componentId) {
  const color = componentColor(palette, componentId)
  const normalized = normalizeEffect(effect, effect?.mode ?? 'frosted', true)
  const mode = normalized.mode
  if (mode === 'solid') {
    // Keep the host's own elevation for floating surfaces when a component
    // opts out of wallpaper glass. Plain panels have no host shadow.
    const shadow = componentId === 'composer'
      ? 'var(--dsw-elevation-soft)'
      : componentId === 'overlays'
        ? 'var(--dsw-elevation-prominent)'
        : 'none'
    return { background: color, filter: 'none', boxShadow: shadow }
  }
  const alpha = normalized.opacity
  const highlight = normalized.highlight
  const rgb = hexToRgb(color)
  let background
  if (mode === 'liquid') {
    const sheen = (scheme === 'dark' ? 0.18 : 0.44) * highlight
    const accentPulse = 0.12 * highlight
    const [ar, ag, ab] = hexToRgb(palette.accent)
    background = `linear-gradient(145deg, rgba(255, 255, 255, ${fixed(sheen)}) 0%, rgba(255, 255, 255, 0) 36%, rgba(255, 255, 255, 0) 66%, rgba(${ar}, ${ag}, ${ab}, ${fixed(accentPulse)}) 100%), rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${fixed(alpha)})`
  } else {
    background = rgba(color, alpha)
  }
  const hasBlur = mode !== 'none' && (normalized.blur > 0 || normalized.saturation > 1)
  const filter = hasBlur
    ? `blur(${fixed(normalized.blur)}px) saturate(${fixed(normalized.saturation)})`
    : 'none'
  const layers = []
  if (mode === 'liquid' && highlight > 0) {
    layers.push(`inset 0 1px 0 rgba(255, 255, 255, ${fixed((scheme === 'dark' ? 0.18 : 0.58) * highlight)})`)
  }
  if (normalized.border > 0) {
    const ring = rgba(palette.text, normalized.border)
    // Full-bleed surfaces skip the edge that meets a neighbouring material:
    // a full ring would draw a line right on the header's tab indicator (and
    // split the column at the header/content seam).
    if (componentId === 'content') {
      layers.push(`inset 1px 0 0 ${ring}`, `inset -1px 0 0 ${ring}`, `inset 0 -1px 0 ${ring}`)
    } else if (componentId === 'header' || componentId === 'titlebar') {
      layers.push(`inset 1px 0 0 ${ring}`, `inset -1px 0 0 ${ring}`)
    } else {
      layers.push(`inset 0 0 0 1px ${ring}`)
    }
  }
  // The Windows caption strip sits at the very top of the window: a downward
  // drop shadow would just darken the app underneath it.
  if (normalized.shadow > 0 && componentId !== 'titlebar') {
    layers.push(`0 10px 32px rgba(0, 0, 0, ${fixed((scheme === 'dark' ? 0.5 : 0.18) * normalized.shadow)})`)
  }
  return { background, filter, boxShadow: layers.length > 0 ? layers.join(', ') : 'none' }
}

/** Flat colour used behind menus and the menu group header. */
export function resolveMenuFill(scheme, palette, effect, componentId = 'overlays') {
  const color = componentColor(palette, componentId)
  const normalized = normalizeEffect(effect, effect?.mode ?? 'frosted', true)
  if (normalized.mode === 'solid') return color
  return rgba(color, normalized.opacity)
}

/**
 * Map a palette to the official --dsw-alias-* / --dsw-specific-* tokens. The
 * list deliberately stays inside the alias layer that the shipped design
 * system documents, and leaves error/success/warn and inverse-on-colour tokens
 * untouched for contrast safety.
 */
export function buildPaletteTokens(palette) {
  const safe = sanitizePalette(palette, OFFICIAL_PALETTES.light)
  const { bg, surface, sidebar, text, accent } = safe
  const secondary = mix(text, bg, 0.26)
  const tertiary = mix(text, bg, 0.44)
  const caption = mix(text, bg, 0.58)
  const accentText = ensureContrast(accent, surface, 4.5)
  const accentFill = ensureContrast(accent, '#ffffff', 4.5)
  const navActive = mix(sidebar, accent, 0.14)
  const surfaceHover = mix(surface, text, 0.04)
  const codeBg = mix(bg, text, 0.05)
  const codeBanner = mix(bg, text, 0.03)
  return {
    '--dsw-alias-bg-base': bg,
    '--dsw-alias-bg-document-preview': bg,
    '--dsw-alias-bg-layer-1': surface,
    '--dsw-alias-bg-layer-2': surface,
    '--dsw-alias-bg-layer-3': surface,
    '--dsw-alias-bg-module-platform': mix(bg, surface, 0.5),
    '--dsw-alias-bg-multi-select': mix(surface, text, 0.06),
    '--dsw-alias-bg-overlay': surface,
    '--dsw-alias-bg-skeleton': rgba(text, 0.06),
    '--dsw-alias-appearance-selected-fill': navActive,
    '--dsw-alias-appearance-selected-border': accentText,
    '--dsw-alias-card-fill': surface,
    '--dsw-alias-card-fill-hover': surfaceHover,
    '--dsw-alias-card-tile-fill': rgba(surface, 0.5),
    '--dsw-alias-button-elevated-fill': surface,
    '--dsw-alias-button-floating-fill': surface,
    '--dsw-alias-button-floating-hover': surfaceHover,
    '--dsw-alias-button-ghost-active-border': rgba(text, 0.32),
    '--dsw-alias-button-ghost-active-fill': rgba(text, 0.08),
    '--dsw-alias-button-ghost-active-hover': rgba(text, 0.12),
    '--dsw-alias-button-info-fill': accentFill,
    '--dsw-alias-button-info-hover': mix(accentFill, '#000000', 0.12),
    '--dsw-alias-border-l1': rgba(text, 0.06),
    '--dsw-alias-border-l2': rgba(text, 0.1),
    '--dsw-alias-border-l3': rgba(text, 0.14),
    '--dsw-alias-border-l4': rgba(text, 0.18),
    '--dsw-alias-border-selected': accentText,
    '--dsw-alias-interactive-bg-hover': rgba(text, 0.06),
    '--dsw-alias-interactive-bg-hover-accent': rgba(accent, 0.14),
    '--dsw-alias-interactive-bg-hover-solid': mix(surface, text, 0.05),
    '--dsw-alias-interactive-bg-active': rgba(text, 0.1),
    '--dsw-alias-label-caption': caption,
    '--dsw-alias-label-deep-diving': mix(accentText, text, 0.35),
    '--dsw-alias-label-deep-diving-shimmer': mix(accent, text, 0.55),
    '--dsw-alias-label-dimmed': rgba(text, 0.25),
    '--dsw-alias-label-primary': text,
    '--dsw-alias-label-primary-bluish': text,
    '--dsw-alias-label-primary-dimmed': text,
    '--dsw-alias-label-secondary': secondary,
    '--dsw-alias-label-tertiary': tertiary,
    '--dsw-alias-link': accentText,
    '--dsw-alias-markdown-code-block': codeBg,
    '--dsw-alias-markdown-code-block-banner': codeBanner,
    '--dsw-alias-markdown-code-segment-selected': mix(surface, text, 0.08),
    '--dsw-alias-markdown-code-segment-unselected': mix(bg, text, 0.04),
    '--dsw-alias-markdown-inline-code': mix(bg, text, 0.06),
    '--dsw-alias-markdown-tag': mix(bg, text, 0.05),
    '--dsw-alias-menu-group-header-fill': rgba(surface, 0.95),
    '--dsw-alias-scrollbar-bg-l1': rgba(text, 0.18),
    '--dsw-alias-scrollbar-bg-l2': rgba(text, 0.24),
    '--dsw-alias-scrollbar-hover-l1': rgba(text, 0.3),
    '--dsw-alias-scrollbar-hover-l2': rgba(text, 0.36),
    '--dsw-alias-state-business-primary': accentText,
    '--dsw-alias-state-business-tertiary': mix(bg, accent, 0.15),
    '--dsw-alias-brand-primary-new-colorprimary-new-color': accentText,
    '--dsw-menu-surface-fill': rgba(surface, 0.94),
    '--dsw-specific-menu': rgba(surface, 0.94),
    '--dsw-specific-bubble': mix(surface, accent, 0.08),
    '--dsw-specific-bubble-highlight': mix(surface, accent, 0.25),
    '--dsw-specific-guide-hero': mix(surface, text, 0.12),
    '--dsw-specific-input-major': surface,
    '--dsw-specific-selector': surfaceHover,
    '--dsw-specific-sidebar-fill': sidebar,
    '--dsw-specific-sidebar-nav-item-active': navActive,
    '--dsw-specific-sidebar-nav-item-active-accent': mix(surface, accent, 0.2),
    '--dsw-specific-tip': mix(surface, text, 0.03),
  }
}
