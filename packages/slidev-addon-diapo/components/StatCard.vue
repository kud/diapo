<script setup lang="ts">
defineProps<{
  value: string
  label: string
  note?: string
}>()
</script>

<template>
  <div class="diapo-stat-card">
    <div class="diapo-stat-card__value">{{ value }}</div>
    <div class="diapo-stat-card__label">{{ label }}</div>
    <div v-if="note" class="diapo-stat-card__note">{{ note }}</div>
  </div>
</template>

<style scoped>
.diapo-stat-card {
  padding: var(--diapo-space-4);
  background: var(--diapo-color-surface);
  border: 1px solid var(--diapo-color-border);
  border-radius: var(--diapo-radius);
}

.diapo-stat-card__value {
  font-size: 2.6em;
  font-weight: 700;
  line-height: 1.1;
  color: var(--diapo-color-accent);
}

.diapo-stat-card__label {
  margin-top: var(--diapo-space-2);
  font-weight: 600;
}

.diapo-stat-card__note {
  margin-top: var(--diapo-space-1);
  color: var(--diapo-color-muted);
  font-size: 0.85em;
}
</style>
