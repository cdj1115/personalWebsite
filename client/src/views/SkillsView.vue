<script setup>
import { computed, onMounted, ref } from 'vue';
import SectionTitle from '../components/SectionTitle.vue';
import { fallbackSkills } from '../data/fallback';
import { portfolioApi } from '../services/api';

const skills = ref(fallbackSkills);

const groupedSkills = computed(() => {
  return skills.value.reduce((groups, skill) => {
    groups[skill.category] = groups[skill.category] || [];
    groups[skill.category].push(skill);
    return groups;
  }, {});
});

onMounted(async () => {
  try {
    skills.value = await portfolioApi.getSkills();
  } catch (error) {
    skills.value = fallbackSkills;
  }
});
</script>

<template>
  <main class="page-shell py-20">
    <SectionTitle
      eyebrow="Tech Stack"
      title="技能展示"
      description="按前端、后端、数据库分组展示当前技术栈，后续可以直接在数据库里扩展更多技能。"
    />

    <div class="grid gap-8">
      <section v-for="(items, category) in groupedSkills" :key="category" class="glass-panel p-6 md:p-8">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="font-display text-3xl font-black text-white">{{ category }}</h2>
          <span class="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-blue-200">{{ items.length }} 项</span>
        </div>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="skill in items" :key="skill.id" class="rounded-3xl border border-white/10 bg-slate-950/40 p-5">
            <div class="mb-5 flex items-center justify-between">
              <div class="flex items-center gap-4">
                <span class="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 font-black text-blue-200">
                  {{ skill.icon || skill.name.slice(0, 1) }}
                </span>
                <h3 class="text-lg font-bold text-white">{{ skill.name }}</h3>
              </div>
              <span class="text-sm text-muted">{{ skill.level }}%</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-slate-800">
              <div class="h-full rounded-full bg-gradient-to-r from-primary to-cyan-300" :style="{ width: `${skill.level}%` }"></div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>
</template>

