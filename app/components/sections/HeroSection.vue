<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section class="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
    <p
      class="enter inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 font-mono text-xs font-medium text-accent-900"
    >
      <span class="size-2 rounded-full bg-accent-400" aria-hidden="true" />
      {{ $t('hero.status') }}
    </p>

    <h1
      style="--delay: 100ms"
      class="enter mt-6 text-5xl font-semibold tracking-tighter text-surface-950 sm:text-7xl"
    >
      {{ $t('hero.greeting') }}
      <span class="text-primary-600">{{ profile.name }}</span>
    </h1>

    <p style="--delay: 200ms" class="enter mt-3 text-xl font-medium text-surface-800 sm:text-2xl">
      {{ $t('hero.role') }}
    </p>

    <p style="--delay: 300ms" class="enter mt-6 max-w-2xl text-lg leading-relaxed text-surface-700">
      {{ $t('hero.summary') }}
    </p>

    <div style="--delay: 400ms" class="enter mt-10 flex flex-wrap items-center gap-3">
      <a
        href="#projects"
        class="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-700"
      >
        {{ $t('hero.ctaProjects') }}
        <Icon name="lucide:arrow-down" class="size-4" aria-hidden="true" />
      </a>
      <a
        href="#contact"
        class="inline-flex items-center gap-2 rounded-lg border-2 border-primary-600 px-5 py-2 font-semibold text-primary-700 transition-colors hover:bg-primary-50"
      >
        {{ $t('hero.ctaContact') }}
      </a>

      <div class="flex items-center gap-3">
        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          class="grid size-11 place-items-center rounded-lg border-2 border-surface-200 bg-white text-surface-700 transition-colors hover:border-primary-600 hover:text-primary-700"
        >
          <Icon name="simple-icons:github" class="size-5" aria-hidden="true" />
        </a>
        <a
          :href="profile.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          class="grid size-11 place-items-center rounded-lg border-2 border-surface-200 bg-white text-surface-700 transition-colors hover:border-primary-600 hover:text-primary-700"
        >
          <Icon name="simple-icons:linkedin" class="size-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
