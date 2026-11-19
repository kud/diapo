<script setup lang="ts">
defineProps<{
  items: string[]
}>()
</script>

<template>
  <ol class="diapo-steps">
    <li v-for="(item, index) in items" :key="index">
      <span class="diapo-steps__number">{{ index + 1 }}</span>
      <span class="diapo-steps__text">{{ item }}</span>
    </li>
  </ol>
</template>

<style scoped>
.diapo-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--diapo-space-3);
}

.diapo-steps li {
  display: flex;
  align-items: center;
  gap: var(--diapo-space-3);
}

.diapo-steps__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--diapo-color-accent);
  color: var(--diapo-color-bg);
  font-weight: 700;
}
</style>
