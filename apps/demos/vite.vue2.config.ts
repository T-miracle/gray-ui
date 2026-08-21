import { defineConfig } from 'vite';
import vue2 from '@vitejs/plugin-vue2';
import { resolveFromRoot } from './vite.shared.js';

/** Vue 2 demo server for GCurvedTabs. */
export default defineConfig({
  // Keep generated asset URLs relative to the nested iframe HTML file.
  base: './',
  plugins: [vue2()],
  resolve: {
    alias: {
      '@gray-ui/core': resolveFromRoot('packages/core/src'),
      '@gray-ui/vue2': resolveFromRoot('packages/vue2/src'),
      '@gray-ui/tokens': resolveFromRoot('packages/tokens/src'),
      vue: 'vue/dist/vue.esm.js',
    },
  },
  build: {
    // Publish this independent demo beneath the VitePress public directory.
    outDir: resolveFromRoot('apps/docs/public/demos'),
    emptyOutDir: false,
    rollupOptions: { input: resolveFromRoot('apps/demos/g-curved-tabs/vue2.html') },
  },
  server: { open: '/g-curved-tabs/vue2.html' },
});
