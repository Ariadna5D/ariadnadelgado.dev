<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-surface-200">
    <div
      class="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-surface-600 sm:flex-row sm:justify-between"
    >
      <p>© {{ year }} Ariadna Delgado</p>
      <p>{{ $t('footer.builtWith') }}</p>
    </div>
  </footer>
</template>
