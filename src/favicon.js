// The logo has three colourways. Rather than pick one, the tab icon cycles
// through them a day at a time, so a repeat visitor sees the mark shift.
//
// The pick is derived from the calendar date, not from a random number or a
// build timestamp: everyone loading the site on the same local day gets the
// same mark, and it changes at the visitor's own midnight. The HTML ships
// with the first mark hard-coded as rel="icon", so a crawler or a browser
// with JS off still gets a favicon rather than none.
const MARKS = [
  '/icons/la-accent.svg',
  '/icons/la-warm.svg',
  '/icons/la-contrast.svg'
]

export function markForDate(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000)
  return MARKS[((day % MARKS.length) + MARKS.length) % MARKS.length]
}

export function rotateFavicon(date) {
  const href = markForDate(date)
  let link = document.querySelector('link[rel="icon"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    link.type = 'image/svg+xml'
    document.head.appendChild(link)
  }
  // Re-setting an identical href makes some browsers refetch the icon.
  if (link.getAttribute('href') !== href) link.setAttribute('href', href)
}
