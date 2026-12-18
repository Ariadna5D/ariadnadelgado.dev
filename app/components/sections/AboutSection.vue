<script setup lang="ts">
import { techs } from '~/data/techs'
import type { Tech } from '~/types/tech'

const skillGroups: { key: string; items: Tech[] }[] = [
  { key: 'frontend', items: ['vue', 'react', 'typescript', 'javascript', 'tailwindcss'] },
  { key: 'backend', items: ['nestjs', 'nodejs', 'php', 'python'] },
  { key: 'databases', items: ['postgresql', 'mysql', 'mongodb'] },
  { key: 'tools', items: ['docker', 'git', 'githubactions'] },
]
</script>

<template>
  <section id="about" class="scroll-mt-20 border-t border-surface-200">
    <div class="mx-auto grid max-w-5xl gap-12 px-6 py-24 lg:grid-cols-5">
      <div class="lg:col-span-3">
        <SectionsSectionHeading
          :eyebrow="$t('sections.about.eyebrow')"
          :title="$t('sections.about.title')"
        />
        <div class="mt-6 space-y-4 text-lg leading-relaxed text-surface-700">
          <p>{{ $t('sections.about.p1') }}</p>
          <p>{{ $t('sections.about.p2') }}</p>
          <p>{{ $t('sections.about.p3') }}</p>
        </div>
      </div>

      <div class="space-y-6 lg:col-span-2">
        <div v-for="group in skillGroups" :key="group.key">
          <h3 class="text-sm font-semibold tracking-wide text-surface-600 uppercase">
            {{ $t(`sections.about.skills.${group.key}`) }}
          </h3>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li
              v-for="tech in group.items"
              :key="tech"
              class="flex items-center gap-1.5 rounded-full border border-surface-200 bg-white px-3 py-1 text-sm text-surface-700"
            >
              <Icon :name="techs[tech].icon" class="size-4 text-primary-600" aria-hidden="true" />
              {{ techs[tech].label }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
