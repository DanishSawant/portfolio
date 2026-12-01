<script setup>
import { education, certifications } from '@/data/portfolio'
</script>

<template>
  <section id="education" class="scroll-mt-[4.5rem] border-t border-border py-12 sm:py-16 md:py-24" aria-labelledby="education-heading">
    <div class="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
      <div class="mb-8 flex flex-col gap-2.5 sm:mb-10 md:mb-12">
        <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
          06 / Credentials
        </span>
        <h2 id="education-heading" class="font-display text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-[2.6rem]">
          Education &amp; Certifications
        </h2>
      </div>

      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
        <div>
          <h3 class="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">
            Academic Background
          </h3>
          <div class="grid gap-4">
            <article
              v-for="item in education"
              :key="item.degree"
              class="rounded-sm border border-border border-l-[3px] border-l-accent bg-surface p-5 transition-colors duration-200 hover:border-border-strong hover:border-l-accent hover:bg-surface-elevated sm:p-6"
            >
              <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs text-text-dim">{{ item.period }}</span>
                <span class="inline-flex items-center rounded-xs border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#ffd7d5]">
                  {{ item.detail }}
                </span>
              </div>
              <h4 class="mb-1 font-display text-lg font-bold text-white">{{ item.degree }}</h4>
              <p class="text-[0.96875rem] font-semibold text-text">{{ item.institution }}</p>
              <p class="text-sm text-text-muted">{{ item.location }}</p>
            </article>
          </div>
        </div>

        <div>
          <h3 class="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">
            Certifications
          </h3>
          <ul class="grid gap-4">
            <li
              v-for="cert in certifications"
              :key="cert.title"
              class="flex items-start gap-3.5 rounded-sm border border-border bg-surface px-5 py-4 transition-colors duration-200 hover:border-border-strong hover:bg-surface-elevated"
            >
              <span class="mt-2 h-2 w-2 shrink-0 bg-accent" aria-hidden="true"></span>
              <div>
                <p class="mb-0.5 font-semibold text-text">{{ cert.title }}</p>
                <p class="font-mono text-xs text-text-muted">{{ cert.issuer }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
