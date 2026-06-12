<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AdminNav from '../../components/AdminNav.vue';
import { getErrorMessage, portfolioApi } from '../../services/api';

const route = useRoute();
const router = useRouter();
const loading = ref(false);
const saving = ref(false);
const uploading = ref(false);
const errorMessage = ref('');
const categories = ref([]);
const form = reactive({
  title: '',
  summary: '',
  cover: '',
  category_id: '',
  content: '',
  status: 'draft',
});

const isEdit = computed(() => Boolean(route.params.id));

async function loadArticle() {
  if (!isEdit.value) return;

  loading.value = true;
  errorMessage.value = '';

  try {
    const article = await portfolioApi.getAdminArticle(route.params.id);
    form.title = article.title || '';
    form.summary = article.summary || '';
    form.cover = article.cover || '';
    form.category_id = article.category_id || '';
    form.content = article.content || '';
    form.status = article.status || 'draft';
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
}

async function loadCategories() {
  try {
    categories.value = await portfolioApi.getAdminCategories();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  }
}

async function uploadCover(event) {
  const file = event.target.files?.[0];

  if (!file) return;

  uploading.value = true;
  errorMessage.value = '';

  try {
    const data = await portfolioApi.uploadImage(file);
    form.cover = data.url;
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    uploading.value = false;
    event.target.value = '';
  }
}

async function saveArticle() {
  saving.value = true;
  errorMessage.value = '';

  try {
    const payload = { ...form };

    if (isEdit.value) {
      await portfolioApi.updateArticle(route.params.id, payload);
    } else {
      await portfolioApi.createArticle(payload);
    }

    router.push('/admin');
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await loadCategories();
  await loadArticle();
});
</script>

<template>
  <main class="page-shell py-20">
    <AdminNav
      :title="isEdit ? '编辑文章' : '发布文章'"
      description="填写标题、摘要、分类、封面、正文和发布状态。"
    />

    <form class="glass-panel p-6 md:p-8" @submit.prevent="saveArticle">
      <p v-if="loading" class="text-muted">正在加载文章...</p>
      <div v-else class="grid gap-5">
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">标题</span>
          <input v-model="form.title" class="input-field" type="text" placeholder="请输入文章标题" required />
        </label>

        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">摘要</span>
          <textarea v-model="form.summary" class="input-field min-h-24 resize-y" placeholder="用于博客列表展示"></textarea>
        </label>

        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">封面图 URL</span>
          <input v-model="form.cover" class="input-field" type="url" placeholder="https://..." />
        </label>

        <div class="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">上传封面图片</span>
            <input class="input-field" type="file" accept="image/*" @change="uploadCover" />
          </label>
          <span class="text-sm text-muted">{{ uploading ? '上传中...' : '支持 5MB 以内图片' }}</span>
        </div>

        <img
          v-if="form.cover"
          :src="form.cover"
          alt="文章封面预览"
          class="h-48 w-full rounded-3xl border border-white/10 object-cover"
        />

        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">文章分类</span>
          <select v-model="form.category_id" class="input-field">
            <option value="">未分类</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </label>

        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">正文</span>
          <textarea v-model="form.content" class="input-field min-h-[24rem] resize-y" placeholder="写下你的文章内容" required></textarea>
        </label>

        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">状态</span>
          <select v-model="form.status" class="input-field">
            <option value="draft">草稿</option>
            <option value="published">发布</option>
          </select>
        </label>

        <p v-if="errorMessage" class="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
          {{ errorMessage }}
        </p>

        <button type="submit" class="btn-primary w-full md:w-auto" :disabled="saving">
          {{ saving ? '保存中...' : isEdit ? '保存修改' : '发布文章' }}
        </button>
      </div>
    </form>
  </main>
</template>
