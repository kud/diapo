<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <span class="diapo-badge">{{ label }}</span>
</template>

<style scoped>
.diapo-badge {
  display: inline-block;
  padding: 0.1em 0.7em;
  border-radius: 999px;
  background: var(--diapo-color-accent-soft);
  color: var(--diapo-color-accent);
  font-size: 0.8em;
  font-weight: 600;
  vertical-align: middle;
}
</style>
