/** Miniature DSH composition used to preview themes, wallpapers, and materials. */

import * as React from 'react'
import {
  defaultEffectFor,
  ensureContrast,
  mix,
  resolveEffect,
  resolvePalette,
  resolveSurface,
  rgba,
} from '../palettes.js'
import { cssUrl, h } from './helpers.js'

const FIT_STYLE = {
  cover: { size: 'cover', repeat: 'no-repeat' },
  contain: { size: 'contain', repeat: 'no-repeat' },
  tile: { size: 'auto', repeat: 'repeat' },
}

/**
 * @param {object} props
 * @param {(key: string, params?: object) => string} props.t
 * @param {object} props.settings
 * @param {object} props.snapshot
 * @param {'light'|'dark'} props.scheme
 */
export function PreviewStage({ t, settings, snapshot, scheme }) {
  const palette = resolvePalette(settings.theme.presetId, settings.theme.custom, scheme)
  const image = snapshot.activeImage
  const showWallpaper = settings.wallpaper.enabled && image !== null
  const previewSrc = image === null
    ? null
    : image.media === 'video'
      ? image.thumbSrc
      : image.src
  const fit = FIT_STYLE[settings.wallpaper.fit] ?? FIT_STYLE.cover
  const accentFill = ensureContrast(palette.accent, '#ffffff', 4.5)
  const accentText = ensureContrast(palette.accent, palette.surface, 4.5)

  const surfaceStyle = (id) => {
    const effect = showWallpaper ? resolveEffect(settings, id) : defaultEffectFor('solid')
    const surface = resolveSurface(scheme, palette, effect, id)
    return {
      background: surface.background,
      backdropFilter: surface.filter,
      WebkitBackdropFilter: surface.filter,
      boxShadow: surface.boxShadow,
    }
  }

  const stageStyle = {
    background: palette.bg,
    color: palette.text,
    '--dswp-pv-accent-fill': accentFill,
    '--dswp-pv-accent-text': accentText,
    '--dswp-pv-nav-active': mix(palette.sidebar, palette.accent, 0.14),
  }

  return h('div', {
    className: 'dswp-previewStage',
    style: stageStyle,
    'aria-hidden': 'true',
  },
  showWallpaper
    && typeof previewSrc === 'string' && previewSrc !== '' ? h('div', {
      className: 'dswp-pvWallpaper',
      style: {
        backgroundImage: cssUrl(previewSrc),
        backgroundSize: fit.size,
        backgroundRepeat: fit.repeat,
        filter: `brightness(${settings.wallpaper.brightness})`,
      },
    })
    : null,
  showWallpaper && image.media === 'video'
    ? h('span', { className: 'dswp-pvVideoBadge' }, t('preview.videoBadge'))
    : null,
  h('div', { className: 'dswp-pvLayout' },
    h('div', { className: 'dswp-pvSidebar', style: surfaceStyle('sidebar') },
      h('div', { className: 'dswp-pvBrand' },
        h('span', { className: 'dswp-pvBrandDot' }),
        h('span', null, 'DSH')),
      h('div', { className: 'dswp-pvNav' },
        h('span', { className: 'dswp-pvNavItem', 'data-active': true }, t('preview.sample.session')),
        h('span', { className: 'dswp-pvNavItem' }, t('preview.sample.workspace')),
        h('span', { className: 'dswp-pvNavItem' }, t('preview.sample.newSession')))),
    h('div', { className: 'dswp-pvMain', style: surfaceStyle('content') },
      h('div', { className: 'dswp-pvHeader', style: surfaceStyle('header') },
        h('span', { className: 'dswp-pvTitle' }, t('preview.sample.session')),
        h('span', { className: 'dswp-pvTabs' },
          h('span', { className: 'dswp-pvTabActive' }, t('preview.sample.chat')),
          h('span', null, t('preview.sample.trajectory')))),
      h('div', { className: 'dswp-pvConversation' },
        h('div', { className: 'dswp-pvAssistant' }, t('preview.sample.assistant')),
        h('div', {
          className: 'dswp-pvBubble',
          style: {
            background: mix(palette.surface, palette.accent, 0.16),
            boxShadow: `inset 0 0 0 1px ${rgba(palette.text, 0.08)}`,
          },
        }, t('preview.sample.user'))),
      h('div', { className: 'dswp-pvComposer', style: surfaceStyle('composer') },
        h('span', { className: 'dswp-pvComposerPlaceholder' }, t('preview.sample.composer')),
        h('span', { className: 'dswp-pvSend' }, '↑')))))
}
