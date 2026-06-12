<script setup>
import { onMounted, reactive, ref } from 'vue';
import AdminNav from '../../components/AdminNav.vue';
import { getErrorMessage, portfolioApi } from '../../services/api';

const categories = ref([]);
const loading = ref(false);
const saving = ref(false);
const errorMessage = ref('');
const form = reactive({
  id: null,
  name: '',
  description: '',
  sort_order: 0,
});

function resetForm() {
  form.id = null;
  form.name = '';
  form.description = '';
  form.sort_order = 0;
}

function editCategory(category) {
  form.id = category.id;
  form.name = category.name;
  form.description = category.description || '';
  form.sort_order = category.sort_order || 0;
}

async function loadCategories() {
  loading.value = true;
  errorMessage.value = '';

  try {
    categories.value = await portfolioApi.getAdminCategories();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
}

async function saveCategory() {
  saving.value = true;
  errorMessage.value = '';

  try {
    const payload = {
      name: form.name,
      description: form.description,
      sort_order: form.sort_order,
    };

    if (form.id) {
      await portfolioApi.updateCategory(form.id, payload);
    } else {
      await portfolioApi.createCategory(payload);
    }

    resetForm();
    await loadCategories();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    saving.value = false;
  }
}

async function removeCategory(category) {
  const confirmed = window.confirm(`确定删除分类“${category.name}”吗？`);

  if (!confirmed) return;

  try {
    await portfolioApi.deleteCategory(category.id);
    await loadCategories();
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  }
}

onMounted(loadCategories);
</script>

<template>
  <main class="page-shell py-20">
    <AdminNav title="分类管理" description="新增、编辑和删除博客分类，文章可绑定到分类。" />

    <div class="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <form class="glass-panel p-6 md:p-8" @submit.prevent="saveCategory">
        <h2 class="font-display text-3xl font-black text-white">
          {{ form.id ? '编辑分类' : '新增分类' }}
        </h2>
        <div class="mt-6 grid gap-5">
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">分类名称</span>
            <input v-model="form.name" class="input-field" type="text" placeholder="例如：前端开发" required />
          </label>
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">分类描述</span>
            <textarea v-model="form.description" class="input-field min-h-28 resize-y" placeholder="用于说明分类内容"></textarea>
          </label>
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">排序</span>
            <input v-model.number="form.sort_order" class="input-field" type="number" />
          </label>
        </div>
        <p v-if="errorMessage" class="mt-5 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
          {{ errorMessage }}
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <button type="submit" class="btn-primary" :disabled="saving">
            {{ saving ? '保存中...' : form.id ? '保存分类' : '创建分类' }}
          </button>
          <button v-if="form.id" type="button" class="btn-ghost" @click="resetForm">取消编辑</button>
        </div>
      </form>

      <section class="glass-panel overflow-hidden">
        <div v-if="loading" class="p-8 text-muted">正在加载分类...</div>
        <div v-else-if="!categories.length" class="p-8 text-muted">还没有分类。</div>
        <div v-else class="divide-y divide-white/10">
          <article v-for="category in categories" :key="category.id" class="p-6">
            <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div class="flex flex-wrap items-center gap-3">
                  <h3 class="text-xl font-bold text-white">{{ category.name }}</h3>
                  <span class="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-blue-200">
                    {{ category.article_count || 0 }} 篇文章
                  </span>
                </div>
                <p class="mt-2 text-sm leading-6 text-muted">{{ category.description || '暂无描述' }}</p>
              </div>
              <div class="flex gap-3">
                <button type="button" class="text-sm font-semibold text-blue-200 hover:text-white" @click="editCategory(category)">
                  编辑
                </button>
                <button type="button" class="text-sm font-semibold text-red-200 hover:text-white" @click="removeCategory(category)">
                  删除
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </main>
</template>

