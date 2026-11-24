<script setup lang="ts">
const { tm, rt, t } = useI18n()

useHead({ title: () => t('meta.home') })

const strip = computed(() => tm('hero.strip') as string[])
const products = computed(() => tm('products.items') as { name: string; desc: string; status: string }[])
const featured = computed(() => products.value.slice(0, 3))

const liveStatus = computed(() => {
  const first = products.value[0]
  return first ? rt(first.status as unknown as string) : ''
})
function isLive(status: string) {
  return status === liveStatus.value
}
</script>

<template>
  <div>
    <!-- ================= HERO ================= -->
    <section class="lamp-glow relative overflow-hidden pt-[72px]">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <ClientOnly>
          <ThreeScene scene="dust" class="h-full w-full opacity-70" />
        </ClientOnly>
      </div>
      <div class="relative mx-auto max-w-6xl px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-24">
        <Reveal>
          <ClientOnly>
            <ThreeScene scene="flame" grand class="mx-auto h-56 w-56 sm:h-72 sm:w-72" />
            <template #fallback>
              <svg viewBox="0 0 64 64" class="mx-auto h-14 w-14" aria-hidden="true">
                <path d="M32 6c5.4 7.4 10.8 12.7 10.8 19.8A10.8 10.8 0 1 1 21.2 25.8C21.2 18.7 26.6 13.4 32 6z" fill="#D9A441" />
                <rect x="20" y="46" width="24" height="4" rx="2" class="fill-ink dark:fill-paper" />
              </svg>
            </template>
          </ClientOnly>
          <p class="mt-4 text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">
            {{ $t('hero.eyebrow') }}
          </p>
          <h1 class="mx-auto mt-6 max-w-4xl font-display text-[42px] font-medium leading-[1.08] sm:text-6xl lg:text-7xl">
            {{ $t('hero.titleA') }}
            <span class="italic text-lamp-600 dark:text-lamp-300">{{ $t('hero.titleB') }}</span>
            {{ $t('hero.titleC') }}
          </h1>
          <p class="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">
            {{ $t('hero.sub') }}
          </p>
          <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
            <NuxtLink
              to="/divisions"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >{{ $t('hero.ctaPrimary') }}</NuxtLink>
            <NuxtLink
              to="/contact"
              class="rounded-full border border-ink/25 px-7 py-3.5 text-[15px] font-semibold transition hover:border-ink/60 dark:border-white/25 dark:hover:border-white/60"
            >{{ $t('hero.ctaSecondary') }}</NuxtLink>
          </div>
        </Reveal>
      </div>

      <!-- Strip fakta -->
      <div class="border-y border-ink/10 dark:border-white/10">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-5 text-center text-sm font-medium text-ink/70 dark:text-paper/70 sm:px-8">
          <template v-for="(item, i) in strip" :key="i">
            <span>{{ rt(item as unknown as string) }}</span>
            <span v-if="i < strip.length - 1" class="hidden h-1 w-1 rounded-full bg-lamp-400 sm:block" aria-hidden="true" />
          </template>
        </div>
      </div>
    </section>

    <!-- ================= RINGKASAN TENTANG ================= -->
    <section class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div class="grid items-start gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('about.eyebrow') }}</p>
          <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('about.title') }}</h2>
        </Reveal>
        <Reveal :delay="120">
          <p class="text-lg leading-relaxed text-ink/75 dark:text-paper/75">{{ $t('about.p1') }}</p>
          <NuxtLink
            to="/about"
            class="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-lamp-700 transition hover:text-lamp-600 dark:text-lamp-300 dark:hover:text-lamp-200"
          >
            {{ $t('home.aboutMore') }}
            <svg viewBox="0 0 24 24" class="h-4 w-4 stroke-current" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </NuxtLink>
        </Reveal>
      </div>
    </section>

    <!-- ================= RINGKASAN DIVISI ================= -->
    <section class="bg-ink py-20 text-paper dark:bg-soot sm:py-24">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <Reveal>
            <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-300">{{ $t('divisions.eyebrow') }}</p>
            <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('divisions.title') }}</h2>
            <p class="mt-5 max-w-2xl text-lg leading-relaxed text-paper/70">{{ $t('divisions.studio.desc') }}</p>
          </Reveal>
          <Reveal :delay="140">
            <NuxtLink
              to="/divisions"
              class="inline-flex items-center gap-2 rounded-full bg-lamp-400 px-6 py-3 text-[15px] font-semibold text-coal transition hover:bg-lamp-300"
            >
              {{ $t('home.divisionsMore') }}
              <svg viewBox="0 0 24 24" class="h-4 w-4 stroke-current" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </NuxtLink>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ================= RINGKASAN PRODUK ================= -->
    <section class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <div class="flex flex-wrap items-end justify-between gap-6">
          <div class="max-w-2xl">
            <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('products.eyebrow') }}</p>
            <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('products.title') }}</h2>
          </div>
          <NuxtLink
            to="/products"
            class="inline-flex items-center gap-2 text-[15px] font-semibold text-lamp-700 transition hover:text-lamp-600 dark:text-lamp-300 dark:hover:text-lamp-200"
          >
            {{ $t('home.productsMore') }}
            <svg viewBox="0 0 24 24" class="h-4 w-4 stroke-current" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </NuxtLink>
        </div>
      </Reveal>

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal v-for="(p, i) in featured" :key="i" :delay="i * 120">
          <article class="flex h-full flex-col rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
            <div class="flex items-start justify-between gap-3">
              <span class="font-display text-lg italic text-ink/40 dark:text-paper/40">0{{ i + 1 }}</span>
              <span
                class="rounded-full px-3 py-1 text-[12px] font-semibold"
                :class="isLive(rt(p.status as unknown as string))
                  ? 'bg-lamp-400/20 text-lamp-700 dark:text-lamp-200'
                  : 'border border-ink/15 text-ink/55 dark:border-white/15 dark:text-paper/55'"
              >{{ rt(p.status as unknown as string) }}</span>
            </div>
            <h3 class="mt-4 font-display text-2xl font-semibold">{{ rt(p.name as unknown as string) }}</h3>
            <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(p.desc as unknown as string) }}</p>
          </article>
        </Reveal>
      </div>
    </section>

    <!-- ================= CTA KONTAK ================= -->
    <section class="lamp-glow border-t border-ink/10 dark:border-white/10">
      <div class="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <Reveal>
          <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('contact.eyebrow') }}</p>
          <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('contact.title') }}</h2>
          <p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('contact.sub') }}</p>
          <div class="mt-10">
            <NuxtLink
              to="/contact"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >{{ $t('home.contactMore') }}</NuxtLink>
          </div>
        </Reveal>
      </div>
    </section>
  </div>
</template>
