<script setup lang="ts">
import { techs } from '~/data/techs'
import type { Project } from '~/types/project'

defineProps<{
  project: Project
}>()
</script>

<template>
  <!-- One line per project, like an archive table: name and summary, stack, links -->
  <li
    class="grid gap-3 px-5 py-4 transition-colors hover:bg-primary-50/50 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
  >
    <div class="min-w-0">
      <h4 class="flex items-baseline gap-3 font-semibold text-surface-950">
        {{ $t(`projects.${project.id}.title`) }}
        <span v-if="project.year" class="font-mono text-xs font-normal text-surface-600">
          {{ project.year }}
        </span>
      </h4>
      <p class="mt-1 text-sm text-surface-700">{{ $t(`projects.${project.id}.summary`) }}</p>
      <p class="mt-2 font-mono text-xs text-primary-700">
        {{ project.stack.map((tech) => techs[tech].label).join(' · ') }}
      </p>
    </div>

    <div class="-ml-2 flex items-center gap-1 sm:ml-0">
      <a
        v-if="project.links.demo"
        :href="project.links.demo"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="$t('a11y.demoOf', { name: $t(`projects.${project.id}.title`) })"
        :title="$t('actions.demo')"
        class="grid size-10 place-items-center rounded-lg text-surface-600 transition-colors hover:bg-primary-100 hover:text-primary-700"
      >
        <Icon name="lucide:external-link" class="size-5" aria-hidden="true" />
      </a>
      <a
        v-if="project.links.repo"
        :href="project.links.repo"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="$t('a11y.codeOf', { name: $t(`projects.${project.id}.title`) })"
        :title="$t('actions.code')"
        class="grid size-10 place-items-center rounded-lg text-surface-600 transition-colors hover:bg-primary-100 hover:text-primary-700"
      >
        <Icon name="simple-icons:github" class="size-5" aria-hidden="true" />
      </a>
    </div>
  </li>
</template>
