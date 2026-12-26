/**
 * The home page renders client-side, so arriving at /#projects from another
 * page (the nav on /blog/, a shared link) leaves the browser nothing to scroll
 * to: the anchor does not exist when it looks for it, and you land at the top.
 *
 * Jump to the target once Vue has mounted, then correct a few times while late
 * content is still changing the page height — the GitHub contributions grid
 * fetches after mount and grows the hero. Any scroll of the visitor's own
 * cancels the remaining corrections, so this never fights them for control.
 */
const SETTLE_DELAYS_MS = [0, 150, 400, 800, 1400]
const DRIFT_TOLERANCE_PX = 4

export function scrollToHashTarget(hash = window.location.hash) {
  if (!hash || hash.length < 2) return

  let target
  try {
    target = document.querySelector(hash)
  } catch {
    return // not a usable selector, e.g. "#2026"
  }
  if (!target) return

  let cancelled = false
  const userEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown']
  const cancel = () => {
    cancelled = true
    userEvents.forEach((e) => window.removeEventListener(e, cancel))
  }
  userEvents.forEach((e) => window.addEventListener(e, cancel, { passive: true }))

  const correct = () => {
    if (cancelled) return
    if (Math.abs(target.getBoundingClientRect().top) > DRIFT_TOLERANCE_PX) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }

  SETTLE_DELAYS_MS.forEach((ms) => setTimeout(correct, ms))
  window.addEventListener('load', correct, { once: true })
  setTimeout(cancel, SETTLE_DELAYS_MS[SETTLE_DELAYS_MS.length - 1] + 100)
}
