import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import * as compiler from 'vue3/compiler-sfc';
import { resolveFromDemos, resolveFromRoot } from './vite.shared.js';

/** Vue 3 demo server for GCurvedTabs. */
export default defineConfig({
  // Keep generated asset URLs relative to the nested iframe HTML file.
  base: './',
  plugins: [vue({ compiler })],
  resolve: {
    alias: {
      vue: resolveFromDemos('node_modules/vue3/dist/vue.esm-bundler.js'),
      '@gray-ui/core': resolveFromRoot('packages/core/src'),
      '@gray-ui/vue2': resolveFromRoot('packages/vue2/src'),
      '@gray-ui/vue3': resolveFromRoot('packages/vue3/src'),
      '@gray-ui/react': resolveFromRoot('packages/react/src'),
      '@gray-ui/tokens': resolveFromRoot('packages/tokens/src'),
    },
  },
  build: {
    // Publish this independent demo beneath the VitePress public directory.
    outDir: resolveFromRoot('apps/docs/public/demos'),
    emptyOutDir: false,
    rollupOptions: { input: resolveFromRoot('apps/demos/g-curved-tabs/vue3.html') },
  },
  server: { open: '/g-curved-tabs/vue3.html' },
});
