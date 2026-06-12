<script setup>
defineProps({
  article: {
    type: Object,
    required: true,
  },
});

const placeholderImage =
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80';

function formatDate(date) {
  if (!date) return '未设置日期';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date));
}
</script>

<template>
  <RouterLink :to="`/blog/${article.routeId || article.slug || article.id}`" class="soft-panel group block overflow-hidden">
    <div class="relative h-52 overflow-hidden">
      <img
        :src="article.cover || placeholderImage"
        :alt="article.title"
        class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
      <div v-if="article.readingMinutes" class="absolute right-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        {{ article.readingMinutes }} 分钟读完
      </div>
    </div>
    <div class="p-6">
      <div class="mb-4 flex items-center justify-between text-xs text-muted">
        <span>{{ formatDate(article.create_time) }}</span>
        <span>{{ article.views || 0 }} 次阅读</span>
      </div>
      <span
        v-if="article.category_name"
        class="mb-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-blue-200"
      >
        {{ article.category_name }}
      </span>
      <h3 class="font-display text-2xl font-bold text-white transition group-hover:text-blue-200">
        {{ article.title }}
      </h3>
      <p class="mt-3 line-clamp-3 leading-7 text-muted">{{ article.summary }}</p>
      <div v-if="article.tags?.length" class="mt-5 flex flex-wrap gap-2">
        <span
          v-for="tag in article.tags.slice(0, 3)"
          :key="tag"
          class="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted"
        >
          #{{ tag }}
        </span>
      </div>
      <span class="mt-6 inline-flex text-sm font-semibold text-blue-200">阅读文章 →</span>
    </div>
  </RouterLink>
</template>
