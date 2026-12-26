<script setup>
import { computed } from 'vue'

const props = defineProps({
  post: { type: Object, required: true }
})

// Posts hosted here are ordinary same-tab links; Medium ones leave the site.
const external = computed(() => props.post.source === 'medium')
const linkAttrs = computed(() =>
  external.value ? { target: '_blank', rel: 'noopener noreferrer' } : {}
)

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
  <article class="post card">
    <div class="post-head">
      <span class="badge">.md</span>
      <time class="meta" :datetime="post.published">{{ formatDate(post.published) }}</time>
      <span class="meta sep">//</span>
      <span class="meta">{{ post.readingMinutes }} min read</span>
      <span v-if="external" class="meta where">medium</span>
    </div>

    <h3>
      <a :href="post.url" v-bind="linkAttrs">{{ post.title }}</a>
    </h3>

    <p class="excerpt">{{ post.excerpt }}</p>

    <div v-if="post.tags.length" class="tags">
      <span v-for="t in post.tags" :key="t" class="tag">{{ t }}</span>
    </div>

    <div class="links">
      <a :href="post.url" v-bind="linkAttrs" class="btn btn-ghost small">
        {{ external ? 'read on medium' : 'read post' }}
      </a>
    </div>
  </article>
</template>

<style scoped>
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
.meta.where {
  margin-left: auto;
  padding: 3px 8px;
  border-radius: 5px;
  border: 1px solid var(--border);
  font-size: 0.7rem;
}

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

@media (max-width: 560px) {
  .post { padding: 20px; }
  .post-head { flex-wrap: wrap; gap: 8px; }
}
</style>
