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
  <section id="contact" class="scroll-mt-[4.5rem] border-t border-border py-16 md:py-24" aria-labelledby="contact-heading">
    <div class="mx-auto w-full max-w-[1140px] px-5 sm:px-6">
      <div class="grid grid-cols-1 items-center gap-8 rounded-sm border border-border-strong border-l-4 border-l-accent bg-gradient-to-br from-surface to-accent/10 p-7 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <span class="mb-2.5 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
            06 / Contact
          </span>
          <h2 id="contact-heading" class="mb-3 font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-[2.6rem]">
            Let's build something impactful
          </h2>
          <p class="max-w-[48ch] text-text-muted">
            Open to software engineering, data science, and applied AI opportunities. Reach out
            directly via email or connect on LinkedIn and GitHub.
          </p>
        </div>

        <div class="grid gap-5">
          <div class="flex flex-wrap gap-3">
            <a
              :href="`mailto:${profile.links.email}`"
              class="inline-flex items-center justify-center bg-accent px-6 py-3 font-display text-[0.9375rem] font-semibold text-white transition-all duration-150 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_24px_rgba(225,6,0,0.28)]"
            >
              {{ profile.links.email }}
            </a>
            <button
              type="button"
              class="inline-flex cursor-pointer items-center justify-center rounded-sm border border-border-strong px-5 py-3 font-display text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-accent hover:bg-accent/10 hover:text-white"
              @click="copyEmail"
            >
              {{ copied ? 'Copied!' : 'Copy Email' }}
            </button>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              v-for="phone in profile.links.phones"
              :key="phone.href"
              :href="phone.href"
              class="flex flex-col gap-0.5 rounded-xs border border-border bg-bg px-4 py-3.5 transition-colors duration-150 hover:border-accent hover:bg-surface-elevated"
            >
              <span class="font-mono text-xs uppercase tracking-[0.08em] text-text-dim">
                {{ phone.label }}
              </span>
              <span class="text-[0.9375rem] font-semibold text-text">{{ phone.display }}</span>
            </a>
            <a
              :href="profile.links.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="flex flex-col gap-0.5 rounded-xs border border-border bg-bg px-4 py-3.5 transition-colors duration-150 hover:border-accent hover:bg-surface-elevated"
            >
              <span class="font-mono text-xs uppercase tracking-[0.08em] text-text-dim">LinkedIn</span>
              <span class="text-[0.9375rem] font-semibold text-text">in/danishsawant93 ↗</span>
            </a>
            <a
              :href="profile.links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="flex flex-col gap-0.5 rounded-xs border border-border bg-bg px-4 py-3.5 transition-colors duration-150 hover:border-accent hover:bg-surface-elevated"
            >
              <span class="font-mono text-xs uppercase tracking-[0.08em] text-text-dim">GitHub</span>
              <span class="text-[0.9375rem] font-semibold text-text">@DanishSawant ↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
