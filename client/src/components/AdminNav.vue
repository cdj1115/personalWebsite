<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
});
</script>

<template>
  <div class="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
    <div>
      <span class="eyebrow">Admin</span>
      <h1 class="mt-5 font-display text-5xl font-black text-white">{{ title }}</h1>
      <p v-if="description" class="mt-3 text-muted">{{ description }}</p>
    </div>
    <div class="flex flex-wrap gap-3">
      <RouterLink to="/admin" class="btn-ghost">文章管理</RouterLink>
      <RouterLink to="/admin/articles/new" class="btn-primary">发布文章</RouterLink>
      <RouterLink to="/admin/categories" class="btn-ghost">分类管理</RouterLink>
      <RouterLink to="/admin/profile" class="btn-ghost">用户信息</RouterLink>
    </div>
  </div>
</template>
