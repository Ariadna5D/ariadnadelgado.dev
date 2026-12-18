<script setup lang="ts">
const head = useLocaleHead()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs.lang },
  link: head.value.link,
  meta: head.value.meta,
}))
</script>

<template>
  <div id="top" class="relative isolate min-h-screen bg-surface-50 text-surface-900 antialiased">
    <LayoutSiteBackground />
    <NuxtRouteAnnouncer />
    <LayoutSiteHeader />
    <main>
      <NuxtPage />
    </main>
    <LayoutSiteFooter />
  </div>
</template>
