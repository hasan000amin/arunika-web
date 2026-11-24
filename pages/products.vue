<script setup lang="ts">
const { tm, rt, t } = useI18n()

useHead({ title: () => t('meta.products') })

const products = computed(() => tm('products.items') as { name: string; desc: string; long: string; status: string }[])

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
    <PageHero :eyebrow="$t('products.eyebrow')" :title="$t('products.title')" :sub="$t('products.sub')" scene="gems" />

    <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal v-for="(p, i) in products" :key="i" :delay="(i % 3) * 120">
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
            <h2 class="mt-4 font-display text-2xl font-semibold">{{ rt(p.name as unknown as string) }}</h2>
            <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(p.desc as unknown as string) }}</p>
            <p class="mt-3 leading-relaxed text-ink/60 dark:text-paper/60">{{ rt(p.long as unknown as string) }}</p>
            <p class="mt-auto pt-5 text-[13px] font-semibold uppercase tracking-widest text-ink/45 dark:text-paper/45">{{ $t('products.metaLine') }}</p>
          </article>
        </Reveal>
      </div>

      <Reveal>
        <div class="mt-16 rounded-[28px] bg-ink px-8 py-10 text-paper dark:bg-soot sm:px-12">
          <div class="flex flex-wrap items-center justify-between gap-6">
            <div class="max-w-xl">
              <h2 class="font-display text-3xl font-medium">{{ $t('products.noteTitle') }}</h2>
              <p class="mt-3 leading-relaxed text-paper/70">{{ $t('products.note') }}</p>
            </div>
            <a
              href="https://sketchdev.my.id"
              target="_blank"
              rel="noopener"
              class="rounded-full bg-lamp-400 px-6 py-3 text-[15px] font-semibold text-coal transition hover:bg-lamp-300"
            >{{ $t('divisions.studio.linkLabel') }}</a>
          </div>
        </div>
      </Reveal>
    </section>
  </div>
</template>
