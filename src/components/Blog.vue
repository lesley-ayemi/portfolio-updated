<script setup>
// Home-page teaser: the newest few posts, with the full archive on /blog/.
// Data comes from scripts/fetch-medium.mjs, which runs on every build.
import feed from '../data/posts.json'
import PostCard from './PostCard.vue'

const SHOWN = 3

const posts = feed.posts ?? []
const latest = posts.slice(0, SHOWN)
const buttonLabel = posts.length > SHOWN ? `all ${posts.length} posts` : 'all posts'
</script>

<template>
  <section id="blog">
    <div class="container">
      <div class="cmd-header">
        <span class="prompt">$</span>
        <span class="cmd">tail</span>
        <span class="flag">-n {{ SHOWN }} writing/</span>
      </div>

      <div v-if="latest.length" class="posts">
        <PostCard v-for="post in latest" :key="post.url" :post="post" />
      </div>

      <div class="more">
        <a href="/blog/" class="btn btn-ghost small">{{ buttonLabel }} &rarr;</a>
        <span v-if="!latest.length" class="empty">nothing published yet</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.posts {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.more {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
}
.btn.small { padding: 8px 14px; font-size: 0.78rem; }

.empty {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--muted);
}
</style>
