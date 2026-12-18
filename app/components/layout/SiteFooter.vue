<script setup lang="ts">
import { profile } from '~/data/profile'

const year = new Date().getFullYear()

const socials = [
  { label: 'GitHub', href: profile.links.github, icon: 'simple-icons:github' },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: 'simple-icons:linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'lucide:mail' },
]
</script>

<template>
  <footer>
    <!-- Divider line and soft white sheet only as wide as the content: the shapes stay visible on the sides -->
    <div class="mx-auto max-w-6xl border-t border-surface-200 bg-white/50">
      <div class="mx-auto max-w-5xl px-6 py-12">
        <!-- Row 1: who + where to find me -->
        <div class="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p class="font-semibold text-surface-950">{{ profile.name }}</p>
            <p class="mt-1 text-sm text-surface-600">{{ $t('hero.role') }}</p>
          </div>

          <ul class="-ml-2 flex items-center gap-1 sm:ml-0">
            <li v-for="social in socials" :key="social.label">
              <a
                :href="social.href"
                :aria-label="social.label"
                :target="social.href.startsWith('mailto:') ? undefined : '_blank'"
                rel="noopener noreferrer"
                class="grid size-10 place-items-center rounded-lg text-surface-600 transition-colors hover:bg-surface-100 hover:text-primary-700"
              >
                <Icon :name="social.icon" class="size-5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Row 2: colophon, like Brittany Chiang's "how this site was made" -->
        <p class="mt-8 max-w-xl text-sm leading-relaxed text-surface-600">
          {{ $t('footer.colophon') }}
        </p>

        <!-- Row 3: small print -->
        <div
          class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface-200 pt-6 font-mono text-xs text-surface-600"
        >
          <p class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {{ year }} {{ profile.name }}</span>
            <span aria-hidden="true">·</span>
            <a
              :href="profile.links.source"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 py-1.5 underline-offset-4 hover:text-primary-700 hover:underline"
            >
              {{ $t('footer.source') }}
              <Icon name="lucide:arrow-up-right" class="size-3.5" aria-hidden="true" />
            </a>
          </p>

          <a
            href="#top"
            class="group inline-flex items-center gap-1 py-1.5 underline-offset-4 hover:text-primary-700 hover:underline"
          >
            {{ $t('footer.backToTop') }}
            <Icon
              name="lucide:arrow-up"
              class="size-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
