<script setup>
const projects = [
  {
    ext: '.py',
    kind: 'function',
    name: 'caseiq',
    title: 'CaseIQ — AI-Assisted Legal Case Assessment (B2B)',
    desc: 'AI workflow for solicitors handling contract disputes: case intake, document upload, fact extraction with source quotes, legal retrieval over 57 statutory provisions and a human review queue. Every extracted quote is checked word for word against its source and every cited statute is verified, so the model cannot invent evidence.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Claude API', 'BM25 retrieval', 'Playwright'],
    image: '/projects/caseiq.webp',
    demo: 'https://caseiq-snop.onrender.com',
    repo: 'https://github.com/lesley-ayemi/ai-assisted-case-assessment',
    status: 'in development'
  },
  {
    ext: '.ts',
    kind: 'keyword',
    name: 'phone-number-manager',
    title: 'Phone Number Manager',
    desc: 'Shows people which accounts they would lose if they lost their phone number. The working prototype covers 20 UK services with a personalised action plan, built on a privacy-first model that never claims to have verified an account it has not checked.',
    stack: ['TypeScript', 'Mobile-first PWA'],
    image: '/projects/phone-number-manager.webp',
    demo: 'https://phone-number-manager-ulow.onrender.com',
    repo: '',
    status: 'in development'
  },
  {
    ext: '.py',
    kind: 'keyword',
    name: 'django-world-geo',
    title: 'django-world-geo — Countries and ISO 3166-2 Subdivisions for Django',
    desc: 'Open-source Django package published to PyPI: 249 countries and 5,046 ISO 3166-2 states, provinces and regions as real database models, with dial codes, currencies and chained dropdowns that need no jQuery. Codes are foreign keys rather than free text, so the database rejects unknown ones, and codes ISO withdraws are kept and marked retired so existing records never break.',
    stack: ['Python', 'Django', 'Django REST Framework', 'PyPI', 'GitHub Actions'],
    image: '/projects/django-world-geo.webp',
    demo: 'https://pypi.org/project/django-world-geo/',
    demoLabel: 'on pypi',
    repo: 'https://github.com/lesley-ayemi/django-world-geo'
  },
  {
    ext: '.py',
    kind: 'function',
    name: 'django-naija-geo',
    title: 'django-naija-geo — Nigerian States, LGAs and Wards for Django',
    desc: "Open-source Django package published to PyPI: all 37 Nigerian states, 774 LGAs and 8,809 wards using INEC's official codes, with dependency-free chained dropdowns. General packages list only cities above a population threshold and have no LGA level, which fits Nigerian addresses poorly — this uses the administrative levels people actually use.",
    stack: ['Python', 'Django', 'PyPI', 'GitHub Actions'],
    image: '/projects/django-naija-geo.webp',
    demo: 'https://pypi.org/project/django-naija-geo/',
    demoLabel: 'on pypi',
    repo: 'https://github.com/lesley-ayemi/django-naija-geo'
  },
  {
    ext: '.tsx',
    kind: 'keyword',
    name: 'note-taking-system',
    title: 'Adaptive Cloud-Based Note-Taking System',
    desc: 'Neurodiverse-centred, cloud-based note-taking platform to improve accessibility and focus for users with ADHD, applying AI summarisation and universal design for learning principles.',
    stack: ['React.js', 'Node.js (AWS Lambda)', 'DynamoDB', 'API Gateway', 'Cognito'],
    image: '',
    demo: '',
    repo: 'https://github.com/lesley-ayemi/adhd-notetaker-system'
  },
  {
    ext: '.sol',
    kind: 'function',
    name: 'blockchain-voting',
    title: 'Blockchain E-Voting System',
    desc: 'Secure, transparent e-voting platform using smart contracts to automate voter registration, vote casting, and result tallying.',
    stack: ['Node.js', 'Express.js', 'Solidity', 'Ethereum Sepolia Testnet'],
    image: '/projects/blockchain-voting.webp',
    demo: 'https://blockchain-voting-tauy.onrender.com/homepage.html',
    repo: 'https://github.com/lesley-ayemi/blockchain-voting'
  },
  {
    ext: '.php',
    kind: 'keyword',
    name: 'custodia',
    title: 'Custodia — Prison Management System',
    desc: 'Custody and welfare management system for a correctional facility, covering admissions, housing, sentences, court cases, medical care, visits, movements and releases, with an audit trail of every action taken in it.',
    stack: ['Laravel 13', 'Vue 3 + TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    image: '/projects/custodia.webp',
    demo: 'https://custodia-rsvq.onrender.com',
    repo: 'https://github.com/lesley-ayemi/custodia'
  },
  {
    ext: '.vue',
    kind: 'function',
    name: 'event-networking',
    title: 'Event Networking — Event Management System',
    desc: 'Event management platform that matches attendees by how they actually like to talk to people, shows the reasons behind every match, and lets them message before the event over real-time chat, with a full moderation and admin toolset.',
    stack: ['Laravel 13', 'Vue 3', 'Laravel Reverb (WebSockets)', 'MySQL', 'Tailwind CSS'],
    image: '/projects/event-networking.webp',
    demo: 'https://event-networking-app.onrender.com',
    repo: 'https://github.com/lesley-ayemi/event-networking-system'
  }
]

const hostname = (url) => {
  try {
    return new URL(url).hostname + new URL(url).pathname.replace(/\/$/, '')
  } catch {
    return url
  }
}
</script>

<template>
  <section id="projects">
    <div class="container">
      <div class="cmd-header">
        <span class="prompt">$</span>
        <span class="cmd">ls</span>
        <span class="flag">-la projects/</span>
      </div>

      <div class="grid">
        <article v-for="p in projects" :key="p.name" class="file-card card">
          <div class="preview" :class="p.kind">
            <div class="preview-bar">
              <span class="dot dot-red"></span>
              <span class="dot dot-yellow"></span>
              <span class="dot dot-green"></span>
              <span class="preview-url">{{ p.demo ? hostname(p.demo) : 'localhost // no live preview' }}</span>
            </div>
            <div class="preview-body" :class="{ 'has-shot': p.image }">
              <img
                v-if="p.image"
                class="shot"
                :src="p.image"
                :alt="`Screenshot of ${p.title}`"
                loading="lazy"
                decoding="async"
              >
              <span v-else class="preview-watermark">{{ p.ext }}</span>
              <span class="preview-tag">{{ p.name }}{{ p.ext }}</span>
            </div>
          </div>

          <div class="file-head">
            <span class="badge">{{ p.ext }}</span>
            <span class="filename">{{ p.name }}{{ p.ext }}</span>
            <span v-if="p.status" class="status">{{ p.status }}</span>
          </div>
          <h3>{{ p.title }}</h3>
          <p class="desc">{{ p.desc }}</p>
          <div class="stack">
            <span v-for="s in p.stack" :key="s" class="tag">{{ s }}</span>
          </div>
          <div class="links">
            <a v-if="p.demo" :href="p.demo" target="_blank" rel="noopener noreferrer" class="btn btn-ghost small">{{ p.demoLabel || 'live demo' }}</a>
            <span v-else class="btn btn-ghost small disabled">{{ p.status ? 'demo coming' : 'live demo soon' }}</span>
            <a v-if="p.repo" :href="p.repo" target="_blank" rel="noopener noreferrer" class="btn btn-ghost small">source</a>
            <span v-else class="btn btn-ghost small disabled">{{ p.status ? 'source coming' : 'source private' }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* Two per row rather than auto-fit, so an even number of
   projects never leaves the last card stranded on its own row. */
@media (min-width: 720px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

.file-card {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* ===== Browser-window style preview mockup ===== */
.preview {
  border-bottom: 1px solid var(--border);
  background: var(--surface-alt);
}

.preview-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}

.dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.dot-red { background: #e0553f; }
.dot-yellow { background: #c98a3e; }
.dot-green { background: #1f9d74; }

.preview-url {
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-body {
  position: relative;
  height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    repeating-linear-gradient(135deg, var(--accent) 0, var(--accent) 1px, transparent 1px, transparent 18px);
  background-color: var(--surface-alt);
  background-blend-mode: overlay;
  opacity: 0.9;
}

.preview.function .preview-body {
  background:
    repeating-linear-gradient(135deg, var(--accent-2) 0, var(--accent-2) 1px, transparent 1px, transparent 18px);
  background-color: var(--surface-alt);
  background-blend-mode: overlay;
}

/* A real screenshot where one exists; the watermark below is the fallback.
   The filename chip is only there to give the empty placeholder something to
   say — the same name sits under the preview, so a screenshot hides it. */
.preview-body.has-shot { opacity: 1; }
.preview-body.has-shot .preview-tag { display: none; }

.shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.preview-watermark {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 2.6rem;
  color: var(--text);
  opacity: 0.08;
  letter-spacing: -0.02em;
}

.preview-tag {
  position: absolute;
  bottom: 10px;
  left: 12px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--muted);
}

/* ===== Card body ===== */
.file-head,
h3,
.desc,
.stack,
.links {
  padding-left: 22px;
  padding-right: 22px;
}

.file-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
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
.status {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 3px 8px;
  border-radius: 5px;
  color: var(--accent-2);
  border: 1px dashed var(--accent-2);
}
.filename {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
}

h3 { font-size: 1.15rem; margin-bottom: 8px; }

.desc { color: var(--muted); font-size: 0.94rem; flex: 1; margin: 0 0 16px; }

.stack { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
.tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--surface-alt);
  color: var(--text);
  border: 1px solid var(--border);
}

.links { display: flex; gap: 10px; margin-bottom: 22px; }
.btn.small { padding: 8px 14px; font-size: 0.78rem; }
.btn.disabled {
  opacity: 0.5;
  cursor: default;
  pointer-events: none;
}
</style>
