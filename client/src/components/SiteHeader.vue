<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const isOpen = ref(false);

const navItems = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于我' },
  { to: '/skills', label: '技术栈' },
  { to: '/projects', label: '项目展示' },
  { to: '/blog', label: '博客' },
  { to: '/contact', label: '联系我' },
];

function logout() {
  authStore.logout();
  router.push('/');
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-white/10 bg-page/70 backdrop-blur-2xl">
    <nav class="page-shell flex h-20 items-center justify-between">
      <RouterLink to="/" class="group flex items-center gap-3">
        <span class="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-lg font-black text-white shadow-glow">
          C
        </span>
        <span class="leading-tight">
          <span class="block font-display text-base font-bold text-white">陈多锦</span>
          <span class="block text-xs text-muted">Portfolio Studio</span>
        </span>
      </RouterLink>

      <div class="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-white/10 hover:text-white"
          active-class="bg-primary text-white shadow-glow"
        >
          {{ item.label }}
        </RouterLink>
      </div>

      <div class="hidden items-center gap-3 lg:flex">
        <RouterLink v-if="!authStore.isLoggedIn" to="/admin/login" class="btn-ghost px-5 py-2 text-sm">
          后台登录
        </RouterLink>
        <RouterLink v-else to="/admin" class="btn-ghost px-5 py-2 text-sm">管理文章</RouterLink>
        <button v-if="authStore.isLoggedIn" type="button" class="text-sm text-muted hover:text-white" @click="logout">
          退出
        </button>
      </div>

      <button
        type="button"
        class="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white lg:hidden"
        @click="isOpen = !isOpen"
      >
        <span class="text-xl">{{ isOpen ? '×' : '≡' }}</span>
      </button>
    </nav>

    <div v-if="isOpen" class="border-t border-white/10 bg-page/95 px-5 py-4 lg:hidden">
      <div class="grid gap-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-2xl px-4 py-3 text-muted transition hover:bg-white/10 hover:text-white"
          active-class="bg-primary text-white"
          @click="isOpen = false"
        >
          {{ item.label }}
        </RouterLink>
        <RouterLink
          to="/admin/login"
          class="rounded-2xl px-4 py-3 text-muted transition hover:bg-white/10 hover:text-white"
          @click="isOpen = false"
        >
          后台登录
        </RouterLink>
      </div>
    </div>
  </header>
</template>

