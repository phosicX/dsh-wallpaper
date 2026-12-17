/** Always-mounted style host and slideshow timer. Renders no visible chrome. */

import * as React from 'react'
import { APP_CSS, GLASS_CSS } from '../styles.js'
import { isWallpaperActive } from '../tokens.js'
import { h } from './helpers.js'

const { useEffect, useSyncExternalStore } = React

export function WallpaperHost({ store }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
  const active = isWallpaperActive(snapshot)
  const slideshow = snapshot.settings.wallpaper.slideshow
  const count = snapshot.images.length

  useEffect(() => {
    if (!active || !slideshow.enabled || count < 2) return undefined
    const intervalMs = Math.max(5, Math.round(slideshow.intervalSec)) * 1000
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      void store.nextImage()
    }, intervalMs)
    return () => { clearInterval(timer) }
  }, [active, slideshow.enabled, slideshow.intervalSec, count, store])

  /**
   * Publish the conversation header's height so the main content material can
   * start below it. Without the cut-out the header would stack its own tint on
   * top of the content material, and lowering the header opacity would only
   * reveal that material instead of the wallpaper.
   */
  useEffect(() => {
    if (!active) return undefined
    if (typeof document === 'undefined' || typeof ResizeObserver === 'undefined') return undefined
    const root = document.documentElement
    let header = null
    let frame = 0
    const write = () => {
      frame = 0
      if (header === null || !header.isConnected) {
        root.style.removeProperty('--dswp-header-h')
        return
      }
      root.style.setProperty('--dswp-header-h', `${Math.round(header.getBoundingClientRect().height)}px`)
    }
    const schedule = () => {
      if (frame !== 0) return
      frame = window.requestAnimationFrame(write)
    }
    const sizeObserver = new ResizeObserver(schedule)
    const bind = () => {
      const next = document.querySelector('header:has(> [data-conversation-header-leading])')
      if (next === header) {
        schedule()
        return
      }
      if (header !== null) sizeObserver.unobserve(header)
      header = next
      if (header !== null) sizeObserver.observe(header)
      schedule()
    }
    bind()
    // Streaming messages mutate the tree constantly; only re-bind when the
    // measured header has been replaced or removed.
    const mutations = new MutationObserver(() => {
      if (header !== null && header.isConnected) return
      bind()
    })
    mutations.observe(document.body, { childList: true, subtree: true })
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame)
      mutations.disconnect()
      sizeObserver.disconnect()
      root.style.removeProperty('--dswp-header-h')
    }
  }, [active])

  return h(React.Fragment, null,
    h('style', { 'data-dsh-wallpaper': 'page' }, APP_CSS),
    active ? h('style', { 'data-dsh-wallpaper': 'glass' }, GLASS_CSS) : null)
}
