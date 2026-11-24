<script setup lang="ts">
const { t } = useI18n()
useHead({ title: () => t('meta.terms') })
</script>

<template>
  <LegalDoc doc-key="terms" />
</template>
