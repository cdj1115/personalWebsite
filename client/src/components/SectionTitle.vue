<script setup>
defineProps({
  eyebrow: {
    type: String,
    required: true,
  },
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
  <div class="mb-10 max-w-3xl">
    <span class="eyebrow">{{ eyebrow }}</span>
    <h2 class="mt-5 font-display text-4xl font-black tracking-tight text-white md:text-5xl">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-4 text-lg leading-8 text-muted">
      {{ description }}
    </p>
  </div>
</template>

