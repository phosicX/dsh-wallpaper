/** Small, theme-token-only controls copied in behaviour from the host primitives. */

import * as React from 'react'
import { cx, h } from './helpers.js'

const { useEffect, useId, useRef, useState } = React

/** Two-state toggle exposed as role="switch". */
export function Switch({ checked, onChange, label, disabled = false }) {
  return h('button', {
    type: 'button',
    role: 'switch',
    'aria-checked': checked,
    'aria-label': label,
    title: label,
    disabled,
    className: 'dswp-switch',
    onClick: () => { onChange(!checked) },
  }, h('span', { className: 'dswp-switchThumb', 'aria-hidden': true }))
}

/** Equal-width segmented buttons with a sliding indicator, matching the host pattern. */
export function Segmented({ value, options, onChange, label, disabled = false, className }) {
  const selected = Math.max(0, options.findIndex((option) => option.value === value))
  const tabs = useRef([])
  const walk = (from, direction) => {
    const count = options.length
    for (let offset = 1; offset <= count; offset += 1) {
      const index = (from + direction * offset + count * count) % count
      const option = options[index]
      if (option !== undefined && option.disabled !== true) return index
    }
    return -1
  }
  const onKeyDown = (event) => {
    if (disabled) return
    let target = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = walk(selected, 1)
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = walk(selected, -1)
    else if (event.key === 'Home') target = walk(-1, 1)
    else if (event.key === 'End') target = walk(options.length, -1)
    if (target < 0 || options[target] === undefined) return
    event.preventDefault()
    onChange(options[target].value)
    tabs.current[target]?.focus()
  }
  return h('div', {
    className: cx('dswp-seg', className),
    role: 'radiogroup',
    'aria-label': label,
    style: { '--dswp-seg-count': String(options.length), '--dswp-seg-index': String(selected) },
  },
  options.map((option, index) => h('button', {
    key: option.value,
    ref: (node) => { tabs.current[index] = node },
    type: 'button',
    role: 'radio',
    className: 'dswp-segTab',
    'aria-checked': option.value === value,
    tabIndex: !disabled && option.value === value ? 0 : -1,
    disabled: disabled || option.disabled === true,
    title: option.title,
    onClick: () => { if (option.value !== value) onChange(option.value) },
    onKeyDown,
  }, option.label)))
}

/** Labelled range input with an output value in the label row. */
export function RangeField({ label, value, min, max, step, format, onChange, disabled = false }) {
  const id = useId()
  const text = format(value)
  return h('div', { className: 'dswp-rangeField' },
    h('div', { className: 'dswp-rangeHead' },
      h('label', { htmlFor: id, className: 'dswp-rangeLabel' }, label),
      h('output', { htmlFor: id, className: 'dswp-rangeValue' }, text)),
    h('input', {
      id,
      type: 'range',
      className: 'dswp-range',
      min,
      max,
      step,
      value,
      disabled,
      'aria-valuetext': text,
      onChange: (event) => { onChange(Number(event.target.value)) },
    }))
}

/** Native colour picker with a visible hex value and an accessible name. */
export function ColorField({ label, value, onChange, describedBy }) {
  const id = useId()
  return h('label', { className: 'dswp-colorField', htmlFor: id },
    h('span', { className: 'dswp-colorLabel' }, label),
    h('span', { className: 'dswp-colorInputWrap' },
      h('input', {
        id,
        type: 'color',
        className: 'dswp-colorInput',
        value,
        'aria-label': label,
        'aria-describedby': describedBy,
        onChange: (event) => { onChange(event.target.value) },
      }),
      h('span', { className: 'dswp-colorValue' }, value.toUpperCase())))
}

/**
 * The small per-thumbnail remove control. The first activation arms it and
 * expands it to a readable confirm label; the second removes the wallpaper.
 * It disarms itself after four seconds.
 */
export function RemoveButton({ label, confirmLabel, title, onRemove }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return undefined
    const timer = setTimeout(() => { setArmed(false) }, 4000)
    return () => { clearTimeout(timer) }
  }, [armed])
  return h('button', {
    type: 'button',
    className: 'dswp-thumbRemove',
    'data-armed': armed || undefined,
    'aria-label': armed ? confirmLabel : label,
    'aria-live': 'polite',
    title: armed ? confirmLabel : title,
    onClick: () => {
      if (armed) {
        setArmed(false)
        onRemove()
      } else {
        setArmed(true)
      }
    },
  }, armed ? confirmLabel : h('span', { 'aria-hidden': true }, '×'))
}

/**
 * Two-step destructive action. The first click arms the button; clicking
 * again within five seconds performs the action. Focus and Tab keystrokes
 * never trigger it because it is a normal button.
 */
export function ConfirmButton({ label, confirmLabel, onConfirm, disabled = false, className, title }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return undefined
    const timer = setTimeout(() => { setArmed(false) }, 5000)
    return () => { clearTimeout(timer) }
  }, [armed])
  return h('button', {
    type: 'button',
    className: cx('dswp-btn', className),
    disabled,
    title,
    'data-armed': armed || undefined,
    'aria-live': 'polite',
    onClick: () => {
      if (armed) {
        setArmed(false)
        onConfirm()
      } else {
        setArmed(true)
      }
    },
  }, armed ? confirmLabel : label)
}

/** Thumbnail that falls back to calm text when the image cannot be decoded. */
export function ThumbImage({ src, fallback }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => { setFailed(false) }, [src])
  if (failed || typeof src !== 'string' || src === '') {
    return h('span', { className: 'dswp-thumbFallback' }, fallback)
  }
  return h('img', {
    className: 'dswp-thumbImage',
    src,
    alt: '',
    loading: 'lazy',
    decoding: 'async',
    fetchPriority: 'low',
    draggable: false,
    onError: () => { setFailed(true) },
  })
}
