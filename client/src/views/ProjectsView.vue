<script setup>
import { onMounted, ref } from 'vue';
import ProjectCard from '../components/ProjectCard.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { fallbackProjects } from '../data/fallback';
import { portfolioApi } from '../services/api';

const projects = ref(fallbackProjects);

onMounted(async () => {
  try {
    const remoteProjects = await portfolioApi.getProjects();
    projects.value = remoteProjects.length ? remoteProjects : fallbackProjects;
  } catch (error) {
    projects.value = fallbackProjects;
  }
});
</script>

<template>
  <main class="page-shell py-20">
    <SectionTitle
      eyebrow="Projects"
      title="项目展示"
      description="展示项目目标、技术栈、源码和在线预览。精选项目会以更高权重排在前面。"
    />

    <div class="grid gap-6 lg:grid-cols-2">
      <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
    </div>
  </main>
</template>
