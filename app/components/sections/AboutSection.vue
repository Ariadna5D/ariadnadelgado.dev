<script setup lang="ts">
import { techs } from '~/data/techs'
import type { Tech } from '~/types/tech'

const skillGroups: { key: string; items: Tech[] }[] = [
  { key: 'frontend', items: ['vue', 'react', 'typescript', 'javascript', 'tailwindcss'] },
  { key: 'backend', items: ['nestjs', 'nodejs', 'php', 'python'] },
  { key: 'databases', items: ['postgresql', 'mysql', 'mongodb'] },
  { key: 'tools', items: ['docker', 'git', 'githubactions'] },
]

// Facts to skim: bold title + one sentence. Texts live in i18n.
const highlights = [
  { key: 'geckard', icon: 'lucide:rocket' },
  { key: 'team', icon: 'lucide:users' },
  { key: 'jam', icon: 'lucide:gamepad-2' },
  { key: 'scouts', icon: 'lucide:tent' },
  { key: 'versatile', icon: 'lucide:shapes' },
]
</script>

<template>
  <section id="about" class="scroll-mt-20">
    <!-- Divider line and soft white sheet only as wide as the content: the shapes stay visible on the sides -->
    <div class="mx-auto max-w-6xl border-t border-surface-200 bg-white/50">
      <div class="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-5">
        <div class="lg:col-span-3">
          <SectionsSectionHeading
            :eyebrow="$t('sections.about.eyebrow')"
            :title="$t('sections.about.title')"
          />
          <p class="mt-6 text-lg leading-relaxed text-surface-700">
            {{ $t('sections.about.intro') }}
          </p>

          <ul class="mt-8 space-y-5">
            <li v-for="item in highlights" :key="item.key" class="reveal flex gap-4">
              <span
                class="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600"
                aria-hidden="true"
              >
                <Icon :name="item.icon" class="size-5" />
              </span>
              <p class="leading-relaxed text-surface-700">
                <strong class="font-semibold text-surface-950">
                  {{ $t(`sections.about.highlights.${item.key}.title`) }}
                </strong>
                {{ $t(`sections.about.highlights.${item.key}.text`) }}
              </p>
            </li>
          </ul>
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
    </div>
  </section>
</template>
