/**
 * Browser-owned state for dsh-wallpaper.
 *
 * Settings live in localStorage. Image files live in IndexedDB as blobs and
 * are exposed to React through short-lived object URLs; URL wallpapers are
 * stored by reference. The store is the single source of truth for both the
 * settings page and the always-mounted style/slideshow host.
 */

import {
  COMPONENT_EFFECT_MODES,
  COMPONENT_IDS,
  CUSTOM_PRESET_ID,
  EFFECT_MODES,
  EFFECT_RANGES,
  OFFICIAL_PRESET_ID,
  PALETTE_FIELDS,
  PARAM_KEYS,
  PRESET_IDS,
  clamp,
  clonePalettes,
  defaultCustomPalettes,
  defaultEffectFor,
  isHexColor,
  normalizeEffect,
  normalizeHex,
  resolveEffect,
  resolvePalette,
  sanitizePalette,
} from './palettes.js'
import { deleteRecord, getRecord, listRecords, putRecord } from './db.js'
import {
  MAX_VIDEO_BYTES,
  hasMatchingOptimizedCopy,
  inspectVideo,
  looksLikeVideoFile,
  looksLikeVideoName,
  preloadVideo,
  resolveVideoSrc,
  transcodeVideo,
  videoOptimizationApplies,
  videoQualityKey,
} from './video.js'

export const STORAGE_KEY = 'dsh-wallpaper.settings.v1'
export const MAX_IMAGES = 120
export const MAX_FILE_BYTES = 25 * 1024 * 1024
export const MAX_URL_LENGTH = 4096
/** Playback-rate and optimization limits for video wallpapers. */
export const VIDEO_RATE_RANGE = Object.freeze({ min: 0.25, max: 3, step: 0.05 })
export const VIDEO_RESOLUTIONS = Object.freeze([1080, 720, 480])
export const VIDEO_FPS_LIMITS = Object.freeze([30, 24, 15])
export { MAX_VIDEO_BYTES }
export const SLIDESHOW_INTERVALS = Object.freeze([10, 30, 60, 300, 900, 1800, 3600])
export const TRANSITION_RANGE = Object.freeze({ min: 200, max: 2000, step: 100 })
export const BRIGHTNESS_RANGE = Object.freeze({ min: 0.6, max: 1.3, step: 0.05 })
export const FIT_VALUES = Object.freeze(['cover', 'contain', 'tile'])
/** Horizontal navigation of the settings page. */
export const UI_TABS = Object.freeze(['theme', 'wallpaper', 'effect', 'advanced'])
/** Longest side of a generated gallery thumbnail, in device-independent pixels. */
export const THUMB_MAX_SIDE = 480
export const THUMB_QUALITY = 0.72
/** How many gallery thumbnails the page renders at once before the user asks for more. */
export const GALLERY_PAGE_SIZE = 24

const IMAGE_EXTENSION = /\.(avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i
const EMPTY_LAYERS = Object.freeze({
  a: Object.freeze({ url: null, opacity: 0 }),
  b: Object.freeze({ url: null, opacity: 0 }),
})

function freshLayers() {
  return { a: { url: null, opacity: 0 }, b: { url: null, opacity: 0 } }
}

export function defaultSettings() {
  return {
    version: 1,
    theme: {
      presetId: OFFICIAL_PRESET_ID,
      custom: defaultCustomPalettes(),
    },
    wallpaper: {
      enabled: true,
      activeId: null,
      fit: 'cover',
      brightness: 1,
      video: { playbackRate: 1, maxResolution: 0, maxFps: 0 },
      slideshow: { enabled: false, intervalSec: 30, shuffle: true, transitionMs: 900 },
    },
    effect: defaultEffectFor('frosted'),
    components: {},
    ui: { tab: 'theme' },
  }
}

function nearestInterval(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 30
  return SLIDESHOW_INTERVALS.reduce((best, candidate) =>
    Math.abs(candidate - number) < Math.abs(best - number) ? candidate : best)
}

function booleanOr(value, fallback) {
  return typeof value === 'boolean' ? value : fallback
}

function cleanPlaybackRate(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 1
  const clamped = clamp(number, VIDEO_RATE_RANGE.min, VIDEO_RATE_RANGE.max)
  const stepped = Math.round(clamped / VIDEO_RATE_RANGE.step) * VIDEO_RATE_RANGE.step
  return Math.round(stepped * 100) / 100
}

/** Defensive normalisation for localStorage values written by older builds or hand edits. */
export function normalizeSettings(raw) {
  const base = defaultSettings()
  const source = raw && typeof raw === 'object' ? raw : {}
  const theme = source.theme && typeof source.theme === 'object' ? source.theme : {}
  const presetId = theme.presetId === CUSTOM_PRESET_ID || PRESET_IDS.includes(theme.presetId)
    ? theme.presetId
    : OFFICIAL_PRESET_ID
  const wallpaper = source.wallpaper && typeof source.wallpaper === 'object' ? source.wallpaper : {}
  const slideshow = wallpaper.slideshow && typeof wallpaper.slideshow === 'object' ? wallpaper.slideshow : {}
  const video = wallpaper.video && typeof wallpaper.video === 'object' ? wallpaper.video : {}
  const videoResolution = Number(video.maxResolution)
  const videoFps = Number(video.maxFps)
  const effect = source.effect && typeof source.effect === 'object' ? source.effect : {}
  const components = {}
  if (source.components && typeof source.components === 'object') {
    for (const id of COMPONENT_IDS) {
      const override = source.components[id]
      if (override && typeof override === 'object' && COMPONENT_EFFECT_MODES.includes(override.mode)) {
        components[id] = normalizeEffect(override, override.mode, true)
      }
    }
  }
  const brightness = Number(wallpaper.brightness)
  return {
    version: 1,
    theme: {
      presetId,
      custom: {
        light: { ...sanitizePalette(theme.custom?.light, base.theme.custom.light) },
        dark: { ...sanitizePalette(theme.custom?.dark, base.theme.custom.dark) },
      },
    },
    wallpaper: {
      enabled: booleanOr(wallpaper.enabled, base.wallpaper.enabled),
      activeId: typeof wallpaper.activeId === 'string' && wallpaper.activeId !== '' ? wallpaper.activeId : null,
      fit: FIT_VALUES.includes(wallpaper.fit) ? wallpaper.fit : base.wallpaper.fit,
      brightness: Number.isFinite(brightness)
        ? clamp(brightness, BRIGHTNESS_RANGE.min, BRIGHTNESS_RANGE.max)
        : base.wallpaper.brightness,
      video: {
        playbackRate: cleanPlaybackRate(video.playbackRate),
        maxResolution: VIDEO_RESOLUTIONS.includes(videoResolution) ? videoResolution : 0,
        maxFps: VIDEO_FPS_LIMITS.includes(videoFps) ? videoFps : 0,
      },
      slideshow: {
        enabled: booleanOr(slideshow.enabled, false),
        intervalSec: nearestInterval(slideshow.intervalSec),
        shuffle: booleanOr(slideshow.shuffle, true),
        transitionMs: Number.isFinite(Number(slideshow.transitionMs))
          ? Math.round(clamp(Number(slideshow.transitionMs), TRANSITION_RANGE.min, TRANSITION_RANGE.max))
          : 900,
      },
    },
    effect: normalizeEffect(effect, 'frosted', false),
    components,
    ui: {
      tab: UI_TABS.includes(source.ui?.tab) ? source.ui.tab : 'theme',
    },
  }
}

function newId() {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  } catch { /* fall through to the timestamp fallback */ }
  return `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

function mediaKindOf(file) {
  const type = typeof file?.type === 'string' ? file.type : ''
  const name = typeof file?.name === 'string' ? file.name : ''
  if (type.startsWith('video/') || (!type.startsWith('image/') && looksLikeVideoFile(file))) return 'video'
  if (type.startsWith('image/') || IMAGE_EXTENSION.test(name)) return 'image'
  return null
}

function cleanName(path, fallback = 'wallpaper') {
  const raw = String(path ?? '').split(/[?#]/)[0]
  const tail = raw.split(/[\\/]/).filter(Boolean).pop() || raw
  let decoded = tail
  try { decoded = decodeURIComponent(tail) } catch { /* keep the raw segment */ }
  return (decoded || fallback).slice(0, 120)
}

function probeImage(src) {
  return new Promise((resolve, reject) => {
    if (typeof Image === 'undefined') {
      resolve({ width: 0, height: 0, image: null })
      return
    }
    const image = new Image()
    image.decoding = 'async'
    let settled = false
    const timer = setTimeout(() => { finish(new Error('Image load timed out')) }, 12000)
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      image.onload = null
      image.onerror = null
      if (error) reject(error)
      // The decoded element is reused for the thumbnail so an imported photo is
      // decoded once, not twice.
      else resolve({ width: image.naturalWidth || 0, height: image.naturalHeight || 0, image })
    }
    image.onload = () => { finish() }
    image.onerror = () => { finish(new Error('Image could not be decoded')) }
    image.src = src
  })
}

function optimizedMeta(record) {
  const optimized = record.optimized
  if (!optimized || typeof optimized !== 'object' || optimized.blob == null) return null
  return {
    width: Number(optimized.width) || 0,
    height: Number(optimized.height) || 0,
    maxResolution: Number(optimized.maxResolution) || 0,
    maxFps: Number(optimized.maxFps) || 0,
    mimeType: typeof optimized.mimeType === 'string' ? optimized.mimeType : '',
  }
}

function metaFromRecord(record, src, thumbSrc, optimizedSrc = null) {
  const media = record.media === 'video' ? 'video' : 'image'
  return {
    id: record.id,
    name: record.name,
    path: record.path ?? record.name,
    kind: record.kind === 'url' ? 'url' : record.kind === 'folder' ? 'folder' : 'file',
    media,
    size: Number(record.size) || 0,
    width: Number(record.width) || 0,
    height: Number(record.height) || 0,
    duration: Number(record.duration) || 0,
    addedAt: Number(record.addedAt) || 0,
    src,
    thumbSrc: thumbSrc ?? (media === 'image' ? src : null),
    optimizedSrc: media === 'video' && optimizedSrc !== null ? optimizedSrc : null,
    optimized: media === 'video' ? optimizedMeta(record) : null,
  }
}

function loadImageElement(src) {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(null)
      return
    }
    const image = new Image()
    let settled = false
    const timer = setTimeout(() => { finish(null) }, 12000)
    const finish = (value) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      image.onload = null
      image.onerror = null
      resolve(value)
    }
    image.onload = () => { finish(image) }
    image.onerror = () => { finish(null) }
    image.decoding = 'async'
    image.src = src
  })
}

/**
 * Downscale a decoded wallpaper into a small JPEG thumbnail for the gallery.
 * The settings page paints dozens of cards at once; decoding full-resolution
 * photos there is what makes scrolling stutter. The wallpaper itself keeps
 * using the original blob.
 * @returns {Promise<Blob|null>} thumbnail blob, or null to reuse the original.
 */
async function createThumbnail(src, width, height, decoded = null) {
  if (typeof document === 'undefined' || typeof createImageBitmap === 'undefined') return null
  const longest = Math.max(Number(width) || 0, Number(height) || 0)
  if (longest > 0 && longest <= THUMB_MAX_SIDE) return null
  try {
    const image = decoded ?? await loadImageElement(src)
    if (image === null) return null
    const naturalWidth = image.naturalWidth || width || THUMB_MAX_SIDE
    const naturalHeight = image.naturalHeight || height || THUMB_MAX_SIDE
    const scale = Math.min(1, THUMB_MAX_SIDE / Math.max(naturalWidth, naturalHeight))
    const targetWidth = Math.max(1, Math.round(naturalWidth * scale))
    const targetHeight = Math.max(1, Math.round(naturalHeight * scale))
    const canvas = document.createElement('canvas')
    canvas.width = targetWidth
    canvas.height = targetHeight
    const context = canvas.getContext('2d')
    if (context === null) return null
    // JPEG has no alpha: paint a light backdrop so transparent PNGs do not
    // turn black in the gallery.
    context.fillStyle = '#ffffff'
    context.fillRect(0, 0, targetWidth, targetHeight)
    context.drawImage(image, 0, 0, targetWidth, targetHeight)
    const blob = await new Promise((resolve) => {
      try {
        canvas.toBlob((value) => { resolve(value) }, 'image/jpeg', THUMB_QUALITY)
      } catch {
        resolve(null)
      }
    })
    return blob instanceof Blob && blob.size > 0 ? blob : null
  } catch (error) {
    console.warn('[dsh-wallpaper] could not build a thumbnail; using the original image', error)
    return null
  }
}

/**
 * Read a video URL's metadata and try to capture a poster frame. The poster
 * needs CORS permission because it is drawn to a canvas; failing to obtain it
 * must not reject a URL that can still play as a video.
 */
async function probeVideoUrl(raw) {
  const info = await inspectVideo(raw, { thumbnail: false })
  let thumb = null
  try {
    const preview = await inspectVideo(raw, {
      thumbnail: true,
      crossOrigin: true,
      timeoutMs: 5000,
    })
    thumb = preview.thumb
  } catch {
    thumb = null
  }
  return { ...info, thumb }
}

export class WallpaperStore {
  constructor(storage = null) {
    if (storage === null && typeof window !== 'undefined') {
      try { this.storage = window.localStorage } catch { this.storage = null }
    } else {
      this.storage = storage
    }
    this.listeners = new Set()
    this.objectUrls = new Map()
    this.revokeTimers = new Set()
    this.pendingRevokes = new Set()
    this.preloads = new Map()
    this.disposed = false
    this.overlayVisible = false
    this.cancelRequested = false
    this.selectionEpoch = 0
    // Video optimization is started from a microtask after a state change so a
    // state publish never re-enters itself synchronously.
    this.activeTranscode = null
    this.optimizeScheduled = false
    this.optimizeForced = false
    this.optimizeSuppressed = new Set()
    this.snapshot = {
      settings: this.readSettings(),
      images: [],
      imagesReady: false,
      scheme: 'light',
      layers: freshLayers(),
      activeImage: null,
      activeVideoSrc: null,
      wallpaperActive: false,
      importing: null,
      transcode: null,
      notice: null,
      advancing: false,
    }
    void this.loadImages()
  }

  getSnapshot = () => this.snapshot

  subscribe = (listener) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  setScheme = (scheme) => {
    const next = scheme === 'dark' ? 'dark' : 'light'
    if (this.snapshot.scheme === next) return
    this.publish({ scheme: next })
  }

  dismissNotice = () => {
    if (this.snapshot.notice !== null) this.publish({ notice: null })
  }

  /** Switch the settings page's horizontal navigation tab. */
  setTab = (tab) => {
    if (!UI_TABS.includes(tab)) return
    if (this.snapshot.settings.ui.tab === tab) return
    this.updateSettings((settings) => ({ ...settings, ui: { ...settings.ui, tab } }))
  }

  dispose() {
    this.disposed = true
    this.listeners.clear()
    if (this.activeTranscode !== null) {
      const state = this.activeTranscode
      this.activeTranscode = null
      try { state.controller.abort() } catch { /* the encoder is already stopping */ }
    }
    for (const timer of this.revokeTimers) clearTimeout(timer)
    this.revokeTimers.clear()
    for (const entry of this.objectUrls.values()) {
      this.revokeEntry(entry)
    }
    this.objectUrls.clear()
    for (const url of this.pendingRevokes) URL.revokeObjectURL(url)
    this.pendingRevokes.clear()
    this.preloads.clear()
    this.cancelRequested = true
  }

  revokeEntry(entry) {
    const urls = new Set([entry.src, entry.thumbSrc, entry.optimizedSrc])
    for (const url of urls) {
      if (typeof url === 'string' && url.startsWith('blob:')) {
        try { URL.revokeObjectURL(url) } catch { /* already revoked */ }
      }
    }
  }

  /** Revoke one object URL after a transition without disturbing newer URLs. */
  revokeObjectUrlLater(url, delayMs = 1500) {
    if (typeof url !== 'string' || !url.startsWith('blob:')) return
    this.pendingRevokes.add(url)
    const timer = setTimeout(() => {
      this.revokeTimers.delete(timer)
      this.pendingRevokes.delete(url)
      try { URL.revokeObjectURL(url) } catch { /* already revoked */ }
    }, delayMs)
    this.revokeTimers.add(timer)
  }

  readSettings() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY)
      if (raw == null) return defaultSettings()
      return normalizeSettings(JSON.parse(raw))
    } catch (error) {
      console.warn('[dsh-wallpaper] could not read saved settings; using defaults', error)
      return defaultSettings()
    }
  }

  persistSettings(settings) {
    try {
      this.storage?.setItem(STORAGE_KEY, JSON.stringify(settings))
      return true
    } catch (error) {
      console.error('[dsh-wallpaper] could not save settings', error)
      return false
    }
  }

  publish(patch) {
    if (this.disposed) return
    const next = { ...this.snapshot, ...patch }
    const previous = this.snapshot.settings.wallpaper
    const current = next.settings.wallpaper
    if (current.activeId !== previous.activeId
      || current.enabled !== previous.enabled
      || current.slideshow.enabled !== previous.slideshow.enabled) {
      // Invalidates any preload-driven switch that started before this change.
      this.selectionEpoch += 1
    }
    const activeImage = next.images.find((image) => image.id === next.settings.wallpaper.activeId) ?? null
    next.activeImage = activeImage
    next.wallpaperActive = next.settings.wallpaper.enabled && activeImage !== null
    next.activeVideoSrc = resolveVideoSrc(activeImage, next.settings.wallpaper.video)
    this.snapshot = next
    for (const listener of [...this.listeners]) {
      try { listener() } catch (error) { console.error('[dsh-wallpaper] subscriber failed', error) }
    }
    this.queueOptimize()
  }

  nextLayers(settings, images) {
    const active = settings.wallpaper.enabled
      ? images.find((image) => image.id === settings.wallpaper.activeId) ?? null
      : null
    // A video is painted by its own DOM layer; the CSS layer keeps its poster
    // as the opaque base so switching between images and videos can crossfade
    // without exposing the page background.
    const target = active?.media === 'video'
      ? (active.thumbSrc ?? null)
      : (active?.src ?? null)
    const current = this.snapshot.layers ?? EMPTY_LAYERS
    if (target === null) {
      this.overlayVisible = false
      return freshLayers()
    }
    // The crossfade keeps an opaque base layer at all times: either the
    // overlay fades in over the base, or it fades out to reveal the base
    // already showing the next image. This avoids the translucent midpoint
    // two independent opacity fades would produce. Layer B is always painted
    // above layer A.
    if (this.overlayVisible) {
      if (current.b?.url === target) return current
      this.overlayVisible = false
      return {
        a: { url: target, opacity: 1 },
        b: { url: current.b?.url ?? current.a?.url ?? target, opacity: 0 },
      }
    }
    if (current.a?.url === target) return current
    if (!current.a?.url) {
      return { a: { url: target, opacity: 1 }, b: { url: current.b?.url ?? null, opacity: 0 } }
    }
    this.overlayVisible = true
    return { a: current.a, b: { url: target, opacity: 1 } }
  }

  /** Warm the browser cache so a slideshow switch never starts on an undecoded image. */
  preloadImage(src) {
    if (typeof Image === 'undefined' || typeof src !== 'string' || src === '') return Promise.resolve()
    const cached = this.preloads.get(src)
    if (cached !== undefined) return cached
    const task = new Promise((resolve) => {
      const image = new Image()
      let settled = false
      const finish = () => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        image.onload = null
        image.onerror = null
        resolve()
      }
      const timer = setTimeout(finish, 10000)
      image.onload = finish
      image.onerror = finish
      image.decoding = 'async'
      image.src = src
    })
    this.preloads.set(src, task)
    return task
  }

  cancelImport = () => {
    this.cancelRequested = true
  }

  /**
   * Queue the video-optimization check for after the current state publish.
   * The preview and video layer see the new settings first; encoding only
   * starts when the active wallpaper is a local video and the requested
   * quality is lower than "original".
   */
  queueOptimize(force = false) {
    if (this.disposed) return
    if (force) this.optimizeForced = true
    if (this.optimizeScheduled) return
    this.optimizeScheduled = true
    const run = () => {
      this.optimizeScheduled = false
      if (this.disposed) return
      const forced = this.optimizeForced
      this.optimizeForced = false
      this.maybeOptimize(forced)
    }
    if (typeof queueMicrotask === 'function') queueMicrotask(run)
    else Promise.resolve().then(run)
  }

  maybeOptimize(force = false) {
    const state = this.snapshot
    const image = state.activeImage
    const video = state.settings.wallpaper.video
    const wanted = image !== null && videoOptimizationApplies(image, video)
    const active = this.activeTranscode
    if (!wanted || hasMatchingOptimizedCopy(image, video)) {
      if (active !== null) this.cancelActiveTranscode(false)
      return
    }
    const quality = videoQualityKey(video)
    if (active !== null) {
      if (active.imageId === image.id && active.key === quality) return
      this.cancelActiveTranscode(false)
    }
    const suppressionKey = `${image.id}|${quality}`
    if (!force && this.optimizeSuppressed.has(suppressionKey)) return
    this.startOptimize(image, video)
  }

  startOptimize(image, video) {
    const quality = videoQualityKey(video)
    const suppressionKey = `${image.id}|${quality}`
    this.optimizeSuppressed.delete(suppressionKey)
    let controller
    try {
      controller = new AbortController()
    } catch {
      controller = { signal: undefined, abort() {} }
    }
    const state = {
      imageId: image.id,
      key: quality,
      controller,
      lastPublish: 0,
    }
    this.activeTranscode = state
    this.publish({ transcode: { imageId: image.id, key: quality, progress: 0 } })
    void this.runOptimize(image, video, state)
  }

  async runOptimize(image, video, state) {
    const total = Number(image.duration) || 0
    try {
      const result = await transcodeVideo({
        src: image.src,
        width: image.width,
        height: image.height,
        duration: total,
        maxResolution: Number(video.maxResolution) || 0,
        maxFps: Number(video.maxFps) || 0,
        signal: state.controller.signal,
        onProgress: (mediaTime, duration) => {
          if (this.disposed || this.activeTranscode !== state) return
          const length = Number(duration) || total
          const progress = length > 0 ? Math.min(1, Math.max(0, mediaTime / length)) : 0
          const now = Date.now()
          if (progress >= 1 || now - state.lastPublish >= 150) {
            state.lastPublish = now
            this.publish({
              transcode: { imageId: state.imageId, key: state.key, progress },
            })
          }
        },
      })
      if (this.disposed || this.activeTranscode !== state) return
      if (!this.snapshot.images.some((item) => item.id === image.id)) return
      const record = await getRecord(image.id)
      if (this.disposed || this.activeTranscode !== state) return
      if (!record || record.media !== 'video' || record.kind === 'url' || record.blob == null) {
        throw new Error('The video record changed during conversion')
      }
      const optimized = {
        blob: result.blob,
        width: result.width,
        height: result.height,
        duration: result.duration,
        maxResolution: Number(video.maxResolution) || 0,
        maxFps: result.maxFps,
        mimeType: result.mimeType,
        size: result.blob.size,
        addedAt: Date.now(),
      }
      const nextRecord = { ...record, optimized }
      await putRecord(nextRecord)
      if (this.disposed || this.activeTranscode !== state) return
      if (!this.snapshot.images.some((item) => item.id === image.id)) {
        // The wallpaper was removed while the optimized blob was being saved;
        // make sure that save cannot resurrect it on the next page load.
        try { await deleteRecord(image.id) } catch { /* best effort */ }
        return
      }
      const optimizedSrc = URL.createObjectURL(result.blob)
      const entry = this.objectUrls.get(image.id)
      const oldOptimized = entry?.optimizedSrc ?? null
      if (entry === undefined) {
        this.objectUrls.set(image.id, { src: image.src, thumbSrc: image.thumbSrc, optimizedSrc })
      } else {
        entry.optimizedSrc = optimizedSrc
      }
      const images = this.snapshot.images.map((item) => (
        item.id === image.id
          ? metaFromRecord(nextRecord, item.src, item.thumbSrc, optimizedSrc)
          : item
      ))
      this.activeTranscode = null
      this.publish({ transcode: null, images })
      if (oldOptimized !== null && oldOptimized !== optimizedSrc) {
        this.revokeObjectUrlLater(
          oldOptimized,
          Math.max(1500, this.snapshot.settings.wallpaper.slideshow.transitionMs + 500),
        )
      }
    } catch (error) {
      if (this.disposed || this.activeTranscode !== state) return
      this.activeTranscode = null
      this.optimizeSuppressed.add(`${state.imageId}|${state.key}`)
      console.warn('[dsh-wallpaper] could not build an optimized video', error)
      this.publish({
        transcode: null,
        notice: { code: 'optimizeFailed', tone: 'error' },
      })
    }
  }

  cancelActiveTranscode(user = false) {
    const state = this.activeTranscode
    if (state === null) return
    this.activeTranscode = null
    try { state.controller.abort() } catch { /* the encoder is already stopping */ }
    if (user) this.optimizeSuppressed.add(`${state.imageId}|${state.key}`)
    if (!this.disposed) {
      this.publish({
        transcode: null,
        ...(user ? { notice: { code: 'optimizeCancelled', tone: 'info' } } : {}),
      })
    }
  }

  cancelTranscode = () => {
    this.cancelActiveTranscode(true)
  }

  optimizeActiveVideo = () => {
    if (this.disposed) return
    this.queueOptimize(true)
  }

  commitSettings(nextSettings, extra = {}) {
    const settings = normalizeSettings(nextSettings)
    let notice = extra.notice
    const { notice: _ignored, ...rest } = extra
    if (!this.persistSettings(settings)) notice = { code: 'saveFailed', tone: 'error' }
    const layers = this.nextLayers(settings, this.snapshot.images)
    const patch = { ...rest, settings, layers }
    if (notice !== undefined) patch.notice = notice
    this.publish(patch)
  }

  updateSettings(mutator) {
    const current = normalizeSettings(this.snapshot.settings)
    this.commitSettings(mutator(current))
  }

  reconcileForImages(settings, images) {
    let next = settings
    let changed = false
    const activeId = next.wallpaper.activeId
    const ids = new Set(images.map((image) => image.id))
    if (images.length === 0) {
      if (activeId !== null) {
        next = { ...next, wallpaper: { ...next.wallpaper, activeId: null } }
        changed = true
      }
    } else if (activeId === null || !ids.has(activeId)) {
      next = { ...next, wallpaper: { ...next.wallpaper, activeId: images[0].id } }
      changed = true
    }
    if (images.length < 2 && next.wallpaper.slideshow.enabled) {
      next = { ...next, wallpaper: { ...next.wallpaper, slideshow: { ...next.wallpaper.slideshow, enabled: false } } }
      changed = true
    }
    return { settings: next, changed }
  }

  setImages(images, extra = {}, providedSettings = null) {
    const base = providedSettings ?? this.snapshot.settings
    const reconciled = this.reconcileForImages(normalizeSettings(base), images)
    let settings = reconciled.settings
    let notice = extra.notice
    const { notice: _ignored, ...rest } = extra
    if (reconciled.changed || providedSettings !== null) {
      if (!this.persistSettings(settings)) notice = { code: 'saveFailed', tone: 'error' }
    }
    const layers = this.nextLayers(settings, images)
    const patch = { ...rest, settings, images, layers }
    if (notice !== undefined) patch.notice = notice
    this.publish(patch)
  }

  async loadImages() {
    try {
      const records = await listRecords()
      if (this.disposed) return
      const usable = records
        .filter((record) => record && typeof record.id === 'string'
          && (record.kind === 'url' ? typeof record.url === 'string' : record.blob != null))
        .sort((left, right) => (Number(left.addedAt) || 0) - (Number(right.addedAt) || 0))
      const images = []
      for (const record of usable) {
        try {
          const media = record.media === 'video' ? 'video' : 'image'
          let thumbSrc = null
          if (record.thumb != null) {
            try { thumbSrc = URL.createObjectURL(record.thumb) } catch { thumbSrc = null }
          }
          if (record.kind === 'url') {
            if (thumbSrc !== null) {
              this.objectUrls.set(record.id, { src: null, thumbSrc, optimizedSrc: null })
            }
            images.push(metaFromRecord(record, record.url, thumbSrc, null))
            continue
          }
          const src = URL.createObjectURL(record.blob)
          let optimizedSrc = null
          if (media === 'video' && record.optimized?.blob != null) {
            try { optimizedSrc = URL.createObjectURL(record.optimized.blob) } catch { optimizedSrc = null }
          }
          // Legacy image records without a thumbnail fall back to the original.
          // Videos never use the video blob as an <img> source.
          const displayThumb = thumbSrc ?? (media === 'image' ? src : null)
          this.objectUrls.set(record.id, { src, thumbSrc: displayThumb, optimizedSrc })
          images.push(metaFromRecord(record, src, displayThumb, optimizedSrc))
        } catch (error) {
          console.warn('[dsh-wallpaper] skipped an unreadable wallpaper record', error)
        }
      }
      this.setImages(images, { imagesReady: true })
    } catch (error) {
      console.error('[dsh-wallpaper] could not load the wallpaper library', error)
      this.publish({ imagesReady: true, notice: { code: 'loadFailed', tone: 'error' } })
    }
  }

  revokeLater(id, delayMs = 1500) {
    const entry = this.objectUrls.get(id)
    if (entry === undefined) return
    const timer = setTimeout(() => {
      this.revokeTimers.delete(timer)
      if (this.objectUrls.get(id) === entry) {
        this.revokeEntry(entry)
        this.objectUrls.delete(id)
      }
    }, delayMs)
    this.revokeTimers.add(timer)
  }

  updateImportProgress(done, total, mode) {
    this.publish({ importing: { done, total, mode } })
  }

  async addFiles(fileList, kind = 'file') {
    if (this.disposed || this.snapshot.importing !== null) return
    const all = Array.from(fileList ?? [])
    const mediaFiles = []
    for (const file of all) {
      const media = mediaKindOf(file)
      if (media !== null) mediaFiles.push({ file, media })
    }
    if (mediaFiles.length === 0) {
      this.publish({ notice: { code: 'noImagesFound', tone: 'info' } })
      return
    }
    const remaining = Math.max(0, MAX_IMAGES - this.snapshot.images.length)
    if (remaining <= 0) {
      this.publish({ notice: { code: 'limitReached', tone: 'info', params: { max: MAX_IMAGES } } })
      return
    }
    const candidates = mediaFiles.slice(0, remaining)
    const overflow = mediaFiles.length - candidates.length
    let skipped = overflow
    let failed = 0
    let added = 0
    const existingKeys = new Set(
      this.snapshot.images
        .filter((image) => image.kind !== 'url')
        .map((image) => `${image.media ?? 'image'}|${image.name}|${image.size}`),
    )
    const addedImages = []
    const total = candidates.length
    this.cancelRequested = false
    this.publish({ importing: { done: 0, total, mode: 'files' }, notice: null })

    for (let index = 0; index < candidates.length; index += 1) {
      if (this.disposed) return
      if (this.cancelRequested) break
      const { file, media } = candidates[index]
      const key = `${media}|${file.name}|${file.size}`
      if (existingKeys.has(key)) {
        skipped += 1
        this.updateImportProgress(index + 1, total, 'files')
        continue
      }
      if (file.size > (media === 'video' ? MAX_VIDEO_BYTES : MAX_FILE_BYTES)) {
        skipped += 1
        this.updateImportProgress(index + 1, total, 'files')
        continue
      }
      let src = null
      try {
        src = URL.createObjectURL(file)
        let info
        let thumb = null
        if (media === 'video') {
          info = await inspectVideo(src, { thumbnail: true, resolveDuration: true })
          thumb = info.thumb
        } else {
          info = await probeImage(src)
          // Downscale before persisting so the gallery never decodes the full
          // photo; the wallpaper keeps the original blob for full quality.
          thumb = await createThumbnail(src, info.width, info.height, info.image)
        }
        if (this.disposed) {
          URL.revokeObjectURL(src)
          return
        }
        if (this.cancelRequested) {
          URL.revokeObjectURL(src)
          break
        }
        const path = kind === 'folder' ? (file.webkitRelativePath || file.name) : file.name
        const record = {
          id: newId(),
          name: cleanName(path, media),
          path,
          kind: kind === 'folder' ? 'folder' : 'file',
          media,
          size: file.size,
          type: file.type || '',
          width: info.width,
          height: info.height,
          duration: media === 'video' ? (Number(info.duration) || 0) : 0,
          addedAt: Date.now(),
          ...(thumb === null ? {} : { thumb }),
          blob: file,
        }
        await putRecord(record)
        if (this.disposed) {
          URL.revokeObjectURL(src)
          return
        }
        const storedThumbSrc = thumb === null ? null : URL.createObjectURL(thumb)
        const thumbSrc = storedThumbSrc ?? (media === 'image' ? src : null)
        this.objectUrls.set(record.id, { src, thumbSrc, optimizedSrc: null })
        addedImages.push(metaFromRecord(record, src, thumbSrc))
        existingKeys.add(key)
        added += 1
      } catch (error) {
        if (src !== null) URL.revokeObjectURL(src)
        console.warn('[dsh-wallpaper] could not add a wallpaper file', error)
        failed += 1
      }
      this.updateImportProgress(index + 1, total, 'files')
    }

    if (this.disposed) return
    const images = [...this.snapshot.images, ...addedImages]
    let notice
    if (this.cancelRequested) {
      notice = { code: 'importCancelled', tone: 'info', params: { added, skipped, failed } }
    } else if (added > 0) {
      notice = skipped + failed === 0
        ? { code: 'imported', tone: 'info', params: { added } }
        : { code: 'importedPartial', tone: 'info', params: { added, skipped, failed } }
    } else if (overflow > 0) {
      notice = { code: 'limitReached', tone: 'info', params: { max: MAX_IMAGES } }
    } else {
      notice = { code: 'nothingImported', tone: 'error', params: { skipped, failed } }
    }
    this.cancelRequested = false
    this.setImages(images, { importing: null, notice })
  }

  async addImageUrl(input) {
    if (this.disposed || this.snapshot.importing !== null) return false
    const raw = String(input ?? '').trim()
    if (raw === '' || raw.length > MAX_URL_LENGTH) {
      this.publish({ notice: { code: 'urlInvalid', tone: 'error' } })
      return false
    }
    let parsed
    try {
      parsed = new URL(raw)
    } catch {
      this.publish({ notice: { code: 'urlInvalid', tone: 'error' } })
      return false
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      this.publish({ notice: { code: 'urlInvalid', tone: 'error' } })
      return false
    }
    if (this.snapshot.images.some((image) => image.kind === 'url' && image.path === raw)) {
      this.publish({ notice: { code: 'urlExists', tone: 'info' } })
      return false
    }
    if (this.snapshot.images.length >= MAX_IMAGES) {
      this.publish({ notice: { code: 'limitReached', tone: 'info', params: { max: MAX_IMAGES } } })
      return false
    }
    this.publish({ importing: { done: 0, total: 1, mode: 'url' }, notice: null })
    let media = 'image'
    let info = null
    let thumb = null
    const preferVideo = looksLikeVideoName(parsed.pathname)
    try {
      if (preferVideo) {
        try {
          info = await probeVideoUrl(raw)
          media = 'video'
          thumb = info.thumb
        } catch {
          info = await probeImage(raw)
          media = 'image'
        }
      } else {
        try {
          info = await probeImage(raw)
          media = 'image'
        } catch {
          info = await probeVideoUrl(raw)
          media = 'video'
          thumb = info.thumb
        }
      }
    } catch (error) {
      console.warn('[dsh-wallpaper] could not load a wallpaper URL', error)
      if (!this.disposed) this.publish({ importing: null, notice: { code: 'urlFailed', tone: 'error' } })
      return false
    }
    if (this.disposed) return false
    const urlTail = parsed.pathname.split('/').filter(Boolean).pop()
    const name = urlTail ? cleanName(urlTail, media) : parsed.hostname
    const record = {
      id: newId(),
      name,
      path: raw,
      kind: 'url',
      media,
      size: 0,
      type: '',
      width: info.width,
      height: info.height,
      duration: media === 'video' ? (Number(info.duration) || 0) : 0,
      addedAt: Date.now(),
      ...(thumb === null ? {} : { thumb }),
      url: raw,
    }
    try {
      await putRecord(record)
    } catch (error) {
      console.error('[dsh-wallpaper] could not save a wallpaper URL', error)
      if (!this.disposed) this.publish({ importing: null, notice: { code: 'storageUnavailable', tone: 'error' } })
      return false
    }
    if (this.disposed) return false
    let thumbSrc = null
    if (thumb !== null) {
      try {
        thumbSrc = URL.createObjectURL(thumb)
        this.objectUrls.set(record.id, { src: null, thumbSrc, optimizedSrc: null })
      } catch {
        thumbSrc = null
      }
    }
    const image = metaFromRecord(record, raw, thumbSrc, null)
    this.setImages([...this.snapshot.images, image], {
      importing: null,
      notice: { code: 'urlAdded', tone: 'info', params: { name } },
    })
    return true
  }

  async removeImage(id) {
    if (this.disposed) return
    const images = this.snapshot.images
    const index = images.findIndex((image) => image.id === id)
    if (index < 0) return
    const next = images.filter((image) => image.id !== id)
    let settings = this.snapshot.settings
    if (settings.wallpaper.activeId === id) {
      const replacement = next[Math.min(index, next.length - 1)] ?? null
      settings = {
        ...settings,
        wallpaper: { ...settings.wallpaper, activeId: replacement?.id ?? null },
      }
    }
    const hadObjectUrl = this.objectUrls.has(id)
    this.setImages(
      next,
      { notice: { code: 'removed', tone: 'info', params: { name: images[index].name } } },
      settings !== this.snapshot.settings ? settings : null,
    )
    if (hadObjectUrl) this.revokeLater(id, Math.max(1500, this.snapshot.settings.wallpaper.slideshow.transitionMs + 500))
    try {
      await deleteRecord(id)
    } catch (error) {
      console.error('[dsh-wallpaper] could not remove an image record', error)
      if (!this.disposed) this.publish({ notice: { code: 'removeFailed', tone: 'error' } })
    }
  }

  async clearImages() {
    if (this.disposed) return
    const images = [...this.snapshot.images]
    if (images.length === 0) return
    const results = await Promise.allSettled(images.map((image) => deleteRecord(image.id)))
    if (this.disposed) return
    const failures = results.filter((result) => result.status === 'rejected').length
    for (const image of images) {
      const entry = this.objectUrls.get(image.id)
      if (entry !== undefined) {
        this.revokeEntry(entry)
        this.objectUrls.delete(image.id)
      }
    }
    this.setImages([], {
      importing: null,
      notice: failures === 0
        ? { code: 'imagesCleared', tone: 'info', params: { count: images.length } }
        : { code: 'imagesClearPartial', tone: 'error', params: { removed: images.length - failures, failed: failures } },
    })
  }

  setActiveImage(id) {
    if (id !== null && !this.snapshot.images.some((image) => image.id === id)) return
    if (this.snapshot.settings.wallpaper.activeId === id) return
    this.updateSettings((settings) => ({
      ...settings,
      wallpaper: { ...settings.wallpaper, activeId: id },
    }))
  }

  /**
   * Move to the next wallpaper. The target image is decoded first so the
   * crossfade never starts on an empty or loading image. `advancing` disables
   * overlapping requests, and the post-await checks let a manual selection,
   * deletion, or slideshow switch-off cancel a pending advance safely.
   */
  nextImage = async () => {
    if (this.disposed || this.snapshot.advancing) return
    const images = this.snapshot.images
    if (images.length < 2) return
    const start = this.snapshot.settings
    const epoch = this.selectionEpoch
    const current = images.findIndex((image) => image.id === start.wallpaper.activeId)
    const shuffle = start.wallpaper.slideshow.shuffle
    let next = 0
    if (shuffle) {
      next = Math.floor(Math.random() * (images.length - 1))
      if (current >= 0 && next >= current) next += 1
    } else {
      next = current < 0 ? 0 : (current + 1) % images.length
    }
    const target = images[next]
    if (target === undefined) return
    this.publish({ advancing: true })
    try {
      const source = target.media === 'video'
        ? resolveVideoSrc(target, start.wallpaper.video)
        : target.src
      if (target.media === 'video') await preloadVideo(source)
      else await this.preloadImage(source)
      if (this.disposed) return
      const now = this.snapshot
      const stillExists = now.images.some((image) => image.id === target.id)
      if (stillExists && this.selectionEpoch === epoch) this.setActiveImage(target.id)
    } catch (error) {
      console.warn('[dsh-wallpaper] could not prepare the next wallpaper', error)
    } finally {
      if (!this.disposed) this.publish({ advancing: false })
    }
  }

  setWallpaperEnabled(enabled) {
    this.updateSettings((settings) => ({
      ...settings,
      wallpaper: { ...settings.wallpaper, enabled: Boolean(enabled) },
    }))
  }

  setFit(fit) {
    if (!FIT_VALUES.includes(fit)) return
    this.updateSettings((settings) => ({
      ...settings,
      wallpaper: { ...settings.wallpaper, fit },
    }))
  }

  setBrightness(value) {
    const brightness = Number(value)
    if (!Number.isFinite(brightness)) return
    this.updateSettings((settings) => ({
      ...settings,
      wallpaper: {
        ...settings.wallpaper,
        brightness: clamp(brightness, BRIGHTNESS_RANGE.min, BRIGHTNESS_RANGE.max),
      },
    }))
  }

  setSlideshow(patch) {
    this.updateSettings((settings) => {
      let slideshow = { ...settings.wallpaper.slideshow, ...patch }
      if (patch?.enabled === true && this.snapshot.images.length < 2) slideshow = { ...slideshow, enabled: false }
      return { ...settings, wallpaper: { ...settings.wallpaper, slideshow } }
    })
  }

  setVideoPlaybackRate(value) {
    const playbackRate = cleanPlaybackRate(value)
    if (this.snapshot.settings.wallpaper.video.playbackRate === playbackRate) return
    this.updateSettings((settings) => ({
      ...settings,
      wallpaper: {
        ...settings.wallpaper,
        video: { ...settings.wallpaper.video, playbackRate },
      },
    }))
  }

  setVideoQuality(patch) {
    if (!patch || typeof patch !== 'object') return
    this.updateSettings((settings) => {
      const current = settings.wallpaper.video
      const next = { ...current }
      if ('maxResolution' in patch) {
        const value = Number(patch.maxResolution)
        if (value === 0 || VIDEO_RESOLUTIONS.includes(value)) next.maxResolution = value
      }
      if ('maxFps' in patch) {
        const value = Number(patch.maxFps)
        if (value === 0 || VIDEO_FPS_LIMITS.includes(value)) next.maxFps = value
      }
      if (next.maxResolution === current.maxResolution && next.maxFps === current.maxFps) return settings
      return {
        ...settings,
        wallpaper: { ...settings.wallpaper, video: next },
      }
    })
  }

  setPreset(id) {
    if (id !== CUSTOM_PRESET_ID && !PRESET_IDS.includes(id)) return
    this.updateSettings((settings) => ({
      ...settings,
      theme: { ...settings.theme, presetId: id },
    }))
  }

  palettesOf(theme) {
    if (theme.presetId === CUSTOM_PRESET_ID) return clonePalettes(theme.custom)
    return {
      light: resolvePalette(theme.presetId, theme.custom, 'light'),
      dark: resolvePalette(theme.presetId, theme.custom, 'dark'),
    }
  }

  copyCurrentToCustom() {
    this.updateSettings((settings) => {
      if (settings.theme.presetId === CUSTOM_PRESET_ID) return settings
      return {
        ...settings,
        theme: { presetId: CUSTOM_PRESET_ID, custom: this.palettesOf(settings.theme) },
      }
    })
  }

  setCustomColor(scheme, field, hex) {
    if (!PALETTE_FIELDS.includes(field) || !isHexColor(hex)) return
    const mode = scheme === 'dark' ? 'dark' : 'light'
    this.updateSettings((settings) => {
      const custom = this.palettesOf(settings.theme)
      const nextPalette = { ...custom[mode], [field]: normalizeHex(hex, custom[mode][field]) }
      return {
        ...settings,
        theme: {
          presetId: CUSTOM_PRESET_ID,
          custom: clonePalettes({ ...custom, [mode]: nextPalette }),
        },
      }
    })
  }

  resetCustomPalette() {
    this.updateSettings((settings) => ({
      ...settings,
      theme: { ...settings.theme, custom: defaultCustomPalettes() },
    }))
  }

  setEffectMode(mode) {
    if (!EFFECT_MODES.includes(mode)) return
    this.updateSettings((settings) => ({ ...settings, effect: defaultEffectFor(mode) }))
  }

  setEffectParam(key, value) {
    if (!PARAM_KEYS.includes(key) || !Number.isFinite(Number(value))) return
    const range = EFFECT_RANGES[key]
    this.updateSettings((settings) => ({
      ...settings,
      effect: normalizeEffect(
        { ...settings.effect, [key]: clamp(Number(value), range.min, range.max) },
        'frosted',
        false,
      ),
    }))
  }

  resetEffectParams() {
    this.updateSettings((settings) => ({
      ...settings,
      effect: defaultEffectFor(EFFECT_MODES.includes(settings.effect.mode) ? settings.effect.mode : 'frosted'),
    }))
  }

  setComponentEnabled(id, enabled) {
    if (!COMPONENT_IDS.includes(id)) return
    this.updateSettings((settings) => {
      const components = { ...settings.components }
      if (enabled) {
        if (components[id] === undefined) components[id] = resolveEffect(settings, id)
      } else {
        delete components[id]
      }
      return { ...settings, components }
    })
  }

  setComponentMode(id, mode) {
    if (!COMPONENT_IDS.includes(id) || !COMPONENT_EFFECT_MODES.includes(mode)) return
    this.updateSettings((settings) => ({
      ...settings,
      components: { ...settings.components, [id]: defaultEffectFor(mode) },
    }))
  }

  setComponentParam(id, key, value) {
    if (!COMPONENT_IDS.includes(id) || !PARAM_KEYS.includes(key) || !Number.isFinite(Number(value))) return
    const range = EFFECT_RANGES[key]
    this.updateSettings((settings) => {
      const override = settings.components[id]
      if (override === undefined) return settings
      return {
        ...settings,
        components: {
          ...settings.components,
          [id]: normalizeEffect(
            { ...override, [key]: clamp(Number(value), range.min, range.max) },
            override.mode,
            true,
          ),
        },
      }
    })
  }

  resetComponentParams(id) {
    if (!COMPONENT_IDS.includes(id)) return
    this.updateSettings((settings) => {
      const override = settings.components[id]
      if (override === undefined || !COMPONENT_EFFECT_MODES.includes(override.mode)) return settings
      return {
        ...settings,
        components: { ...settings.components, [id]: defaultEffectFor(override.mode) },
      }
    })
  }

  resetAppearance() {
    this.updateSettings((settings) => {
      const defaults = defaultSettings()
      return {
        ...defaults,
        wallpaper: {
          ...defaults.wallpaper,
          activeId: settings.wallpaper.activeId,
          enabled: true,
        },
        // Resetting the appearance should not yank the user to another tab.
        ui: settings.ui,
      }
    })
  }
}
