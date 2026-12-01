<script setup>
import { profile } from '@/data/portfolio'

const focusPillars = [
  {
    index: '01',
    title: 'Full-Stack Engineering',
    detail: 'Vue 3, Quasar, Pinia, FastAPI, SQLAlchemy, and secure RESTful APIs.',
  },
  {
    index: '02',
    title: 'Data Science & ML',
    detail: 'Feature engineering, preprocessing, classical ML, and neural networks.',
  },
  {
    index: '03',
    title: 'Applied AI Systems',
    detail: 'Multimodal Gemini API integrations, Streamlit interfaces, and RAG workflows.',
  },
]
</script>

<template>
  <section id="about" class="section section--alt" aria-labelledby="about-heading">
    <div class="container">
      <div class="section-header">
        <span class="section-kicker">01 / About</span>
        <h2 id="about-heading" class="section-title">Engineering with precision and analytical depth</h2>
      </div>

      <div class="about-grid">
        <div class="about-copy">
          <p v-for="(paragraph, idx) in profile.aboutParagraphs" :key="idx">
            {{ paragraph }}
          </p>
        </div>

        <div class="about-pillars">
          <article v-for="pillar in focusPillars" :key="pillar.index" class="card pillar-card">
            <span class="pillar-index">{{ pillar.index }}</span>
            <div>
              <h3 class="pillar-title">{{ pillar.title }}</h3>
              <p class="pillar-detail">{{ pillar.detail }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: start;
}

.about-copy {
  display: grid;
  gap: 1.15rem;
  color: var(--color-text-muted);
  font-size: 1.03125rem;
}

.about-pillars {
  display: grid;
  gap: 1rem;
}

.pillar-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  border-left: 3px solid var(--color-accent);
}

.pillar-index {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-accent);
  padding-top: 0.15rem;
}

.pillar-title {
  font-family: var(--font-display);
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.25rem;
}

.pillar-detail {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
