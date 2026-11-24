<script setup lang="ts">
const props = defineProps<{
  error: { statusCode: number; statusMessage?: string; message?: string }
}>()

const { t } = useI18n()
useHead({ title: () => t('meta.error') })

const is404 = computed(() => props.error.statusCode === 404)

function go(path: string) {
  clearError({ redirect: path })
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink dark:bg-coal dark:text-paper">
    <AppHeader />
    <main class="flex-1">
      <section class="lamp-glow relative overflow-hidden pt-[72px]">
        <div class="mx-auto max-w-6xl px-5 pb-24 pt-16 text-center sm:px-8 sm:pt-24">
          <ClientOnly>
            <ThreeScene scene="flame" class="mx-auto h-36 w-36 sm:h-44 sm:w-44" />
            <template #fallback>
              <svg viewBox="0 0 64 64" class="mx-auto h-14 w-14 opacity-40" aria-hidden="true">
                <path d="M32 6c5.4 7.4 10.8 12.7 10.8 19.8A10.8 10.8 0 1 1 21.2 25.8C21.2 18.7 26.6 13.4 32 6z" fill="#D9A441" />
                <rect x="20" y="46" width="24" height="4" rx="2" class="fill-ink dark:fill-paper" />
              </svg>
            </template>
          </ClientOnly>
          <p class="mt-6 font-display text-[88px] font-medium italic leading-none text-lamp-500 dark:text-lamp-400 sm:text-[120px]">
            {{ error.statusCode }}
          </p>
          <p class="mt-8 text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">
            {{ is404 ? $t('error.notFound.eyebrow') : $t('error.generic.eyebrow') }}
          </p>
          <h1 class="mx-auto mt-5 max-w-2xl font-display text-4xl font-medium leading-tight sm:text-5xl">
            {{ is404 ? $t('error.notFound.title') : $t('error.generic.title') }}
          </h1>
          <p class="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">
            {{ is404 ? $t('error.notFound.sub') : $t('error.generic.sub') }}
          </p>
          <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
              @click="go('/')"
            >{{ $t('error.home') }}</button>
            <button
              type="button"
              class="rounded-full border border-ink/25 px-7 py-3.5 text-[15px] font-semibold transition hover:border-ink/60 dark:border-white/25 dark:hover:border-white/60"
              @click="go('/products')"
            >{{ $t('error.products') }}</button>
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>
