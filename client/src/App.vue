<script setup>
import SiteHeader from './components/SiteHeader.vue';
</script>

<template>
  <div class="min-h-screen overflow-hidden bg-page text-ink">
    <SiteHeader />
    <RouterView />
    <footer class="border-t border-white/10 py-10">
      <div class="page-shell flex flex-col gap-3 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 陈多锦 · Portfolio & Blog</p>
        <p>Built with Vue3, Express and MySQL.</p>
      </div>
    </footer>
  </div>
</template>

