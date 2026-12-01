<script setup>
import { profile } from '@/data/portfolio'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Timeline from './components/Timeline.vue'
import Skills from './components/Skills.vue'
import Experience from './components/Experience.vue'
import Projects from './components/Projects.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'

const currentYear = new Date().getFullYear()
</script>

<template>
  <a
    href="#main-content"
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
  >
    Skip to main content
  </a>
  <Navbar />
  <main id="main-content">
    <Hero />
    <About />
    <Timeline />
    <Skills />
    <Experience />
    <Projects />
    <Education />
    <Contact />
  </main>
  <footer class="border-t border-border bg-bg py-7">
    <div class="mx-auto flex w-full max-w-[1140px] flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
      <p class="font-display font-bold text-text">{{ profile.name }}</p>
      <p class="font-mono text-xs text-text-dim">
        &copy; {{ currentYear }} &middot; Built with Vue 3 &amp; Vite
      </p>
    </div>
  </footer>
</template>
