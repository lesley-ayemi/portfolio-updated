import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { readdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

// One entry per post page. The pages themselves are generated from
// src/content/posts/*.md by scripts/build-posts.mjs, which runs before
// both `npm run dev` and `npm run build`.
function postEntries() {
  const blogDir = here('blog')
  if (!existsSync(blogDir)) return {}
  return Object.fromEntries(
    readdirSync(blogDir, { withFileTypes: true })
      .filter((e) => e.isDirectory() && existsSync(resolve(blogDir, e.name, 'index.html')))
      .map((e) => [`post-${e.name}`, resolve(blogDir, e.name, 'index.html')])
  )
}

export default defineConfig({
  plugins: [vue()],
  build: {
    // Real pages rather than client-side routing: every URL is its own
    // document, so a direct link or a refresh works on any static host
    // without rewrite rules, and each gets its own title and description.
    rollupOptions: {
      input: {
        main: here('index.html'),
        blog: here('blog/index.html'),
        ...postEntries()
      }
    }
  },
  server: {
    port: 5173
  }
})
