<script setup>
import { reactive, ref } from 'vue';
import SectionTitle from '../components/SectionTitle.vue';
import { contactProfile } from '../data/fallback';
import { getErrorMessage, portfolioApi } from '../services/api';

const form = reactive({
  name: '',
  email: '',
  message: '',
});
const submitting = ref(false);
const notice = ref('');

async function submitMessage() {
  submitting.value = true;
  notice.value = '';

  try {
    const data = await portfolioApi.sendContactMessage(form);
    notice.value = data.message || '留言已发送';
    form.name = '';
    form.email = '';
    form.message = '';
  } catch (error) {
    notice.value = getErrorMessage(error);
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <main class="page-shell py-20">
    <SectionTitle
      eyebrow="Contact"
      title="联系方式"
      description="可以通过表单留言，也可以通过邮箱或 GitHub 联系我。留言会保存到 MySQL 的 contact_messages 表。"
    />

    <div class="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <aside class="glass-panel p-8">
        <h2 class="font-display text-3xl font-black text-white">联系信息</h2>
        <div class="mt-8 grid gap-4">
          <a :href="`mailto:${contactProfile.email}`" class="soft-panel block p-5">
            <p class="text-sm text-muted">Email</p>
            <p class="mt-2 font-semibold text-white">{{ contactProfile.email }}</p>
          </a>
          <a :href="contactProfile.github" target="_blank" rel="noreferrer" class="soft-panel block p-5">
            <p class="text-sm text-muted">GitHub</p>
            <p class="mt-2 font-semibold text-white">{{ contactProfile.github }}</p>
          </a>
          <div class="soft-panel p-5">
            <p class="text-sm text-muted">Location</p>
            <p class="mt-2 font-semibold text-white">{{ contactProfile.location }}</p>
          </div>
        </div>
      </aside>

      <form class="glass-panel p-8" @submit.prevent="submitMessage">
        <div class="grid gap-5">
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">姓名</span>
            <input v-model="form.name" class="input-field" type="text" placeholder="请输入你的姓名" required />
          </label>
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">邮箱</span>
            <input v-model="form.email" class="input-field" type="email" placeholder="name@example.com" required />
          </label>
          <label>
            <span class="mb-2 block text-sm font-semibold text-slate-200">留言</span>
            <textarea v-model="form.message" class="input-field min-h-40 resize-y" placeholder="介绍你的项目、机会或想交流的问题" required></textarea>
          </label>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" class="btn-primary" :disabled="submitting">
            {{ submitting ? '发送中...' : '发送留言' }}
          </button>
          <p v-if="notice" class="text-sm text-blue-200">{{ notice }}</p>
        </div>
      </form>
    </div>
  </main>
</template>

