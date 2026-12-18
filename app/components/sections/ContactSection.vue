<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <section id="contact" class="scroll-mt-20 border-t border-surface-200 bg-white">
    <div class="mx-auto max-w-5xl px-6 py-24">
      <div class="rounded-3xl bg-primary-950 px-8 py-14 text-center sm:px-16">
        <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {{ $t('sections.contact.title') }}
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-lg text-primary-100">
          {{ $t('sections.contact.text') }}
        </p>

        <a
          :href="`mailto:${profile.email}`"
          class="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-400 px-6 py-3 font-semibold text-accent-950 transition-colors hover:bg-accent-300"
        >
          <Icon name="lucide:mail" class="size-5" aria-hidden="true" />
          {{ profile.email }}
        </a>

        <div class="mt-6 flex justify-center gap-4 text-primary-200">
          <a
            :href="profile.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Icon name="simple-icons:linkedin" class="size-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            :href="profile.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Icon name="simple-icons:github" class="size-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
