<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { journeyTimeline } from '@/data/portfolio'

const trackRef = ref(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(true)

function updateScrollState() {
  const el = trackRef.value
  if (!el) return

  canScrollLeft.value = el.scrollLeft > 4
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollTrack(direction) {
  const el = trackRef.value
  if (!el) return

  const cardWidth = el.firstElementChild?.offsetWidth || 340
  const step = Math.min(cardWidth, el.clientWidth * 0.9)
  el.scrollBy({
    left: direction === 'right' ? step : -step,
    behavior: 'smooth',
  })
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('resize', updateScrollState)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScrollState)
})
</script>

<template>
  <section
    id="journey"
    class="scroll-mt-[4.5rem] border-t border-border py-12 sm:py-16 md:py-24"
    aria-labelledby="journey-heading"
  >
    <div class="mx-auto w-full max-w-[1140px] px-4 sm:px-6">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10 md:mb-12">
        <div class="flex flex-col gap-2.5">
          <span class="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            <span class="inline-block h-0.5 w-7 bg-accent" aria-hidden="true"></span>
            02 / Journey
          </span>
          <h2 id="journey-heading" class="font-display text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl md:text-[2.6rem]">
            Academic &amp; Career Timeline
          </h2>
        </div>

        <div class="flex items-center gap-2.5" role="group" aria-label="Timeline scroll controls">
          <button
            type="button"
            class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xs border border-border-strong bg-surface font-mono text-lg text-text transition-colors duration-150 hover:border-accent hover:bg-accent/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border-strong disabled:hover:bg-surface"
            :disabled="!canScrollLeft"
            aria-label="Scroll timeline left"
            @click="scrollTrack('left')"
          >
            &larr;
          </button>
          <button
            type="button"
            class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xs border border-border-strong bg-surface font-mono text-lg text-text transition-colors duration-150 hover:border-accent hover:bg-accent/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-border-strong disabled:hover:bg-surface"
            :disabled="!canScrollRight"
            aria-label="Scroll timeline right"
            @click="scrollTrack('right')"
          >
            &rarr;
          </button>
        </div>
      </div>

      <!-- Horizontal alternating timeline track -->
      <div
        ref="trackRef"
        tabindex="0"
        aria-label="Chronological timeline from 2019 to 2028"
        class="flex snap-x snap-mandatory overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        @scroll="updateScrollState"
      >
        <article
          v-for="(item, idx) in journeyTimeline"
          :key="item.id"
          class="group grid w-[265px] shrink-0 snap-start grid-rows-[255px_32px_255px] sm:w-[340px] sm:grid-rows-[285px_36px_285px] lg:w-[385px]"
        >
          <!-- Boundary-Free Floating Milestone + Centered Tapered Stem -->
          <div
            class="flex justify-end gap-3 px-3 sm:px-6 lg:px-8"
            :class="idx % 2 === 0 ? 'row-start-1 flex-col pb-1' : 'row-start-3 flex-col-reverse pt-1'"
          >
            <div class="flex flex-col items-center text-center">
              <!-- Compact Logo Badge (white background, black for 21 Tech Labs, no shadow) -->
              <div
                class="mb-3 inline-flex h-24 max-w-[220px] items-center justify-center rounded-xl border border-border-strong px-3.5 py-2 sm:mb-3.5 sm:h-28 sm:max-w-[270px] sm:px-4 sm:py-2.5"
                :class="item.logoBg || 'bg-white'"
              >
                <img
                  v-if="item.logoUrl"
                  :src="item.logoUrl"
                  :alt="`${item.institution} logo`"
                  class="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
                <span v-else class="font-display text-2xl font-bold tracking-tight text-text">
                  {{ item.fallbackCode }}
                </span>
              </div>

              <!-- Centered Description Floating Under Logo -->
              <h3 class="font-display text-base font-bold leading-snug text-white sm:text-lg">
                {{ item.institution }}
              </h3>
              <p class="mt-1 text-xs font-medium leading-snug text-text-muted">{{ item.role }}</p>
              <p class="mt-0.5 text-[11px] text-text-dim">{{ item.location }}</p>
            </div>

            <!-- Centered tapered crimson stem -->
            <div
              class="mx-auto h-5 w-3 shrink-0 bg-accent"
              :class="
                idx % 2 === 0
                  ? '[clip-path:polygon(0_0,100%_0,50%_100%)]'
                  : '[clip-path:polygon(50%_0,0_100%,100%_100%)]'
              "
              aria-hidden="true"
            ></div>
          </div>

          <!-- Center Horizontal Crimson Rail with Open Inline Year -->
          <div class="relative row-start-2 flex items-center justify-center">
            <div class="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-accent/80" aria-hidden="true"></div>
            <span class="relative z-10 bg-bg px-3 font-mono text-xs font-semibold tracking-wider whitespace-nowrap text-text transition-colors duration-150 group-hover:text-accent">
              {{ item.period }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
