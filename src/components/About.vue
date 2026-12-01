<script setup>
import { profile } from '@/data/portfolio'

const focusPillars = [
  {
    index: '01',
    title: 'Data Science & ML',
    detail: 'Feature engineering, data preprocessing, classical ML, and neural networks.',
  },
  {
    index: '02',
    title: 'Applied AI Systems',
    detail: 'Test-driven RAG pipelines, ChromaDB retrieval, multimodal Gemini API, and Streamlit.',
  },
  {
    index: '03',
    title: 'Full-Stack Engineering',
    detail: 'Vue 3, Quasar, Pinia, FastAPI, SQLAlchemy, and secure RESTful APIs.',
  },
]
</script>

<template>
  <section id="about" class="scroll-mt-[4.5rem] border-t border-border bg-bg-alt py-12 sm:py-16 md:py-24" aria-labelledby="about-heading">
    <div class="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
      <div class="mb-8 flex flex-col gap-2.5 sm:mb-10 md:mb-12">
        <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
          01 / About
        </span>
        <h2 id="about-heading" class="font-display text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-[2.6rem]">
          Engineering with precision and analytical depth
        </h2>
      </div>

      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-14">
        <div class="grid gap-4 text-[1.03125rem] text-text-muted">
          <p v-for="(paragraph, idx) in profile.aboutParagraphs" :key="idx">
            {{ paragraph }}
          </p>
          <p
            v-if="profile.beyondCode"
            class="mt-2 border-t border-border pt-4 text-[0.95rem] text-text-muted"
          >
            <span class="mr-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Off the Clock //
            </span>
            {{ profile.beyondCode }}
          </p>
        </div>

        <div class="grid gap-4">
          <article
            v-for="pillar in focusPillars"
            :key="pillar.index"
            class="flex items-start gap-4 rounded-sm border border-border border-l-[3px] border-l-accent bg-surface p-6 transition-colors duration-200 hover:border-border-strong hover:border-l-accent hover:bg-surface-elevated"
          >
            <span class="pt-0.5 font-mono text-xs font-semibold text-accent">
              {{ pillar.index }}
            </span>
            <div>
              <h3 class="mb-1 font-display text-[1.0625rem] font-bold text-text">
                {{ pillar.title }}
              </h3>
              <p class="text-[0.9375rem] text-text-muted">{{ pillar.detail }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
