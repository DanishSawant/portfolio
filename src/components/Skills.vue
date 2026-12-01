<script setup>
import { skillGroups } from '@/data/portfolio'
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-heading">
    <div class="container">
      <div class="section-header">
        <span class="section-kicker">02 / Technical Stack</span>
        <h2 id="skills-heading" class="section-title">Skills &amp; Technologies</h2>
      </div>

      <div class="skills-grid">
        <article v-for="(group, idx) in skillGroups" :key="group.category" class="card skill-card">
          <div class="skill-card-head">
            <span class="skill-index">0{{ idx + 1 }}</span>
            <h3 class="skill-category">{{ group.category }}</h3>
          </div>

          <ul class="skill-list">
            <li v-for="skill in group.items" :key="skill" class="tag">
              {{ skill }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.skill-card {
  position: relative;
  border-top: 2px solid var(--color-border-strong);
}

.skill-card:hover {
  border-top-color: var(--color-accent);
}

.skill-card-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.15rem;
}

.skill-index {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-accent);
}

.skill-category {
  font-family: var(--font-display);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.skill-card:hover .tag {
  border-color: var(--color-border-strong);
  color: var(--color-text);
}

@media (max-width: 720px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
