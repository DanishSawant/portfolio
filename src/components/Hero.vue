<script setup>
import { profile } from '@/data/portfolio'
</script>

<template>
  <section id="hero" class="hero" aria-labelledby="hero-heading">
    <div class="hero-backdrop" aria-hidden="true"></div>
    <div class="container hero-grid">
      <div class="hero-content">
        <p class="hero-kicker">
          <span class="kicker-dot" aria-hidden="true"></span>
          {{ profile.location }}
        </p>

        <h1 id="hero-heading" class="hero-title">
          {{ profile.name }}
        </h1>

        <p class="hero-role">{{ profile.role }}</p>
        <p class="hero-summary">{{ profile.tagline }}</p>

        <div class="hero-actions">
          <a href="#projects" class="btn btn--primary">View Selected Work</a>
          <a href="#contact" class="btn btn--ghost">Get In Touch</a>
          <a
            :href="profile.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="hero-text-link"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <aside class="hero-panel" aria-label="Profile overview">
        <div class="panel-header">
          <span class="panel-monogram" aria-hidden="true">{{ profile.monogram }}</span>
          <span class="panel-status">
            <span class="status-pulse" aria-hidden="true"></span>
            Open to Software &amp; Data/AI Roles
          </span>
        </div>

        <dl class="panel-metrics">
          <div v-for="item in profile.highlights" :key="item.label" class="metric-row">
            <dt class="metric-label">{{ item.label }}</dt>
            <dd class="metric-value">{{ item.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding-block: clamp(4.5rem, 10vw, 7.5rem);
  overflow: hidden;
}

/* Subtle diagonal architectural stripe texture inspired by bold red/black editorial geometry */
.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(circle at 82% 20%, rgba(225, 6, 0, 0.16), transparent 46%),
    repeating-linear-gradient(
      -28deg,
      rgba(225, 6, 0, 0.045) 0px,
      rgba(225, 6, 0, 0.045) 36px,
      transparent 36px,
      transparent 84px
    );
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.9) 0%, transparent 95%);
}

.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}

.hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 1.25rem;
}

.kicker-dot {
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--color-accent);
  display: inline-block;
}

.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2.75rem, 6.5vw, 4.75rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  color: #ffffff;
  margin-bottom: 1rem;
}

.hero-role {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  font-weight: 600;
  color: var(--color-accent);
  margin-bottom: 1.15rem;
}

.hero-summary {
  max-width: 58ch;
  font-size: 1.0625rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.hero-text-link {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  padding: 0.5rem 0.4rem;
  transition: color var(--transition-fast);
}

.hero-text-link:hover {
  color: var(--color-text);
}

/* Right architectural summary frame */
.hero-panel {
  position: relative;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-top: 3px solid var(--color-accent);
  border-radius: var(--radius-sm);
  padding: 1.75rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.25rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.panel-monogram {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-deep));
  clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
}

.panel-status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.status-pulse {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--color-accent);
  box-shadow: 0 0 0 4px var(--color-accent-subtle);
}

.panel-metrics {
  display: grid;
  gap: 1rem;
  margin: 0;
}

.metric-row {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-left: 0.85rem;
  border-left: 2px solid var(--color-border-strong);
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-dim);
}

.metric-value {
  margin: 0;
  font-weight: 600;
  color: var(--color-text);
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
</style>
