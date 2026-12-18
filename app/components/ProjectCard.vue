<script setup lang="ts">
import { techs } from '~/data/techs'
import type { Project, ProjectTag } from '~/types/project'

defineProps<{
  project: Project
}>()

const tagStyles: Record<ProjectTag, string> = {
  live: 'bg-primary-100 text-primary-800',
  'in-progress': 'bg-surface-200 text-surface-800',
  'open-source': 'bg-accent-100 text-accent-900',
}

// "/projects/geckard.webm" → "video/webm", so the browser picks the first format it can play.
const videoType = (src: string) => `video/${src.split('.').pop()}`

// Shown in the fake address bar: "https://geckard.ariadnadelgado.dev" → "geckard.ariadnadelgado.dev"
const host = (url: string) => new URL(url).host
</script>

<template>
  <!-- Wide card: media on the left, text on the right from lg up; stacked on smaller screens -->
  <article
    class="reveal-card grid overflow-hidden rounded-3xl border border-surface-200 bg-white lg:grid-cols-5"
  >
    <!-- Media inside a small browser window, so it reads as "a real web app" at a glance -->
    <div
      v-if="project.media"
      class="border-b border-surface-200 bg-primary-50 p-4 sm:p-6 lg:col-span-3 lg:border-r lg:border-b-0"
    >
      <figure
        class="overflow-hidden rounded-xl border border-surface-200 bg-white shadow-lg shadow-primary-900/10"
        :aria-label="$t('a11y.browserFrame', { name: $t(`projects.${project.id}.title`) })"
      >
        <div class="flex items-center gap-3 border-b border-surface-200 px-3 py-2">
          <span class="flex gap-1.5" aria-hidden="true">
            <span class="size-2.5 rounded-full bg-surface-300" />
            <span class="size-2.5 rounded-full bg-surface-300" />
            <span class="size-2.5 rounded-full bg-surface-300" />
          </span>
          <span
            v-if="project.links.demo"
            class="truncate rounded-md bg-surface-100 px-2 py-0.5 font-mono text-[11px] text-surface-600"
          >
            {{ host(project.links.demo) }}
          </span>
        </div>

        <!-- Video when motion is fine; the still image when the visitor prefers less motion -->
        <video
          v-if="project.media.videos?.length"
          class="block aspect-[1280/802] w-full object-cover object-left-top motion-reduce:hidden"
          :poster="project.media.poster"
          :aria-label="$t(`projects.${project.id}.imageAlt`)"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
        >
          <source
            v-for="src in project.media.videos"
            :key="src"
            :src="src"
            :type="videoType(src)"
          />
        </video>
        <img
          :src="project.media.poster"
          :alt="$t(`projects.${project.id}.imageAlt`)"
          :class="project.media.videos?.length ? 'hidden motion-reduce:block' : 'block'"
          class="aspect-[1280/802] w-full object-cover object-left-top"
          width="1280"
          height="802"
          loading="lazy"
        />
      </figure>
    </div>

    <div
      class="flex flex-col gap-5 p-6 sm:p-8"
      :class="project.media ? 'lg:col-span-2' : 'lg:col-span-5'"
    >
      <ul class="flex flex-wrap gap-2">
        <li
          v-for="tag in project.tags"
          :key="tag"
          :class="tagStyles[tag]"
          class="rounded px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide uppercase"
        >
          {{ $t(`tags.${tag}`) }}
        </li>
      </ul>

      <div>
        <h3 class="text-3xl font-semibold tracking-tight text-surface-950">
          {{ $t(`projects.${project.id}.title`) }}
        </h3>
        <p class="mt-3 text-surface-700">{{ $t(`projects.${project.id}.summary`) }}</p>
      </div>

      <ul v-if="project.highlights?.length" class="space-y-2 text-sm text-surface-700">
        <li v-for="key in project.highlights" :key="key" class="flex gap-2">
          <Icon
            name="lucide:check"
            class="mt-0.5 size-4 shrink-0 text-primary-600"
            aria-hidden="true"
          />
          {{ $t(`projects.${project.id}.highlights.${key}`) }}
        </li>
      </ul>

      <ul class="flex flex-wrap gap-2" aria-label="Stack">
        <li
          v-for="tech in project.stack"
          :key="tech"
          class="flex items-center gap-1.5 rounded-full border border-surface-200 px-2.5 py-0.5 text-xs text-surface-700"
        >
          <Icon :name="techs[tech].icon" class="size-3.5 text-primary-600" aria-hidden="true" />
          {{ techs[tech].label }}
        </li>
      </ul>

      <!-- mt-auto pushes the buttons to the bottom when the text is short -->
      <div class="mt-auto flex flex-wrap gap-3 pt-2">
        <a
          v-if="project.links.demo"
          :href="project.links.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          {{ $t('actions.demo') }}
          <Icon name="lucide:external-link" class="size-4" aria-hidden="true" />
        </a>
        <a
          v-if="project.links.repo"
          :href="project.links.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border-2 border-primary-600 px-4 py-2 font-semibold text-primary-700 transition-colors hover:bg-primary-50"
        >
          <Icon name="simple-icons:github" class="size-4" aria-hidden="true" />
          {{ $t('actions.code') }}
        </a>
      </div>
    </div>
  </article>
</template>
