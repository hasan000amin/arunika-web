<script setup lang="ts">
const { tm, rt } = useI18n()

const strip = computed(() => tm('hero.strip') as string[])
const values = computed(() => tm('about.values') as { title: string; desc: string }[])
const studioFacts = computed(() => tm('divisions.studio.facts') as string[])
const products = computed(() => tm('products.items') as { name: string; desc: string; status: string }[])

const liveStatus = computed(() => {
  const first = products.value[0]
  return first ? rt(first.status as unknown as string) : ''
})
function isLive(status: string) {
  return status === liveStatus.value
}
</script>

<template>
  <div id="top">
    <!-- ================= HERO ================= -->
    <section class="lamp-glow relative overflow-hidden pt-[72px]">
      <div class="mx-auto max-w-6xl px-5 pb-16 pt-16 text-center sm:px-8 sm:pt-24">
        <Reveal>
          <svg viewBox="0 0 64 64" class="mx-auto h-14 w-14" aria-hidden="true">
            <path d="M32 6c5.4 7.4 10.8 12.7 10.8 19.8A10.8 10.8 0 1 1 21.2 25.8C21.2 18.7 26.6 13.4 32 6z" fill="#D9A441" />
            <rect x="20" y="46" width="24" height="4" rx="2" class="fill-ink dark:fill-paper" />
          </svg>
          <p class="mt-8 text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">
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
            <a
              href="#divisions"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >{{ $t('hero.ctaPrimary') }}</a>
            <a
              href="#contact"
              class="rounded-full border border-ink/25 px-7 py-3.5 text-[15px] font-semibold transition hover:border-ink/60 dark:border-white/25 dark:hover:border-white/60"
            >{{ $t('hero.ctaSecondary') }}</a>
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

    <!-- ================= TENTANG ================= -->
    <section id="about" class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div class="grid gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('about.eyebrow') }}</p>
          <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('about.title') }}</h2>
        </Reveal>
        <Reveal :delay="120">
          <div class="space-y-5 text-lg leading-relaxed text-ink/75 dark:text-paper/75">
            <p>{{ $t('about.p1') }}</p>
            <p>{{ $t('about.p2') }}</p>
          </div>
        </Reveal>
      </div>

      <div class="mt-14 grid gap-5 sm:grid-cols-3">
        <Reveal v-for="(v, i) in values" :key="i" :delay="i * 120">
          <article class="h-full rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
            <span class="font-display text-lg italic text-lamp-600 dark:text-lamp-300">0{{ i + 1 }}</span>
            <h3 class="mt-3 font-display text-[22px] font-semibold">{{ rt(v.title as unknown as string) }}</h3>
            <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(v.desc as unknown as string) }}</p>
          </article>
        </Reveal>
      </div>
    </section>

    <!-- ================= DIVISI ================= -->
    <section id="divisions" class="bg-ink py-20 text-paper dark:bg-soot sm:py-28">
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div class="max-w-2xl">
            <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-300">{{ $t('divisions.eyebrow') }}</p>
            <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('divisions.title') }}</h2>
            <p class="mt-5 text-lg leading-relaxed text-paper/70">{{ $t('divisions.sub') }}</p>
          </div>
        </Reveal>

        <Reveal :delay="140">
          <article class="mt-12 grid gap-8 rounded-[28px] border border-white/12 bg-white/[0.04] p-8 sm:p-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            <div>
              <div class="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-lamp-200 to-lamp-500 font-display text-5xl font-semibold text-coal shadow-[0_16px_36px_-12px_rgba(217,164,65,0.55)]">
                S
              </div>
              <h3 class="mt-6 font-display text-3xl font-semibold">{{ $t('divisions.studio.name') }}</h3>
              <span class="mt-3 inline-block rounded-full border border-lamp-300/50 px-3.5 py-1.5 text-[13px] font-semibold text-lamp-200">
                {{ $t('divisions.studio.role') }}
              </span>
            </div>
            <div>
              <p class="text-lg leading-relaxed text-paper/80">{{ $t('divisions.studio.desc') }}</p>
              <div class="mt-6 flex flex-wrap gap-2.5">
                <span
                  v-for="(fact, i) in studioFacts"
                  :key="i"
                  class="rounded-full bg-white/[0.07] px-3.5 py-1.5 text-sm font-medium text-paper/85"
                >{{ rt(fact as unknown as string) }}</span>
              </div>
              <a
                href="https://sketchdev.my.id"
                target="_blank"
                rel="noopener"
                class="mt-8 inline-flex items-center gap-2 rounded-full bg-lamp-400 px-6 py-3 text-[15px] font-semibold text-coal transition hover:bg-lamp-300"
              >
                {{ $t('divisions.studio.linkLabel') }}
                <svg viewBox="0 0 24 24" class="h-4 w-4 stroke-current" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>

    <!-- ================= PRODUK ================= -->
    <section id="products" class="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <div class="max-w-2xl">
          <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('products.eyebrow') }}</p>
          <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('products.title') }}</h2>
          <p class="mt-5 text-lg leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('products.sub') }}</p>
        </div>
      </Reveal>

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal v-for="(p, i) in products" :key="i" :delay="(i % 3) * 120">
          <article class="group flex h-full flex-col rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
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

    <!-- ================= KONTAK ================= -->
    <section id="contact" class="lamp-glow border-t border-ink/10 dark:border-white/10">
      <div class="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal>
          <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ $t('contact.eyebrow') }}</p>
          <h2 class="mt-5 font-display text-4xl font-medium leading-tight sm:text-5xl">{{ $t('contact.title') }}</h2>
          <p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">{{ $t('contact.sub') }}</p>
          <p class="mt-10 text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ $t('contact.emailLabel') }}</p>
          <a
            href="mailto:hello@arunikapelitanusantara.com"
            class="mt-3 inline-block break-all font-display text-[20px] font-medium text-lamp-700 underline decoration-lamp-400/60 decoration-2 underline-offset-8 transition hover:text-lamp-600 dark:text-lamp-200 dark:hover:text-lamp-100 sm:text-4xl"
          >hello@arunikapelitanusantara.com</a>
          <div class="mt-10">
            <a
              href="mailto:hello@arunikapelitanusantara.com"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >{{ $t('contact.button') }}</a>
          </div>
        </Reveal>
      </div>
    </section>
  </div>
</template>
