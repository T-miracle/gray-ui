<template>
  <label class="framework-selector">
    <span>Framework</span>
    <select v-model="framework" aria-label="Framework">
      <option value="vue2">Vue 2</option>
      <option value="vue3">Vue 3</option>
      <option value="react">React</option>
    </select>
  </label>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import {
  initializeFramework,
  selectFramework,
  selectedFramework,
  type DocumentationFramework,
} from '../../framework';

const framework = computed({
  get: () => selectedFramework.value,
  set: (value: DocumentationFramework) => selectFramework(value),
});

// Browser-only state restores after hydration to keep static rendering deterministic.
onMounted(initializeFramework);
</script>

<style scoped>
.framework-selector {
  display: grid;
  gap: 8px;
  margin: 0 0 16px;
  padding: 0 0 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-weight: 600;
}
.framework-selector select {
  width: 100%;
  padding: 7px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font: inherit;
  font-weight: 400;
  cursor: pointer;
}
</style>
