<script setup lang="ts">
defineProps<{
  author?: string
}>()
</script>

<template>
  <figure class="diapo-quote">
    <blockquote><slot /></blockquote>
    <figcaption v-if="author">{{ author }}</figcaption>
  </figure>
</template>

<style scoped>
.diapo-quote {
  margin: var(--diapo-space-4) 0;
  padding: var(--diapo-space-3) var(--diapo-space-4);
  border-left: 4px solid var(--diapo-color-accent);
  background: var(--diapo-color-accent-soft);
  border-radius: 0 var(--diapo-radius) var(--diapo-radius) 0;
}

.diapo-quote blockquote {
  margin: 0;
  font-size: 1.4em;
  font-style: italic;
}

.diapo-quote figcaption {
  margin-top: var(--diapo-space-2);
  color: var(--diapo-color-muted);
}
</style>
