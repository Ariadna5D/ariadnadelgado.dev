<script setup lang="ts">
import { timeline } from '~/data/experience'
import { techs } from '~/data/techs'
import type { TimelineKind } from '~/types/experience'

const groups: { kind: TimelineKind; icon: string }[] = [
  { kind: 'work', icon: 'lucide:briefcase' },
  { kind: 'education', icon: 'lucide:graduation-cap' },
]
</script>

<template>
  <section id="experience" class="scroll-mt-20">
    <!-- Divider line and soft white sheet only as wide as the content: the shapes stay visible on the sides -->
    <div class="mx-auto max-w-6xl border-t border-surface-200 bg-white/50">
      <div class="mx-auto max-w-5xl px-6 py-24">
        <SectionsSectionHeading
          :eyebrow="$t('sections.experience.eyebrow')"
          :title="$t('sections.experience.title')"
        />

        <div class="mt-12 grid gap-12 lg:grid-cols-2">
          <div v-for="group in groups" :key="group.kind">
            <h3 class="flex items-center gap-2 text-lg font-semibold text-surface-950">
              <Icon :name="group.icon" class="size-5 text-primary-600" aria-hidden="true" />
              {{ $t(`sections.experience.${group.kind}`) }}
            </h3>

            <ol class="mt-6 space-y-8 border-l-2 border-surface-200 pl-6">
              <li
                v-for="item in timeline.filter((i) => i.kind === group.kind)"
                :key="item.id"
                class="reveal relative"
              >
                <span
                  class="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-surface-50 bg-primary-500"
                  aria-hidden="true"
                />
                <p class="font-mono text-xs font-medium text-surface-600">
                  {{ $t(`experience.${item.id}.period`) }}
                </p>
                <p class="mt-1 font-semibold text-surface-950">
                  {{ $t(`experience.${item.id}.role`) }}
                </p>
                <p
                  v-if="$te(`experience.${item.id}.place`) && $t(`experience.${item.id}.place`)"
                  class="text-sm font-medium text-primary-700"
                >
                  {{ $t(`experience.${item.id}.place`) }}
                </p>
                <p class="mt-2 leading-relaxed text-surface-700">
                  {{ $t(`experience.${item.id}.summary`) }}
                </p>
                <ul v-if="item.stack" class="mt-3 flex flex-wrap gap-2">
                  <li
                    v-for="tech in item.stack"
                    :key="tech"
                    class="flex items-center gap-1.5 rounded-full border border-surface-200 bg-white px-2.5 py-0.5 text-xs text-surface-700"
                  >
                    <Icon
                      :name="techs[tech].icon"
                      class="size-3.5 text-primary-600"
                      aria-hidden="true"
                    />
                    {{ techs[tech].label }}
                  </li>
                </ul>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
