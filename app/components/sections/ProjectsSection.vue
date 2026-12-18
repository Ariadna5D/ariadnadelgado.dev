<script setup lang="ts">
import type { Project } from '~/types/project'

defineProps<{
  featured: Project[]
  others: Project[]
}>()
</script>

<template>
  <section id="projects" class="scroll-mt-20 border-t border-surface-200 bg-white/60">
    <div class="mx-auto max-w-5xl px-6 py-24">
      <SectionsSectionHeading
        :eyebrow="$t('sections.projects.eyebrow')"
        :title="$t('sections.projects.featuredTitle')"
        :intro="$t('sections.projects.featuredIntro')"
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <ProjectCard
          v-for="(project, index) in featured"
          :key="project.id"
          :project="project"
          :style="{ '--stagger': index % 2 }"
        />
      </div>

      <template v-if="others.length">
        <h3 class="mt-20 text-2xl font-bold tracking-tight text-surface-950">
          {{ $t('sections.projects.othersTitle') }}
        </h3>
        <p class="mt-2 text-surface-700">{{ $t('sections.projects.othersIntro') }}</p>

        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCard
            v-for="(project, index) in others"
            :key="project.id"
            :project="project"
            :style="{ '--stagger': index % 3 }"
          />
        </div>
      </template>
    </div>
  </section>
</template>
