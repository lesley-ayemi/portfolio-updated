/**
 * Pulls the latest posts from Medium's RSS feed and writes them to
 * src/data/posts.json, which the Blog section imports at build time.
 *
 * Runs as npm's `prebuild`, so `npm run build` refreshes the posts — locally
 * and on Render, which builds on every commit. New writing therefore shows up
 * on the next deploy with no edit to the site.
 *
 * The committed posts.json is the fallback: if Medium is down, rate-limiting or
 * slow, this keeps whatever is already on disk and exits 0, so a bad day at
 * Medium can never fail a deploy.
 */
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HANDLE = 'leeayemi'
const FEED = `https://medium.com/feed/@${HANDLE}`
const PROFILE = `https://medium.com/@${HANDLE}`
const TIMEOUT_MS = 15000
const WORDS_PER_MINUTE = 220
const EXCERPT_CHARS = 230

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/posts.json')

const log = (msg) => console.log(`[medium] ${msg}`)

/** Pull one tag's text out of an XML chunk, CDATA-wrapped or not. */
function tag(xml, name) {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i')
  const m = xml.match(re)
  if (!m) return ''
  return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim()
}

function allTags(xml, name) {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'gi')
  return [...xml.matchAll(re)].map((m) =>
    m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim()
  )
}

function decodeEntities(s) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => named[n.toLowerCase()] ?? m)
}

function textOf(html) {
  return decodeEntities(
    html
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
}

/** Cut at a word boundary rather than mid-word. */
function excerptFrom(text) {
  if (text.length <= EXCERPT_CHARS) return text
  const cut = text.slice(0, EXCERPT_CHARS)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : EXCERPT_CHARS).replace(/[,;:.\-—]$/, '')}…`
}

function parseFeed(xml) {
  return allTags(xml, 'item')
    .map((item) => {
      const title = decodeEntities(tag(item, 'title'))
      // Medium appends an RSS tracking query to every link; the bare URL is cleaner.
      const url = tag(item, 'link').split('?')[0]
      const published = tag(item, 'pubDate')
      const body = tag(item, 'content:encoded') || tag(item, 'description')
      const text = textOf(body)
      const words = text ? text.split(' ').length : 0

      if (!title || !url) return null

      return {
        title,
        url,
        published: published ? new Date(published).toISOString() : '',
        readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
        words,
        tags: allTags(item, 'category').map(decodeEntities).slice(0, 4),
        excerpt: excerptFrom(text)
      }
    })
    .filter(Boolean)
    .sort((a, b) => (a.published < b.published ? 1 : -1))
}

function keepExisting(reason) {
  log(`${reason} — keeping the committed posts.json`)
  if (existsSync(OUT)) {
    const current = JSON.parse(readFileSync(OUT, 'utf8'))
    log(`${current.posts?.length ?? 0} post(s) left in place from ${current.fetchedAt ?? 'an earlier fetch'}`)
    return
  }
  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(OUT, `${JSON.stringify({ profile: PROFILE, fetchedAt: '', posts: [] }, null, 2)}\n`)
  log('no snapshot on disk, wrote an empty one')
}

async function main() {
  log(`fetching ${FEED}`)
  let xml
  try {
    const res = await fetch(FEED, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { accept: 'application/rss+xml, application/xml;q=0.9, */*;q=0.8' }
    })
    if (!res.ok) return keepExisting(`feed returned HTTP ${res.status}`)
    xml = await res.text()
  } catch (err) {
    return keepExisting(`fetch failed (${err.name === 'TimeoutError' ? `no response in ${TIMEOUT_MS / 1000}s` : err.message})`)
  }

  const posts = parseFeed(xml)
  if (!posts.length) return keepExisting('feed parsed to zero posts')

  mkdirSync(dirname(OUT), { recursive: true })
  writeFileSync(
    OUT,
    `${JSON.stringify({ profile: PROFILE, fetchedAt: new Date().toISOString(), posts }, null, 2)}\n`
  )
  log(`wrote ${posts.length} post(s) to src/data/posts.json`)
  posts.forEach((p) => log(`  · ${p.published.slice(0, 10)}  ${p.readingMinutes} min  ${p.title}`))
}

// Never fail the build over a blog feed.
main().catch((err) => keepExisting(`unexpected error: ${err.message}`))
