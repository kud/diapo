<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <header class="diapo-slide-header">
    <div class="diapo-slide-header__text">
      <h2>{{ title }}</h2>
      <p v-if="subtitle">{{ subtitle }}</p>
    </div>
    <div class="diapo-slide-header__logo">
      <slot name="logo" />
    </div>
  </header>
</template>

<style scoped>
.diapo-slide-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--diapo-space-4);
  padding-bottom: var(--diapo-space-3);
  margin-bottom: var(--diapo-space-4);
  border-bottom: 2px solid var(--diapo-color-accent);
}

.diapo-slide-header h2 {
  margin: 0;
}

.diapo-slide-header p {
  margin: var(--diapo-space-1) 0 0;
  color: var(--diapo-color-muted);
}

.diapo-slide-header__logo {
  display: flex;
  align-items: center;
  max-height: 3rem;
}
</style>
