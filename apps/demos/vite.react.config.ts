import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolveFromRoot } from './vite.shared.js';

/** React demo server for GCurvedTabs. */
export default defineConfig({
  // Keep generated asset URLs relative to the nested iframe HTML file.
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@gray-ui/core': resolveFromRoot('packages/core/src'),
      '@gray-ui/react': resolveFromRoot('packages/react/src'),
      '@gray-ui/tokens': resolveFromRoot('packages/tokens/src'),
    },
  },
  build: {
    // Publish this independent demo beneath the VitePress public directory.
    outDir: resolveFromRoot('apps/docs/public/demos'),
    emptyOutDir: false,
    rollupOptions: { input: resolveFromRoot('apps/demos/g-curved-tabs/react.html') },
  },
  server: { open: '/g-curved-tabs/react.html' },
});
