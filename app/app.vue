<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <main class="mx-auto max-w-3xl space-y-6 p-8">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
    </main>
  </div>
</template>
