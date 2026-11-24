<script setup lang="ts">
const { tm, rt, t } = useI18n()

useHead({ title: () => t('meta.divisions') })

const studioFacts = computed(() => tm('divisions.studio.facts') as string[])
const focus = computed(() => tm('divisions.focus') as { title: string; desc: string }[])
</script>

<template>
  <div>
    <PageHero :eyebrow="$t('divisions.eyebrow')" :title="$t('divisions.title')" :sub="$t('divisions.sub')" scene="orbit" />

    <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
      <Reveal>
        <article class="grid gap-8 rounded-[28px] border border-ink/10 bg-white/50 p-8 dark:border-white/10 dark:bg-white/5 sm:p-10 lg:grid-cols-[280px_1fr] lg:gap-12">
          <div>
            <div class="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-lamp-200 to-lamp-500 font-display text-5xl font-semibold text-coal shadow-[0_16px_36px_-12px_rgba(217,164,65,0.55)]">
              S
            </div>
            <h2 class="mt-6 font-display text-3xl font-semibold">{{ $t('divisions.studio.name') }}</h2>
            <span class="mt-3 inline-block rounded-full border border-lamp-500/50 px-3.5 py-1.5 text-[13px] font-semibold text-lamp-700 dark:border-lamp-300/50 dark:text-lamp-200">
              {{ $t('divisions.studio.role') }}
            </span>
          </div>
          <div>
            <p class="text-lg leading-relaxed text-ink/75 dark:text-paper/75">{{ $t('divisions.studio.desc') }}</p>
            <p class="mt-5 leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('divisions.studio.desc2') }}</p>
            <div class="mt-6 flex flex-wrap gap-2.5">
              <span
                v-for="(fact, i) in studioFacts"
                :key="i"
                class="rounded-full bg-ink/[0.06] px-3.5 py-1.5 text-sm font-medium text-ink/80 dark:bg-white/[0.07] dark:text-paper/85"
              >{{ rt(fact as unknown as string) }}</span>
            </div>
            <a
              href="https://sketchdev.my.id"
              target="_blank"
              rel="noopener"
              class="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >
              {{ $t('divisions.studio.linkLabel') }}
              <svg viewBox="0 0 24 24" class="h-4 w-4 stroke-current" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </article>
      </Reveal>

      <div class="mt-16">
        <Reveal>
          <h2 class="font-display text-3xl font-medium sm:text-4xl">{{ $t('divisions.focusTitle') }}</h2>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('divisions.focusSub') }}</p>
        </Reveal>
        <div class="mt-8 grid gap-5 sm:grid-cols-3">
          <Reveal v-for="(f, i) in focus" :key="i" :delay="i * 120">
            <article class="h-full rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
              <span class="font-display text-lg italic text-lamp-600 dark:text-lamp-300">0{{ i + 1 }}</span>
              <h3 class="mt-3 font-display text-[22px] font-semibold">{{ rt(f.title as unknown as string) }}</h3>
              <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(f.desc as unknown as string) }}</p>
            </article>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <div class="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-ink/10 px-8 py-10 dark:border-white/10 sm:px-12">
          <div class="max-w-xl">
            <h2 class="font-display text-3xl font-medium">{{ $t('divisions.ctaTitle') }}</h2>
            <p class="mt-3 leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('divisions.ctaSub') }}</p>
          </div>
          <NuxtLink
            to="/products"
            class="rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
          >{{ $t('nav.products') }}</NuxtLink>
        </div>
      </Reveal>
    </section>
  </div>
</template>
