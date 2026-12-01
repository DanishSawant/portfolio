<script setup>
import { profile } from '@/data/portfolio'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Experience from './components/Experience.vue'
import Projects from './components/Projects.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <a class="skip-link sr-only" href="#main-content">Skip to main content</a>
  <Navbar />
  <main id="main-content">
    <Hero />
    <About />
    <Skills />
    <Experience />
    <Projects />
    <Education />
    <Contact />
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-name">{{ profile.name }}</p>
      <p class="footer-meta">&copy; {{ currentYear }} &middot; Built with Vue 3 &amp; Vite</p>
    </div>
  </footer>
</template>

<style scoped>
.skip-link:focus {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  width: auto;
  height: auto;
  padding: 0.5rem 1rem;
  margin: 0;
  overflow: visible;
  clip: auto;
  background-color: var(--color-accent);
  color: #ffffff;
  font-weight: 600;
  border-radius: var(--radius-xs);
  z-index: 1000;
}

.site-footer {
  border-top: 1px solid var(--color-border);
  padding-block: 1.75rem;
  background-color: var(--color-bg-alt);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.footer-name {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--color-text);
}

.footer-meta {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--color-text-dim);
}
</style>
