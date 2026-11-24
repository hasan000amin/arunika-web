<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-ink/10 bg-parchment dark:border-white/10 dark:bg-soot">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
      <div>
        <div class="flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-xl bg-ink dark:bg-lamp-400">
            <svg viewBox="0 0 64 64" class="h-6 w-6" aria-hidden="true">
              <path d="M32 8c4.5 6.2 9 10.6 9 16.5A9 9 0 1 1 23 26.5C23 20.6 27.5 16.2 32 8z" class="fill-paper dark:fill-coal" />
              <rect x="22" y="44" width="20" height="3.4" rx="1.7" class="fill-paper dark:fill-coal" />
            </svg>
          </span>
          <span class="leading-none">
            <span class="block font-display text-[19px] font-semibold tracking-wide">ARUNIKA</span>
            <span class="mt-1 block text-[10px] font-semibold uppercase tracking-mega text-ink/60 dark:text-paper/60">Pelita Nusantara</span>
          </span>
        </div>
        <p class="mt-5 max-w-xs text-sm leading-relaxed text-ink/65 dark:text-paper/65">
          {{ $t('footer.tagline') }}
        </p>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ $t('footer.menuTitle') }}</h3>
        <nav class="mt-4 flex flex-col gap-2.5 text-[15px] font-medium">
          <NuxtLink to="/about" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.about') }}</NuxtLink>
          <NuxtLink to="/divisions" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.divisions') }}</NuxtLink>
          <NuxtLink to="/products" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.products') }}</NuxtLink>
          <NuxtLink to="/contact" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.contact') }}</NuxtLink>
        </nav>
        <h3 class="mt-7 text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ $t('footer.legalTitle') }}</h3>
        <nav class="mt-4 flex flex-col gap-2.5 text-[15px] font-medium">
          <NuxtLink to="/privacy" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.privacy') }}</NuxtLink>
          <NuxtLink to="/terms" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">{{ $t('nav.terms') }}</NuxtLink>
        </nav>
      </div>

      <div>
        <h3 class="text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ $t('footer.contactTitle') }}</h3>
        <div class="mt-4 flex flex-col gap-2.5 text-[15px]">
          <a href="mailto:hello@arunikapelitanusantara.com" class="font-medium text-ink/85 transition hover:text-lamp-600 dark:text-paper/85 dark:hover:text-lamp-300">hello@arunikapelitanusantara.com</a>
          <a href="https://arunikapelitanusantara.com" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">arunikapelitanusantara.com</a>
          <a href="https://sketchdev.my.id" target="_blank" rel="noopener" class="text-ink/75 transition hover:text-ink dark:text-paper/75 dark:hover:text-paper">sketchdev.my.id</a>
        </div>
      </div>
    </div>

    <div class="border-t border-ink/10 dark:border-white/10">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-[13px] text-ink/55 dark:text-paper/55 sm:flex-row sm:px-8">
        <span>© {{ year }} {{ $t('footer.rights') }}</span>
        <span class="font-medium tracking-wide">Arunika · Pelita · Nusantara</span>
      </div>
    </div>
  </footer>
</template>
