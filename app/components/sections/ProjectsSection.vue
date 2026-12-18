<script setup lang="ts">
import type { Project } from '~/types/project'

defineProps<{
  featured: Project[]
  others: Project[]
}>()
</script>

<template>
  <section id="projects" class="scroll-mt-20">
    <!-- Divider line and soft white sheet only as wide as the content: the shapes stay visible on the sides -->
    <div class="mx-auto max-w-6xl border-t border-surface-200 bg-white/50">
      <div class="mx-auto max-w-5xl px-6 py-24">
        <SectionsSectionHeading
          :eyebrow="$t('sections.projects.eyebrow')"
          :title="$t('sections.projects.featuredTitle')"
          :intro="$t('sections.projects.featuredIntro')"
        />

        <!-- Featured: one wide card per row -->
        <div class="mt-12 space-y-8">
          <ProjectCard v-for="project in featured" :key="project.id" :project="project" />
        </div>

        <template v-if="others.length">
          <h3 class="mt-16 text-2xl font-bold tracking-tight text-surface-950">
            {{ $t('sections.projects.othersTitle') }}
          </h3>
          <p class="mt-2 text-surface-700">{{ $t('sections.projects.othersIntro') }}</p>

          <!-- Others: a compact list, so they stay visible without competing with the featured ones -->
          <ul
            class="reveal mt-8 divide-y divide-surface-200 overflow-hidden rounded-2xl border border-surface-200 bg-white"
          >
            <ProjectRow v-for="project in others" :key="project.id" :project="project" />
          </ul>
        </template>
      </div>
    </div>
  </section>
</template>
