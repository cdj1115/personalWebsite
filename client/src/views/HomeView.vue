<script setup>
import { onMounted, ref } from 'vue';
import ArticleCard from '../components/ArticleCard.vue';
import ProjectCard from '../components/ProjectCard.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { getBlogArticles, normalizeArticles } from '../data/blog';
import { fallbackArticles, fallbackProjects, fallbackSkills } from '../data/fallback';
import { portfolioApi } from '../services/api';

const skills = ref(fallbackSkills);
const projects = ref(fallbackProjects);
const articles = ref(normalizeArticles(fallbackArticles));

onMounted(async () => {
  const [skillResult, projectResult, articleResult] = await Promise.allSettled([
    portfolioApi.getSkills(),
    portfolioApi.getProjects(),
    getBlogArticles({ pageSize: 3 }),
  ]);

  if (skillResult.status === 'fulfilled') {
    skills.value = skillResult.value;
  }

  if (projectResult.status === 'fulfilled') {
    projects.value = projectResult.value;
  }

  if (articleResult.status === 'fulfilled') {
    articles.value = articleResult.value.list;
  }
});
</script>

<template>
  <main>
    <section class="page-shell grid min-h-[calc(100vh-5rem)] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="rise-in">
        <span class="eyebrow">Portfolio · Blog · CMS</span>
        <h1 class="mt-8 font-display text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
          用工程化方式展示作品，
          <span class="bg-gradient-to-r from-blue-200 via-primary to-cyan-200 bg-clip-text text-transparent">
            持续沉淀内容。
          </span>
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-9 text-muted">
          这是一个苹果风的个人作品集与博客系统，包含首页、技能、项目、文章、联系方式和后台文章管理。
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          <RouterLink to="/projects" class="btn-primary">查看项目</RouterLink>
          <RouterLink to="/blog" class="btn-ghost">阅读博客</RouterLink>
        </div>
      </div>

      <div class="rise-in glass-panel relative p-4" style="animation-delay: 120ms">
        <div class="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/30 blur-3xl"></div>
        <div class="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
          <div class="mb-5 flex items-center gap-2">
            <span class="h-3 w-3 rounded-full bg-red-400"></span>
            <span class="h-3 w-3 rounded-full bg-amber-300"></span>
            <span class="h-3 w-3 rounded-full bg-emerald-400"></span>
          </div>
          <div class="grid gap-4">
            <div class="rounded-3xl bg-gradient-to-br from-primary to-cyan-400 p-6 text-white shadow-glow">
              <p class="text-sm opacity-80">Current Stack</p>
              <p class="mt-6 font-display text-4xl font-black">Vue3 + Express</p>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p class="text-3xl font-black text-white">{{ skills.length }}</p>
                <p class="mt-1 text-sm text-muted">技能项</p>
              </div>
              <div class="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p class="text-3xl font-black text-white">{{ projects.length }}</p>
                <p class="mt-1 text-sm text-muted">项目展示</p>
              </div>
              <div class="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p class="text-3xl font-black text-white">{{ articles.length }}</p>
                <p class="mt-1 text-sm text-muted">博客文章</p>
              </div>
              <div class="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p class="text-3xl font-black text-white">JWT</p>
                <p class="mt-1 text-sm text-muted">后台鉴权</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-shell py-20">
      <SectionTitle
        eyebrow="About"
        title="关于我"
        description="我关注前端体验、工程结构和内容表达，希望把每一个项目都做成可以被理解、复用和持续迭代的作品。"
      />
      <div class="grid gap-5 md:grid-cols-3">
        <div class="soft-panel p-7">
          <p class="text-sm font-semibold text-blue-200">01</p>
          <h3 class="mt-4 text-2xl font-bold text-white">前端体验</h3>
          <p class="mt-3 leading-7 text-muted">使用 Vue3、Vite 和 Tailwind CSS 构建响应式界面，强调层次、动效和可读性。</p>
        </div>
        <div class="soft-panel p-7">
          <p class="text-sm font-semibold text-blue-200">02</p>
          <h3 class="mt-4 text-2xl font-bold text-white">全栈闭环</h3>
          <p class="mt-3 leading-7 text-muted">通过 Express、MySQL 和 JWT 实现内容管理后台，让网站内容可以自己维护。</p>
        </div>
        <div class="soft-panel p-7">
          <p class="text-sm font-semibold text-blue-200">03</p>
          <h3 class="mt-4 text-2xl font-bold text-white">持续写作</h3>
          <p class="mt-3 leading-7 text-muted">用博客记录学习、项目复盘和技术方案，把经验沉淀成可检索的资产。</p>
        </div>
      </div>
    </section>

    <section class="page-shell py-20">
      <SectionTitle
        eyebrow="Stack"
        title="技术栈"
        description="围绕 Vue 生态、Node 服务和 MySQL 数据模型建立清晰的个人网站技术底座。"
      />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="skill in skills" :key="skill.id" class="soft-panel p-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <span class="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 font-black text-blue-200">
                {{ skill.icon || skill.name.slice(0, 1) }}
              </span>
              <div>
                <h3 class="font-bold text-white">{{ skill.name }}</h3>
                <p class="text-sm text-muted">{{ skill.category }}</p>
              </div>
            </div>
            <span class="text-sm font-semibold text-blue-200">{{ skill.level }}%</span>
          </div>
          <div class="mt-5 h-2 overflow-hidden rounded-full bg-slate-950">
            <div class="h-full rounded-full bg-gradient-to-r from-primary to-cyan-300" :style="{ width: `${skill.level}%` }"></div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-shell py-20">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionTitle
          eyebrow="Projects"
          title="项目展示"
          description="精选项目会优先展示，方便访问者快速理解我的技术能力和产品完成度。"
        />
        <RouterLink to="/projects" class="btn-ghost self-start md:self-auto">全部项目</RouterLink>
      </div>
      <div class="grid gap-6 lg:grid-cols-2">
        <ProjectCard v-for="project in projects.slice(0, 2)" :key="project.id" :project="project" />
      </div>
    </section>

    <section class="page-shell py-20">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionTitle
          eyebrow="Blog"
          title="最近文章"
          description="用文章记录项目过程、技术选择和问题复盘。"
        />
        <RouterLink to="/blog" class="btn-ghost self-start md:self-auto">全部文章</RouterLink>
      </div>
      <div class="grid gap-6 lg:grid-cols-3">
        <ArticleCard v-for="article in articles.slice(0, 3)" :key="article.id" :article="article" />
      </div>
    </section>

    <section class="page-shell py-20">
      <div class="glass-panel overflow-hidden p-8 md:p-12">
        <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span class="eyebrow">Contact</span>
            <h2 class="mt-5 font-display text-4xl font-black text-white md:text-5xl">一起聊聊项目或机会。</h2>
            <p class="mt-4 max-w-2xl text-lg leading-8 text-muted">
              可以通过联系页给我留言，也可以在后台持续更新博客，把这个网站作为长期作品阵地。
            </p>
          </div>
          <RouterLink to="/contact" class="btn-primary">联系我</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
