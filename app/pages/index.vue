<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <main class="mx-auto max-w-3xl space-y-6 p-8">
    <LanguageSwitcher />
    <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
  </main>
</template>
