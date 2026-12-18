/** Settings page: theme gallery, wallpaper library, material controls, advanced per-component panel. */

import * as React from 'react'
import {
  COMPONENT_IDS,
  CUSTOM_PRESET_ID,
  EFFECT_MODES,
  PRESETS,
  paletteContrast,
  resolvePalette,
} from '../palettes.js'
import {
  BRIGHTNESS_RANGE,
  FIT_VALUES,
  GALLERY_PAGE_SIZE,
  MAX_FILE_BYTES,
  MAX_IMAGES,
  MAX_VIDEO_BYTES,
  SLIDESHOW_INTERVALS,
  TRANSITION_RANGE,
  UI_TABS,
  VIDEO_FPS_LIMITS,
  VIDEO_RATE_RANGE,
  VIDEO_RESOLUTIONS,
} from '../store.js'
import { hasMatchingOptimizedCopy, videoOptimizationApplies } from '../video.js'
import { ColorField, ConfirmButton, RangeField, RemoveButton, Segmented, Switch, ThumbImage } from './controls.js'
import { h } from './helpers.js'
import { PreviewStage } from './preview.js'

const { useEffect, useId, useRef, useState, useSyncExternalStore } = React
const THEME_FIELDS = ['bg', 'surface', 'sidebar', 'text', 'accent']
const COMPONENT_MODE_OPTIONS = ['solid', 'none', 'frosted', 'liquid']
const SELF_DISMISSING_NOTICES = new Set([
  'imported',
  'urlAdded',
  'imagesCleared',
  'removed',
  'urlExists',
  'noImagesFound',
  'optimizeCancelled',
])

function percent(value) {
  return `${Math.round(value)}%`
}

function px(value) {
  return `${Math.round(value)} px`
}

function ms(value) {
  return `${Math.round(value)} ms`
}

function rate(value) {
  return `${Number(Number(value).toFixed(2))}×`
}

/**
 * Field descriptors for one material. `solid` has no adjustable parameters;
 * `none` hides blur and saturation; `highlight` only exists for liquid glass.
 */
function paramFields(t, effect) {
  if (effect.mode === 'solid') return []
  const fields = [{
    key: 'opacity',
    label: t('effect.opacity'),
    value: Math.round(effect.opacity * 100),
    min: 25,
    max: 100,
    step: 1,
    format: percent,
    toValue: (value) => value / 100,
  }]
  if (effect.mode !== 'none') {
    fields.push({
      key: 'blur',
      label: t('effect.blur'),
      value: effect.blur,
      min: 0,
      max: 40,
      step: 1,
      format: px,
      toValue: (value) => value,
    }, {
      key: 'saturation',
      label: t('effect.saturation'),
      value: Math.round(effect.saturation * 100),
      min: 100,
      max: 250,
      step: 5,
      format: percent,
      toValue: (value) => value / 100,
    })
  }
  if (effect.mode === 'liquid') {
    fields.push({
      key: 'highlight',
      label: t('effect.highlight'),
      value: Math.round(effect.highlight * 100),
      min: 0,
      max: 100,
      step: 1,
      format: percent,
      toValue: (value) => value / 100,
    })
  }
  fields.push({
    key: 'border',
    label: t('effect.border'),
    value: Math.round(effect.border * 100),
    min: 0,
    max: 100,
    step: 1,
    format: percent,
    toValue: (value) => value / 100,
  }, {
    key: 'shadow',
    label: t('effect.shadow'),
    value: Math.round(effect.shadow * 100),
    min: 0,
    max: 100,
    step: 1,
    format: percent,
    toValue: (value) => value / 100,
  })
  return fields
}

function ParamSliders({ t, effect, onChange }) {
  return h(React.Fragment, null, paramFields(t, effect).map((field) => h(RangeField, {
    key: field.key,
    label: field.label,
    value: field.value,
    min: field.min,
    max: field.max,
    step: field.step,
    format: field.format,
    onChange: (value) => { onChange(field.key, field.toValue(value)) },
  })))
}

function ThemeSwatch({ light, dark }) {
  return h('span', { className: 'dswp-themeSwatch', 'aria-hidden': true },
    [light, dark].map((palette, index) => h('span', {
      key: index,
      className: 'dswp-themeSwatchRow',
      style: { background: palette.bg },
    },
    h('span', { className: 'dswp-themeSwatchSidebar', style: { background: palette.sidebar } }),
    h('span', { className: 'dswp-themeSwatchSurface', style: { background: palette.surface } },
      h('span', { className: 'dswp-themeSwatchText', style: { background: palette.text } }),
      h('span', { className: 'dswp-themeSwatchAccent', style: { background: palette.accent } })))))
}

/**
 * @param {object} props
 * @param {(key: string, params?: object) => string} props.t
 * @param {() => void} [props.close]
 * @param {import('../store.js').WallpaperStore} props.store
 */
export function WallpaperPage({ t, close, store }) {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
  const { settings, images, scheme } = snapshot
  const [previewScheme, setPreviewScheme] = useState(scheme)
  const [urlValue, setUrlValue] = useState('')
  const [selectedComponent, setSelectedComponent] = useState('sidebar')
  const [pendingFocus, setPendingFocus] = useState(null)
  const [visibleCount, setVisibleCount] = useState(GALLERY_PAGE_SIZE)
  const fileInput = useRef(null)
  const folderInput = useRef(null)
  const addFileButtonRef = useRef(null)
  const thumbRefs = useRef(new Map())
  const tabRefs = useRef(new Map())
  const contrastId = useId()
  const contrastStatusId = useId()

  useEffect(() => { setPreviewScheme(scheme) }, [scheme])
  useEffect(() => {
    const input = folderInput.current
    if (input === null) return
    input.setAttribute('webkitdirectory', '')
    input.setAttribute('directory', '')
  }, [])

  const busy = snapshot.importing !== null
  const themeId = settings.theme.presetId
  const isCustomTheme = themeId === CUSTOM_PRESET_ID
  const slideshow = settings.wallpaper.slideshow
  const activeImage = snapshot.activeImage
  const videoSettings = settings.wallpaper.video
  const hasVideos = images.some((image) => image.media === 'video')
  const activeVideo = activeImage !== null && activeImage.media === 'video'
  const activeRemoteVideo = activeVideo && activeImage.kind === 'url'
  const localVideoActive = activeVideo && !activeRemoteVideo
  const videoNeedsOptimize = localVideoActive
    && videoOptimizationApplies(activeImage, videoSettings)
  const videoOptimized = activeVideo && hasMatchingOptimizedCopy(activeImage, videoSettings)
  const transcode = snapshot.transcode ?? null
  const optimizingActive = transcode !== null && activeImage !== null && transcode.imageId === activeImage.id
  const transcodePercent = transcode === null ? 0 : Math.min(100, Math.round((transcode.progress ?? 0) * 100))
  const canSlideshow = images.length >= 2
  const wallpaperShown = snapshot.wallpaperActive
  const themeLabel = t(`theme.preset.${themeId}.name`)
  const effectLabel = t(`effect.mode.${settings.effect.mode}`)
  const previewMeta = activeImage === null
    ? t('preview.metaNoWallpaper', { theme: themeLabel })
    : wallpaperShown
      ? t('preview.meta', {
        theme: themeLabel,
        wallpaper: activeImage.name,
        effect: effectLabel,
      })
      : t('preview.metaDisabled', { theme: themeLabel, wallpaper: activeImage.name })

  const pickFiles = (kind) => (event) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (files.length > 0) void store.addFiles(files, kind)
  }
  const openPicker = (ref) => () => {
    if (busy) return
    ref.current?.click()
  }
  const addUrl = async () => {
    const raw = urlValue.trim()
    if (raw === '' || busy) return
    const accepted = await store.addImageUrl(raw)
    if (accepted) setUrlValue('')
  }

  const importing = snapshot.importing
  const importingText = importing === null
    ? ''
    : importing.mode === 'url'
      ? t('wallpaper.urlChecking')
      : t('wallpaper.importing', { done: importing.done, total: importing.total })
  const importingPercent = importing === null || importing.total <= 0
    ? 0
    : Math.min(100, Math.round((importing.done / importing.total) * 100))
  const notice = snapshot.notice
  const noticeText = notice === null ? '' : t(`status.${notice.code}`, notice.params ?? {})
  const activeTab = UI_TABS.includes(settings.ui.tab) ? settings.ui.tab : 'theme'

  useEffect(() => {
    if (notice === null || notice.tone === 'error' || !SELF_DISMISSING_NOTICES.has(notice.code)) return undefined
    const timer = setTimeout(() => { store.dismissNotice() }, 8000)
    return () => { clearTimeout(timer) }
  }, [notice, store])

  useEffect(() => {
    if (pendingFocus === null) return undefined
    const target = pendingFocus === 'add'
      ? addFileButtonRef.current
      : thumbRefs.current.get(pendingFocus)
    if (target && typeof target.focus === 'function') target.focus()
    setPendingFocus(null)
    return undefined
  }, [pendingFocus, images])

  const previewCard = h('div', { className: 'dswp-previewCard' },
    h('div', { className: 'dswp-inlineHead' },
      h('h3', { className: 'dswp-previewTitle' }, t('preview.title')),
      h('div', { className: 'dswp-previewControls' },
        h(Segmented, {
          value: previewScheme,
          options: [
            { value: 'light', label: t('preview.light') },
            { value: 'dark', label: t('preview.dark') },
          ],
          onChange: setPreviewScheme,
          label: t('preview.schemeLabel'),
        }),
        typeof close === 'function'
          ? h('button', {
            type: 'button',
            className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
            onClick: () => { close() },
          }, t('preview.closeSettings'))
          : null)),
    h(PreviewStage, { t, settings, snapshot, scheme: previewScheme }),
    h('p', { className: 'dswp-previewMeta' }, previewMeta),
    h('p', { className: 'dswp-previewMeta' }, t('preview.note')))

  const renderThemeCard = (id) => {
    const light = resolvePalette(id, settings.theme.custom, 'light')
    const dark = resolvePalette(id, settings.theme.custom, 'dark')
    return h('button', {
      key: id,
      type: 'button',
      className: 'dswp-themeCard',
      'aria-pressed': themeId === id,
      onClick: () => { store.setPreset(id) },
    },
    h(ThemeSwatch, { light, dark }),
    h('span', { className: 'dswp-themeName' }, t(`theme.preset.${id}.name`)))
  }

  const customPalette = resolvePalette(CUSTOM_PRESET_ID, settings.theme.custom, previewScheme)
  const contrast = paletteContrast(customPalette)
  const contrastLow = contrast.minimum < 4.5
  const contrastText = t('theme.custom.contrast', {
    scheme: t(`theme.scheme.${previewScheme}`),
    bg: contrast.bg.toFixed(1),
    surface: contrast.surface.toFixed(1),
    sidebar: contrast.sidebar.toFixed(1),
  })
  const customEditor = isCustomTheme
    ? h('div', { className: 'dswp-customPanel' },
      h('div', { className: 'dswp-inlineHead' },
        h('h4', { className: 'dswp-subheading' }, t('theme.customEditor')),
        h('span', { className: 'dswp-muted dswp-small' }, t('theme.custom.editing', {
          scheme: t(`theme.scheme.${previewScheme}`),
        }))),
      h('div', { className: 'dswp-colorGrid' }, THEME_FIELDS.map((field) => h(ColorField, {
        key: field,
        label: t(`theme.field.${field}`),
        value: customPalette[field],
        describedBy: `${contrastId} ${contrastStatusId}`,
        onChange: (hex) => { store.setCustomColor(previewScheme, field, hex) },
      }))),
      h('p', { id: contrastId, className: 'dswp-contrast', 'data-low': contrastLow ? 'true' : undefined }, contrastText),
      h('p', { id: contrastStatusId, className: 'dswp-contrast', 'data-low': contrastLow ? 'true' : undefined },
        t(contrastLow ? 'theme.custom.contrastLow' : 'theme.custom.contrastGood')),
      h('p', { className: 'dswp-previewMeta' }, t('theme.custom.accentNote')),
      h('div', { className: 'dswp-btnRow' },
        h('button', {
          type: 'button',
          className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
          onClick: () => { store.resetCustomPalette() },
        }, t('theme.custom.reset'))))
    : null

  const themeSection = h('section', { className: 'dswp-section' },
    h('div', { className: 'dswp-sectionHead' },
      h('h3', { className: 'dswp-sectionHeading' }, t('theme.heading')),
      h('p', { className: 'dswp-sectionDesc' }, t('theme.desc'))),
    h('div', { className: 'dswp-themeGrid' },
      PRESETS.map((preset) => preset.id).concat(CUSTOM_PRESET_ID).map(renderThemeCard)),
    h('p', { className: 'dswp-sectionDesc' }, t(`theme.preset.${themeId}.desc`)),
    isCustomTheme
      ? customEditor
      : h('div', { className: 'dswp-btnRow' },
        h('button', {
          type: 'button',
          className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
          onClick: () => { store.copyCurrentToCustom() },
        }, t('theme.copyToCustom'))))

  const renderThumb = (image) => {
    const active = image.id === settings.wallpaper.activeId
    return h('div', {
      key: image.id,
      className: 'dswp-thumb',
      'data-active': active ? 'true' : undefined,
    },
    h('button', {
      ref: (node) => {
        if (node) thumbRefs.current.set(image.id, node)
        else thumbRefs.current.delete(image.id)
      },
      type: 'button',
      className: 'dswp-thumbButton',
      'aria-pressed': active,
      'aria-label': t('wallpaper.selectAria', { name: image.name }),
      title: image.path || image.name,
      onClick: () => { store.setActiveImage(image.id) },
    },
    h(ThumbImage, {
      src: image.thumbSrc ?? (image.media === 'image' ? image.src : null),
      fallback: image.media === 'video' ? t('wallpaper.videoFallback') : t('wallpaper.broken'),
    }),
    image.media === 'video'
      ? h('span', { className: 'dswp-thumbMediaBadge', 'aria-hidden': true }, t('wallpaper.videoBadge'))
      : null),
    active ? h('span', { className: 'dswp-thumbBadge' }, t('wallpaper.currentBadge')) : null,
    h(RemoveButton, {
      label: t('wallpaper.removeAria', { name: image.name }),
      confirmLabel: t('wallpaper.removeConfirm'),
      title: t('wallpaper.removeTitle'),
      onRemove: () => {
        const index = images.findIndex((entry) => entry.id === image.id)
        const next = images[index + 1]?.id ?? images[index - 1]?.id ?? 'add'
        setPendingFocus(next)
        void store.removeImage(image.id)
      },
    }),
    h('span', { className: 'dswp-thumbName', title: image.path || image.name }, image.name))
  }

  // The gallery renders one page at a time; a 120-image library would
  // otherwise mount 120 cards (and their decodes) on every store update.
  const visibleLimit = Math.min(Math.max(visibleCount, GALLERY_PAGE_SIZE), Math.max(images.length, GALLERY_PAGE_SIZE))
  const visibleThumbnails = images.slice(0, visibleLimit).map(renderThumb)
  const hasMoreImages = images.length > visibleLimit

  const library = !snapshot.imagesReady
    ? h('p', { className: 'dswp-previewMeta' }, t('wallpaper.libraryLoading'))
    : images.length === 0
      ? h('div', { className: 'dswp-empty' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.empty')),
        h('span', null, t('wallpaper.emptyHint')))
      : h(React.Fragment, null,
        h('p', { className: 'dswp-previewMeta' },
          `${t('wallpaper.count', { count: images.length, max: MAX_IMAGES })} · ${t('wallpaper.pickHint')}`),
        h('div', { className: 'dswp-gallery' }, visibleThumbnails),
        hasMoreImages
          ? h('div', { className: 'dswp-galleryFooter' },
            h('button', {
              type: 'button',
              className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
              onClick: () => { setVisibleCount((count) => count + GALLERY_PAGE_SIZE) },
            }, t('wallpaper.loadMore', { shown: visibleThumbnails.length, total: images.length })))
          : null)

  const progress = importing !== null
    ? h('div', { className: 'dswp-progress' },
      h('div', { className: 'dswp-progressHead' },
        h('span', { className: 'dswp-progressText', role: 'status', 'aria-live': 'polite' }, importingText),
        importing.mode === 'files'
          ? h('button', {
            type: 'button',
            className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
            onClick: () => { store.cancelImport() },
          }, t('wallpaper.cancelImport'))
          : null),
      importing.mode === 'files'
        ? h('div', {
          className: 'dswp-progressTrack',
          role: 'progressbar',
          'aria-label': importingText,
          'aria-valuemin': 0,
          'aria-valuemax': importing.total,
          'aria-valuenow': importing.done,
        }, h('span', { className: 'dswp-progressBar', style: { width: `${importingPercent}%` } }))
        : null)
    : null

  const advancingStatus = snapshot.advancing
    ? h('p', { className: 'dswp-previewMeta', role: 'status' }, t('wallpaper.preparingNext'))
    : null

  const transcodeProgress = optimizingActive
    ? h('div', { className: 'dswp-progress' },
      h('div', { className: 'dswp-progressHead' },
        h('span', { className: 'dswp-progressText', role: 'status', 'aria-live': 'polite' },
          t('wallpaper.optimizing', { percent: transcodePercent })),
        h('button', {
          type: 'button',
          className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
          onClick: () => { store.cancelTranscode() },
        }, t('wallpaper.cancelOptimize'))),
      h('div', {
        className: 'dswp-progressTrack',
        role: 'progressbar',
        'aria-label': t('wallpaper.optimizing', { percent: transcodePercent }),
        'aria-valuemin': 0,
        'aria-valuemax': 100,
        'aria-valuenow': transcodePercent,
      }, h('span', { className: 'dswp-progressBar', style: { width: `${transcodePercent}%` } })))
    : null

  const videoControls = hasVideos
    ? h('div', { className: 'dswp-subsection' },
      h('h4', { className: 'dswp-subheading' }, t('wallpaper.videoHeading')),
      h('p', { className: 'dswp-sectionDesc' }, t('wallpaper.videoDesc')),
      h(RangeField, {
        label: t('wallpaper.videoSpeedLabel'),
        value: videoSettings.playbackRate,
        min: VIDEO_RATE_RANGE.min,
        max: VIDEO_RATE_RANGE.max,
        step: VIDEO_RATE_RANGE.step,
        format: rate,
        onChange: (value) => { store.setVideoPlaybackRate(value) },
      }),
      h('div', { className: 'dswp-row' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.videoResolutionLabel')),
        h(Segmented, {
          value: videoSettings.maxResolution,
          options: [
            { value: 0, label: t('wallpaper.videoResolution.original') },
            ...VIDEO_RESOLUTIONS.map((value) => ({
              value,
              label: t(`wallpaper.videoResolution.${value}`),
            })),
          ],
          onChange: (value) => { store.setVideoQuality({ maxResolution: value }) },
          label: t('wallpaper.videoResolutionLabel'),
        })),
      h('div', { className: 'dswp-row' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.videoFpsLabel')),
        h(Segmented, {
          value: videoSettings.maxFps,
          options: [
            { value: 0, label: t('wallpaper.videoFps.original') },
            ...VIDEO_FPS_LIMITS.map((value) => ({
              value,
              label: t(`wallpaper.videoFps.${value}`),
            })),
          ],
          onChange: (value) => { store.setVideoQuality({ maxFps: value }) },
          label: t('wallpaper.videoFpsLabel'),
        })),
      h('p', { className: 'dswp-previewMeta' }, t('wallpaper.videoQualityHint')),
      activeRemoteVideo
        ? h('p', { className: 'dswp-previewMeta' }, t('wallpaper.videoRemoteHint'))
        : null,
      transcodeProgress,
      videoNeedsOptimize && !videoOptimized && !optimizingActive
        ? h('div', { className: 'dswp-btnRow' },
          h('button', {
            type: 'button',
            className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
            onClick: () => { store.optimizeActiveVideo() },
          }, t('wallpaper.videoOptimize')))
        : null,
      videoOptimized
        ? h('p', { className: 'dswp-previewMeta' }, t('wallpaper.videoOptimized', {
          width: activeImage.optimized?.width ?? 0,
          height: activeImage.optimized?.height ?? 0,
        }))
        : null)
    : null

  const wallpaperSection = h('section', { className: 'dswp-section' },
    h('div', { className: 'dswp-sectionHead' },
      h('h3', { className: 'dswp-sectionHeading' }, t('wallpaper.heading')),
      h('p', { className: 'dswp-sectionDesc' }, t('wallpaper.desc'))),
    h('div', { className: 'dswp-row' },
      h('div', { className: 'dswp-rowText' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.enable')),
        h('span', { className: 'dswp-rowHint' }, t('wallpaper.enableHint'))),
      h(Switch, {
        checked: settings.wallpaper.enabled,
        onChange: (value) => { store.setWallpaperEnabled(value) },
        label: t('wallpaper.enable'),
      })),
    h('input', {
      ref: fileInput,
      type: 'file',
      accept: 'image/*,video/*',
      multiple: true,
      className: 'dswp-hidden',
      tabIndex: -1,
      'aria-hidden': true,
      onChange: pickFiles('file'),
    }),
    h('input', {
      ref: folderInput,
      type: 'file',
      multiple: true,
      className: 'dswp-hidden',
      tabIndex: -1,
      'aria-hidden': true,
      onChange: pickFiles('folder'),
    }),
    h('div', { className: 'dswp-toolbar' },
      h('button', {
        ref: addFileButtonRef,
        type: 'button',
        className: 'dswp-btn dswp-btnPrimary',
        disabled: busy,
        onClick: openPicker(fileInput),
      }, t('wallpaper.addFile')),
      h('button', {
        type: 'button',
        className: 'dswp-btn dswp-btnOutline',
        disabled: busy,
        onClick: openPicker(folderInput),
      }, t('wallpaper.addFolder')),
      h('button', {
        type: 'button',
        className: 'dswp-btn dswp-btnOutline',
        disabled: busy || snapshot.advancing || !canSlideshow,
        onClick: () => { void store.nextImage() },
      }, t('wallpaper.next')),
      h(ConfirmButton, {
        label: t('wallpaper.clear'),
        confirmLabel: t('wallpaper.clearConfirm'),
        disabled: busy || images.length === 0,
        className: 'dswp-btnSmall dswp-btnDanger',
        title: t('wallpaper.clearHint'),
        onConfirm: () => { void store.clearImages() },
      })),
    h('p', { className: 'dswp-previewMeta' }, t('wallpaper.limitsHint', {
      imageMax: Math.round(MAX_FILE_BYTES / 1024 / 1024),
      videoMax: Math.round(MAX_VIDEO_BYTES / 1024 / 1024),
      max: MAX_IMAGES,
    })),
    h('div', { className: 'dswp-urlRow' },
      h('input', {
        type: 'url',
        className: 'dswp-input',
        value: urlValue,
        placeholder: t('wallpaper.urlPlaceholder'),
        'aria-label': t('wallpaper.urlLabel'),
        disabled: busy,
        onChange: (event) => { setUrlValue(event.target.value) },
        onKeyDown: (event) => {
          if (event.key !== 'Enter') return
          event.preventDefault()
          void addUrl()
        },
      }),
      h('button', {
        type: 'button',
        className: 'dswp-btn dswp-btnOutline',
        disabled: busy || urlValue.trim() === '',
        onClick: () => { void addUrl() },
      }, t('wallpaper.addUrl'))),
    progress,
    advancingStatus,
    notice === null
      ? null
      : h('div', {
        className: 'dswp-notice',
        role: notice.tone === 'error' ? 'alert' : 'status',
        'data-tone': notice.tone === 'error' ? 'error' : 'info',
      },
      h('span', { className: 'dswp-noticeText' }, noticeText),
      h('button', {
        type: 'button',
        className: 'dswp-noticeClose',
        'aria-label': t('status.dismiss'),
        title: t('status.dismiss'),
        onClick: () => { store.dismissNotice() },
      }, h('span', { 'aria-hidden': true }, '×'))),
    library,
    videoControls,
    h('div', { className: 'dswp-row' },
      h('div', { className: 'dswp-rowText' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.fitLabel'))),
      h(Segmented, {
        value: settings.wallpaper.fit,
        options: FIT_VALUES.map((fit) => ({ value: fit, label: t(`wallpaper.fit.${fit}`) })),
        onChange: (fit) => { store.setFit(fit) },
        label: t('wallpaper.fitLabel'),
      })),
    h(RangeField, {
      label: t('wallpaper.brightnessLabel'),
      value: Math.round(settings.wallpaper.brightness * 100),
      min: Math.round(BRIGHTNESS_RANGE.min * 100),
      max: Math.round(BRIGHTNESS_RANGE.max * 100),
      step: Math.round(BRIGHTNESS_RANGE.step * 100),
      format: percent,
      onChange: (value) => { store.setBrightness(value / 100) },
    }),
    h('div', { className: 'dswp-subsection' },
      h('h4', { className: 'dswp-subheading' }, t('wallpaper.slideshowHeading')),
      h('div', { className: 'dswp-row' },
        h('div', { className: 'dswp-rowText' },
          h('span', { className: 'dswp-rowLabel' }, t('wallpaper.slideshowEnable')),
          h('span', { className: 'dswp-rowHint' }, canSlideshow
            ? t('wallpaper.slideshowEnableHint')
            : t('wallpaper.slideshowNeedTwo'))),
        h(Switch, {
          checked: slideshow.enabled && canSlideshow,
          disabled: !canSlideshow,
          onChange: (value) => { store.setSlideshow({ enabled: value }) },
          label: t('wallpaper.slideshowEnable'),
        })),
      h('div', { className: 'dswp-row', 'data-disabled': slideshow.enabled ? undefined : 'true' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.intervalLabel')),
        h('select', {
          className: 'dswp-select',
          value: slideshow.intervalSec,
          disabled: !slideshow.enabled || !canSlideshow,
          'aria-label': t('wallpaper.intervalLabel'),
          onChange: (event) => { store.setSlideshow({ intervalSec: Number(event.target.value) }) },
        }, SLIDESHOW_INTERVALS.map((seconds) => h('option', {
          key: seconds,
          value: seconds,
        }, t(`wallpaper.interval.${seconds}`))))),
      h('div', { className: 'dswp-row', 'data-disabled': slideshow.enabled ? undefined : 'true' },
        h('span', { className: 'dswp-rowLabel' }, t('wallpaper.shuffleLabel')),
        h(Switch, {
          checked: slideshow.shuffle,
          disabled: !slideshow.enabled || !canSlideshow,
          onChange: (value) => { store.setSlideshow({ shuffle: value }) },
          label: t('wallpaper.shuffleLabel'),
        })),
      h(RangeField, {
        label: t('wallpaper.transitionLabel'),
        value: slideshow.transitionMs,
        min: TRANSITION_RANGE.min,
        max: TRANSITION_RANGE.max,
        step: TRANSITION_RANGE.step,
        format: ms,
        onChange: (value) => { store.setSlideshow({ transitionMs: value }) },
      })))

  const effect = settings.effect
  const effectSection = h('section', { className: 'dswp-section' },
    h('div', { className: 'dswp-sectionHead' },
      h('h3', { className: 'dswp-sectionHeading' }, t('effect.heading')),
      h('p', { className: 'dswp-sectionDesc' }, t('effect.desc'))),
    wallpaperShown ? null : h('div', { className: 'dswp-hintBox' }, t('effect.inactive')),
    h(Segmented, {
      value: effect.mode,
      options: EFFECT_MODES.map((mode) => ({ value: mode, label: t(`effect.mode.${mode}`) })),
      onChange: (mode) => { store.setEffectMode(mode) },
      label: t('effect.heading'),
    }),
    h('p', { className: 'dswp-sectionDesc' }, t(`effect.modeHint.${effect.mode}`)),
    h(ParamSliders, {
      t,
      effect,
      onChange: (key, value) => { store.setEffectParam(key, value) },
    }),
    effect.opacity < 0.5
      ? h('p', { className: 'dswp-contrast', 'data-low': 'true' }, t('effect.opacityLow'))
      : null,
    h('div', { className: 'dswp-btnRow' },
      h('button', {
        type: 'button',
        className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
        onClick: () => { store.resetEffectParams() },
      }, t('effect.reset'))),
    h('p', { className: 'dswp-previewMeta' }, t('effect.advancedNote')))

  const componentId = COMPONENT_IDS.includes(selectedComponent) ? selectedComponent : 'sidebar'
  const componentOverride = settings.components[componentId]
  const componentName = t(`advanced.component.${componentId}`)
  const globalModeLabel = t(`effect.mode.${settings.effect.mode}`)

  const advancedSection = h('section', { className: 'dswp-section' },
    h('div', { className: 'dswp-sectionHead' },
      h('h3', { className: 'dswp-sectionHeading' }, t('advanced.heading')),
      h('p', { className: 'dswp-sectionDesc' }, t('advanced.desc'))),
    h('div', { className: 'dswp-componentPicker' },
      COMPONENT_IDS.map((id) => h('button', {
        key: id,
        type: 'button',
        className: 'dswp-componentChip',
        'aria-pressed': id === componentId,
        onClick: () => { setSelectedComponent(id) },
      },
      h('span', { className: 'dswp-componentChipName' }, t(`advanced.component.${id}`)),
      h('span', { className: 'dswp-componentChipState' }, settings.components[id] === undefined
        ? t('advanced.inherit')
        : t('advanced.custom'))))),
    h('div', { className: 'dswp-componentPanel' },
      h('div', { className: 'dswp-sectionHead' },
        h('h4', { className: 'dswp-subheading' }, componentName),
        h('p', { className: 'dswp-sectionDesc' }, t(`advanced.componentDesc.${componentId}`))),
      componentId === 'header' || componentId === 'titlebar'
        ? h('p', { className: 'dswp-previewMeta' }, t('advanced.tip.narrow'))
        : null,
      h('div', { className: 'dswp-row' },
        h('span', { className: 'dswp-rowLabel' }, t('advanced.overrideEnable')),
        h(Switch, {
          checked: componentOverride !== undefined,
          onChange: (value) => { store.setComponentEnabled(componentId, value) },
          label: `${componentName} · ${t('advanced.overrideEnable')}`,
        })),
      componentOverride === undefined
        ? h('div', { className: 'dswp-hintBox' }, t('advanced.inheritsGlobal', { mode: globalModeLabel }))
        : h(React.Fragment, null,
          h(Segmented, {
            value: componentOverride.mode,
            options: COMPONENT_MODE_OPTIONS.map((mode) => ({
              value: mode,
              label: t(`effect.mode.${mode}`),
            })),
            onChange: (mode) => { store.setComponentMode(componentId, mode) },
            label: `${componentName} ${t('advanced.modeLabel')}`,
          }),
          h('p', { className: 'dswp-sectionDesc' }, t(`effect.modeHint.${componentOverride.mode}`)),
          h(ParamSliders, {
            t,
            effect: componentOverride,
            onChange: (key, value) => { store.setComponentParam(componentId, key, value) },
          }),
          componentOverride.mode !== 'solid' && componentOverride.opacity < 0.5
            ? h('p', { className: 'dswp-contrast', 'data-low': 'true' }, t('effect.opacityLow'))
            : null,
          componentOverride.mode === 'solid'
            ? null
            : h('div', { className: 'dswp-btnRow' },
              h('button', {
                type: 'button',
                className: 'dswp-btn dswp-btnOutline dswp-btnSmall',
                onClick: () => { store.resetComponentParams(componentId) },
              }, t('advanced.reset'))))))

  const sections = {
    theme: themeSection,
    wallpaper: wallpaperSection,
    effect: effectSection,
    advanced: advancedSection,
  }
  const moveTab = (event) => {
    const index = UI_TABS.indexOf(activeTab)
    let next = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % UI_TABS.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + UI_TABS.length) % UI_TABS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = UI_TABS.length - 1
    if (next < 0) return
    event.preventDefault()
    const nextTab = UI_TABS[next]
    store.setTab(nextTab)
    tabRefs.current.get(nextTab)?.focus()
  }
  const tabNav = h('div', { className: 'dswp-tabs', role: 'tablist', 'aria-label': t('nav.label') },
    UI_TABS.map((id) => h('button', {
      key: id,
      ref: (node) => {
        if (node) tabRefs.current.set(id, node)
        else tabRefs.current.delete(id)
      },
      id: `dswp-tab-${id}`,
      type: 'button',
      role: 'tab',
      className: 'dswp-tab',
      'aria-selected': id === activeTab,
      'aria-controls': id === activeTab ? `dswp-tabpanel-${id}` : undefined,
      tabIndex: id === activeTab ? 0 : -1,
      onClick: () => { store.setTab(id) },
      onKeyDown: moveTab,
    }, t(`nav.${id}`))))

  return h('div', { className: 'dswp-page' },
    h('div', { className: 'dswp-sectionHead' },
      h('h2', { className: 'dswp-pageTitle' }, t('section.title')),
      h('p', { className: 'dswp-pageIntro' }, t('page.intro'))),
    previewCard,
    tabNav,
    h('div', {
      className: 'dswp-tabPanel',
      role: 'tabpanel',
      id: `dswp-tabpanel-${activeTab}`,
      'aria-labelledby': `dswp-tab-${activeTab}`,
      tabIndex: -1,
    }, sections[activeTab]),
    h('footer', { className: 'dswp-footer' },
      h('p', { className: 'dswp-footerNote' }, t('page.footerNote')),
      h('div', { className: 'dswp-btnRow' },
        h(ConfirmButton, {
          label: t('page.resetAppearance'),
          confirmLabel: t('page.resetAppearanceConfirm'),
          className: 'dswp-btnOutline dswp-btnSmall',
          onConfirm: () => { store.resetAppearance() },
        }),
        h('span', { className: 'dswp-muted dswp-small' }, t('page.resetAppearanceHint')))))
}
