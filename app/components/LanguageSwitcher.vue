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
    >
      {{ l.name }}
    </NuxtLink>
  </nav>
</template>
