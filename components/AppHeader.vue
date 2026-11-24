<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const colorMode = useColorMode()
const menuOpen = ref(false)

const isDark = computed(() => colorMode.value === 'dark')
function toggleColor() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md dark:border-white/10 dark:bg-coal/85">
    <div class="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
      <!-- Brand -->
      <a href="#top" class="flex items-center gap-3">
        <span class="grid h-10 w-10 place-items-center rounded-xl bg-ink dark:bg-lamp-400">
          <svg viewBox="0 0 64 64" class="h-6 w-6" aria-hidden="true">
            <path d="M32 8c4.5 6.2 9 10.6 9 16.5A9 9 0 1 1 23 26.5C23 20.6 27.5 16.2 32 8z" class="fill-paper dark:fill-coal" />
            <rect x="22" y="44" width="20" height="3.4" rx="1.7" class="fill-paper dark:fill-coal" />
          </svg>
        </span>
        <span class="leading-none">
          <span class="block font-display text-[19px] font-semibold tracking-wide">ARUNIKA</span>
          <span class="mt-1 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/60 dark:text-paper/60 sm:tracking-mega">Pelita Nusantara</span>
        </span>
      </a>

      <!-- Nav desktop -->
      <nav class="hidden items-center gap-8 text-[15px] font-medium md:flex">
        <a href="#about" class="text-ink/70 transition hover:text-ink dark:text-paper/70 dark:hover:text-paper">{{ $t('nav.about') }}</a>
        <a href="#divisions" class="text-ink/70 transition hover:text-ink dark:text-paper/70 dark:hover:text-paper">{{ $t('nav.divisions') }}</a>
        <a href="#products" class="text-ink/70 transition hover:text-ink dark:text-paper/70 dark:hover:text-paper">{{ $t('nav.products') }}</a>
        <a href="#contact" class="text-ink/70 transition hover:text-ink dark:text-paper/70 dark:hover:text-paper">{{ $t('nav.contact') }}</a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <!-- Bahasa -->
        <div class="flex items-center rounded-full border border-ink/15 p-1 text-[13px] font-semibold dark:border-white/15">
          <NuxtLink
            :to="switchLocalePath('id')"
            class="rounded-full px-2.5 py-1 transition"
            :class="locale === 'id' ? 'bg-ink text-paper dark:bg-lamp-400 dark:text-coal' : 'text-ink/60 hover:text-ink dark:text-paper/60 dark:hover:text-paper'"
          >ID</NuxtLink>
          <NuxtLink
            :to="switchLocalePath('en')"
            class="rounded-full px-2.5 py-1 transition"
            :class="locale === 'en' ? 'bg-ink text-paper dark:bg-lamp-400 dark:text-coal' : 'text-ink/60 hover:text-ink dark:text-paper/60 dark:hover:text-paper'"
          >EN</NuxtLink>
        </div>

        <!-- Dark mode -->
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:border-ink/40 dark:border-white/15 dark:hover:border-white/40"
          :aria-label="isDark ? 'Light mode' : 'Dark mode'"
          @click="toggleColor"
        >
          <svg v-if="isDark" viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current" stroke-width="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke-linecap="round" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="h-5 w-5 fill-none stroke-current" stroke-width="1.8" aria-hidden="true">
            <path d="M20 13.2A8.2 8.2 0 1 1 10.8 4 6.6 6.6 0 0 0 20 13.2z" stroke-linejoin="round" />
          </svg>
        </button>

        <!-- Menu mobile -->
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full border border-ink/15 dark:border-white/15 md:hidden"
          aria-label="Menu"
          @click="menuOpen = !menuOpen"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5 stroke-current" stroke-width="1.8" fill="none" stroke-linecap="round" aria-hidden="true">
            <path v-if="!menuOpen" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Panel mobile -->
    <div v-if="menuOpen" class="border-t border-ink/10 px-5 py-4 dark:border-white/10 md:hidden">
      <nav class="flex flex-col gap-1 text-[15px] font-medium">
        <a href="#about" class="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-white/5" @click="menuOpen = false">{{ $t('nav.about') }}</a>
        <a href="#divisions" class="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-white/5" @click="menuOpen = false">{{ $t('nav.divisions') }}</a>
        <a href="#products" class="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-white/5" @click="menuOpen = false">{{ $t('nav.products') }}</a>
        <a href="#contact" class="rounded-lg px-3 py-2 hover:bg-ink/5 dark:hover:bg-white/5" @click="menuOpen = false">{{ $t('nav.contact') }}</a>
      </nav>
    </div>
  </header>
</template>
