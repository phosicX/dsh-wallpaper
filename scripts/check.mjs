/**
 * Static project checks. This never launches DSH and never touches the user's
 * profile; it only validates the bundle, manifest, dictionaries, and pure
 * palette/surface arithmetic in Node.
 */

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

import { en, zh } from '../src/client/i18n.js'
import {
  COMPONENT_IDS,
  EFFECT_MODES,
  PRESETS,
  PRESET_IDS,
  buildPaletteTokens,
  contrastRatio,
  paletteContrast,
  resolveEffect,
  resolveSurface,
} from '../src/client/palettes.js'
import {
  BRIGHTNESS_RANGE,
  FIT_VALUES,
  SLIDESHOW_INTERVALS,
  UI_TABS,
  VIDEO_FPS_LIMITS,
  VIDEO_RATE_RANGE,
  VIDEO_RESOLUTIONS,
  WallpaperStore,
  defaultSettings,
  normalizeSettings,
} from '../src/client/store.js'
import { THEME_LAYER_SOURCE, buildThemeOverrides } from '../src/client/tokens.js'
import { APP_CSS, GLASS_CSS } from '../src/client/styles.js'
import {
  chooseVideoBitrate,
  chooseVideoSize,
  hasMatchingOptimizedCopy,
  resolveVideoSrc,
  videoOptimizationApplies,
  videoQualityKey,
} from '../src/client/video.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = (path) => readFileSync(resolve(root, path), 'utf8')
const exists = (path) => existsSync(resolve(root, path))

/* ---------- package and resources ---------- */

const pkg = JSON.parse(read('package.json'))
assert.equal(pkg.name, 'dsh-wallpaper')
assert.equal(pkg.dsh.client.platform, 'web')
assert.equal(pkg.dsh.client.immediately, true)
assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(pkg.main, './index.js')
assert.equal(pkg.exports['./client'], './lib/client.js')
assert.equal(pkg.engines.dsh, '^0.3.0-rc.3')
for (const required of ['index.js', 'cordis.patch.yml', 'icon.svg', 'lib/client.js', 'locale/en.json', 'locale/zh.json', 'CHANGELOG.md']) {
  assert.ok(exists(required), `missing resource: ${required}`)
}
assert.ok(!exists('docs/DETAIL.md'), 'detail document should not be declared when absent')
for (const entry of pkg.files) {
  if (entry.includes('*')) continue
  assert.ok(exists(entry), `package files entry does not exist: ${entry}`)
}
const patch = read('cordis.patch.yml')
assert.match(patch, /id: dsh-wallpaper\n\s+name: dsh-wallpaper/)

for (const locale of ['en', 'zh']) {
  const meta = JSON.parse(read(`locale/${locale}.json`)).meta
  assert.ok(meta.title && meta.description, `missing meta text for ${locale}`)
  assert.equal(meta.detail, undefined, `unexpected detail document for ${locale}`)
}

const icon = read('icon.svg')
assert.match(icon, /viewBox="0 0 36 36"/)
assert.match(icon, /width="36" height="36"/)
assert.ok(Buffer.byteLength(icon) < 256 * 1024, 'icon exceeds 256 KiB')
for (const forbidden of [/<script/i, /<style/i, /<animate/i, /<image/i, /<foreignObject/i, /<text/i, /\son[a-z]+\s*=/i]) {
  assert.ok(!forbidden.test(icon), `icon contains forbidden markup: ${forbidden}`)
}
for (const id of icon.matchAll(/\bid="([^"]+)"/g)) {
  assert.ok(id[1].startsWith('dshwp-'), `icon id lacks the project prefix: ${id[1]}`)
}

/* ---------- dictionaries ---------- */

const zhKeys = Object.keys(zh).sort()
const enKeys = Object.keys(en).sort()
assert.deepEqual(enKeys, zhKeys, 'zh/en dictionary key sets differ')
for (const [key, value] of Object.entries({ ...zh, ...en })) {
  assert.ok(key.length > 0 && value.length > 0, `empty translation for ${key}`)
}

// Dynamic key families are complete in both languages.
for (const id of [...PRESET_IDS, 'custom']) {
  for (const suffix of ['name', 'desc']) assert.ok(`theme.preset.${id}.${suffix}` in zh, `missing ${suffix} for palette ${id}`)
}
for (const mode of [...EFFECT_MODES, 'solid']) {
  assert.ok(`effect.mode.${mode}` in zh)
  assert.ok(`effect.modeHint.${mode}` in zh)
}
for (const fit of FIT_VALUES) assert.ok(`wallpaper.fit.${fit}` in zh)
for (const seconds of SLIDESHOW_INTERVALS) assert.ok(`wallpaper.interval.${seconds}` in zh)
assert.ok('wallpaper.videoResolution.original' in zh)
for (const resolution of VIDEO_RESOLUTIONS) {
  assert.ok(`wallpaper.videoResolution.${resolution}` in zh)
  assert.ok(`wallpaper.videoResolution.${resolution}` in en)
}
assert.ok('wallpaper.videoFps.original' in zh)
for (const fps of VIDEO_FPS_LIMITS) {
  assert.ok(`wallpaper.videoFps.${fps}` in zh)
  assert.ok(`wallpaper.videoFps.${fps}` in en)
}
for (const component of COMPONENT_IDS) {
  assert.ok(`advanced.component.${component}` in zh)
  assert.ok(`advanced.componentDesc.${component}` in zh)
}

// Literal t('...') keys used by the UI must exist.
const sourceFiles = [
  'src/client/ui/page.js',
  'src/client/ui/host.js',
  'src/client/ui/preview.js',
  'src/client/ui/controls.js',
  'src/client/index.js',
]
for (const file of sourceFiles) {
  const source = read(file)
  for (const match of source.matchAll(/\bt\('([^']+)'/g)) {
    assert.ok(match[1] in zh, `${file}: missing dictionary key ${match[1]}`)
    assert.ok(match[1] in en, `${file}: missing English dictionary key ${match[1]}`)
  }
}

// No inline colours on the settings page itself: preview/swatches are the only
// places allowed to use palette values, and they live in preview.js and the
// ThemeSwatch helper.
const pageSource = read('src/client/ui/page.js')
assert.ok(!/#[0-9a-f]{3,8}\b/i.test(pageSource), 'page.js should use theme tokens, not literal colours')

/* ---------- palette and surface arithmetic ---------- */

assert.equal(PRESETS.length, 8)
for (const preset of PRESETS) {
  for (const scheme of ['light', 'dark']) {
    const palette = preset[scheme]
    const contrast = paletteContrast(palette)
    assert.ok(contrast.minimum >= 4.5, `${preset.id}/${scheme} falls below 4.5:1 (${contrast.minimum.toFixed(2)})`)
  }
}

for (const preset of PRESETS) {
  for (const scheme of ['light', 'dark']) {
    const tokens = buildPaletteTokens(preset[scheme])
    for (const [name, value] of Object.entries(tokens)) {
      assert.ok(name.startsWith('--dsw-'), `palette token outside the --dsw-* namespace: ${name}`)
      assert.equal(typeof value, 'string')
      assert.ok(value.length > 0)
    }
    for (const textToken of ['--dsw-alias-label-primary', '--dsw-alias-label-secondary', '--dsw-alias-label-tertiary']) {
      assert.ok(tokens[textToken])
    }
  }
}

const settings = defaultSettings()
assert.equal(normalizeSettings(settings).theme.presetId, 'official')
assert.equal(normalizeSettings({ wallpaper: { slideshow: { intervalSec: 27 } } }).wallpaper.slideshow.intervalSec, 30)
assert.equal(normalizeSettings({ effect: { mode: 'nope' } }).effect.mode, 'frosted')
assert.equal(normalizeSettings(settings).ui.tab, 'theme')
assert.equal(normalizeSettings({ ui: { tab: 'wallpaper' } }).ui.tab, 'wallpaper')
assert.equal(normalizeSettings({ ui: { tab: 'nope' } }).ui.tab, 'theme')
for (const tab of UI_TABS) {
  assert.equal(normalizeSettings({ ui: { tab } }).ui.tab, tab)
}

// Video playback settings normalize to supported steps/values.
assert.deepEqual(normalizeSettings(defaultSettings()).wallpaper.video, {
  playbackRate: 1,
  maxResolution: 0,
  maxFps: 0,
})
assert.deepEqual(normalizeSettings({
  wallpaper: { video: { playbackRate: 99, maxResolution: 123, maxFps: 24 } },
}).wallpaper.video, {
  playbackRate: VIDEO_RATE_RANGE.max,
  maxResolution: 0,
  maxFps: 24,
})
assert.equal(normalizeSettings({
  wallpaper: { video: { playbackRate: 0.01, maxResolution: 720, maxFps: 999 } },
}).wallpaper.video.playbackRate, VIDEO_RATE_RANGE.min)
assert.equal(normalizeSettings({
  wallpaper: { video: { maxFps: '30' } },
}).wallpaper.video.maxFps, 30)
assert.equal(normalizeSettings({
  wallpaper: { video: { playbackRate: 1.03 } },
}).wallpaper.video.playbackRate, 1.05)

// Resolution/quality helpers never upscale and match only the selected key.
assert.deepEqual(chooseVideoSize(3840, 2160, 720), { width: 1280, height: 720, scaled: true })
assert.deepEqual(chooseVideoSize(1080, 1920, 720), { width: 720, height: 1280, scaled: true })
assert.deepEqual(chooseVideoSize(640, 360, 1080), { width: 640, height: 360, scaled: false })
assert.deepEqual(chooseVideoSize(641, 361, 0), { width: 640, height: 360, scaled: false })
assert.deepEqual(chooseVideoSize(1001, 1001, 480), { width: 480, height: 480, scaled: true })
assert.ok(chooseVideoBitrate(1280, 720, 24) < chooseVideoBitrate(1920, 1080, 30))
assert.equal(videoQualityKey({ maxResolution: 720, maxFps: 24 }), '720|24')
const optimizedImage = {
  id: 'v',
  media: 'video',
  src: 'blob:original',
  optimizedSrc: 'blob:optimized',
  optimized: { width: 1280, height: 720, maxResolution: 720, maxFps: 24 },
}
assert.equal(resolveVideoSrc(optimizedImage, { maxResolution: 720, maxFps: 24 }), 'blob:optimized')
assert.equal(resolveVideoSrc(optimizedImage, { maxResolution: 480, maxFps: 24 }), 'blob:original')
assert.equal(resolveVideoSrc(optimizedImage, { maxResolution: 0, maxFps: 0 }), 'blob:original')
assert.equal(hasMatchingOptimizedCopy(optimizedImage, { maxResolution: 720, maxFps: 24 }), true)
assert.equal(hasMatchingOptimizedCopy(optimizedImage, { maxResolution: 720, maxFps: 30 }), false)
assert.equal(videoOptimizationApplies({ media: 'video', kind: 'file', width: 1280, height: 720 },
  { maxResolution: 1080, maxFps: 0 }), false, '1080p on a 720p source is a no-op')
assert.equal(videoOptimizationApplies({ media: 'video', kind: 'file', width: 1280, height: 720 },
  { maxResolution: 0, maxFps: 24 }), true)
assert.equal(videoOptimizationApplies({ media: 'video', kind: 'url', width: 1280, height: 720 },
  { maxResolution: 720, maxFps: 24 }), false, 'URL videos are never re-encoded')

for (const id of COMPONENT_IDS) {
  for (const mode of [...EFFECT_MODES, 'solid']) {
    const surface = resolveSurface('light', PRESETS[0].light, { ...resolveEffect(settings, id), mode }, id)
    assert.equal(typeof surface.background, 'string')
    assert.equal(typeof surface.filter, 'string')
    assert.equal(typeof surface.boxShadow, 'string')
    if (mode === 'solid') {
      assert.match(surface.background, /^#[0-9a-f]{6}$/i)
      assert.equal(surface.filter, 'none')
      assert.equal(
        surface.boxShadow,
        id === 'composer'
          ? 'var(--dsw-elevation-soft)'
          : id === 'overlays'
            ? 'var(--dsw-elevation-prominent)'
            : 'none',
      )
    }
  }
}

const elevated = {
  ...settings,
  wallpaper: { ...settings.wallpaper, enabled: true, activeId: 'sample' },
  effect: { mode: 'liquid', opacity: 0.7, blur: 28, saturation: 1.65, highlight: 0.38, border: 0.3, shadow: 0.36 },
}
const snapshot = {
  settings: elevated,
  activeImage: { id: 'sample', name: 'sample.jpg', src: 'https://example.com/sample.jpg' },
  wallpaperActive: true,
  layers: { a: { url: 'https://example.com/a.jpg', opacity: 1 }, b: { url: null, opacity: 0 } },
}
const layer = buildThemeOverrides(snapshot)
assert.equal(THEME_LAYER_SOURCE, 'dsh-wallpaper')
assert.equal(layer['--dsw-alias-bg-base'].light, 'transparent')
assert.equal(layer['--dsw-alias-bg-base'].dark, 'transparent')
for (const token of [
  '--dswp-layer-a', '--dswp-layer-b', '--dswp-backdrop', '--dswp-transition', '--dswp-video-fit',
  '--dsw-menu-surface-fill', '--dsw-menu-backdrop-filter', '--dsw-mask-blur',
  ...COMPONENT_IDS.flatMap((id) => [`--dswp-${id}-bg`, `--dswp-${id}-filter`, `--dswp-${id}-shadow`]),
]) {
  assert.deepEqual(Object.keys(layer[token]).sort(), ['dark', 'light'], `token lacks a light/dark pair: ${token}`)
  assert.ok(layer[token].light.length > 0 && layer[token].dark.length > 0)
}
const flat = buildThemeOverrides({ ...snapshot, settings: { ...elevated, wallpaper: { ...elevated.wallpaper, enabled: false } }, wallpaperActive: false })
assert.equal(flat['--dsw-alias-bg-base'], undefined, 'palette layer should not force a background when inactive and official')
for (const entry of Object.values(layer)) {
  assert.equal(typeof entry.light, 'string')
  assert.equal(typeof entry.dark, 'string')
}

/* ---------- stylesheet shape ---------- */

function assertBalancedCss(css, name) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const stack = []
  let quote = null
  for (let index = 0; index < css.length; index += 1) {
    const char = css[index]
    if (quote !== null) {
      if (char === '\\') index += 1
      else if (char === quote) quote = null
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
      continue
    }
    if (char === '{' || char === '(' || char === '[') {
      stack.push(char)
      continue
    }
    if (char === '}' || char === ')' || char === ']') {
      const expected = char === '}' ? '{' : char === ')' ? '(' : '['
      assert.equal(stack.pop(), expected, `${name}: unbalanced ${char} at offset ${index}`)
    }
  }
  assert.equal(quote, null, `${name}: unterminated string`)
  assert.deepEqual(stack, [], `${name}: unclosed brackets`)
}
assert.ok(APP_CSS.includes('.dswp-page') && APP_CSS.includes('.dswp-tabs') && APP_CSS.includes('.dswp-tabPanel'))
assert.ok(GLASS_CSS.includes('body::before') && GLASS_CSS.includes('[data-composer-card]'))
assert.ok(GLASS_CSS.includes('.dswp-videoLayer'), 'global styles must include the video wallpaper layer')
// Layer order inside body's stacking context must be: image/poster layers
// (-3) < video (-2) < panel material pseudo-elements (-1). A video at -1
// would paint over every panel material because it appears later in the DOM.
assert.match(GLASS_CSS, /body::before,\s*body::after\s*\{[^}]*z-index:\s*-3;/s,
  'image/poster wallpaper layers must sit below the video layer')
assert.match(GLASS_CSS, /\.dswp-videoLayer\s*\{[^}]*z-index:\s*-2;/s,
  'video layer must sit below panel materials (-1), not compete with them')
assertBalancedCss(APP_CSS, 'APP_CSS')
assertBalancedCss(GLASS_CSS, 'GLASS_CSS')
assert.match(GLASS_CSS, /\[data-sidebar-right-panel="fullscreen"\]\s*\{[^}]*isolation:\s*isolate;[^}]*z-index:\s*40/s)
// A collapsed right panel keeps its box mounted; only the open state may paint
// a material layer, otherwise a frosted slab stays over the conversation.
assert.match(GLASS_CSS, /\[data-sidebar-right-panel\]\[data-sidebar-right-open\]::before\s*\{/)
assert.ok(
  !/\[data-sidebar-right-panel\](?!\[data-sidebar-right-open\])[^{]*::before/.test(GLASS_CSS),
  'right panel material must not paint while the panel is collapsed',
)
// The content material starts below the header; the header publishes its height
// through --dswp-header-h so the two tints never stack.
assert.ok(GLASS_CSS.includes('top: var(--dswp-header-h'), 'content material must start below the header')
// H1 regression guard: backdrop-filter must never sit on an element that hosts
// fixed-position descendants (tooltips, menus). Only pseudo-elements (and the
// Windows caption pseudo) may carry it.
for (const match of GLASS_CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selector = match[1].trim()
  const declarations = match[2]
  if (/backdrop-filter\s*:/.test(declarations)) {
    assert.ok(selector.includes('::before'), `backdrop-filter attached to a content container: ${selector}`)
  }
}

// Text contrast helpers behave for both directions.
assert.ok(contrastRatio('#000000', '#ffffff') > 20)
assert.equal(BRIGHTNESS_RANGE.min, 0.6)

/* ---------- store state machine (no browser APIs) ---------- */

const quietError = console.error
let store
try {
  // A browser-less Node run has no indexedDB; the store reports that load
  // failure through its notice. Silence the expected diagnostic for this test.
  console.error = () => {}
  store = new WallpaperStore(null)
  await new Promise((resolve) => setTimeout(resolve, 20))
} finally {
  console.error = quietError
}
assert.equal(store.getSnapshot().imagesReady, true)
assert.equal(store.getSnapshot().images[0], undefined)
store.setImages([], { imagesReady: true, notice: null })
store.setTab('wallpaper')
assert.equal(store.getSnapshot().settings.ui.tab, 'wallpaper')
store.setTab('nope')
assert.equal(store.getSnapshot().settings.ui.tab, 'wallpaper', 'unknown tab values are ignored')
store.setTab('theme')

const sampleImages = ['a', 'b', 'c'].map((id, index) => ({
  id,
  name: `${id}.jpg`,
  path: `${id}.jpg`,
  kind: 'file',
  size: 100 + index,
  width: 1,
  height: 1,
  addedAt: index + 1,
  src: `blob:${id}`,
}))
store.setImages(sampleImages, { imagesReady: true, notice: null })
let state = store.getSnapshot()
assert.equal(state.settings.wallpaper.activeId, 'a', 'first import becomes active when none was selected')
assert.equal(state.wallpaperActive, true)
assert.equal(state.layers.a.url, 'blob:a')
assert.equal(state.layers.a.opacity, 1)
assert.equal(state.layers.b.url, null)

store.setActiveImage('b')
state = store.getSnapshot()
assert.equal(state.layers.a.url, 'blob:a')
assert.equal(state.layers.a.opacity, 1, 'the base layer stays opaque while the overlay fades in')
assert.equal(state.layers.b.url, 'blob:b')
assert.equal(state.layers.b.opacity, 1)
assert.equal(state.settings.wallpaper.activeId, 'b')

store.setActiveImage('c')
state = store.getSnapshot()
assert.equal(state.layers.a.url, 'blob:c', 'the next image is prepared under the opaque overlay')
assert.equal(state.layers.a.opacity, 1)
assert.equal(state.layers.b.url, 'blob:b')
assert.equal(state.layers.b.opacity, 0, 'the old image fades out over the new opaque base')
assert.equal(state.settings.wallpaper.activeId, 'c')

const beforeEffects = state.layers
store.setEffectMode('liquid')
state = store.getSnapshot()
assert.equal(state.layers, beforeEffects, 'material changes must not restart the crossfade')
assert.equal(state.settings.effect.mode, 'liquid')
assert.equal(state.settings.effect.blur, 28)

store.setPreset('paper')
store.copyCurrentToCustom()
state = store.getSnapshot()
assert.equal(state.settings.theme.presetId, 'custom')
assert.equal(state.settings.theme.custom.light.bg, '#f6f1e7')
store.setCustomColor('light', 'accent', '#123456')
assert.equal(store.getSnapshot().settings.theme.custom.light.accent, '#123456')
store.setCustomColor('dark', 'accent', '#ABCDEF')
assert.equal(store.getSnapshot().settings.theme.custom.dark.accent, '#abcdef')
store.resetCustomPalette()
assert.equal(store.getSnapshot().settings.theme.custom.light.bg, '#ffffff')

store.setComponentEnabled('sidebar', true)
assert.equal(store.getSnapshot().settings.components.sidebar.mode, 'liquid')
store.setComponentParam('sidebar', 'blur', 12)
assert.equal(store.getSnapshot().settings.components.sidebar.blur, 12)
store.setComponentMode('sidebar', 'solid')
assert.equal(store.getSnapshot().settings.components.sidebar.mode, 'solid')
assert.equal(store.getSnapshot().settings.components.sidebar.opacity, 1)
store.setComponentEnabled('sidebar', false)
assert.equal(store.getSnapshot().settings.components.sidebar, undefined)

store.setSlideshow({ enabled: true, intervalSec: 60, shuffle: true })
assert.equal(store.getSnapshot().settings.wallpaper.slideshow.enabled, true)
store.setActiveImage('a')
await store.nextImage()
assert.notEqual(store.getSnapshot().settings.wallpaper.activeId, 'a', 'next image must not reselect the current image')
assert.equal(store.getSnapshot().advancing, false)
store.setWallpaperEnabled(false)
state = store.getSnapshot()
assert.equal(state.wallpaperActive, false)
assert.equal(state.layers.a.url, null)
assert.equal(state.layers.b.url, null)
store.setWallpaperEnabled(true)
state = store.getSnapshot()
assert.equal(state.wallpaperActive, true)
assert.ok(state.layers.a.url !== null || state.layers.b.url !== null)

store.setSlideshow({ enabled: true })
store.setImages([sampleImages[0]], {}, null)
state = store.getSnapshot()
assert.equal(state.images.length, 1)
assert.equal(state.settings.wallpaper.slideshow.enabled, false, 'slideshow must switch off below two images')

store.setImages(sampleImages, {}, null)
store.setActiveImage('b')
try {
  console.error = () => {}
  await store.removeImage('b')
} finally {
  console.error = quietError
}
state = store.getSnapshot()
assert.equal(state.images.some((image) => image.id === 'b'), false)
assert.equal(state.settings.wallpaper.activeId, 'c', 'removing the active image selects its neighbour')

// A controllable Image stub lets us exercise the asynchronous preload path:
// a concurrent request must be ignored, and a user who switches away and back
// while a target is loading must win over the stale preload result.
store.setImages(sampleImages, {}, null)
store.setActiveImage('a')
store.setSlideshow({ enabled: false })
const originalImage = globalThis.Image
const pendingImages = []
class PendingImage {
  set src(value) {
    this._src = value
    pendingImages.push(this)
  }
  get src() { return this._src }
  set onload(value) { this._onload = value }
  get onload() { return this._onload }
  set onerror(value) { this._onerror = value }
  get onerror() { return this._onerror }
}
globalThis.Image = PendingImage
try {
  const pending = store.nextImage()
  assert.equal(store.getSnapshot().advancing, true)
  await store.nextImage()
  assert.equal(pendingImages.length, 1, 'concurrent nextImage requests must be ignored')
  store.setActiveImage('b')
  store.setActiveImage('a')
  const image = pendingImages.shift()
  assert.ok(image)
  image.onload()
  await pending
  assert.equal(store.getSnapshot().settings.wallpaper.activeId, 'a', 'a late preload must not override a newer selection')
  assert.equal(store.getSnapshot().advancing, false)
} finally {
  globalThis.Image = originalImage
}

// Video settings and URL videos participate in the same active-wallpaper
// pipeline; URL videos are intentionally not re-encoded.
const videoUrl = {
  id: 'v',
  name: 'clip.mp4',
  path: 'https://example.com/clip.mp4',
  kind: 'url',
  media: 'video',
  duration: 12,
  size: 0,
  width: 1920,
  height: 1080,
  addedAt: 10,
  src: 'https://example.com/clip.mp4',
  thumbSrc: null,
  optimizedSrc: null,
  optimized: null,
}
store.setImages([...sampleImages, videoUrl], {}, null)
store.setSlideshow({ enabled: false })
store.setActiveImage('v')
state = store.getSnapshot()
assert.equal(state.activeImage.media, 'video')
assert.equal(state.activeVideoSrc, 'https://example.com/clip.mp4')
assert.equal(state.settings.wallpaper.video.maxResolution, 0)
store.setVideoPlaybackRate(1.75)
assert.equal(store.getSnapshot().settings.wallpaper.video.playbackRate, 1.75)
store.setVideoQuality({ maxResolution: 720, maxFps: 24 })
await new Promise((resolve) => setTimeout(resolve, 0))
state = store.getSnapshot()
assert.equal(state.settings.wallpaper.video.maxResolution, 720)
assert.equal(state.settings.wallpaper.video.maxFps, 24)
assert.equal(state.transcode, null, 'a video URL must not start local re-encoding')
assert.equal(state.wallpaperActive, true)
store.setVideoQuality({ maxResolution: 123 })
assert.equal(store.getSnapshot().settings.wallpaper.video.maxResolution, 720)
store.setVideoQuality({ maxResolution: 0, maxFps: 0 })
assert.equal(store.getSnapshot().settings.wallpaper.video.maxResolution, 0)
assert.equal(store.getSnapshot().settings.wallpaper.video.maxFps, 0)
store.dispose()

/* ---------- built bundle ---------- */

const bundle = read('lib/client.js')
let registered = null
const windowStub = { __ModuleLoader__: { load(definition) { registered = definition } } }
vm.runInNewContext(bundle, { window: windowStub, console, setTimeout, clearTimeout }, { filename: 'lib/client.js' })
assert.ok(registered, 'bundle did not call window.__ModuleLoader__.load')
assert.equal(registered.id, 'dsh-wallpaper')
const reactStub = {
  createElement() { return null },
  Fragment: Symbol('Fragment'),
  useEffect() {},
  useId() { return 'id' },
  useRef() { return { current: null } },
  useState() { return [null, () => {}] },
  useSyncExternalStore() { return null },
}
const exports = registered.factory((identifier) => {
  assert.equal(identifier, 'react', `unexpected runtime import: ${identifier}`)
  return reactStub
})
assert.equal(typeof exports.apply, 'function')
assert.deepEqual(Array.from(exports.inject), ['slots', 'theme', 'locale'])
assert.ok(bundle.includes('settings.section.icon'), 'bundle must register the settings rail icon')
assert.ok(bundle.includes('dsh-wallpaper-host'), 'bundle must register the always-on style host')
assert.ok(bundle.includes('--dswp-header-h'), 'host must publish the conversation header height')
assert.ok(bundle.includes('.dswp-videoLayer'), 'bundle must include the video wallpaper layer styles')
assert.ok(bundle.includes('MediaRecorder'), 'bundle must include the local video re-encoder')
const iconSource = read('src/client/ui/icon.js')
assert.ok(iconSource.includes('currentColor'), 'settings rail icon must inherit the shell label colour')
assert.ok(!/['"]#[0-9a-f]{3,8}['"]/i.test(iconSource), 'settings rail icon must not hardcode colours')

console.log('checks passed: manifest, resources, dictionaries, palettes, tokens, built bundle')
