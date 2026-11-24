<script setup lang="ts">
const { tm, rt, t } = useI18n()

useHead({ title: () => t('meta.contact') })

const topics = computed(() => tm('contact.topics') as { title: string; desc: string }[])
</script>

<template>
  <div>
    <PageHero :eyebrow="$t('contact.eyebrow')" :title="$t('contact.title')" :sub="$t('contact.sub')" scene="waves" />

    <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
      <Reveal>
        <div class="rounded-[28px] border border-ink/10 bg-white/50 px-8 py-12 text-center dark:border-white/10 dark:bg-white/5 sm:px-12">
          <p class="text-sm font-semibold uppercase tracking-widest text-ink/50 dark:text-paper/50">{{ $t('contact.emailLabel') }}</p>
          <a
            href="mailto:hello@arunikapelitanusantara.com"
            class="mt-3 inline-block break-all font-display text-[20px] font-medium text-lamp-700 underline decoration-lamp-400/60 decoration-2 underline-offset-8 transition hover:text-lamp-600 dark:text-lamp-200 dark:hover:text-lamp-100 sm:text-4xl"
          >hello@arunikapelitanusantara.com</a>
          <div class="mt-9">
            <a
              href="mailto:hello@arunikapelitanusantara.com"
              class="rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-paper transition hover:bg-soot dark:bg-lamp-400 dark:text-coal dark:hover:bg-lamp-300"
            >{{ $t('contact.button') }}</a>
          </div>
          <p class="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-ink/55 dark:text-paper/55">{{ $t('contact.note') }}</p>
        </div>
      </Reveal>

      <div class="mt-16">
        <Reveal>
          <h2 class="font-display text-3xl font-medium sm:text-4xl">{{ $t('contact.topicsTitle') }}</h2>
        </Reveal>
        <div class="mt-8 grid gap-5 sm:grid-cols-2">
          <Reveal v-for="(topic, i) in topics" :key="i" :delay="(i % 2) * 120">
            <article class="h-full rounded-3xl border border-ink/10 bg-white/50 p-7 transition duration-500 hover:-translate-y-1 hover:border-lamp-400/60 hover:shadow-[0_18px_40px_-18px_rgba(199,143,46,0.45)] dark:border-white/10 dark:bg-white/5">
              <span class="font-display text-lg italic text-lamp-600 dark:text-lamp-300">0{{ i + 1 }}</span>
              <h3 class="mt-3 font-display text-[22px] font-semibold">{{ rt(topic.title as unknown as string) }}</h3>
              <p class="mt-2.5 leading-relaxed text-ink/70 dark:text-paper/70">{{ rt(topic.desc as unknown as string) }}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  </div>
</template>
