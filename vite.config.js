import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [vue()],
  build: {
    // Two real pages rather than client-side routing: /blog/ is its own
    // document, so a direct link or a refresh works on any static host
    // without rewrite rules, and it gets its own title and description.
    rollupOptions: {
      input: {
        main: here('index.html'),
        blog: here('blog/index.html')
      }
    }
  },
  server: {
    port: 5173
  }
})
