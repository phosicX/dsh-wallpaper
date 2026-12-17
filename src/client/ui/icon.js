/**
 * Settings navigation icon.
 *
 * The settings shell renders `settings.section.icon` for a section id and
 * falls back to a generic gear when no registrant matches. Registering this
 * component under our section id (`dsh-wallpaper`) replaces that gear.
 * The glyph is stroke-only and inherits `currentColor`, so it follows the
 * shell's label colour in light, dark, hover, and selected states.
 */

import * as React from 'react'
import { h } from './helpers.js'

/**
 * @param {{ size?: number }} props - `size` is supplied by the shell (16).
 * @returns the icon element.
 */
export function WallpaperIcon({ size = 16 } = {}) {
  const dimension = Number(size) > 0 ? Number(size) : 16
  return h('svg', {
    viewBox: '0 0 16 16',
    width: dimension,
    height: dimension,
    fill: 'none',
    'aria-hidden': true,
    focusable: 'false',
    style: { display: 'block' },
  },
  h('rect', {
    x: 2.2,
    y: 2.7,
    width: 11.6,
    height: 10.6,
    rx: 2.2,
    stroke: 'currentColor',
    strokeWidth: 1.3,
  }),
  h('circle', { cx: 5.7, cy: 6.1, r: 1.1, fill: 'currentColor' }),
  h('path', {
    d: 'M2.9 12.1 6.2 8.4l2.2 2.2 1.8-1.8 2.9 3.1',
    stroke: 'currentColor',
    strokeWidth: 1.3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }))
}
