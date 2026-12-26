<script setup>
// Written by scripts/fetch-medium.mjs on every build, so new Medium posts
// appear on the next deploy without touching this file.
import feed from '../data/posts.json'

const posts = feed.posts ?? []
const profile = feed.profile

const formatDate = (iso) => {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<template>
  <section id="blog">
    <div class="container">
      <div class="cmd-header">
        <span class="prompt">$</span>
        <span class="cmd">tail</span>
        <span class="flag">-f writing/</span>
      </div>

      <div v-if="posts.length" class="posts">
        <article v-for="post in posts" :key="post.url" class="post card">
          <div class="post-head">
            <span class="badge">.md</span>
            <time class="meta" :datetime="post.published">{{ formatDate(post.published) }}</time>
            <span class="meta sep">//</span>
            <span class="meta">{{ post.readingMinutes }} min read</span>
          </div>

          <h3>
            <a :href="post.url" target="_blank" rel="noopener noreferrer">{{ post.title }}</a>
          </h3>

          <p class="excerpt">{{ post.excerpt }}</p>

          <div v-if="post.tags.length" class="tags">
            <span v-for="t in post.tags" :key="t" class="tag">{{ t }}</span>
          </div>

          <div class="links">
            <a :href="post.url" target="_blank" rel="noopener noreferrer" class="btn btn-ghost small">
              read on medium
            </a>
          </div>
        </article>
      </div>

      <p class="profile-line">
        <span class="prompt">&gt;</span>
        <a :href="profile" target="_blank" rel="noopener noreferrer">
          {{ posts.length ? 'every post on medium' : 'posts are published on medium' }}
        </a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.posts {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* A single column whatever the post count: an article index reads as a list,
   and one post never ends up stranded beside an empty cell. */
.post {
  padding: 24px 26px;
}

.post-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--surface-alt);
  color: var(--accent);
  border: 1px solid var(--border);
}

.meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
}
.meta.sep { opacity: 0.6; }

h3 {
  font-size: 1.22rem;
  line-height: 1.35;
  margin-bottom: 10px;
}
h3 a {
  text-decoration: none;
  transition: color 0.15s ease;
}
h3 a:hover { color: var(--accent); }

.excerpt {
  color: var(--muted);
  font-size: 0.94rem;
  margin: 0 0 16px;
  max-width: 68ch;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}
.tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--surface-alt);
  color: var(--text);
  border: 1px solid var(--border);
}

.links { display: flex; gap: 10px; }
.btn.small { padding: 8px 14px; font-size: 0.78rem; }

.profile-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 24px 0 0;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--muted);
}
.profile-line .prompt { color: var(--success); }
.profile-line a {
  color: var(--muted);
  text-decoration: none;
  border-bottom: 1px solid var(--border);
  transition: color 0.15s ease, border-color 0.15s ease;
}
.profile-line a:hover { color: var(--accent); border-color: var(--accent); }

@media (max-width: 560px) {
  .post { padding: 20px; }
  .post-head { flex-wrap: wrap; gap: 8px; }
}
</style>
