<script setup>
import { experiences } from '@/data/portfolio'
</script>

<template>
  <section id="experience" class="scroll-mt-[4.5rem] border-t border-border py-12 sm:py-16 md:py-24" aria-labelledby="experience-heading">
    <div class="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
      <div class="mb-8 flex flex-col gap-2.5 sm:mb-10 md:mb-12">
        <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
          04 / Experience
        </span>
        <h2 id="experience-heading" class="font-display text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-[2.6rem]">
          Work Experience
        </h2>
      </div>

      <ol class="relative grid gap-6 pl-4 before:absolute before:top-2 before:bottom-2 before:left-[0.3rem] before:w-0.5 before:bg-gradient-to-b before:from-accent before:to-border sm:gap-8 sm:pl-7 sm:before:left-[0.35rem]">
        <li v-for="exp in experiences" :key="exp.company" class="relative">
          <div
            class="absolute top-6 -left-4 h-3 w-3 border-2 border-bg bg-accent shadow-[0_0_0_3px_rgba(225,6,0,0.12)] sm:-left-7"
            aria-hidden="true"
          ></div>

          <article class="rounded-sm border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong hover:bg-surface-elevated sm:p-7">
            <header class="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <h3 class="font-display text-lg font-bold text-white sm:text-2xl">{{ exp.role }}</h3>
                <p class="mt-0.5 text-sm font-semibold text-accent sm:text-base">{{ exp.company }}</p>
              </div>

              <div class="flex flex-col items-start gap-1.5 sm:items-end">
                <span
                  v-for="period in exp.periods"
                  :key="period.range"
                  class="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-xs border border-border bg-bg px-2.5 py-1 font-mono text-[11px] sm:text-xs"
                >
                  <span class="font-semibold uppercase text-accent">{{ period.label }}</span>
                  <span class="text-text-muted">{{ period.range }}</span>
                </span>
              </div>
            </header>

            <ul class="mb-6 grid gap-2.5">
              <li
                v-for="(item, idx) in exp.responsibilities"
                :key="idx"
                class="relative pl-4.5 text-[0.96875rem] text-text-muted before:absolute before:top-2.5 before:left-0 before:h-0.5 before:w-2 before:bg-accent"
              >
                {{ item }}
              </li>
            </ul>

            <ul class="flex flex-wrap gap-2" aria-label="Technologies used">
              <li
                v-for="tech in exp.stack"
                :key="tech"
                class="inline-flex items-center rounded-xs border border-border bg-bg px-2.5 py-1 font-mono text-xs font-medium text-text-muted"
              >
                {{ tech }}
              </li>
            </ul>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>
