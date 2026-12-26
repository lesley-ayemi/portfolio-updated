/**
 * Turns the markdown in src/content/posts/ into
 *
 *   · src/data/local-posts.json  — metadata plus rendered HTML, imported by the app
 *   · blog/<slug>/index.html     — one real page per post, picked up as a Vite entry
 *
 * To publish a post: drop a .md file in src/content/posts/ with the front matter
 * below and build. Nothing else needs editing.
 *
 *   ---
 *   title: ...
 *   date: 2026-07-20
 *   tags: rag, llm
 *   standfirst: one-sentence summary, used as the card excerpt
 *   ---
 *
 * The file name is the slug, so the post lives at /blog/<file name>/.
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { dirname, join, resolve, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT_DIR = join(root, 'src/content/posts')
const DATA_OUT = join(root, 'src/data/local-posts.json')
const PAGES_DIR = join(root, 'blog')
const SITE = 'https://www.lesleyayemi.com'
const WORDS_PER_MINUTE = 220

const log = (msg) => console.log(`[posts] ${msg}`)

/** Minimal front matter: `key: value` lines between --- fences. */
function splitFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) throw new Error('missing front matter')

  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const at = line.indexOf(':')
    if (at === -1) continue
    meta[line.slice(0, at).trim()] = line.slice(at + 1).trim()
  }
  return { meta, body: match[2] }
}

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function pageHtml({ title, excerpt, slug }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)} — lesley ayemi</title>
    <meta name="description" content="${escapeHtml(excerpt)}" />
    <link rel="canonical" href="${SITE}/blog/${slug}/" />
    <link rel="icon" type="image/svg+xml" href="/icons/la-accent.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
    <link rel="apple-touch-icon" sizes="167x167" href="/icons/apple-touch-icon-167.png" />
    <link rel="apple-touch-icon" sizes="152x152" href="/icons/apple-touch-icon-152.png" />
    <meta name="apple-mobile-web-app-title" content="lesley ayemi" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400;1,9..144,500&family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/post.js"></script>
  </body>
</html>
`
}

function main() {
  if (!existsSync(CONTENT_DIR)) {
    log('no src/content/posts directory — nothing to build')
    mkdirSync(dirname(DATA_OUT), { recursive: true })
    writeFileSync(DATA_OUT, '[]\n')
    return
  }

  const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md')).sort()
  const posts = files.map((file) => {
    const slug = basename(file, '.md')
    const { meta, body } = splitFrontMatter(readFileSync(join(CONTENT_DIR, file), 'utf8'))

    for (const required of ['title', 'date', 'standfirst']) {
      if (!meta[required]) throw new Error(`${file}: front matter is missing "${required}"`)
    }

    const words = body.replace(/[#*`>_-]/g, ' ').split(/\s+/).filter(Boolean).length

    return {
      source: 'site',
      slug,
      title: meta.title,
      url: `/blog/${slug}/`,
      published: new Date(`${meta.date}T09:00:00Z`).toISOString(),
      readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      words,
      tags: (meta.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
      excerpt: meta.standfirst,
      html: marked.parse(body, { mangle: false, headerIds: false })
    }
  })

  mkdirSync(dirname(DATA_OUT), { recursive: true })
  writeFileSync(DATA_OUT, `${JSON.stringify(posts, null, 2)}\n`)

  // Rebuild the per-post pages from scratch so a renamed or deleted post
  // cannot leave a stale page behind that is still served and still indexed.
  const slugs = new Set(posts.map((p) => p.slug))
  if (existsSync(PAGES_DIR)) {
    for (const entry of readdirSync(PAGES_DIR, { withFileTypes: true })) {
      if (entry.isDirectory() && !slugs.has(entry.name)) {
        rmSync(join(PAGES_DIR, entry.name), { recursive: true, force: true })
        log(`removed stale page blog/${entry.name}/`)
      }
    }
  }

  for (const post of posts) {
    const dir = join(PAGES_DIR, post.slug)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), pageHtml(post))
  }

  log(`built ${posts.length} post page(s)`)
  posts.forEach((p) => log(`  · ${p.published.slice(0, 10)}  ${p.readingMinutes} min  /blog/${p.slug}/`))
}

main()
