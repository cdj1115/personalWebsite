<template>
  <main class="page-shell py-20">
    <section class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div class="glass-panel p-5">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
          alt="个人头像"
          class="h-[32rem] w-full rounded-[1.5rem] object-cover"
        />
      </div>
      <div>
        <span class="eyebrow">About Me</span>
        <h1 class="mt-6 font-display text-5xl font-black tracking-tight text-white md:text-6xl">
          我是陈多锦，正在构建自己的数字作品系统。
        </h1>
        <p class="mt-6 text-lg leading-9 text-muted">
          我目前使用 Vue3、Vite、Pinia、Vue Router、Axios 和 Tailwind CSS 构建前端体验，用 Node.js、Express 和 MySQL 搭建后端能力。这个网站的目标不是一次性展示，而是持续更新、持续复盘、持续积累。
        </p>
        <div class="mt-8 grid gap-4 sm:grid-cols-3">
          <div class="soft-panel p-5">
            <p class="text-3xl font-black text-white">Front</p>
            <p class="mt-2 text-sm text-muted">界面体验与组件结构</p>
          </div>
          <div class="soft-panel p-5">
            <p class="text-3xl font-black text-white">API</p>
            <p class="mt-2 text-sm text-muted">数据接口与权限边界</p>
          </div>
          <div class="soft-panel p-5">
            <p class="text-3xl font-black text-white">CMS</p>
            <p class="mt-2 text-sm text-muted">文章发布与内容管理</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

