<script setup lang="ts">
const head = useLocaleHead({ addSeoAttributes: true })
useHead({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang }
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
