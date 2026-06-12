<script setup>
import { computed, onMounted, ref } from 'vue';
import ArticleCard from '../components/ArticleCard.vue';
import SectionTitle from '../components/SectionTitle.vue';
import { fallbackArticles, fallbackCategories } from '../data/fallback';
import { getBlogArticles, getBlogCategories, localBlogSource, normalizeArticles } from '../data/blog';

const articles = ref(normalizeArticles(fallbackArticles));
const categories = ref(fallbackCategories);
const activeCategoryId = ref(0);
const keyword = ref('');
const loading = ref(false);
const source = ref('local');

async function loadArticles() {
  loading.value = true;

  const params = { pageSize: 20, keyword: keyword.value };

  if (activeCategoryId.value) {
    params.categoryId = activeCategoryId.value;
  }

  const data = await getBlogArticles(params);
  articles.value = data.list;
  source.value = data.source;
  loading.value = false;
}

async function chooseCategory(categoryId) {
  activeCategoryId.value = categoryId;
  await loadArticles();
}

const activeCategory = computed(() => categories.value.find((item) => item.id === activeCategoryId.value));
const totalViews = computed(() => articles.value.reduce((sum, article) => sum + Number(article.views || 0), 0));

onMounted(async () => {
  categories.value = await getBlogCategories();
  await loadArticles();
});
</script>

<template>
  <main class="page-shell py-20">
    <section class="mb-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-end">
      <SectionTitle
        eyebrow="Blog"
        title="博客文章"
        description="记录技术学习、项目复盘、架构取舍和个人成长。后台发布的文章会自动出现在这里，本地示例内容保证阅读流程随时可运行。"
      />
      <div class="glass-panel p-6">
        <p class="text-sm font-semibold text-blue-200">文章数据源</p>
        <p class="mt-3 leading-7 text-muted">{{ localBlogSource.description }}</p>
        <p class="mt-4 text-sm text-muted">
          当前来源：
          <span class="font-semibold text-white">{{ source === 'api' ? '后台 API' : localBlogSource.label }}</span>
        </p>
      </div>
    </section>

    <div class="mb-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="rounded-full border px-4 py-2 text-sm font-semibold transition"
          :class="activeCategoryId === 0 ? 'border-primary bg-primary text-white shadow-glow' : 'border-white/10 bg-white/5 text-muted hover:text-white'"
          @click="chooseCategory(0)"
        >
          全部
        </button>
        <button
          v-for="category in categories"
          :key="category.id"
          type="button"
          class="rounded-full border px-4 py-2 text-sm font-semibold transition"
          :class="activeCategoryId === category.id ? 'border-primary bg-primary text-white shadow-glow' : 'border-white/10 bg-white/5 text-muted hover:text-white'"
          @click="chooseCategory(category.id)"
        >
          {{ category.name }}
        </button>
      </div>
      <form class="flex gap-3" @submit.prevent="loadArticles">
        <input v-model="keyword" class="input-field min-w-0 lg:w-72" type="search" placeholder="搜索标题、摘要或标签" />
        <button type="submit" class="btn-primary shrink-0 px-5 py-3">搜索</button>
      </form>
    </div>

    <div class="mb-8 grid gap-4 md:grid-cols-3">
      <div class="soft-panel p-5">
        <p class="text-sm text-muted">当前范围</p>
        <p class="mt-2 text-2xl font-black text-white">{{ activeCategory?.name || '全部文章' }}</p>
      </div>
      <div class="soft-panel p-5">
        <p class="text-sm text-muted">可读文章</p>
        <p class="mt-2 text-2xl font-black text-white">{{ articles.length }} 篇</p>
      </div>
      <div class="soft-panel p-5">
        <p class="text-sm text-muted">累计阅读</p>
        <p class="mt-2 text-2xl font-black text-white">{{ totalViews }} 次</p>
      </div>
    </div>

    <p v-if="loading" class="text-muted">文章加载中...</p>
    <div v-else class="grid gap-6 lg:grid-cols-3">
      <ArticleCard v-for="article in articles" :key="article.id" :article="article" />
    </div>
    <div v-if="!loading && !articles.length" class="glass-panel p-10 text-center">
      <h2 class="font-display text-3xl font-black text-white">没有找到相关文章</h2>
      <p class="mt-3 text-muted">换一个关键词或分类继续浏览。</p>
      <button type="button" class="btn-ghost mt-6" @click="keyword = ''; chooseCategory(0)">查看全部文章</button>
    </div>
  </main>
</template>
