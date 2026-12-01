<script setup>
import { projects, profile } from '@/data/portfolio'
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-heading">
    <div class="container">
      <div class="section-header projects-header">
        <div>
          <span class="section-kicker">04 / Selected Work</span>
          <h2 id="projects-heading" class="section-title">Featured Projects</h2>
        </div>

        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--ghost"
        >
          All Repositories on GitHub ↗
        </a>
      </div>

      <div class="projects-grid">
        <article v-for="(project, idx) in projects" :key="project.title" class="card project-card">
          <div class="project-top">
            <span class="project-index">0{{ idx + 1 }}</span>
            <span class="project-period">{{ project.period }}</span>
          </div>

          <p class="project-category">{{ project.category }}</p>
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>

          <ul class="project-highlights">
            <li v-for="(item, hIdx) in project.highlights" :key="hIdx">
              {{ item }}
            </li>
          </ul>

          <footer class="project-footer">
            <ul class="project-stack" aria-label="Project technologies">
              <li v-for="tech in project.stack" :key="tech" class="tag">
                {{ tech }}
              </li>
            </ul>

            <div v-if="project.githubUrl || project.demoUrl" class="project-links">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                Source Code ↗
              </a>
              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link project-link--primary"
              >
                Live Demo ↗
              </a>
            </div>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-header {
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.25rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--color-border-strong);
}

.project-card:hover {
  border-top-color: var(--color-accent);
  transform: translateY(-2px);
}

.project-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.project-index {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  background-color: var(--color-accent);
  padding: 0.2rem 0.55rem;
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%);
}

.project-period {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-dim);
}

.project-category {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
  margin-bottom: 0.4rem;
}

.project-title {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.project-description {
  color: var(--color-text-muted);
  margin-bottom: 1rem;
}

.project-highlights {
  display: grid;
  gap: 0.55rem;
  margin-bottom: 1.5rem;
}

.project-highlights li {
  position: relative;
  padding-left: 1.05rem;
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

.project-highlights li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.62rem;
  width: 0.4rem;
  height: 2px;
  background-color: var(--color-accent);
}

.project-footer {
  margin-top: auto;
  display: grid;
  gap: 1rem;
  padding-top: 1.15rem;
  border-top: 1px solid var(--color-border);
}

.project-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.project-link {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text);
  transition: color var(--transition-fast);
}

.project-link:hover {
  color: var(--color-accent);
}

.project-link--primary {
  color: var(--color-accent);
}

@media (max-width: 820px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
