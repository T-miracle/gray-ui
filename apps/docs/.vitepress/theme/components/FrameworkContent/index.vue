<template>
  <slot v-if="selectedFramework === framework" />
</template>

<script setup lang="ts">
import { selectedFramework, type DocumentationFramework } from '../../framework';

defineProps<{
  framework: DocumentationFramework;
}>();
</script>
