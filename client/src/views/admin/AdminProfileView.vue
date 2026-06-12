<script setup>
import { onMounted, reactive, ref } from 'vue';
import AdminNav from '../../components/AdminNav.vue';
import { getErrorMessage, portfolioApi } from '../../services/api';
import { useAuthStore } from '../../stores/auth';

const authStore = useAuthStore();
const uploading = ref(false);
const saving = ref(false);
const notice = ref('');
const form = reactive({
  username: '',
  avatar: '',
  password: '',
});

async function uploadAvatar(event) {
  const file = event.target.files?.[0];

  if (!file) return;

  uploading.value = true;
  notice.value = '';

  try {
    const data = await portfolioApi.uploadImage(file);
    form.avatar = data.url;
  } catch (error) {
    notice.value = getErrorMessage(error);
  } finally {
    uploading.value = false;
    event.target.value = '';
  }
}

async function saveProfile() {
  saving.value = true;
  notice.value = '';

  try {
    const payload = {
      username: form.username,
      avatar: form.avatar,
      password: form.password,
    };
    const data = await portfolioApi.updateProfile(payload);
    authStore.setUser(data.user);
    form.password = '';
    notice.value = data.message || '用户信息已更新';
  } catch (error) {
    notice.value = getErrorMessage(error);
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  const user = authStore.user || (await authStore.loadMe());
  form.username = user?.username || '';
  form.avatar = user?.avatar || '';
});
</script>

<template>
  <main class="page-shell py-20">
    <AdminNav title="用户信息" description="修改后台管理员用户名、头像和登录密码。" />

    <form class="glass-panel mx-auto max-w-3xl p-6 md:p-8" @submit.prevent="saveProfile">
      <div class="mb-8 flex items-center gap-5">
        <img
          :src="form.avatar || 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80'"
          alt="管理员头像"
          class="h-24 w-24 rounded-3xl border border-white/10 object-cover"
        />
        <div>
          <h2 class="font-display text-3xl font-black text-white">管理员资料</h2>
          <p class="mt-2 text-sm text-muted">头像可上传本地图片，也可以粘贴图片 URL。</p>
        </div>
      </div>

      <div class="grid gap-5">
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">用户名</span>
          <input v-model="form.username" class="input-field" type="text" required />
        </label>
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">头像 URL</span>
          <input v-model="form.avatar" class="input-field" type="url" placeholder="https://..." />
        </label>
        <div class="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">上传头像</span>
            <input class="input-field" type="file" accept="image/*" @change="uploadAvatar" />
          </label>
          <span class="text-sm text-muted">{{ uploading ? '上传中...' : '支持 5MB 以内图片' }}</span>
        </div>
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">新密码</span>
          <input v-model="form.password" class="input-field" type="password" placeholder="不修改密码就留空" />
        </label>
      </div>

      <p v-if="notice" class="mt-5 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-blue-100">
        {{ notice }}
      </p>

      <button type="submit" class="btn-primary mt-7" :disabled="saving">
        {{ saving ? '保存中...' : '保存用户信息' }}
      </button>
    </form>
  </main>
</template>
