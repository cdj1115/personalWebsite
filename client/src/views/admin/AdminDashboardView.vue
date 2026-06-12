<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import AdminNav from '../../components/AdminNav.vue';
import { getErrorMessage, portfolioApi } from '../../services/api';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const articles = ref([]);
const loading = ref(false);
const errorMessage = ref('');

function formatDate(date) {
  if (!date) return '-';
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

async function loadArticles() {
  loading.value = true;
  errorMessage.value = '';

  try {
    articles.value = await portfolioApi.getAdminArticles();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
}

async function removeArticle(article) {
  const confirmed = window.confirm(`确定删除《${article.title}》吗？`);

  if (!confirmed) return;

  try {
    await portfolioApi.deleteArticle(article.id);
    await loadArticles();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  }
}

function logout() {
  authStore.logout();
  router.push('/');
}

onMounted(loadArticles);
</script>

<template>
  <main class="page-shell py-20">
    <AdminNav title="文章管理" description="管理博客文章的发布、编辑、删除和分类归属。" />
    <button type="button" class="btn-ghost mb-6" @click="logout">退出登录</button>

    <div class="glass-panel overflow-hidden">
      <div v-if="loading" class="p-8 text-muted">正在加载文章...</div>
      <div v-else-if="errorMessage" class="p-8 text-red-100">{{ errorMessage }}</div>
      <div v-else-if="!articles.length" class="p-8 text-muted">还没有文章，先发布第一篇。</div>
      <div v-else class="overflow-x-auto">
        <table class="w-full min-w-[760px] text-left">
          <thead class="border-b border-white/10 bg-white/5 text-sm text-muted">
            <tr>
              <th class="px-6 py-4 font-semibold">标题</th>
              <th class="px-6 py-4 font-semibold">分类</th>
              <th class="px-6 py-4 font-semibold">状态</th>
              <th class="px-6 py-4 font-semibold">阅读</th>
              <th class="px-6 py-4 font-semibold">更新时间</th>
              <th class="px-6 py-4 text-right font-semibold">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="article in articles" :key="article.id" class="border-b border-white/10">
              <td class="px-6 py-5">
                <p class="font-semibold text-white">{{ article.title }}</p>
                <p class="mt-1 line-clamp-1 text-sm text-muted">{{ article.summary }}</p>
              </td>
              <td class="px-6 py-5 text-muted">{{ article.category_name || '未分类' }}</td>
              <td class="px-6 py-5">
                <span
                  class="rounded-full px-3 py-1 text-xs font-semibold"
                  :class="article.status === 'published' ? 'bg-emerald-400/10 text-emerald-200' : 'bg-amber-400/10 text-amber-200'"
                >
                  {{ article.status === 'published' ? '已发布' : '草稿' }}
                </span>
              </td>
              <td class="px-6 py-5 text-muted">{{ article.views }}</td>
              <td class="px-6 py-5 text-muted">{{ formatDate(article.update_time) }}</td>
              <td class="px-6 py-5">
                <div class="flex justify-end gap-3">
                  <RouterLink :to="`/admin/articles/${article.id}/edit`" class="text-sm font-semibold text-blue-200 hover:text-white">
                    编辑
                  </RouterLink>
                  <button type="button" class="text-sm font-semibold text-red-200 hover:text-white" @click="removeArticle(article)">
                    删除
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
</template>
