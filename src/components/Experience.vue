<script setup>
import { experiences } from '@/data/portfolio'
</script>

<template>
  <section id="experience" class="section section--alt" aria-labelledby="experience-heading">
    <div class="container">
      <div class="section-header">
        <span class="section-kicker">03 / Experience</span>
        <h2 id="experience-heading" class="section-title">Work Experience</h2>
      </div>

      <ol class="timeline">
        <li v-for="exp in experiences" :key="exp.company" class="timeline-item">
          <div class="timeline-marker" aria-hidden="true"></div>
          <article class="card experience-card">
            <header class="exp-header">
              <div>
                <h3 class="exp-role">{{ exp.role }}</h3>
                <p class="exp-company">{{ exp.company }}</p>
              </div>

              <div class="exp-periods">
                <span v-for="period in exp.periods" :key="period.range" class="period-badge">
                  <span class="period-type">{{ period.label }}</span>
                  <span class="period-range">{{ period.range }}</span>
                </span>
              </div>
            </header>

            <ul class="exp-bullets">
              <li v-for="(item, idx) in exp.responsibilities" :key="idx">
                {{ item }}
              </li>
            </ul>

            <ul class="exp-stack" aria-label="Technologies used">
              <li v-for="tech in exp.stack" :key="tech" class="tag">
                {{ tech }}
              </li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  position: relative;
  display: grid;
  gap: 2rem;
  padding-left: 1.75rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0.35rem;
  top: 0.5rem;
  bottom: 0.5rem;
  width: 2px;
  background: linear-gradient(180deg, var(--color-accent), var(--color-border));
}

.timeline-item {
  position: relative;
}

.timeline-marker {
  position: absolute;
  left: -1.75rem;
  top: 1.55rem;
  width: 0.8rem;
  height: 0.8rem;
  background-color: var(--color-accent);
  border: 2px solid var(--color-bg-alt);
  box-shadow: 0 0 0 3px var(--color-accent-subtle);
}

.exp-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1.15rem;
  margin-bottom: 1.15rem;
  border-bottom: 1px solid var(--color-border);
}

.exp-role {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
}

.exp-company {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-accent);
  margin-top: 0.15rem;
}

.exp-periods {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.45rem;
}

.period-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 0.25rem 0.6rem;
}

.period-type {
  color: var(--color-accent);
  font-weight: 600;
  text-transform: uppercase;
}

.period-range {
  color: var(--color-text-muted);
}

.exp-bullets {
  display: grid;
  gap: 0.65rem;
  margin-bottom: 1.35rem;
}

.exp-bullets li {
  position: relative;
  padding-left: 1.15rem;
  color: var(--color-text-muted);
  font-size: 0.96875rem;
}

.exp-bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.65rem;
  width: 0.45rem;
  height: 2px;
  background-color: var(--color-accent);
}

.exp-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

@media (max-width: 680px) {
  .timeline {
    padding-left: 1.25rem;
  }

  .timeline-marker {
    left: -1.25rem;
  }

  .exp-periods {
    align-items: flex-start;
  }
}
</style>
