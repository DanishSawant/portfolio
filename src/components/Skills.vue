<script setup>
import { skillGroups } from '@/data/portfolio'
</script>

<template>
  <section id="skills" class="scroll-mt-[4.5rem] border-t border-border py-16 md:py-24" aria-labelledby="skills-heading">
    <div class="mx-auto w-full max-w-[1140px] px-5 sm:px-6">
      <div class="mb-10 flex flex-col gap-2.5 md:mb-12">
        <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
          02 / Technical Stack
        </span>
        <h2 id="skills-heading" class="font-display text-3xl font-bold leading-tight tracking-tight text-text md:text-[2.6rem]">
          Skills &amp; Technologies
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <article
          v-for="(group, idx) in skillGroups"
          :key="group.category"
          class="group rounded-sm border border-border border-t-2 border-t-border-strong bg-surface p-6 transition-colors duration-200 hover:border-border-strong hover:border-t-accent hover:bg-surface-elevated"
        >
          <div class="mb-4 flex items-center gap-3">
            <span class="font-mono text-xs font-semibold text-accent">0{{ idx + 1 }}</span>
            <h3 class="font-display text-lg font-bold text-text">{{ group.category }}</h3>
          </div>

          <ul class="flex flex-wrap gap-2">
            <li
              v-for="skill in group.items"
              :key="skill"
              class="inline-flex items-center rounded-xs border border-border bg-bg px-2.5 py-1 font-mono text-xs font-medium text-text-muted transition-colors duration-150 group-hover:border-border-strong group-hover:text-text"
            >
              {{ skill }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
