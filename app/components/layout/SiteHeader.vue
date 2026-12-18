<script setup lang="ts">
const sections = ['projects', 'experience', 'about', 'contact'] as const
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-surface-200/70 bg-surface-50/80 backdrop-blur-md"
  >
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
      <a href="#top" class="flex items-center gap-2 font-semibold text-surface-950">
        <span
          class="grid size-8 place-items-center rounded-lg bg-primary-600 text-sm text-white"
          aria-hidden="true"
        >
          AD
        </span>
        <span>Ariadna Delgado</span>
      </a>

      <nav :aria-label="$t('a11y.mainNav')" class="hidden items-center gap-2 sm:flex">
        <a
          v-for="section in sections"
          :key="section"
          :href="`#${section}`"
          class="rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-surface-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
        >
          {{ $t(`nav.${section}`) }}
        </a>
      </nav>

      <LanguageSwitcher />
    </div>
  </header>
</template>
