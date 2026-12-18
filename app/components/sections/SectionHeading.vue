<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  intro?: string
}>()
</script>

<template>
  <div class="reveal max-w-2xl">
    <p
      v-if="eyebrow"
      class="mb-2 flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary-700 uppercase"
    >
      <span class="h-px w-6 bg-accent-400" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <h2 class="text-3xl font-semibold tracking-tighter text-surface-950 sm:text-4xl">
      {{ title }}
    </h2>
    <p v-if="intro" class="mt-3 text-lg text-surface-700">{{ intro }}</p>
  </div>
</template>
