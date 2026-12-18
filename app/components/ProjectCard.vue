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
</script>

<template>
  <article class="reveal-card overflow-hidden rounded-2xl border border-surface-200 bg-white">
    <div class="space-y-4 p-6">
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

      <h3 class="text-2xl font-semibold tracking-tight text-surface-950">
        {{ $t(`projects.${project.id}.title`) }}
      </h3>

      <p class="text-surface-700">{{ $t(`projects.${project.id}.summary`) }}</p>

      <ul class="flex flex-wrap gap-2" aria-label="Stack">
        <li
          v-for="tech in project.stack"
          :key="tech"
          class="flex items-center gap-1.5 rounded-full border border-surface-200 px-3 py-1 text-sm text-surface-700"
        >
          <Icon :name="techs[tech].icon" class="size-4 text-primary-600" aria-hidden="true" />
          {{ techs[tech].label }}
        </li>
      </ul>

      <div class="flex flex-wrap gap-3">
        <a
          v-if="project.links.demo"
          :href="project.links.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white hover:bg-primary-700"
        >
          {{ $t('actions.demo') }}
          <Icon name="lucide:external-link" class="size-4" aria-hidden="true" />
        </a>
        <a
          v-if="project.links.repo"
          :href="project.links.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-lg border-2 border-primary-600 px-4 py-2 font-semibold text-primary-700 hover:bg-primary-50"
        >
          <Icon name="simple-icons:github" class="size-4" aria-hidden="true" />
          {{ $t('actions.code') }}
        </a>
      </div>
    </div>
  </article>
</template>
