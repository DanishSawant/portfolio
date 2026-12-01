<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '@/data/portfolio'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md">
    <div
      class="h-0.5 w-full bg-gradient-to-r from-accent via-accent-deep to-transparent"
      aria-hidden="true"
    ></div>

    <div class="mx-auto flex h-[4.5rem] w-full max-w-[1140px] items-center justify-between gap-6 px-5 sm:px-6">
      <a
        href="#hero"
        class="inline-flex items-center gap-3 font-display font-bold tracking-tight"
        @click="closeMenu"
      >
        <span
          class="inline-flex h-8 w-8 items-center justify-center bg-accent font-mono text-xs font-semibold text-white [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]"
          aria-hidden="true"
        >
          {{ profile.monogram }}
        </span>
        <span class="text-base text-text">{{ profile.name }}</span>
      </a>

      <button
        type="button"
        class="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-sm border border-border p-2 md:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span
          class="block h-0.5 w-full bg-text transition-transform duration-150"
          :class="{ 'translate-y-1 rotate-45': isMenuOpen }"
        ></span>
        <span
          class="block h-0.5 w-full bg-text transition-transform duration-150"
          :class="{ '-translate-y-1 -rotate-45': isMenuOpen }"
        ></span>
      </button>

      <nav
        id="primary-navigation"
        class="absolute top-[calc(4.5rem+2px)] right-0 left-0 flex-col items-stretch gap-4 border-b border-border bg-bg-alt px-6 pt-5 pb-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-none md:bg-transparent md:p-0"
        :class="isMenuOpen ? 'flex' : 'hidden'"
        aria-label="Primary navigation"
      >
        <ul class="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-6">
          <li v-for="item in navItems" :key="item.href">
            <a
              :href="item.href"
              class="relative py-1.5 text-base font-medium text-text-muted transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-150 hover:text-text hover:after:origin-left hover:after:scale-x-100 focus-visible:text-text focus-visible:after:scale-x-100 md:py-1 md:text-sm"
              @click="closeMenu"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>

        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-sm border border-border-strong px-4 py-2 text-center font-mono text-xs font-semibold text-text transition-colors duration-150 hover:border-accent hover:bg-accent/10 hover:text-white"
          @click="closeMenu"
        >
          GitHub
        </a>
      </nav>
    </div>
  </header>
</template>
