<script setup>
import { projects, profile } from '@/data/portfolio'
</script>

<template>
  <section id="projects" class="scroll-mt-[4.5rem] border-t border-border bg-bg-alt py-12 sm:py-16 md:py-24" aria-labelledby="projects-heading">
    <div class="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10 md:mb-12">
        <div class="flex flex-col gap-2.5">
          <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
            05 / Selected Work
          </span>
          <h2 id="projects-heading" class="font-display text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-[2.6rem]">
            Featured Projects
          </h2>
        </div>

        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex w-full items-center justify-center rounded-sm border border-border-strong px-5 py-2.5 font-display text-sm font-semibold text-text transition-colors duration-150 hover:border-accent hover:bg-accent/10 hover:text-white sm:w-auto"
        >
          All Repositories on GitHub ↗
        </a>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
        <article
          v-for="(project, idx) in projects"
          :key="project.title"
          class="flex flex-col rounded-sm border border-border border-t-2 border-t-border-strong bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:border-t-accent hover:bg-surface-elevated sm:p-7"
        >
          <div class="mb-4 flex items-center justify-between gap-2">
            <span class="bg-accent px-2.5 py-0.5 font-mono text-sm font-semibold text-white [clip-path:polygon(0_0,calc(100%-6px)_0,100%_6px,100%_100%,0_100%)]">
              0{{ idx + 1 }}
            </span>
            <span class="font-mono text-xs text-text-dim">{{ project.period }}</span>
          </div>

          <p class="mb-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent">
            {{ project.category }}
          </p>
          <h3 class="mb-3 font-display text-xl font-bold text-white sm:text-2xl">{{ project.title }}</h3>
          <p class="mb-4 text-text-muted">{{ project.description }}</p>

          <ul class="mb-6 grid gap-2">
            <li
              v-for="(item, hIdx) in project.highlights"
              :key="hIdx"
              class="relative pl-4 text-[0.9375rem] text-text-muted before:absolute before:top-2.5 before:left-0 before:h-0.5 before:w-1.5 before:bg-accent"
            >
              {{ item }}
            </li>
          </ul>

          <footer class="mt-auto grid gap-4 border-t border-border pt-4">
            <ul class="flex flex-wrap gap-1.5" aria-label="Project technologies">
              <li
                v-for="tech in project.stack"
                :key="tech"
                class="inline-flex items-center rounded-xs border border-border bg-bg px-2.5 py-1 font-mono text-xs font-medium text-text-muted"
              >
                {{ tech }}
              </li>
            </ul>

            <div v-if="project.githubUrl || project.demoUrl" class="flex flex-wrap gap-4">
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono text-xs font-semibold text-text transition-colors duration-150 hover:text-accent"
              >
                Source Code ↗
              </a>
              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono text-xs font-semibold text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                Live Demo ↗
              </a>
            </div>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>
