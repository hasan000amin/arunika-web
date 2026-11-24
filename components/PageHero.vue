<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow: string
  title: string
  sub?: string
  scene?: string
}>(), { scene: 'globe' })
</script>

<template>
  <section class="lamp-glow relative overflow-hidden pt-[72px]">
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <ClientOnly>
        <ThreeScene :scene="scene" class="h-full w-full opacity-70" />
      </ClientOnly>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pt-20">
      <Reveal>
        <p class="text-[12px] font-semibold uppercase tracking-mega text-lamp-600 dark:text-lamp-300">{{ eyebrow }}</p>
        <h1 class="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-5xl">{{ title }}</h1>
        <p v-if="sub" class="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70 dark:text-paper/70">{{ sub }}</p>
      </Reveal>
    </div>
  </section>
</template>
