/**
 * Server-render the settings page and the always-on host with React 19 in
 * Node. This is a static rendering smoke test only: it never starts DSH and
 * never touches a browser, IndexedDB, or a profile.
 */

import assert from 'node:assert/strict'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { en, zh } from '../src/client/i18n.js'
import { defaultSettings, normalizeSettings } from '../src/client/store.js'
import { APP_CSS, GLASS_CSS } from '../src/client/styles.js'
import { WallpaperHost } from '../src/client/ui/host.js'
import { WallpaperIcon } from '../src/client/ui/icon.js'
import { WallpaperPage } from '../src/client/ui/page.js'

const base = defaultSettings()

function translator(dictionary, missing) {
  return (key, params) => {
    if (!(key in dictionary)) {
      missing.add(key)
      return key
    }
    const template = dictionary[key]
    if (params === undefined) return template
    return template.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match))
  }
}

function settingsWith({ theme, effect, wallpaper, components, tab }) {
  return normalizeSettings({
    ...base,
    ...(theme === undefined ? {} : { theme: { ...base.theme, ...theme } }),
    ...(effect === undefined ? {} : { effect: { ...base.effect, ...effect } }),
    ...(wallpaper === undefined
      ? {}
      : {
        wallpaper: {
          ...base.wallpaper,
          ...wallpaper,
          video: { ...base.wallpaper.video, ...(wallpaper.video ?? {}) },
          slideshow: { ...base.wallpaper.slideshow, ...(wallpaper.slideshow ?? {}) },
        },
      }),
    ...(components === undefined ? {} : { components }),
    ...(tab === undefined ? {} : { ui: { tab } }),
  })
}

const sampleImages = [
  {
    id: 'a',
    name: '山间晨雾.jpg',
    path: 'sample/山间晨雾.jpg',
    kind: 'file',
    size: 121000,
    width: 1920,
    height: 1080,
    addedAt: 1,
    src: 'blob:https://localhost/a',
  },
  {
    id: 'b',
    name: 'misty-lake.png',
    path: 'https://example.com/images/misty-lake.png',
    kind: 'url',
    size: 0,
    width: 0,
    height: 0,
    addedAt: 2,
    src: 'https://example.com/images/misty-lake.png',
  },
]

const sampleVideo = {
  id: 'v',
  name: 'night-sky.webm',
  path: 'https://example.com/videos/night-sky.webm',
  kind: 'url',
  media: 'video',
  size: 0,
  width: 1920,
  height: 1080,
  duration: 18,
  addedAt: 3,
  src: 'https://example.com/videos/night-sky.webm',
  thumbSrc: null,
  optimizedSrc: null,
  optimized: null,
}

function snapshot(settings, patch = {}) {
  const images = patch.images ?? []
  const activeImage = images.find((image) => image.id === settings.wallpaper.activeId) ?? null
  return {
    settings,
    images,
    imagesReady: true,
    scheme: 'light',
    layers: { a: { url: null, opacity: 0 }, b: { url: null, opacity: 0 } },
    activeImage,
    activeVideoSrc: activeImage?.media === 'video' ? activeImage.src : null,
    wallpaperActive: settings.wallpaper.enabled && activeImage !== null,
    importing: null,
    transcode: null,
    notice: null,
    ...patch,
  }
}

function storeFor(state) {
  return {
    subscribe() { return () => {} },
    getSnapshot() { return state },
  }
}

const scenarios = [
  {
    name: 'theme tab / official / empty library',
    state: snapshot(settingsWith({}), {}),
    includes: ['dswp-themeGrid', 'dswp-previewStage', 'dswp-tabs', 'role="tablist"'],
    excludes: ['dswp-customPanel', 'dswp-pvWallpaper', 'dswp-empty', 'dswp-gallery'],
    textKeys: ['theme.preset.official.name', 'preview.title', 'theme.heading', 'nav.wallpaper'],
  },
  {
    name: 'theme tab / custom palette / dark preview',
    state: snapshot(settingsWith({
      theme: {
        presetId: 'custom',
        custom: {
          light: { bg: '#fff8ef', surface: '#fffdf8', sidebar: '#f4e8d5', text: '#22180e', accent: '#9b4a12' },
          dark: { bg: '#16120d', surface: '#221c15', sidebar: '#1b1610', text: '#f4eadb', accent: '#e2a15a' },
        },
      },
    }), {
      images: [],
      scheme: 'light',
    }),
    includes: ['dswp-customPanel', 'dswp-colorGrid', 'type="color"', '#22180E'],
    excludes: ['dswp-pvWallpaper', 'dswp-empty'],
    textKeys: ['theme.customEditor'],
  },
  {
    name: 'wallpaper tab / empty library',
    state: snapshot(settingsWith({ tab: 'wallpaper' }), {}),
    includes: ['dswp-empty', 'dswp-toolbar', 'dswp-urlRow'],
    excludes: ['dswp-themeGrid', 'dswp-customPanel', 'dswp-pvWallpaper'],
    textKeys: ['wallpaper.heading', 'wallpaper.empty'],
  },
  {
    name: 'wallpaper tab / rich / importing',
    state: snapshot(settingsWith({
      tab: 'wallpaper',
      theme: { presetId: 'pine' },
      effect: { mode: 'liquid' },
      wallpaper: {
        enabled: true,
        activeId: 'b',
        fit: 'contain',
        brightness: 1.1,
        slideshow: { enabled: true, intervalSec: 60, shuffle: true, transitionMs: 1200 },
      },
    }), {
      images: sampleImages,
      scheme: 'dark',
      layers: { a: { url: 'blob:https://localhost/a', opacity: 1 }, b: { url: 'https://example.com/images/misty-lake.png', opacity: 1 } },
      importing: { done: 1, total: 3, mode: 'files' },
      notice: { code: 'importedPartial', tone: 'info', params: { added: 2, skipped: 1, failed: 0 } },
    }),
    includes: [
      'dswp-pvWallpaper',
      'misty-lake.png',
      'dswp-progressTrack',
      'dswp-progressBar',
      'aria-valuenow="1"',
      'data-active="true"',
      'dswp-thumbBadge',
      'value="60" selected=""',
    ],
    excludes: ['dswp-empty', 'dswp-themeGrid'],
    textKeys: ['wallpaper.pickHint', 'effect.mode.liquid'],
  },
  {
    name: 'wallpaper tab / selected but disabled / preparing next',
    state: snapshot(settingsWith({
      tab: 'wallpaper',
      wallpaper: { enabled: false, activeId: 'a' },
    }), {
      images: sampleImages,
      scheme: 'light',
      layers: { a: { url: sampleImages[0].src, opacity: 1 }, b: { url: null, opacity: 0 } },
      advancing: true,
      notice: { code: 'importCancelled', tone: 'info', params: { added: 1, skipped: 1, failed: 0 } },
    }),
    includes: ['dswp-thumbBadge', 'dswp-noticeClose'],
    excludes: ['dswp-pvWallpaper', 'dswp-progressTrack'],
    textKeys: ['wallpaper.preparingNext'],
  },
  {
    name: 'effect tab / liquid',
    state: snapshot(settingsWith({ tab: 'effect', effect: { mode: 'liquid' } }), {}),
    includes: ['dswp-rangeField', 'dswp-hintBox'],
    excludes: ['dswp-themeGrid', 'dswp-empty'],
    textKeys: ['effect.heading', 'effect.mode.liquid', 'effect.inactive'],
  },
  {
    name: 'advanced tab / mixed overrides',
    state: snapshot(settingsWith({
      tab: 'advanced',
      components: { sidebar: { mode: 'solid' } },
    }), {}),
    includes: ['dswp-componentPicker', 'dswp-componentPanel'],
    excludes: ['dswp-themeGrid', 'dswp-empty'],
    textKeys: ['advanced.heading', 'advanced.overrideEnable', 'advanced.custom'],
  },
  {
    name: 'wallpaper tab / active video / optimizing',
    state: snapshot(settingsWith({
      tab: 'wallpaper',
      wallpaper: {
        enabled: true,
        activeId: 'v',
        video: { playbackRate: 1.5, maxResolution: 720, maxFps: 24 },
      },
    }), {
      images: [...sampleImages, sampleVideo],
      transcode: { imageId: 'v', key: '720|24', progress: 0.42 },
    }),
    includes: [
      'dswp-pvVideoBadge',
      'dswp-thumbMediaBadge',
      'dswp-progressTrack',
      'aria-valuenow="42"',
      'value="1.5"',
    ],
    excludes: ['dswp-pvWallpaper', 'dswp-empty'],
    textKeys: [
      'wallpaper.videoHeading',
      'wallpaper.videoDesc',
      'wallpaper.videoSpeedLabel',
      'wallpaper.videoQualityHint',
      'wallpaper.cancelOptimize',
    ],
  },
]

const manyImages = Array.from({ length: 30 }, (_, index) => ({
  id: `m${index}`,
  name: `photo-${index}.jpg`,
  path: `folder/photo-${index}.jpg`,
  kind: 'file',
  size: 900_000,
  width: 4000,
  height: 3000,
  addedAt: index,
  src: `blob:many/${index}`,
  thumbSrc: `blob:many-thumb/${index}`,
}))
scenarios.push({
  name: 'wallpaper tab / 30 images are paged',
  state: snapshot(settingsWith({ tab: 'wallpaper' }), { images: manyImages }),
  includes: ['blob:many-thumb/0', 'photo-0.jpg'],
  excludes: ['blob:many/0"'],
  counts: { 'class="dswp-thumb"': 24 },
  textKeys: ['wallpaper.pickHint'],
})

const originalError = console.error
let renderErrors = []

try {
  console.error = (...args) => { renderErrors.push(args.map((value) => String(value)).join(' ')) }

  for (const [locale, dictionary] of [['zh', zh], ['en', en]]) {
    for (const scenario of scenarios) {
      const missing = new Set()
      const t = translator(dictionary, missing)
      const store = storeFor(scenario.state)
      const html = renderToStaticMarkup(React.createElement(WallpaperPage, { t, close() {}, store }))
      for (const needle of scenario.includes) assert.ok(html.includes(needle), `${scenario.name}/${locale}: missing ${needle}`)
      for (const needle of scenario.excludes) assert.ok(!html.includes(needle), `${scenario.name}/${locale}: unexpected ${needle}`)
      for (const [needle, expected] of Object.entries(scenario.counts ?? {})) {
        const actual = html.split(needle).length - 1
        assert.equal(actual, expected, `${scenario.name}/${locale}: expected ${expected} × ${needle}, found ${actual}`)
      }
      for (const key of scenario.textKeys ?? []) {
        assert.ok(html.includes(dictionary[key]), `${scenario.name}/${locale}: rendered text missing for ${key}`)
      }
      assert.deepEqual([...missing], [], `${scenario.name}/${locale}: missing translation keys`)
      assert.ok(html.includes('dswp-tabs'), `${scenario.name}/${locale}: tab navigation absent`)
      assert.ok(html.includes('role="tabpanel"'), `${scenario.name}/${locale}: active tab panel absent`)
    }
  }

  for (const [locale, dictionary] of [['zh', zh], ['en', en]]) {
    const missing = new Set()
    const t = translator(dictionary, missing)
    const inactiveStore = storeFor(snapshot(settingsWith({}), {}))
    const inactive = renderToStaticMarkup(React.createElement(WallpaperHost, { store: inactiveStore }))
    assert.ok(inactive.includes('data-dsh-wallpaper="page"'), `${locale}: page stylesheet absent`)
    assert.ok(!inactive.includes('data-dsh-wallpaper="glass"'), `${locale}: glass stylesheet should be inactive`)
    assert.ok(inactive.includes(APP_CSS.split('\n')[1]), `${locale}: page CSS text absent`)

    const activeSnapshot = snapshot(settingsWith({
      wallpaper: { enabled: true, activeId: 'a' },
    }), { images: sampleImages, activeImage: sampleImages[0], layers: { a: { url: sampleImages[0].src, opacity: 1 }, b: { url: null, opacity: 0 } } })
    const active = renderToStaticMarkup(React.createElement(WallpaperHost, { store: storeFor(activeSnapshot) }))
    assert.ok(active.includes('data-dsh-wallpaper="glass"'), `${locale}: glass stylesheet absent when active`)
    assert.ok(active.includes('body::before'), `${locale}: wallpaper layer CSS absent`)
    assert.ok(active.includes('[data-composer-card]'), `${locale}: composer material CSS absent`)

    const videoSnapshot = snapshot(settingsWith({
      wallpaper: { enabled: true, activeId: 'v' },
    }), { images: [sampleVideo] })
    const videoHost = renderToStaticMarkup(React.createElement(WallpaperHost, { store: storeFor(videoSnapshot) }))
    assert.ok(videoHost.includes('data-dsh-wallpaper="glass"'), `${locale}: glass stylesheet absent for a video`)
    assert.ok(videoHost.includes('.dswp-videoLayer'), `${locale}: video layer CSS absent`)

    assert.deepEqual([...missing], [], `${locale}: missing translation keys in host`)
    assert.ok(GLASS_CSS.includes('backdrop-filter'), 'glass stylesheet should contain real blur rules')
  }
} finally {
  console.error = originalError
}

assert.deepEqual(renderErrors, [], `React rendered errors or warnings:\n${renderErrors.join('\n')}`)

const icon = renderToStaticMarkup(React.createElement(WallpaperIcon, { size: 16 }))
assert.ok(icon.includes('viewBox="0 0 16 16"'), 'settings nav icon uses a 16px viewBox')
assert.ok(icon.includes('aria-hidden="true"'), 'settings nav icon is decorative for assistive tech')
assert.ok(icon.includes('currentColor'), 'settings nav icon inherits the shell label colour')
assert.ok(!/fill="#[0-9a-f]/i.test(icon) && !/stroke="#[0-9a-f]/i.test(icon), 'settings nav icon must not hardcode colours')

console.log('render check passed: page tabs and host server-render in zh/en for theme, wallpaper, effect, advanced, custom, disabled, and paged states')
