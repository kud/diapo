<script setup lang="ts">
defineProps<{
  items: { title: string; description?: string; when?: string }[]
}>()
</script>

<template>
  <ol class="diapo-timeline">
    <li
      v-for="(item, index) in items"
      :key="index"
      class="diapo-timeline__item"
    >
      <span class="diapo-timeline__dot" aria-hidden="true" />
      <div class="diapo-timeline__body">
        <div class="diapo-timeline__head">
          <span class="diapo-timeline__title">{{ item.title }}</span>
          <span v-if="item.when" class="diapo-timeline__when">{{
            item.when
          }}</span>
        </div>
        <div v-if="item.description" class="diapo-timeline__description">
          {{ item.description }}
        </div>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.diapo-timeline {
  list-style: none;
  margin: 0;
  padding: 0;
}

.diapo-timeline__item {
  position: relative;
  display: flex;
  gap: var(--diapo-space-3);
  padding-bottom: var(--diapo-space-3);
}

.diapo-timeline__item:not(:last-child)::before {
  content: "";
  position: absolute;
  top: 1rem;
  bottom: 0;
  left: calc(0.375rem - 1px);
  width: 2px;
  background: var(--diapo-color-border);
}

.diapo-timeline__dot {
  flex: none;
  width: 0.75rem;
  height: 0.75rem;
  margin-top: 0.35em;
  border-radius: 50%;
  background: var(--diapo-color-accent);
}

.diapo-timeline__head {
  display: flex;
  gap: var(--diapo-space-2);
  align-items: baseline;
}

.diapo-timeline__title {
  font-weight: 600;
}

.diapo-timeline__when,
.diapo-timeline__description {
  color: var(--diapo-color-muted);
  font-size: 0.85em;
}
</style>
