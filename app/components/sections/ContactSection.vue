<script setup lang="ts">
import { profile } from '~/data/profile'

// One row per way to reach me. "value" is what the visitor reads, so it shows
// the address or handle instead of a generic "Send email".
const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'lucide:mail',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: profile.links.linkedin.replace('https://www.linkedin.com/', ''),
    href: profile.links.linkedin,
    icon: 'simple-icons:linkedin',
    external: true,
  },
  {
    label: 'GitHub',
    value: profile.links.github.replace('https://github.com/', '@'),
    href: profile.links.github,
    icon: 'simple-icons:github',
    external: true,
  },
]
</script>

<template>
  <section id="contact" class="scroll-mt-20">
    <div class="sheet sheet-translucent">
      <div
        class="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-5 py-14 sm:px-6 xl:py-24 lg:grid-cols-2 lg:items-center"
      >
        <div>
          <SectionsSectionHeading
            :eyebrow="$t('sections.contact.eyebrow')"
            :title="$t('sections.contact.title')"
          />
          <p class="reveal mt-6 max-w-xl text-lg leading-relaxed text-surface-700">
            {{ $t('sections.contact.text') }}
          </p>
        </div>

        <ul class="space-y-3">
          <li v-for="channel in channels" :key="channel.label" class="reveal">
            <a
              :href="channel.href"
              :target="channel.external ? '_blank' : undefined"
              :rel="channel.external ? 'noopener noreferrer' : undefined"
              class="group flex items-center gap-3 rounded-2xl border border-surface-200 bg-white p-3 sm:gap-4 sm:p-4 transition-colors hover:border-primary-300"
            >
              <span
                class="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white"
                aria-hidden="true"
              >
                <Icon :name="channel.icon" class="size-5" />
              </span>

              <span class="min-w-0 flex-1">
                <span class="block font-mono text-xs font-medium text-surface-600">
                  {{ channel.label }}
                </span>
                <span
                  class="block text-sm font-semibold wrap-anywhere text-surface-950 sm:text-base"
                >
                  {{ channel.value }}
                </span>
              </span>

              <Icon
                name="lucide:arrow-up-right"
                class="size-5 shrink-0 text-surface-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-600"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
