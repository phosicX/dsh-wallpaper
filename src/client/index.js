/**
 * dsh-wallpaper — browser entry.
 *
 * The plugin uses only public Client extension points:
 * - ctx.theme.overrideTokens layers palette and glass variables over the active
 *   official theme without replacing official light/dark/system preferences.
 * - a settings.section page owns the UI;
 * - a shell.overlay entry hosts the always-on stylesheet and slideshow timer;
 * - slices of settings live in localStorage, local image blobs in IndexedDB.
 */

import * as React from 'react'
import { en, NS, zh } from './i18n.js'
import { WallpaperStore } from './store.js'
import { THEME_LAYER_SOURCE, buildThemeOverrides } from './tokens.js'
import { WallpaperHost } from './ui/host.js'
import { WallpaperIcon } from './ui/icon.js'
import { WallpaperPage } from './ui/page.js'

/** Required Client services. */
export const inject = ['slots', 'theme', 'locale']

/**
 * Client plugin body.
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  const store = new WallpaperStore()
  store.setScheme(ctx.theme.getTheme().active.colorScheme)

  ctx.effect(() => () => { store.dispose() }, 'dsh-wallpaper: store')

  ctx.effect(() => {
    const disposers = [
      ctx.locale.register(NS, 'zh', zh),
      ctx.locale.register(NS, 'en', en),
    ]
    return () => {
      for (const dispose of disposers) {
        try { dispose() } catch { /* a repeated disposal is harmless */ }
      }
    }
  }, 'dsh-wallpaper: dictionaries')

  ctx.effect(() => {
    const off = ctx.on('theme/change', (snapshot) => {
      store.setScheme(snapshot.active.colorScheme)
    })
    return () => { off() }
  }, 'dsh-wallpaper: follow official light/dark')

  ctx.effect(() => {
    const owner = typeof window !== 'undefined' ? window : globalThis
    const scheduleFrame = typeof owner.requestAnimationFrame === 'function'
      ? (callback) => owner.requestAnimationFrame(callback)
      : (callback) => setTimeout(callback, 0)
    const cancelFrame = typeof owner.cancelAnimationFrame === 'function'
      ? (handle) => owner.cancelAnimationFrame(handle)
      : (handle) => clearTimeout(handle)
    let scheduled = null
    let lastJson = null
    let lastActive = null
    let lastDisposer = null

    const applyNow = () => {
      const snapshot = store.getSnapshot()
      lastActive = snapshot.wallpaperActive === true
      const tokens = buildThemeOverrides(snapshot)
      const json = JSON.stringify(tokens)
      if (json === lastJson) return
      lastJson = json
      try {
        lastDisposer = ctx.theme.overrideTokens(THEME_LAYER_SOURCE, tokens)
      } catch (error) {
        console.error('[dsh-wallpaper] could not apply theme tokens', error)
      }
    }
    // The stylesheet appears or disappears when wallpaperActive flips, so those
    // two transitions apply before React can toggle the <style> element. Other
    // updates (slider drags, palette edits) coalesce to one application per
    // animation frame; our listener is subscribed before the React subscribers.
    const schedule = () => {
      const active = store.getSnapshot().wallpaperActive === true
      if (active !== lastActive) {
        if (scheduled !== null) {
          cancelFrame(scheduled)
          scheduled = null
        }
        applyNow()
        return
      }
      if (scheduled !== null) return
      scheduled = scheduleFrame(() => {
        scheduled = null
        applyNow()
      })
    }

    applyNow()
    const off = store.subscribe(schedule)
    return () => {
      off()
      if (scheduled !== null) cancelFrame(scheduled)
      if (lastDisposer !== null) {
        try { lastDisposer() } catch (error) { console.error('[dsh-wallpaper] could not remove theme tokens', error) }
      }
    }
  }, 'dsh-wallpaper: palette and glass token layer')

  // The style/timer host must exist before any visible chrome, so it is
  // registered into the frame-wide click-through overlay slot.
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'dsh-wallpaper-host',
    order: -100,
    locale: NS,
  }, (props) => React.createElement(WallpaperHost, { ...props, store })))

  const t = ctx.locale.bind(NS)
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'dsh-wallpaper',
    order: 8,
    label: () => t('section.title'),
    locale: NS,
  }, (props) => React.createElement(WallpaperPage, { ...props, store })))

  // The settings rail draws `settings.section.icon` addressed by section id and
  // falls back to a generic gear for unknown ids. Registering under the same
  // id replaces that gear with the wallpaper glyph.
  ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
    name: 'settings.section.icon',
    id: 'dsh-wallpaper',
    order: 8,
  }, (props) => React.createElement(WallpaperIcon, { size: props?.size ?? 16 })))
}
