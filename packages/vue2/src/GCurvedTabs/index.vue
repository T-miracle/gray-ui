<template>
  <div
    class="g-curved-tabs"
    :class="{ 'g-curved-tabs--neutralizing': isNeutralizing }"
    :style="transitionStyle"
    :data-selected-index="indicatorIndex"
    role="tablist"
    :aria-label="ariaLabel"
  >
    <!-- Buttons provide native keyboard activation and expose the tab role. -->
    <button
      v-for="(tab, index) in normalizedTabs"
      :key="tab.value"
      class="g-curved-tabs__tab"
      :class="
        selectedIndex === index ? 'g-curved-tabs__tab--selected' : 'g-curved-tabs__tab--unselected'
      "
      type="button"
      role="tab"
      :data-selected="selectedIndex === index ? 'true' : 'false'"
      :aria-selected="selectedIndex === index"
      :tabindex="selectedIndex === index ? 0 : -1"
      :disabled="tab.disabled"
      @click="select(index)"
      @keydown.right.prevent="moveFocus(1)"
      @keydown.left.prevent="moveFocus(-1)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script lang="ts">
import Vue from 'vue';
import { startTabTransition, type GTabItem } from '@gray-ui/core';
import '@gray-ui/core/styles/g-curved-tabs.css';

/** Vue 2 adapter for the GCurvedTabs transition contract. */
export default Vue.extend({
  name: 'GCurvedTabs',
  props: {
    value: { type: String, required: true },
    tabs: { type: Array, required: true, validator: (items: GTabItem[]) => items.length === 2 },
    transitionDuration: { type: Number, default: 500 },
    ariaLabel: { type: String, default: 'Tabs' },
  },
  data: () => ({
    selectedIndex: 0,
    indicatorIndex: 0,
    isNeutralizing: false,
    isTransitionPending: false,
    cancelTransition: null as null | (() => void),
  }),
  computed: {
    normalizedTabs(): GTabItem[] {
      return this.tabs as GTabItem[];
    },
    transitionStyle(): Record<string, string> {
      const duration = Math.max(0, Number(this.transitionDuration) || 500);
      return {
        '--g-curved-tabs-stage-one': `${Math.floor(duration / 2)}ms`,
        '--g-curved-tabs-stage-two': `${Math.ceil(duration / 2)}ms`,
        '--g-curved-tabs-indicator-duration': `${duration}ms`,
      };
    },
  },
  watch: {
    value(value: string) {
      if (!this.cancelTransition && !this.isTransitionPending) {
        const index = this.normalizedTabs.findIndex((tab) => tab.value === value);
        if (index >= 0) this.selectedIndex = this.indicatorIndex = index;
      }
    },
  },
  mounted() {
    const index = this.normalizedTabs.findIndex((tab) => tab.value === this.value);
    if (index >= 0) this.selectedIndex = this.indicatorIndex = index;
  },
  beforeDestroy() {
    this.cancelTransition?.();
  },
  methods: {
    select(index: number) {
      if (
        index === this.selectedIndex ||
        this.cancelTransition ||
        this.isTransitionPending ||
        this.normalizedTabs[index].disabled
      )
        return;

      this.indicatorIndex = index;
      // Parent v-model updates synchronously in Vue 2, before startTabTransition returns its cancel handle.
      this.isTransitionPending = true;
      const nextValue = this.normalizedTabs[index].value;
      this.$emit('input', nextValue);
      this.$emit('change', nextValue);
      this.cancelTransition = startTabTransition(this.transitionDuration, {
        onNeutralize: () => {
          this.isNeutralizing = true;
        },
        onSelect: () => {
          this.selectedIndex = index;
          this.isNeutralizing = false;
        },
        onFinish: () => {
          this.cancelTransition = null;
          this.isTransitionPending = false;
        },
      });
    },
    moveFocus(direction: number) {
      const next =
        (this.selectedIndex + direction + this.normalizedTabs.length) % this.normalizedTabs.length;
      this.select(next);
    },
  },
});
</script>
