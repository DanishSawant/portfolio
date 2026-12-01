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
  <header class="navbar">
    <div class="navbar-accent-bar" aria-hidden="true"></div>
    <div class="container navbar-inner">
      <a href="#hero" class="brand" @click="closeMenu">
        <span class="brand-mark" aria-hidden="true">{{ profile.monogram }}</span>
        <span class="brand-name">{{ profile.name }}</span>
      </a>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle navigation menu"
        @click="toggleMenu"
      >
        <span class="menu-line" :class="{ 'is-open': isMenuOpen }"></span>
        <span class="menu-line" :class="{ 'is-open': isMenuOpen }"></span>
      </button>

      <nav
        id="primary-navigation"
        class="nav-drawer"
        :class="{ 'is-open': isMenuOpen }"
        aria-label="Primary navigation"
      >
        <ul class="nav-links">
          <li v-for="item in navItems" :key="item.href">
            <a :href="item.href" class="nav-link" @click="closeMenu">
              {{ item.label }}
            </a>
          </li>
        </ul>
        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="nav-cta"
          @click="closeMenu"
        >
          GitHub
        </a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(8, 8, 10, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.navbar-accent-bar {
  height: 2px;
  background: linear-gradient(
    90deg,
    var(--color-accent) 0%,
    var(--color-accent-deep) 45%,
    transparent 100%
  );
}

.navbar-inner {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: #ffffff;
  background-color: var(--color-accent);
  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%);
}

.brand-name {
  font-size: 1rem;
  color: var(--color-text);
}

.nav-drawer {
  display: flex;
  align-items: center;
  gap: 1.75rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  position: relative;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
  padding-block: 0.25rem;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--transition-fast);
}

.nav-link:hover,
.nav-link:focus-visible {
  color: var(--color-text);
}

.nav-link:hover::after,
.nav-link:focus-visible::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-cta {
  padding: 0.45rem 0.95rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-xs);
  transition: border-color var(--transition-fast),
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.nav-cta:hover {
  border-color: var(--color-accent);
  background-color: var(--color-accent-subtle);
  color: #ffffff;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0.5rem;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  cursor: pointer;
}

.menu-line {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--color-text);
  transition: transform var(--transition-fast);
}

.menu-line.is-open:first-child {
  transform: translateY(4px) rotate(45deg);
}

.menu-line.is-open:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

@media (max-width: 820px) {
  .menu-toggle {
    display: flex;
  }

  .nav-drawer {
    position: absolute;
    top: calc(var(--nav-height) + 2px);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    padding: 1.25rem 1.5rem 1.5rem;
    background-color: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
    display: none;
  }

  .nav-drawer.is-open {
    display: flex;
  }

  .nav-links {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .nav-link {
    font-size: 1rem;
    padding-block: 0.35rem;
  }

  .nav-cta {
    text-align: center;
  }
}
</style>
