<script setup lang="ts">
const { tm, rt, t } = useI18n()

useHead({ title: () => t('meta.about') })

const values = computed(() => tm('about.values') as { title: string; desc: string }[])
const facts = computed(() => tm('about.facts') as { label: string; value: string }[])
</script>

<template>
  <div>
    <PageHero :eyebrow="$t('about.eyebrow')" :title="$t('about.title')" :sub="$t('about.p1')" scene="globe" />

    <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
      <div class="grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <div class="space-y-5 text-lg leading-relaxed text-ink/75 dark:text-paper/75">
            <p>{{ $t('about.p2') }}</p>
            <p>{{ $t('about.p3') }}</p>
          </div>
        </Reveal>
        <Reveal :delay="120">
          <dl class="overflow-hidden rounded-3xl border border-ink/10 dark:border-white/10">
            <div
              v-for="(f, i) in facts"
              :key="i"
              class="flex flex-col gap-1 px-7 py-5 sm:flex-row sm:items-baseline sm:justify-between"
              :class="i % 2 === 0 ? 'bg-white/50 dark:bg-white/5' : ''"
            >
              <dt class="text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ rt(f.label as unknown as string) }}</dt>
              <dd class="font-medium">{{ rt(f.value as unknown as string) }}</dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <div class="mt-16">
        <Reveal>
          <h2 class="font-display text-3xl font-medium sm:text-4xl">{{ $t('about.valuesTitle') }}</h2>
        </Reveal>
        <div class="mt-8 grid gap-5 sm:grid-cols-3">
          <Reveal v-for="(v, i) in values" :key="i" :delay="i * 120">
            <article class="h-full rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
              <span class="font-display text-lg italic text-lamp-600 dark:text-lamp-300">0{{ i + 1 }}</span>
              <h3 class="mt-3 font-display text-[22px] font-semibold">{{ rt(v.title as unknown as string) }}</h3>
              <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(v.desc as unknown as string) }}</p>
            </article>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <div class="mt-16 rounded-[28px] bg-ink px-8 py-10 text-paper dark:bg-soot sm:px-12">
          <div class="flex flex-wrap items-center justify-between gap-6">
            <div class="max-w-xl">
              <h2 class="font-display text-3xl font-medium">{{ $t('about.ctaTitle') }}</h2>
              <p class="mt-3 leading-relaxed text-paper/70">{{ $t('about.ctaSub') }}</p>
            </div>
            <NuxtLink
              to="/contact"
              class="rounded-full bg-lamp-400 px-6 py-3 text-[15px] font-semibold text-coal transition hover:bg-lamp-300"
            >{{ $t('nav.contact') }}</NuxtLink>
          </div>
        </div>
      </Reveal>
    </section>
  </div>
</template>
