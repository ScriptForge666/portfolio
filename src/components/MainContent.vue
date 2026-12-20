<script setup lang="ts">
import AboutSection from '@/components/AboutSection.vue'
import ProjectCard from '@/components/ProjectCard.vue'

const props = defineProps<{
  langData: object
}>()

const projects = [
  {
    title: '项目一',
    description: '这是一个示例项目',
    href: 'https://github.com/ScriptForge666/portfolio',
  },
  {
    title: '项目二',
    description: '另一个项目',
  },
]
</script>

<template>
  <main class="container mx-auto p-4">
    <AboutSection />
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ProjectCard
        v-for="p in projects"
        :key="p.title"
        :title="p.title"
        :description="p.description"
        :href="p.href"
      />
    </div>
  </main>
</template>
