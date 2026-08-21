<template>
  <div
    class="g-curved-tabs"
    :class="{ 'g-curved-tabs--neutralizing': isNeutralizing }"
    :style="transitionStyle"
    :data-selected-index="indicatorIndex"
    role="tablist"
    :aria-label="ariaLabel"
  >
    <!-- Native buttons make each tab keyboard accessible without custom key handling. -->
    <button
      v-for="(tab, index) in tabs"
      :key="tab.value"
      class="g-curved-tabs__tab"
      type="button"
      role="tab"
      :data-selected="selectedIndex === index"
      :aria-selected="selectedIndex === index"
      :tabindex="selectedIndex === index ? 0 : -1"
      :disabled="tab.disabled"
      @click="select(index)"
      @keydown.right.prevent="select((index + 1) % tabs.length)"
      @keydown.left.prevent="select((index - 1 + tabs.length) % tabs.length)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { startTabTransition, type GCurvedTabItems } from '@gray-ui/core';
import '@gray-ui/core/styles/g-curved-tabs.css';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    tabs: GCurvedTabItems;
    transitionDuration?: number;
    ariaLabel?: string;
  }>(),
  { transitionDuration: 500, ariaLabel: 'Tabs' },
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string] }>();
const selectedIndex = ref(
  Math.max(
    0,
    props.tabs.findIndex((tab) => tab.value === props.modelValue),
  ),
);
const indicatorIndex = ref(selectedIndex.value);
const isNeutralizing = ref(false);
let cancelTransition: (() => void) | undefined;
const transitionStyle = computed(() => {
  const duration = Math.max(0, Number(props.transitionDuration) || 500);
  return {
    '--g-curved-tabs-stage-one': `${Math.floor(duration / 2)}ms`,
    '--g-curved-tabs-stage-two': `${Math.ceil(duration / 2)}ms`,
    '--g-curved-tabs-indicator-duration': `${duration}ms`,
  };
});
watch(
  () => props.modelValue,
  (value) => {
    if (!cancelTransition) {
      const index = props.tabs.findIndex((tab) => tab.value === value);
      if (index >= 0) selectedIndex.value = indicatorIndex.value = index;
    }
  },
);
/** Emits the value immediately, while visual selection changes at the phase boundary. */
function select(index: number) {
  if (index === selectedIndex.value || cancelTransition || props.tabs[index]?.disabled) return;
  indicatorIndex.value = index;
  const value = props.tabs[index].value;
  emit('update:modelValue', value);
  emit('change', value);
  cancelTransition = startTabTransition(props.transitionDuration, {
    onNeutralize: () => {
      isNeutralizing.value = true;
    },
    onSelect: () => {
      selectedIndex.value = index;
      isNeutralizing.value = false;
    },
    onFinish: () => {
      cancelTransition = undefined;
    },
  });
}
onBeforeUnmount(() => cancelTransition?.());
</script>
