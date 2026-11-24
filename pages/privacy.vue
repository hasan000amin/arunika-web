<script setup lang="ts">
const { t } = useI18n()
useHead({ title: () => t('meta.privacy') })
</script>

<template>
  <LegalDoc doc-key="privacy" />
</template>
