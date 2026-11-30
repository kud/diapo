<script setup lang="ts">
withDefaults(
  defineProps<{
    items: { key: string; value: string }[]
    vertical?: boolean
  }>(),
  { vertical: false },
)
</script>

<template>
  <dl :class="['diapo-kv', { 'diapo-kv--vertical': vertical }]">
    <template v-for="(item, index) in items" :key="index">
      <dt class="diapo-kv__key">{{ item.key }}</dt>
      <dd class="diapo-kv__value">{{ item.value }}</dd>
    </template>
  </dl>
</template>

<style scoped>
.diapo-kv {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--diapo-space-2) var(--diapo-space-4);
  align-items: baseline;
  margin: 0;
}

.diapo-kv--vertical {
  grid-template-columns: 1fr;
  gap: var(--diapo-space-1);
}

.diapo-kv__key {
  font-size: 0.8em;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--diapo-color-accent);
  white-space: nowrap;
}

.diapo-kv--vertical .diapo-kv__key {
  margin-top: var(--diapo-space-2);
}

.diapo-kv__value {
  margin: 0;
}
</style>
