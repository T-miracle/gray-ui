<template>
  <section class="component-iframe-demo">
    <!-- The selected page is a separately built demo that imports the real framework package. -->
    <iframe
      v-if="activeExample"
      :key="activeExample.id"
      class="component-iframe-demo__frame"
      :src="iframeSrc(activeExample.src)"
      :title="`${label} · ${activeExample.name}`"
    />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { selectedFramework } from './framework';

interface DemoExample {
  id: string;
  name: string;
  src: string;
}

const props = defineProps<{
  label: string;
  examples: DemoExample[];
}>();

const activeExample = computed(() => {
  return props.examples.find((example) => example.id === selectedFramework.value);
});

// Adds the GitHub Pages repository prefix while keeping local development at the root path.
const iframeSrc = (path: string) => withBase(path);
</script>

<style scoped>
.component-iframe-demo {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
}
.component-iframe-demo__frame {
  display: block;
  width: 100%;
  height: 180px;
  border: 0;
  background: var(--vp-c-bg);
}
</style>
