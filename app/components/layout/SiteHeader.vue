<script setup lang="ts">
const sections = ['projects', 'experience', 'about', 'contact'] as const

const isMenuOpen = ref(false)
function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}
function closeMenu() {
  isMenuOpen.value = false
}

const { locale } = useI18n()
const cvHref = computed(() => `/cv/ariadna-delgado-cv-${locale.value}.pdf`)
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-surface-200/70 bg-surface-50/80 backdrop-blur-md"
  >
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
      <a
        href="#top"
        class="flex shrink-0 items-center gap-2 font-semibold whitespace-nowrap text-surface-950"
      >
        <span
          class="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-600 text-sm text-white"
          aria-hidden="true"
        >
          AD
        </span>
        <span>Ariadna Delgado</span>
      </a>

      <!-- Desktop: links in a row -->
      <nav :aria-label="$t('a11y.mainNav')" class="hidden items-center gap-1 md:flex">
        <a
          v-for="section in sections"
          :key="section"
          :href="`#${section}`"
          class="rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-surface-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
        >
          {{ $t(`nav.${section}`) }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <LanguageSwitcher />

        <a
          :href="cvHref"
          target="_blank"
          rel="noopener"
          :aria-label="$t('a11y.cv')"
          class="hidden items-center gap-1.5 rounded-lg border-2 border-primary-600 px-3 py-1 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 md:inline-flex"
        >
          <Icon name="lucide:file-down" class="size-4" aria-hidden="true" />
          {{ $t('nav.cv') }}
        </a>

        <!-- Mobile: menu button -->
        <button
          type="button"
          class="grid size-10 place-items-center rounded-lg text-surface-800 transition-colors hover:bg-primary-50 md:hidden"
          :aria-label="$t(isMenuOpen ? 'a11y.closeMenu' : 'a11y.openMenu')"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-menu"
          @click="toggleMenu"
        >
          <Icon :name="isMenuOpen ? 'lucide:x' : 'lucide:menu'" class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div
      id="mobile-menu"
      class="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden"
      :class="isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      :inert="!isMenuOpen"
    >
      <div class="overflow-hidden">
        <nav :aria-label="$t('a11y.mainNav')" class="border-t border-surface-200/70 px-6 pt-2 pb-4">
          <a
            v-for="section in sections"
            :key="section"
            :href="`#${section}`"
            class="block rounded-lg px-3 py-3 text-base font-medium text-surface-800 transition-colors hover:bg-primary-50 hover:text-primary-700"
            @click="closeMenu"
          >
            {{ $t(`nav.${section}`) }}
          </a>
          <a
            :href="cvHref"
            target="_blank"
            rel="noopener"
            :aria-label="$t('a11y.cv')"
            class="mt-2 flex items-center justify-center gap-2 rounded-lg border-2 border-primary-600 px-3 py-2.5 font-semibold text-primary-700 transition-colors hover:bg-primary-50"
            @click="closeMenu"
          >
            <Icon name="lucide:file-down" class="size-5" aria-hidden="true" />
            {{ $t('nav.cv') }}
          </a>
        </nav>
      </div>
    </div>
  </header>
</template>
