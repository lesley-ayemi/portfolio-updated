<script setup>
import { ref } from 'vue'

const initialCount = 4
const expanded = ref(false)

const roles = [
  {
    hash: 'a3f9c1e',
    role: 'Full-Stack Code Reviewer, AI Training (Contract)',
    company: 'Alignerr',
    period: 'Nov 2025 — Present',
    points: [
      'Build greenfield PHP, React and Vue.js projects from scratch with AI coding agents, then judge whether the code is correct, efficient and structured the way an experienced developer would build it.',
      'Pick real GitHub repositories with open bugs and failing features, have the model fix them, and verify whether each fix actually works or just looks right.',
      "Check the model's SQL and MongoDB queries for whether they were needed, correct and efficient.",
      'Write detailed evaluations and ratings of model responses, explaining what was good, what was poor and why, which feed the reinforcement learning (RLHF) used to train the models.'
    ]
  },
  {
    hash: '5b8f0d2',
    role: 'Co-Founder & Full-Stack Developer',
    company: 'Softalx Solutions',
    period: 'May 2020 — Present',
    points: [
      'Co-founded a software solutions company delivering web applications and digital services, selecting the right technologies per project rather than a fixed stack.',
      'Own projects end-to-end, from client requirements and technical design through development, deployment, and ongoing support.',
      'Led Agile delivery across cross-functional teams of 8–12, improving sprint efficiency by 30% and on-time delivery of milestones by 25%.'
    ]
  },
  {
    hash: '7e21bda',
    role: 'Customer Assistant',
    company: 'Marks & Spencer',
    period: 'Nov 2025 — Jul 2026',
    points: [
      'Coordinated nightly goods-in across ambient and cold-chain deliveries, ensuring compliance before shop-floor release.',
      'Ran defect/waste control and maintained traceability via tagging and ticketing.',
      'Provided escalation support during short staffing to protect delivery timelines and service continuity.'
    ]
  },
  {
    hash: 'c58d2f6',
    role: 'IT & Systems Developer',
    company: 'Bluebow Research Consultancy',
    period: 'Nov 2024 — Aug 2025',
    points: [
      'Resolved 20+ support tickets a week across Windows, macOS, VPN, printer and account-access issues.',
      'Enrolled and managed staff devices with Microsoft Intune, Jamf and Apple Business Manager.',
      'Built Agropadi, an agritech web platform, integrating 5+ third-party APIs for authentication, analytics and external services.',
      'Wrote 10+ technical and user guides, cutting developer onboarding time by 30%.'
    ]
  },
  {
    hash: '91ab4d0',
    role: 'Software Engineer (Remote)',
    company: 'Seed Credit',
    period: 'Nov 2024 — Jul 2025',
    points: [
      'Refactored backend with SQL indexing and async job queues, cutting transaction processing speed by 40%.',
      'Integrated Flutterwave and Paystack payment gateways, lifting checkout success by 30% and reducing cart abandonment.',
      'Collaborated in weekly code reviews and paired programming sessions, contributing to a 25% reduction in sprint delivery time.'
    ]
  },
  {
    hash: 'e34a7c9',
    role: 'Freelance Software Developer',
    company: 'Upwork',
    period: 'Dec 2020 — Aug 2024',
    points: [
      'Delivered 10+ client projects spanning web and mobile applications, API development, and cloud integrations (AWS, GCP), maintaining a track record of repeat engagements.',
      'Gained hands-on experience integrating AI tooling (OpenAI API, LangChain) into client products.'
    ]
  },
  {
    hash: '2f7e6a3',
    role: 'Junior Web Developer',
    company: 'APTECH Computer Education',
    period: 'Jan 2022 — Nov 2022',
    points: [
      'Delivered 10+ school portals, e-learning sites, and management systems using PHP (Laravel), MySQL, and SQL Server, alongside Python desktop utilities.',
      'Built systems that streamlined student registration, reporting, and attendance tracking across multiple schools, reducing manual administrative work.',
      'Mentored junior students in web development fundamentals and database design, supporting their progression through practical projects.'
    ]
  },
  {
    hash: 'b16f9a4',
    role: 'Information Technology Support Analyst',
    company: 'Coriftech Solutions',
    period: 'May 2021 — Dec 2021',
    points: [
      'Delivered remote IT support for distributed teams, resolving software and account-access issues.',
      'Managed onboarding processes, including account setup and permissions administration.',
      'Troubleshot system and platform issues, escalating and collaborating cross-functionally on complex cases through to resolution.'
    ]
  },
  {
    hash: 'd049b1c',
    role: 'Learning Facilitator',
    company: 'Coriftech Solutions',
    period: 'Nov 2020 — May 2021',
    points: [
      'Trained working professionals in front-end development (HTML5, CSS3, JavaScript), with 80%+ going on to independently build responsive, mobile-friendly websites.',
      'Introduced back-end fundamentals using PHP and MySQL, enabling learners to build simple dynamic applications.',
      'Delivered hands-on WordPress CMS training, helping 90% of trainees launch and manage their own websites.'
    ]
  },
  {
    hash: '6a1c8e2',
    role: 'Quality Manual Tester',
    company: 'Hulkma.com',
    period: 'May 2020 — Nov 2020',
    points: [
      'Executed 30+ test cases and logged 50+ bugs via Jira/Bugzilla, cutting issue turnaround time by 20%.',
      'Tested across 5+ browsers/devices, improving cross-platform compatibility by over 90%.'
    ]
  }
]
</script>

<template>
  <section id="experience">
    <div class="container">
      <div class="cmd-header">
        <span class="prompt">$</span>
        <span class="cmd">git log</span>
        <span class="flag">--oneline --graph experience</span>
      </div>

      <ol class="timeline" :class="{ 'is-expanded': expanded }">
        <li
          v-for="(r, i) in roles"
          :key="r.hash"
          class="entry"
          :class="{ 'is-extra': i >= initialCount }"
        >
          <div class="rail">
            <span class="node"></span>
            <span class="line"></span>
          </div>
          <div class="entry-body card">
            <p class="commit-line">
              <span class="hash">{{ r.hash }}</span>
              <span class="role">{{ r.role }}</span>
              <span class="at">@ {{ r.company }}</span>
            </p>
            <p class="period">{{ r.period }}</p>
            <ul>
              <li v-for="p in r.points" :key="p">{{ p }}</li>
            </ul>
          </div>
        </li>
      </ol>

      <button v-if="!expanded" type="button" class="load-more btn btn-ghost" @click="expanded = true">
        load more <span class="count">(+{{ roles.length - initialCount }})</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
}

.entry {
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 20px;
}

.rail {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.node {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  margin-top: 26px;
  flex-shrink: 0;
}
.line {
  flex: 1;
  width: 2px;
  background: var(--border);
}
.entry:last-child .line { display: none; }

.entry-body {
  padding: 22px 24px;
  margin-bottom: 24px;
}

.commit-line {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  margin: 0 0 4px;
}
.hash { color: var(--accent-2); margin-right: 10px; }
.role { font-weight: 600; }
.at { color: var(--muted); margin-left: 6px; }

.period {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--muted);
  margin: 0 0 14px;
}

ul { margin: 0; padding-left: 20px; color: var(--muted); }
li { margin-bottom: 6px; }

.load-more {
  display: none;
  width: 100%;
  justify-content: center;
  font-size: 0.85rem;
}
.load-more .count { color: var(--muted); margin-left: 4px; }

@media (max-width: 720px) {
  .entry.is-extra { display: none; }
  .timeline.is-expanded .entry.is-extra { display: grid; }
  .timeline:not(.is-expanded) .entry:nth-child(4) .line { display: none; }

  .load-more { display: flex; }
}
</style>
