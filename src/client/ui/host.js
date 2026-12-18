/** Always-mounted style host and slideshow timer. Renders no visible chrome. */

import * as React from 'react'
import { APP_CSS, GLASS_CSS } from '../styles.js'
import { isWallpaperActive } from '../tokens.js'
import { h } from './helpers.js'

const { useEffect, useSyncExternalStore } = React
const { useRef } = React

export function WallpaperHost({ store }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
  const active = isWallpaperActive(snapshot)
  const slideshow = snapshot.settings.wallpaper.slideshow
  const count = snapshot.images.length
  const activeId = snapshot.settings.wallpaper.activeId
  const image = snapshot.activeImage
  const imageId = image?.id ?? null
  const imageMedia = image?.media ?? null
  const poster = image?.thumbSrc ?? null
  const videoSrc = snapshot.activeVideoSrc
  const playbackRate = snapshot.settings.wallpaper.video.playbackRate
  const transitionRef = useRef(900)
  const rateRef = useRef(playbackRate)
  const layersRef = useRef([])
  transitionRef.current = slideshow.transitionMs
  rateRef.current = playbackRate

  const removeLayer = (layer) => {
    if (layer.timer) clearTimeout(layer.timer)
    layer.timer = 0
    try { layer.el.pause() } catch { /* the element may already be detached */ }
    layer.el.removeAttribute('src')
    try { layer.el.load() } catch { /* the element may already be closed */ }
    if (layer.el.isConnected) layer.el.remove()
    const index = layersRef.current.indexOf(layer)
    if (index >= 0) layersRef.current.splice(index, 1)
  }

  const playLayer = (layer) => {
    try {
      const result = layer.el.play()
      if (result && typeof result.catch === 'function') result.catch(() => {})
    } catch { /* autoplay can reject; a later gesture retries */ }
  }

  // Videos live as fixed, pointer-transparent children of <body>: above the
  // CSS image layers (-3) and panel materials (-1), at -2. Two layers overlap
  // while crossfading; old elements are paused immediately, fade out, and are
  // then removed.
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return undefined
    const layers = layersRef.current
    if (!active) {
      for (const layer of [...layers]) removeLayer(layer)
      return undefined
    }
    for (const layer of layers) {
      layer.current = false
      try { layer.el.pause() } catch { /* ignore */ }
      layer.el.style.opacity = '0'
      if (layer.timer) clearTimeout(layer.timer)
      layer.timer = setTimeout(() => { removeLayer(layer) }, transitionRef.current + 150)
    }
    if (imageMedia !== 'video' || typeof videoSrc !== 'string' || videoSrc === '') return undefined
    const video = document.createElement('video')
    video.className = 'dswp-videoLayer'
    video.muted = true
    video.defaultMuted = true
    video.loop = true
    video.playsInline = true
    video.preload = 'auto'
    video.controls = false
    video.disablePictureInPicture = true
    video.disableRemotePlayback = true
    video.tabIndex = -1
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('aria-hidden', 'true')
    if (poster) video.poster = poster
    video.style.opacity = '0'
    video.src = videoSrc
    video.playbackRate = rateRef.current
    video.defaultPlaybackRate = rateRef.current
    video.addEventListener('loadedmetadata', () => {
      video.playbackRate = rateRef.current
    }, { once: true })
    const layer = { el: video, current: true, timer: 0 }
    layers.push(layer)
    document.body.appendChild(video)
    playLayer(layer)
    const reveal = () => {
      if (layer.current && layersRef.current.includes(layer)) video.style.opacity = '1'
    }
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(reveal)
    else reveal()
    return undefined
  }, [active, imageId, imageMedia, videoSrc, poster])

  // A blocked autoplay is retried on the next user gesture; background videos
  // stay muted and never consume keyboard focus.
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const resume = () => {
      for (const layer of layersRef.current) {
        if (layer.current) playLayer(layer)
      }
    }
    document.addEventListener('pointerdown', resume, { capture: true, passive: true })
    document.addEventListener('keydown', resume, { capture: true })
    return () => {
      document.removeEventListener('pointerdown', resume, { capture: true })
      document.removeEventListener('keydown', resume, { capture: true })
    }
  }, [])

  useEffect(() => {
    for (const layer of layersRef.current) {
      layer.el.playbackRate = playbackRate
      layer.el.defaultPlaybackRate = playbackRate
    }
  }, [playbackRate])

  // Hidden windows are not visible anyway; pausing their video stops decoding
  // and lets the machine rest while DSH is in the background.
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        for (const layer of layersRef.current) {
          try { layer.el.pause() } catch { /* ignore */ }
        }
      } else {
        for (const layer of layersRef.current) {
          if (layer.current) playLayer(layer)
        }
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { document.removeEventListener('visibilitychange', onVisibility) }
  }, [])

  // Removing the host (plugin unsubscribe/disable) must never leave a video
  // element behind on <body>.
  useEffect(() => () => {
    for (const layer of [...layersRef.current]) removeLayer(layer)
  }, [])

  useEffect(() => {
    if (!active || !slideshow.enabled || count < 2) return undefined
    const intervalMs = Math.max(5, Math.round(slideshow.intervalSec)) * 1000
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      void store.nextImage()
    }, intervalMs)
    return () => { clearInterval(timer) }
  }, [active, slideshow.enabled, slideshow.intervalSec, count, store, activeId])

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
