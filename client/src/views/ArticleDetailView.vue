<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { fallbackArticles } from '../data/fallback';
import { getBlogArticle, normalizeArticles, renderArticleContent } from '../data/blog';

const route = useRoute();
const article = ref(null);
const loading = ref(false);
const localArticles = normalizeArticles(fallbackArticles);
const placeholderImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80';

function formatDate(date) {
  if (!date) return '未设置日期';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

const renderedContent = computed(() => renderArticleContent(article.value?.content || ''));
const currentIndex = computed(() =>
  localArticles.findIndex((item) => item.routeId === route.params.id || String(item.id) === String(route.params.id)),
);
const previousArticle = computed(() => (currentIndex.value > 0 ? localArticles[currentIndex.value - 1] : null));
const nextArticle = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < localArticles.length - 1 ? localArticles[currentIndex.value + 1] : null,
);

onMounted(async () => {
  loading.value = true;
  article.value = await getBlogArticle(route.params.id);
  loading.value = false;
});
</script>

<template>
  <main class="page-shell py-20">
    <p v-if="loading" class="text-muted">文章加载中...</p>
    <article v-else-if="article" class="mx-auto max-w-4xl">
      <RouterLink to="/blog" class="btn-ghost mb-8 px-5 py-2 text-sm">返回博客</RouterLink>
      <div class="glass-panel overflow-hidden">
        <div class="relative">
          <img :src="article.cover || placeholderImage" :alt="article.title" class="h-80 w-full object-cover md:h-[28rem]" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span
              v-if="article.category_name"
              class="inline-flex rounded-full border border-primary/25 bg-primary/20 px-3 py-1 text-xs font-semibold text-blue-100 backdrop-blur"
            >
              {{ article.category_name }}
            </span>
          </div>
        </div>
        <div class="p-6 md:p-10">
          <div class="mb-5 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span>{{ formatDate(article.create_time) }}</span>
            <span>作者：{{ article.author_name || 'admin' }}</span>
            <span v-if="article.readingMinutes">{{ article.readingMinutes }} 分钟读完</span>
            <span>{{ article.views || 0 }} 次阅读</span>
          </div>
          <h1 class="font-display text-4xl font-black leading-tight text-white md:text-6xl">
            {{ article.title }}
          </h1>
          <p class="mt-5 text-xl leading-8 text-muted">{{ article.summary }}</p>
          <div v-if="article.tags?.length" class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-blue-100"
            >
              #{{ tag }}
            </span>
          </div>
          <div class="my-8 h-px bg-white/10"></div>
          <div class="article-content" v-html="renderedContent"></div>
        </div>
      </div>

      <nav class="mt-8 grid gap-4 md:grid-cols-2">
        <RouterLink
          v-if="previousArticle"
          :to="`/blog/${previousArticle.routeId}`"
          class="soft-panel p-5"
        >
          <p class="text-sm text-muted">上一篇</p>
          <p class="mt-2 font-bold text-white">{{ previousArticle.title }}</p>
        </RouterLink>
        <div v-else></div>
        <RouterLink
          v-if="nextArticle"
          :to="`/blog/${nextArticle.routeId}`"
          class="soft-panel p-5 text-right"
        >
          <p class="text-sm text-muted">下一篇</p>
          <p class="mt-2 font-bold text-white">{{ nextArticle.title }}</p>
        </RouterLink>
      </nav>
    </article>
    <div v-else class="glass-panel mx-auto max-w-2xl p-10 text-center">
      <h1 class="font-display text-3xl font-black text-white">文章不存在</h1>
      <p class="mt-3 text-muted">这篇文章可能已经被删除或尚未发布。</p>
      <RouterLink to="/blog" class="btn-primary mt-6">返回博客列表</RouterLink>
    </div>
  </main>
</template>
