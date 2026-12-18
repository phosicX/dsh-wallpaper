/**
 * Project the plugin state into the public ThemeRuntime override layer.
 *
 * Nothing here touches the DOM directly: the theme service owns the body
 * variables and retracts every token when the layer is disposed or replaced.
 */

import {
  COMPONENT_IDS,
  OFFICIAL_PRESET_ID,
  buildPaletteTokens,
  normalizeEffect,
  resolveEffect,
  resolveMenuFill,
  resolvePalette,
  resolveSurface,
} from './palettes.js'

/** Stable layer identity; a newer call replaces this whole layer. */
export const THEME_LAYER_SOURCE = 'dsh-wallpaper'

const FIT_VALUES = Object.freeze({
  cover: { size: 'cover', repeat: 'no-repeat' },
  contain: { size: 'contain', repeat: 'no-repeat' },
  tile: { size: 'auto', repeat: 'repeat' },
})

function urlValue(url) {
  return url ? `url(${JSON.stringify(url)})` : 'none'
}

function pair(light, dark) {
  return { light: String(light), dark: String(dark) }
}

function same(value) {
  return pair(value, value)
}

/**
 * @param {object} snapshot - WallpaperStore snapshot.
 * @returns {Record<string, { light: string, dark: string }>} token layer.
 */
export function buildThemeOverrides(snapshot) {
  const settings = snapshot.settings
  const light = resolvePalette(settings.theme.presetId, settings.theme.custom, 'light')
  const dark = resolvePalette(settings.theme.presetId, settings.theme.custom, 'dark')
  const tokens = {}

  // The official preset keeps the shipped tokens untouched. Every other
  // preset (including custom) layers its palette over the active official
  // light or dark theme, so the official Appearance preference stays in force.
  if (settings.theme.presetId !== OFFICIAL_PRESET_ID) {
    const lightTokens = buildPaletteTokens(light)
    const darkTokens = buildPaletteTokens(dark)
    for (const [name, value] of Object.entries(lightTokens)) {
      tokens[name] = pair(value, darkTokens[name] ?? value)
    }
  }

  const active = snapshot.wallpaperActive === true
  if (!active) return tokens

  const wallpaper = settings.wallpaper
  const fit = FIT_VALUES[wallpaper.fit] ?? FIT_VALUES.cover
  const layers = snapshot.layers
  tokens['--dsw-alias-bg-base'] = same('transparent')
  tokens['--dsw-specific-sidebar-fill'] = same('transparent')
  tokens['--dsw-alias-bg-document-preview'] = same('transparent')

  tokens['--dswp-backdrop'] = pair(light.bg, dark.bg)
  tokens['--dswp-layer-a'] = same(urlValue(layers?.a?.url ?? null))
  tokens['--dswp-layer-b'] = same(urlValue(layers?.b?.url ?? null))
  tokens['--dswp-layer-a-o'] = same(layers?.a?.opacity ?? 0)
  tokens['--dswp-layer-b-o'] = same(layers?.b?.opacity ?? 0)
  tokens['--dswp-transition'] = same(`${wallpaper.slideshow.transitionMs}ms`)
  tokens['--dswp-wallpaper-size'] = same(fit.size)
  tokens['--dswp-wallpaper-repeat'] = same(fit.repeat)
  tokens['--dswp-video-fit'] = same(wallpaper.fit === 'contain' ? 'contain' : 'cover')
  tokens['--dswp-wallpaper-filter'] = same(`brightness(${wallpaper.brightness})`)

  for (const id of COMPONENT_IDS) {
    const effect = resolveEffect(settings, id)
    const lightSurface = resolveSurface('light', light, effect, id)
    const darkSurface = resolveSurface('dark', dark, effect, id)
    tokens[`--dswp-${id}-bg`] = pair(lightSurface.background, darkSurface.background)
    tokens[`--dswp-${id}-filter`] = pair(lightSurface.filter, darkSurface.filter)
    tokens[`--dswp-${id}-shadow`] = pair(lightSurface.boxShadow, darkSurface.boxShadow)
  }

  // Menu primitives own their material through tokens. Dialogs use the same
  // component variables through the stylesheet.
  const overlayEffect = normalizeEffect(resolveEffect(settings, 'overlays'), 'frosted', true)
  const lightFill = resolveMenuFill('light', light, overlayEffect)
  const darkFill = resolveMenuFill('dark', dark, overlayEffect)
  tokens['--dsw-menu-surface-fill'] = pair(lightFill, darkFill)
  tokens['--dsw-specific-menu'] = pair(lightFill, darkFill)
  tokens['--dsw-alias-menu-group-header-fill'] = pair(lightFill, darkFill)
  const lightSurface = resolveSurface('light', light, overlayEffect, 'overlays')
  const darkSurface = resolveSurface('dark', dark, overlayEffect, 'overlays')
  tokens['--dsw-menu-backdrop-filter'] = pair(lightSurface.filter, darkSurface.filter)
  // Host masks (Settings, Modal, image lightbox, sidebar drawer) read this
  // token for their own backdrop-filter. Blurring the mask lets dialogs sit
  // over a frosted page without putting a filter on the dialog element and
  // therefore without changing the containing block of its tooltips.
  tokens['--dsw-mask-blur'] = pair(lightSurface.filter, darkSurface.filter)

  return tokens
}

/** Whether a snapshot should currently paint glass surfaces and the wallpaper. */
export function isWallpaperActive(snapshot) {
  return snapshot?.settings?.wallpaper?.enabled === true && snapshot?.activeImage != null
}
