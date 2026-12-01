<script setup>
import { ref } from 'vue'
import { profile } from '@/data/portfolio'

const copied = ref(false)

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.links.email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <section id="contact" class="section" aria-labelledby="contact-heading">
    <div class="container">
      <div class="contact-box">
        <div class="contact-intro">
          <span class="section-kicker">06 / Contact</span>
          <h2 id="contact-heading" class="section-title">Let's build something impactful</h2>
          <p class="contact-copy">
            Open to software engineering, data science, and applied AI opportunities. Reach out
            directly via email or connect on LinkedIn and GitHub.
          </p>
        </div>

        <div class="contact-actions">
          <div class="email-group">
            <a :href="`mailto:${profile.links.email}`" class="btn btn--primary">
              {{ profile.links.email }}
            </a>
            <button type="button" class="btn btn--ghost" @click="copyEmail">
              {{ copied ? 'Copied!' : 'Copy Email' }}
            </button>
          </div>

          <div class="social-links">
            <a
              :href="profile.links.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="social-card"
            >
              <span class="social-label">LinkedIn</span>
              <span class="social-handle">in/danishsawant93 ↗</span>
            </a>
            <a
              :href="profile.links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="social-card"
            >
              <span class="social-label">GitHub</span>
              <span class="social-handle">@DanishSawant ↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-box {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: clamp(2rem, 5vw, 3.5rem);
  align-items: center;
  padding: clamp(1.75rem, 4vw, 3rem);
  background: linear-gradient(
    135deg,
    var(--color-surface) 0%,
    rgba(225, 6, 0, 0.08) 100%
  );
  border: 1px solid var(--color-border-strong);
  border-left: 4px solid var(--color-accent);
  border-radius: var(--radius-sm);
}

.contact-copy {
  color: var(--color-text-muted);
  max-width: 48ch;
  margin-top: -0.75rem;
}

.contact-actions {
  display: grid;
  gap: 1.25rem;
}

.email-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.social-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.social-card {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.9rem 1rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  transition: border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.social-card:hover {
  border-color: var(--color-accent);
  background-color: var(--color-surface-elevated);
}

.social-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-dim);
}

.social-handle {
  font-weight: 600;
  color: var(--color-text);
  font-size: 0.9375rem;
}

@media (max-width: 860px) {
  .contact-box {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .social-links {
    grid-template-columns: 1fr;
  }
}
</style>
