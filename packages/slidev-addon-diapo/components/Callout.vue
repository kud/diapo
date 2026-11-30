<script setup lang="ts">
withDefaults(
  defineProps<{
    type?: "info" | "tip" | "warning"
    title?: string
  }>(),
  { type: "info", title: undefined },
)

const markers = { info: "i", tip: "✓", warning: "!" } as const
</script>

<template>
  <aside :class="['diapo-callout', `diapo-callout--${type}`]">
    <span class="diapo-callout__marker" aria-hidden="true">{{
      markers[type]
    }}</span>
    <div class="diapo-callout__body">
      <div v-if="title" class="diapo-callout__title">{{ title }}</div>
      <div class="diapo-callout__content"><slot /></div>
    </div>
  </aside>
</template>

<style scoped>
.diapo-callout {
  --diapo-callout-tone: var(--diapo-color-accent);
  display: flex;
  gap: var(--diapo-space-3);
  padding: var(--diapo-space-3) var(--diapo-space-4);
  background: var(--diapo-color-surface);
  border: 1px solid var(--diapo-color-border);
  border-left: 4px solid var(--diapo-callout-tone);
  border-radius: var(--diapo-radius);
}

.diapo-callout--tip {
  --diapo-callout-tone: var(--diapo-color-success);
}

.diapo-callout--warning {
  --diapo-callout-tone: var(--diapo-color-warning);
}

.diapo-callout__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: var(--diapo-callout-tone);
  color: var(--diapo-color-bg);
  font-weight: 700;
  font-size: 0.85em;
}

.diapo-callout__title {
  font-weight: 700;
  color: var(--diapo-callout-tone);
}

.diapo-callout__content {
  margin-top: var(--diapo-space-1);
}
</style>
