<script setup lang="ts">
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const availableLocales = computed(() => locales.value.filter((l) => l.code !== locale.value))
</script>

<template>
  <nav :aria-label="$t('a11y.languageSwitcher')">
    <NuxtLink
      v-for="l in availableLocales"
      :key="l.code"
      :to="switchLocalePath(l.code)"
      :lang="l.language"
      class="rounded-full border border-surface-300 px-3 py-1 text-sm font-medium text-surface-700 transition-colors hover:border-primary-400 hover:text-primary-700"
    >
      {{ l.name }}
    </NuxtLink>
  </nav>
</template>
