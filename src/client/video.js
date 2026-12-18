/**
 * Video inspection, poster capture, and a small browser-side re-encoder used
 * for the optional "optimized copy" of a local video wallpaper.
 *
 * The re-encoder plays the source at 1x, draws decoded frames to a smaller
 * canvas, and records that canvas with MediaRecorder. It never upscales and
 * never raises the frame rate: the frame-rate option is an upper bound, so a
 * 24 fps source stays below a requested 30 fps cap. The output has no audio
 * track because wallpapers are always muted anyway.
 *
 * Everything here is browser-only at call time. Importing the module in Node
 * (for static checks) must remain side-effect free.
 */

export const VIDEO_EXTENSION = /\.(mp4|m4v|mov|webm|ogv|ogg|mkv)$/i
export const MAX_VIDEO_BYTES = 300 * 1024 * 1024
export const VIDEO_PREVIEW_MAX_SIDE = 480
export const VIDEO_PREVIEW_QUALITY = 0.72

const RECORDER_MIME_TYPES = [
  'video/webm;codecs=vp9',
  'video/webm;codecs=vp8',
  'video/webm',
]

function even(value) {
  return Math.max(2, Math.round(value / 2) * 2)
}

function evenFloor(value) {
  return Math.max(2, Math.floor(value / 2) * 2)
}

function abortError() {
  if (typeof DOMException === 'function') {
    return new DOMException('The video operation was aborted', 'AbortError')
  }
  return Object.assign(new Error('The video operation was aborted'), { name: 'AbortError' })
}

export function looksLikeVideoName(name) {
  return VIDEO_EXTENSION.test(String(name ?? ''))
}

export function looksLikeVideoFile(file) {
  const type = typeof file?.type === 'string' ? file.type : ''
  const name = typeof file?.name === 'string' ? file.name : ''
  return type.startsWith('video/') || looksLikeVideoName(name)
}

/** The quality selection that an optimized copy must match. */
export function videoQualityKey(video) {
  const maxResolution = Number(video?.maxResolution) || 0
  const maxFps = Number(video?.maxFps) || 0
  return `${maxResolution}|${maxFps}`
}

/** Whether an optimized copy matches the current quality selection. */
export function hasMatchingOptimizedCopy(image, video) {
  if (!image || image.media !== 'video') return false
  if (!image.optimizedSrc || !image.optimized) return false
  const key = videoQualityKey(video)
  return `${Number(image.optimized.maxResolution) || 0}|${Number(image.optimized.maxFps) || 0}` === key
}

/**
 * Pick the source the video layer should play. The optimized copy is only
 * used while its requested quality still matches the saved selection; changing
 * the selection back to "original" immediately restores the source video.
 */
export function resolveVideoSrc(image, video) {
  if (!image || image.media !== 'video') return null
  return hasMatchingOptimizedCopy(image, video) ? image.optimizedSrc : image.src
}

/**
 * Whether the chosen limits can actually lower anything. A 1080p request for
 * a 720p source is a no-op, so it must not trigger a pointless real-time
 * re-encode. Frame-rate caps are always treated as potentially reducing here
 * (the browser does not expose the source frame rate); encoding never raises
 * it, and frames above the cap are dropped.
 */
export function videoOptimizationApplies(image, video) {
  if (!image || image.media !== 'video' || image.kind === 'url') return false
  const resolution = Number(video?.maxResolution) || 0
  const fps = Number(video?.maxFps) || 0
  if (resolution <= 0 && fps <= 0) return false
  const shortSide = Math.min(Number(image.width) || 0, Number(image.height) || 0)
  const resolutionApplies = resolution > 0 && (shortSide === 0 || resolution < shortSide)
  return resolutionApplies || fps > 0
}

/**
 * Scale the source down so its shorter side does not exceed the requested
 * "p" level. Portrait and square videos are handled like landscape ones and
 * dimensions are rounded to even numbers for broader codec support.
 */
export function chooseVideoSize(width, height, targetShortSide) {
  const sourceWidth = Math.max(1, Math.round(Number(width) || 0))
  const sourceHeight = Math.max(1, Math.round(Number(height) || 0))
  const requested = Number(targetShortSide) || 0
  const shortSide = Math.min(sourceWidth, sourceHeight)
  if (requested <= 0 || shortSide <= requested) {
    return {
      width: sourceWidth % 2 === 0 ? sourceWidth : evenFloor(sourceWidth),
      height: sourceHeight % 2 === 0 ? sourceHeight : evenFloor(sourceHeight),
      scaled: false,
    }
  }
  const scale = requested / shortSide
  return {
    width: even(sourceWidth * scale),
    height: even(sourceHeight * scale),
    scaled: true,
  }
}

export function chooseVideoBitrate(width, height, fpsLimit) {
  const fps = Number(fpsLimit) > 0 ? Number(fpsLimit) : 30
  const bits = Math.round(Math.max(1, width) * Math.max(1, height) * 0.06 * fps)
  return Math.min(6_000_000, Math.max(400_000, bits))
}

function videoElement(src, crossOrigin) {
  const video = document.createElement('video')
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
  video.preload = 'auto'
  video.loop = false
  video.setAttribute('muted', '')
  video.setAttribute('playsinline', '')
  if (crossOrigin) video.crossOrigin = 'anonymous'
  if (src != null) video.src = src
  return video
}

function releaseVideo(video) {
  try { video.pause() } catch { /* detached videos can ignore pause */ }
  video.removeAttribute('src')
  try { video.load() } catch { /* the element may already be closed */ }
}

function waitForEvent(target, event, timeoutMs, message) {
  return new Promise((resolve, reject) => {
    let timer = 0
    const cleanup = () => {
      clearTimeout(timer)
      target.removeEventListener(event, onEvent)
      target.removeEventListener('error', onError)
    }
    const onEvent = () => { cleanup(); resolve() }
    const onError = () => { cleanup(); reject(new Error(message)) }
    timer = setTimeout(() => { cleanup(); reject(new Error(message)) }, timeoutMs)
    target.addEventListener(event, onEvent, { once: true })
    target.addEventListener('error', onError, { once: true })
  })
}

async function waitForLoadedData(video, timeoutMs, message) {
  if (video.readyState >= 2) return
  await waitForEvent(video, 'loadeddata', timeoutMs, message)
}

/**
 * MediaRecorder-produced WebM files often omit the Duration element, so
 * Chromium reports Infinity until it scans to the end. A very large seek makes
 * it compute the duration without playing the whole file. Callers opt in
 * because for a remote URL this could pull far more data than metadata.
 */
async function resolveVideoDuration(video, timeoutMs = 4000) {
  if (Number.isFinite(video.duration) && video.duration > 0) return video.duration
  const found = await new Promise((resolve) => {
    let settled = false
    const finish = () => {
      if (settled) return
      if (Number.isFinite(video.duration)) {
        settled = true
        clearTimeout(timer)
        video.removeEventListener('durationchange', finish)
        video.removeEventListener('timeupdate', finish)
        resolve(true)
      }
    }
    const timer = setTimeout(() => {
      if (settled) return
      settled = true
      video.removeEventListener('durationchange', finish)
      video.removeEventListener('timeupdate', finish)
      resolve(false)
    }, timeoutMs)
    video.addEventListener('durationchange', finish)
    video.addEventListener('timeupdate', finish)
    try { video.currentTime = 1e101 } catch { /* the media may be unseekable */ }
  })
  if (!found || !Number.isFinite(video.duration)) return 0
  const duration = video.duration
  // Put the playhead back at the start; this scan leaves it at the end.
  try {
    const seeked = waitForEvent(video, 'seeked', 2000, 'Reset seek timed out')
    video.currentTime = 0
    await seeked.catch(() => {})
  } catch { /* ignore; playback would just start from wherever it is */ }
  return duration
}

async function capturePoster(video, width, height, duration, maxSide, quality) {
  await waitForLoadedData(video, 10000, 'Video did not produce a frame')
  const naturalWidth = video.videoWidth || width
  const naturalHeight = video.videoHeight || height
  if (!naturalWidth || !naturalHeight) throw new Error('Video has no picture')
  const scale = Math.min(1, maxSide / Math.max(naturalWidth, naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(naturalHeight * scale))
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is unavailable')
  const seconds = Number.isFinite(duration) ? duration : 0
  const targetTime = seconds > 0.25
    ? Math.min(Math.max(0.1, seconds * 0.1), Math.max(0.1, seconds - 0.05))
    : 0
  if (targetTime > 0.05 && Math.abs(video.currentTime - targetTime) > 0.01) {
    const seeked = waitForEvent(video, 'seeked', 8000, 'Video seek timed out')
    try { video.currentTime = targetTime } catch { /* seek may be rejected */ }
    try { await seeked } catch { /* draw whatever frame is current */ }
  }
  context.drawImage(video, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise((resolve) => {
    try {
      canvas.toBlob((value) => { resolve(value) }, 'image/jpeg', quality)
    } catch {
      resolve(null)
    }
  })
  canvas.width = 0
  canvas.height = 0
  return blob instanceof Blob && blob.size > 0 ? blob : null
}

/**
 * Read dimensions/duration and optionally capture a poster frame.
 * @param {string} src
 * @param {{ thumbnail?: boolean, crossOrigin?: boolean, maxSide?: number,
 *   quality?: number, timeoutMs?: number, resolveDuration?: boolean }} [options]
 * @returns {Promise<{ width: number, height: number, duration: number, thumb: Blob|null }>}
 */
export async function inspectVideo(src, options = {}) {
  if (typeof document === 'undefined') throw new Error('Video inspection requires a browser')
  const {
    thumbnail = true,
    crossOrigin = false,
    maxSide = VIDEO_PREVIEW_MAX_SIDE,
    quality = VIDEO_PREVIEW_QUALITY,
    timeoutMs = 15000,
    resolveDuration = false,
  } = options
  const video = videoElement(null, crossOrigin)
  video.preload = thumbnail ? 'auto' : 'metadata'
  try {
    const metadata = await new Promise((resolve, reject) => {
      let settled = false
      let timer = 0
      const finish = (value, error) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        video.removeEventListener('loadedmetadata', onReady)
        video.removeEventListener('error', onError)
        if (error) reject(error)
        else resolve(value)
      }
      const onReady = () => {
        const width = Number(video.videoWidth) || 0
        const height = Number(video.videoHeight) || 0
        const duration = Number.isFinite(video.duration) ? video.duration : 0
        if (!width || !height) {
          finish(null, new Error('Video has no picture'))
          return
        }
        finish({ width, height, duration })
      }
      const onError = () => { finish(null, new Error('Video could not be decoded')) }
      timer = setTimeout(() => { finish(null, new Error('Video loading timed out')) }, timeoutMs)
      video.addEventListener('loadedmetadata', onReady, { once: true })
      video.addEventListener('error', onError, { once: true })
      video.src = src
    })
    if (resolveDuration && !(metadata.duration > 0)) {
      metadata.duration = await resolveVideoDuration(video)
    }
    let thumb = null
    if (thumbnail) {
      try {
        thumb = await capturePoster(video, metadata.width, metadata.height, metadata.duration, maxSide, quality)
      } catch {
        thumb = null
      }
    }
    return { ...metadata, thumb }
  } finally {
    releaseVideo(video)
  }
}

/** Warm a video's metadata before a slideshow switch. Never rejects. */
export function preloadVideo(src, timeoutMs = 10000) {
  if (typeof document === 'undefined' || typeof src !== 'string' || src === '') {
    return Promise.resolve()
  }
  const video = videoElement(src, false)
  video.preload = 'metadata'
  return new Promise((resolve) => {
    let settled = false
    let timer = 0
    const finish = () => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      video.removeEventListener('loadedmetadata', finish)
      video.removeEventListener('error', finish)
      releaseVideo(video)
      resolve()
    }
    timer = setTimeout(finish, timeoutMs)
    video.addEventListener('loadedmetadata', finish, { once: true })
    video.addEventListener('error', finish, { once: true })
    video.load()
  })
}

function hiddenVideo(src) {
  const video = videoElement(src, false)
  video.style.position = 'fixed'
  video.style.left = '-10000px'
  video.style.top = '0'
  video.style.width = '2px'
  video.style.height = '2px'
  video.style.opacity = '0.01'
  video.style.pointerEvents = 'none'
  video.style.zIndex = '-1'
  return video
}

function chooseRecorder(stream, mimeTypes, bitrate) {
  for (const mimeType of mimeTypes) {
    if (!MediaRecorder.isTypeSupported(mimeType)) continue
    try {
      return {
        mimeType,
        recorder: new MediaRecorder(stream, { mimeType, videoBitsPerSecond: bitrate }),
      }
    } catch { /* try a more basic container/codec */ }
  }
  return null
}

/**
 * Re-encode a local video at 1x into a WebM blob with optional resolution and
 * frame-rate limits. `maxFps` is a cap: frames above the cap are skipped, and
 * a slower source is never duplicated to reach it.
 *
 * @param {{ src: string, width: number, height: number, duration: number,
 *   maxResolution?: number, maxFps?: number, signal?: AbortSignal,
 *   onProgress?: (mediaTime: number) => void }} options
 * @returns {Promise<{ blob: Blob, width: number, height: number, duration: number,
 *   maxFps: number, mimeType: string }>}
 */
export async function transcodeVideo(options) {
  const {
    src,
    width,
    height,
    duration,
    maxResolution = 0,
    maxFps = 0,
    signal,
    onProgress,
  } = options
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    throw new Error('Video conversion requires a browser')
  }
  if (typeof MediaRecorder === 'undefined') throw new Error('MediaRecorder is unavailable')
  if (signal?.aborted) throw abortError()

  const video = hiddenVideo(src)
  document.body.appendChild(video)
  let stream = null
  let recorder = null
  let mimeType = ''
  let aborted = false
  let playbackSettled = false
  let resolvePlayback = () => {}
  let rejectPlayback = () => {}
  let terminatePlayback = () => {}
  let frameInterval = 0
  let frameRequest = 0
  let cleanupNeeded = true

  const cleanup = () => {
    if (!cleanupNeeded) return
    cleanupNeeded = false
    if (frameInterval) clearInterval(frameInterval)
    frameInterval = 0
    if (typeof video.cancelVideoFrameCallback === 'function' && frameRequest) {
      try { video.cancelVideoFrameCallback(frameRequest) } catch { /* already cancelled */ }
    }
    frameRequest = 0
    signal?.removeEventListener('abort', onAbort)
    try { video.pause() } catch { /* ignore */ }
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop() } catch { /* it may have stopped itself */ }
    }
    releaseVideo(video)
    if (video.isConnected) video.remove()
    if (stream) {
      try { stream.getTracks().forEach((track) => track.stop()) } catch { /* ignore */ }
    }
  }

  const playback = new Promise((resolve, reject) => {
    resolvePlayback = () => {
      if (playbackSettled) return
      playbackSettled = true
      resolve()
    }
    rejectPlayback = (error) => {
      if (playbackSettled) return
      playbackSettled = true
      reject(error)
    }
  })

  const onAbort = () => {
    aborted = true
    terminatePlayback(abortError())
  }
  terminatePlayback = (error) => { rejectPlayback(error) }

  try {
    video.addEventListener('error', () => {
      rejectPlayback(video.error ?? new Error('Video playback failed'))
    }, { once: true })
    video.addEventListener('ended', () => { resolvePlayback() }, { once: true })
    signal?.addEventListener('abort', onAbort, { once: true })

    await waitForLoadedData(video, 15000, 'Video did not produce a frame')
    const sourceWidth = video.videoWidth || width
    const sourceHeight = video.videoHeight || height
    const size = chooseVideoSize(sourceWidth, sourceHeight, maxResolution)
    let sourceDuration = Number.isFinite(video.duration) && video.duration > 0
      ? video.duration
      : Number(duration) || 0
    if (!(sourceDuration > 0)) {
      sourceDuration = await resolveVideoDuration(video)
      if (sourceDuration > 0) {
        // The duration scan leaves the video at the end; ensure playback from 0.
        try { video.currentTime = 0 } catch { /* ignore */ }
      }
    }
    const fpsLimit = Number(maxFps) > 0 ? Number(maxFps) : 0
    const bitrate = chooseVideoBitrate(size.width, size.height, fpsLimit)

    const canvas = document.createElement('canvas')
    canvas.width = size.width
    canvas.height = size.height
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Canvas is unavailable')
    const canRequestFrames = typeof HTMLCanvasElement.prototype.captureStream === 'function'
    if (!canRequestFrames) throw new Error('Canvas capture is unavailable')
    stream = canvas.captureStream(0)
    let track = stream.getVideoTracks()[0]
    const canRequestOneFrame = typeof track?.requestFrame === 'function'
    if (!canRequestOneFrame) {
      try { stream.getTracks().forEach((entry) => entry.stop()) } catch { /* ignore */ }
      stream = canvas.captureStream(fpsLimit || 30)
      track = stream.getVideoTracks()[0]
    }
    const chosen = chooseRecorder(stream, RECORDER_MIME_TYPES, bitrate)
    if (chosen === null) throw new Error('No supported video recording format')
    recorder = chosen.recorder
    mimeType = chosen.mimeType

    const chunks = []
    recorder.addEventListener('dataavailable', (event) => {
      if (event.data instanceof Blob && event.data.size > 0) chunks.push(event.data)
    })
    recorder.addEventListener('error', (event) => {
      terminatePlayback(event.error ?? new Error('Video recording failed'))
    })
    recorder.addEventListener('stop', () => { resolvePlayback() }, { once: true })

    let firstFrame = true
    let lastEmitted = -Infinity
    let lastProgressAt = -Infinity
    const minGap = fpsLimit > 0 ? (1 / fpsLimit) - 0.004 : 0
    const drawCurrentFrame = (mediaTime) => {
      if (aborted) return
      const time = Number.isFinite(mediaTime) ? mediaTime : video.currentTime
      if (firstFrame || minGap <= 0 || time - lastEmitted >= minGap) {
        try {
          context.drawImage(video, 0, 0, canvas.width, canvas.height)
          if (canRequestOneFrame) track.requestFrame()
        } catch (error) {
          terminatePlayback(error)
          return
        }
        firstFrame = false
        lastEmitted = time
      }
      if (typeof onProgress === 'function' && (lastProgressAt < 0 || time - lastProgressAt >= 0.15 || time >= sourceDuration - 0.05)) {
        lastProgressAt = time
        try { onProgress(time, sourceDuration) } catch { /* progress must not break playback */ }
      }
    }

    const tick = (_now, metadata) => {
      if (aborted || playbackSettled) return
      drawCurrentFrame(metadata?.mediaTime)
      if (typeof video.requestVideoFrameCallback === 'function') {
        frameRequest = video.requestVideoFrameCallback(tick)
      }
    }

    recorder.start(1000)
    if (typeof video.requestVideoFrameCallback === 'function') {
      frameRequest = video.requestVideoFrameCallback(tick)
    } else {
      const interval = 1000 / (fpsLimit || 30)
      frameInterval = setInterval(() => { drawCurrentFrame(video.currentTime) }, interval)
    }
    try {
      await video.play()
    } catch (error) {
      terminatePlayback(error)
    }

    await playback
    if (aborted) throw abortError()
    if (recorder.state !== 'inactive') {
      const stopped = new Promise((resolve) => {
        recorder.addEventListener('stop', () => { resolve() }, { once: true })
      })
      try { recorder.stop() } catch { /* it may have stopped itself */ }
      // The final data event arrives before `stop`; wait for it so the last
      // chunk is included in the blob.
      await Promise.race([stopped, new Promise((resolve) => setTimeout(resolve, 2000))])
    }
    if (aborted) throw abortError()
    if (chunks.length === 0) throw new Error('The converted video was empty')
    const blob = new Blob(chunks, { type: mimeType })
    if (blob.size === 0) throw new Error('The converted video was empty')
    return {
      blob,
      width: canvas.width,
      height: canvas.height,
      duration: sourceDuration,
      maxFps: fpsLimit,
      mimeType,
    }
  } catch (error) {
    if (aborted) throw abortError()
    throw error
  } finally {
    cleanup()
  }
}
