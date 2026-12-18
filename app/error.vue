<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const localePath = useLocalePath()

const is404 = computed(() => props.error.statusCode === 404)

const goHome = () => {
  clearError()
  navigateTo(localePath('/'))
}

// error.vue replaces app.vue, so the page language has to be set here too
const head = useLocaleHead()
useHead({
  title: () => `${props.error.statusCode} · Ariadna Delgado`,
  htmlAttrs: { lang: () => head.value.htmlAttrs.lang },
})
</script>

<template>
  <div
    class="relative isolate grid min-h-screen place-items-center bg-surface-50 px-6 text-surface-900 antialiased"
  >
    <LayoutSiteBackground />

    <main class="max-w-xl text-center">
      <p
        class="enter inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 font-mono text-xs font-medium text-primary-800"
      >
        <span class="size-2 rounded-full bg-primary-500" aria-hidden="true" />
        Error {{ error.statusCode }}
      </p>

      <h1
        style="--delay: 100ms"
        class="enter mt-6 text-4xl font-semibold tracking-tighter text-surface-950 sm:text-6xl"
      >
        {{ is404 ? $t('error.notFoundTitle') : $t('error.genericTitle') }}
      </h1>

      <p style="--delay: 200ms" class="enter mt-4 text-lg text-surface-700">
        {{ is404 ? $t('error.notFoundText') : $t('error.genericText') }}
      </p>

      <button
        type="button"
        style="--delay: 300ms"
        class="enter mt-10 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-700"
        @click="goHome"
      >
        <Icon name="lucide:arrow-left" class="size-4" aria-hidden="true" />
        {{ $t('error.back') }}
      </button>
    </main>
  </div>
</template>
