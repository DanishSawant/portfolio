<script setup>
import { profile } from '@/data/portfolio'
</script>

<template>
  <section id="hero" class="relative overflow-hidden py-12 sm:py-16 md:py-24 lg:py-28" aria-labelledby="hero-heading">
    <div
      class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-28deg,rgba(225,6,0,0.045)_0px,rgba(225,6,0,0.045)_36px,transparent_36px,transparent_84px)] [mask-image:linear-gradient(180deg,rgba(0,0,0,0.9)_0%,transparent_95%)]"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(225,6,0,0.16),transparent_46%)]"
      aria-hidden="true"
    ></div>

    <div class="relative mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.9fr] lg:gap-16">
      <div>
        <p class="mb-5 inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
          <span class="inline-block h-2 w-2 bg-accent" aria-hidden="true"></span>
          {{ profile.location }}
        </p>

        <h1
          id="hero-heading"
          class="mb-4 font-display text-[2.35rem] font-bold uppercase leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl"
        >
          {{ profile.name }}
        </h1>

        <p class="mb-4 font-display text-lg font-semibold text-accent sm:text-2xl">
          {{ profile.role }}
        </p>

        <p class="mb-8 max-w-[58ch] text-base text-text-muted sm:text-[1.0625rem]">
          {{ profile.tagline }}
        </p>

        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="#projects"
            class="inline-flex w-full items-center justify-center bg-accent px-6 py-3 font-display text-[0.9375rem] font-semibold tracking-wide text-white transition-all duration-150 [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_24px_rgba(225,6,0,0.28)] sm:w-auto"
          >
            View Selected Work
          </a>
          <a
            href="#contact"
            class="inline-flex w-full items-center justify-center rounded-sm border border-border-strong px-6 py-3 font-display text-[0.9375rem] font-semibold text-text transition-colors duration-150 hover:border-accent hover:bg-accent/10 hover:text-white sm:w-auto"
          >
            Get In Touch
          </a>
          <a
            :href="profile.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="px-2 py-2 font-mono text-sm font-medium text-text-muted transition-colors duration-150 hover:text-text"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <aside
        class="relative rounded-sm border border-border-strong border-t-[3px] border-t-accent bg-surface p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-7"
        aria-label="Profile overview"
      >
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
          <span
            class="inline-flex h-12 w-12 items-center justify-center bg-gradient-to-br from-accent to-accent-deep font-display text-xl font-bold text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]"
            aria-hidden="true"
          >
            {{ profile.monogram }}
          </span>
          <span class="inline-flex items-center gap-2 font-mono text-xs text-text-muted">
            <span
              class="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(225,6,0,0.12)]"
              aria-hidden="true"
            ></span>
            Open to Software &amp; Data/AI Roles
          </span>
        </div>

        <dl class="grid gap-4">
          <div
            v-for="item in profile.highlights"
            :key="item.label"
            class="flex flex-col gap-0.5 border-l-2 border-border-strong pl-3.5"
          >
            <dt class="font-mono text-xs uppercase tracking-[0.08em] text-text-dim">
              {{ item.label }}
            </dt>
            <dd class="font-semibold text-text">{{ item.value }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>
</template>
