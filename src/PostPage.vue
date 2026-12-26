<script setup>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import { findBySlug } from './posts.js'

// Every post page loads this same entry; the path says which post to render.
const slug = window.location.pathname.replace(/^\/blog\//, '').replace(/\/$/, '')
const post = findBySlug(slug)

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
</script>

<template>
  <NavBar />
  <main>
    <section v-if="post" class="post-section">
      <div class="container narrow">
        <div class="cmd-header">
          <span class="prompt">$</span>
          <span class="cmd">cat</span>
          <span class="flag">writing/{{ post.slug }}.md</span>
        </div>

        <article>
          <header class="post-header">
            <div class="meta-row">
              <time class="meta" :datetime="post.published">{{ formatDate(post.published) }}</time>
              <span class="meta sep">//</span>
              <span class="meta">{{ post.readingMinutes }} min read</span>
            </div>
            <h1>{{ post.title }}</h1>
            <p class="standfirst">{{ post.excerpt }}</p>
            <div v-if="post.tags.length" class="tags">
              <span v-for="t in post.tags" :key="t" class="tag">{{ t }}</span>
            </div>
          </header>

          <!-- Rendered at build time by scripts/build-posts.mjs from this repo's
               own markdown, so there is no third-party HTML in here. -->
          <div class="prose" v-html="post.html"></div>
        </article>

        <p class="back">
          <a href="/blog/">&larr; all writing</a>
        </p>
      </div>
    </section>

    <section v-else class="post-section">
      <div class="container narrow">
        <h1>Post not found</h1>
        <p class="standfirst">That post does not exist, or it has been renamed.</p>
        <p class="back"><a href="/blog/">&larr; all writing</a></p>
      </div>
    </section>
  </main>
  <FooterBar />
</template>

<style scoped>
.narrow { max-width: 760px; }

.post-header {
  padding-bottom: 28px;
  margin-bottom: 32px;
  border-bottom: 1px solid var(--border);
}

.meta-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
}
.meta.sep { opacity: 0.6; }

h1 {
  font-size: clamp(1.8rem, 4.5vw, 2.5rem);
  line-height: 1.2;
  margin-bottom: 16px;
}

.standfirst {
  font-size: 1.1rem;
  color: var(--muted);
  margin: 0;
}

.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 20px; }
.tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--surface-alt);
  color: var(--text);
  border: 1px solid var(--border);
}

.back {
  margin-top: 40px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
}
.back a {
  color: var(--muted);
  text-decoration: none;
  border-bottom: 1px solid var(--border);
  transition: color 0.15s ease, border-color 0.15s ease;
}
.back a:hover { color: var(--accent); border-color: var(--accent); }
</style>

<style>
/* Unscoped: these rules style the HTML that v-html injects, which carries no
   scope attribute of its own. */
.prose {
  font-size: 1.02rem;
  line-height: 1.75;
}

.prose p { margin: 0 0 22px; }

.prose h2 {
  font-size: 1.3rem;
  line-height: 1.3;
  margin: 44px 0 16px;
}

.prose h3 {
  font-size: 1.1rem;
  margin: 32px 0 12px;
}

.prose ul, .prose ol {
  margin: 0 0 22px;
  padding-left: 22px;
}
.prose li { margin-bottom: 12px; }
.prose li::marker { color: var(--accent); }

.prose strong { font-weight: 600; }

.prose code {
  font-family: var(--font-mono);
  font-size: 0.86em;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  color: var(--accent);
  white-space: nowrap;
}

.prose pre {
  background: var(--surface-alt);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 18px;
  overflow-x: auto;
  margin: 0 0 22px;
}
.prose pre code {
  padding: 0;
  border: none;
  background: none;
  color: var(--text);
  white-space: pre;
}

.prose blockquote {
  margin: 0 0 22px;
  padding-left: 18px;
  border-left: 3px solid var(--accent);
  color: var(--muted);
}

.prose a {
  color: var(--accent);
  text-underline-offset: 3px;
}

.prose hr {
  border: none;
  border-top: 1px solid var(--border);
  margin: 36px 0;
}
</style>
