<script setup lang="ts">
import { projects } from '~/data/projects'

const featuredProjects = projects.filter((project) => project.featured === true)
const otherProjects: typeof projects = projects.filter((project) => project.featured !== true)
</script>

<template>
  <div>
    <SectionsHeroSection />
    <SectionsProjectsSection :featured="featuredProjects" :others="otherProjects" />
    <SectionsExperienceSection />
    <SectionsAboutSection />
    <SectionsContactSection />
  </div>
</template>
