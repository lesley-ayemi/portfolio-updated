<script setup>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import PostCard from './components/PostCard.vue'
import feed from './data/posts.json'

const posts = feed.posts ?? []
const profile = feed.profile
const count = `${posts.length} post${posts.length === 1 ? '' : 's'}`
</script>

<template>
  <NavBar />
  <main>
    <section id="writing">
      <div class="container">
        <div class="cmd-header">
          <span class="prompt">$</span>
          <span class="cmd">ls</span>
          <span class="flag">-la writing/</span>
        </div>

        <header class="intro">
          <h1>Writing</h1>
          <p>
            Notes on the things I build — what the engineering actually had to get right,
            and what it taught me. Published on Medium.
          </p>
          <p class="count"><span class="prompt">&gt;</span> {{ count }}</p>
        </header>

        <div v-if="posts.length" class="posts">
          <PostCard v-for="post in posts" :key="post.url" :post="post" />
        </div>

        <p class="profile-line">
          <span class="prompt">&gt;</span>
          <a :href="profile" target="_blank" rel="noopener noreferrer">
            {{ posts.length ? 'follow on medium' : 'posts are published on medium' }}
          </a>
        </p>

        <p class="back">
          <a href="/#top">&larr; back to the portfolio</a>
        </p>
      </div>
    </section>
  </main>
  <FooterBar />
</template>

<style scoped>
.intro {
  margin-bottom: 40px;
  max-width: 62ch;
}
.intro h1 {
  font-size: clamp(2rem, 5vw, 2.6rem);
  margin-bottom: 12px;
}
.intro p {
  color: var(--muted);
  margin: 0;
}
.count {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-top: 14px !important;
}
.prompt { color: var(--success); }

.posts {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-line,
.back {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--muted);
}
.profile-line { margin: 24px 0 0; }
.back { margin: 10px 0 0; }

.profile-line a,
.back a {
  color: var(--muted);
  text-decoration: none;
  border-bottom: 1px solid var(--border);
  transition: color 0.15s ease, border-color 0.15s ease;
}
.profile-line a:hover,
.back a:hover { color: var(--accent); border-color: var(--accent); }
</style>
