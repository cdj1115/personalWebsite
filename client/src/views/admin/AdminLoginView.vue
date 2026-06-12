<script setup>
import { reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { getErrorMessage } from '../../services/api';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const errorMessage = ref('');
const form = reactive({
  username: 'admin',
  password: 'admin123456',
});

async function login() {
  loading.value = true;
  errorMessage.value = '';

  try {
    await authStore.login(form);
    router.push(route.query.redirect || '/admin');
  } catch (error) {
    errorMessage.value = getErrorMessage(error);
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="page-shell grid min-h-[calc(100vh-10rem)] place-items-center py-20">
    <form class="glass-panel w-full max-w-md p-8" @submit.prevent="login">
      <span class="eyebrow">Admin</span>
      <h1 class="mt-5 font-display text-4xl font-black text-white">后台登录</h1>
      <p class="mt-3 text-muted">登录后可以发布、编辑和删除博客文章。</p>

      <div class="mt-8 grid gap-5">
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">用户名</span>
          <input v-model="form.username" class="input-field" type="text" autocomplete="username" required />
        </label>
        <label>
          <span class="mb-2 block text-sm font-semibold text-slate-200">密码</span>
          <input v-model="form.password" class="input-field" type="password" autocomplete="current-password" required />
        </label>
      </div>

      <p v-if="errorMessage" class="mt-5 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-100">
        {{ errorMessage }}
      </p>

      <button type="submit" class="btn-primary mt-7 w-full" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>
    </form>
  </main>
</template>

