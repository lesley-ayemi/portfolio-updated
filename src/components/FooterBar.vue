<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p class="cmdline"><span class="prompt">$</span> echo "thanks for stopping by"</p>
      <nav class="footer-links">
        <a href="/blog/"><span class="dot">$</span>blog</a>
      </nav>
      <p class="meta">&copy; {{ year }} lesley ayemi. Built with Vue &amp; Node.js.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 32px 0;
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.cmdline {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin: 0;
  color: var(--muted);
}
.prompt { color: var(--success); margin-right: 6px; }

.footer-links { display: flex; gap: 18px; }
.footer-links a {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.15s ease;
}
.footer-links a:hover { color: var(--text); }
.footer-links .dot { color: var(--success); margin-right: 2px; }
.meta {
  margin: 0;
  font-size: 0.82rem;
  color: var(--muted);
}
</style>
