import * as React from 'react'

export const h = React.createElement

export function cx(...values) {
  return values.filter(Boolean).join(' ')
}

/** Quote a URL as a CSS `url(...)` token safely. */
export function cssUrl(url) {
  return `url(${JSON.stringify(String(url))})`
}
