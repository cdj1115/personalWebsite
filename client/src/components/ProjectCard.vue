<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const placeholderImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80';

const projectUrl = props.project.github_url || props.project.demo_url || '';
</script>

<template>
  <a
    v-if="projectUrl"
    :href="projectUrl"
    target="_blank"
    rel="noreferrer"
    class="soft-panel group block overflow-hidden"
    :aria-label="`在 GitHub 查看 ${project.name}`"
  >
    <div class="relative h-56 overflow-hidden">
      <img
        :src="project.image || placeholderImage"
        :alt="project.name"
        class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent"></div>
    </div>
    <div class="p-6">
      <div class="mb-4 flex flex-wrap gap-2">
        <span
          v-for="tech in project.tech_stack"
          :key="tech"
          class="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-blue-200"
        >
          {{ tech }}
        </span>
      </div>
      <h3 class="font-display text-2xl font-bold text-white">{{ project.name }}</h3>
      <p class="mt-3 min-h-20 leading-7 text-muted">{{ project.description }}</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <span v-if="project.demo_url" class="btn-primary px-5 py-2 text-sm">
          在线预览
        </span>
        <span v-if="project.github_url" class="btn-ghost px-5 py-2 text-sm">
          GitHub
        </span>
      </div>
    </div>
  </a>

  <article v-else class="soft-panel group overflow-hidden">
    <div class="relative h-56 overflow-hidden">
      <img
        :src="project.image || placeholderImage"
        :alt="project.name"
        class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent"></div>
    </div>
    <div class="p-6">
      <div class="mb-4 flex flex-wrap gap-2">
        <span
          v-for="tech in project.tech_stack"
          :key="tech"
          class="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-blue-200"
        >
          {{ tech }}
        </span>
      </div>
      <h3 class="font-display text-2xl font-bold text-white">{{ project.name }}</h3>
      <p class="mt-3 min-h-20 leading-7 text-muted">{{ project.description }}</p>
    </div>
  </article>
</template>
