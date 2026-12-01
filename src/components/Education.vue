<script setup>
import { education, certifications } from '@/data/portfolio'
</script>

<template>
  <section id="education" class="section section--alt" aria-labelledby="education-heading">
    <div class="container">
      <div class="section-header">
        <span class="section-kicker">05 / Credentials</span>
        <h2 id="education-heading" class="section-title">Education &amp; Certifications</h2>
      </div>

      <div class="credentials-grid">
        <div class="edu-column">
          <h3 class="column-label">Academic Background</h3>
          <div class="edu-list">
            <article v-for="item in education" :key="item.degree" class="card edu-card">
              <div class="edu-top">
                <span class="edu-period">{{ item.period }}</span>
                <span class="tag tag--accent">{{ item.detail }}</span>
              </div>
              <h4 class="edu-degree">{{ item.degree }}</h4>
              <p class="edu-school">{{ item.institution }}</p>
              <p class="edu-location">{{ item.location }}</p>
            </article>
          </div>
        </div>

        <div class="cert-column">
          <h3 class="column-label">Certifications</h3>
          <ul class="cert-list">
            <li v-for="cert in certifications" :key="cert.title" class="card cert-card">
              <span class="cert-marker" aria-hidden="true"></span>
              <div>
                <p class="cert-title">{{ cert.title }}</p>
                <p class="cert-issuer">{{ cert.issuer }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.credentials-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr);
  gap: clamp(1.75rem, 4vw, 3rem);
  align-items: start;
}

.column-label {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-dim);
  margin-bottom: 1rem;
}

.edu-list,
.cert-list {
  display: grid;
  gap: 1rem;
}

.edu-card {
  border-left: 3px solid var(--color-accent);
}

.edu-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.edu-period {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--color-text-dim);
}

.edu-degree {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.25rem;
}

.edu-school {
  font-weight: 600;
  color: var(--color-text);
  font-size: 0.96875rem;
}

.edu-location {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.cert-card {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1.1rem 1.25rem;
}

.cert-marker {
  width: 0.5rem;
  height: 0.5rem;
  margin-top: 0.45rem;
  flex-shrink: 0;
  background-color: var(--color-accent);
}

.cert-title {
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 0.15rem;
}

.cert-issuer {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

@media (max-width: 860px) {
  .credentials-grid {
    grid-template-columns: 1fr;
  }
}
</style>
