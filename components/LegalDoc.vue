<script setup lang="ts">
const props = defineProps<{
  docKey: string
}>()

const { tm, rt, t } = useI18n()

const sections = computed(() => tm(`${props.docKey}.sections`) as { title: string; paras: string[] }[])
</script>

<template>
  <div>
    <PageHero
      :eyebrow="t(`${docKey}.eyebrow`)"
      :title="t(`${docKey}.title`)"
      :sub="t(`${docKey}.intro`)"
      :scene="docKey === 'privacy' ? 'vault' : 'grid'"
    />
    <section class="mx-auto max-w-4xl px-5 pb-24 sm:px-8">
      <p class="text-sm font-medium text-ink/50 dark:text-paper/50">{{ t(`${docKey}.updated`) }}</p>
      <div class="mt-10 space-y-12">
        <Reveal v-for="(s, i) in sections" :key="i">
          <article>
            <h2 class="font-display text-2xl font-semibold">
              <span class="mr-2 italic text-lamp-600 dark:text-lamp-300">{{ i + 1 }}.</span>{{ rt(s.title as unknown as string) }}
            </h2>
            <div class="mt-4 space-y-4 leading-relaxed text-ink/75 dark:text-paper/75">
              <p v-for="(p, j) in s.paras" :key="j">{{ rt(p as unknown as string) }}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  </div>
</template>
