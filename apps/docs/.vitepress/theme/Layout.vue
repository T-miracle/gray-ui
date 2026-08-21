<template>
  <DefaultTheme.Layout>
    <template #sidebar-nav-before>
      <FrameworkSelector />
    </template>
  </DefaultTheme.Layout>
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import FrameworkSelector from './components/FrameworkSelector/index.vue';
</script>
