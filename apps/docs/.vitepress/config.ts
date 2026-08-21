import { defineConfig } from 'vitepress';
import { fileURLToPath, URL } from 'node:url';

const resolveFromRoot = (path: string) =>
  fileURLToPath(new URL(`../../../${path}`, import.meta.url));

/** Documentation site navigation for the current component set. */
export default defineConfig({
  title: 'gray-ui',
  description: 'Cross-framework component library',
  // GitHub Pages serves project sites from the repository-name prefix.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/gray-ui/' : '/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '中文', link: '/zh-CN/components/g-curved-tabs' },
      { text: 'English', link: '/en-US/components/g-curved-tabs' },
    ],
    sidebar: {
      '/zh-CN/': [
        {
          text: '组件',
          items: [{ text: 'GCurvedTabs 弧形双标签', link: '/zh-CN/components/g-curved-tabs' }],
        },
      ],
      '/en-US/': [
        {
          text: 'Components',
          items: [{ text: 'GCurvedTabs', link: '/en-US/components/g-curved-tabs' }],
        },
      ],
    },
  },
  vite: {
    // Docs bundles the real Vue 3 component, so previews also work on GitHub Pages.
    resolve: {
      alias: {
        '@gray-ui/core': resolveFromRoot('packages/core/src'),
        '@gray-ui/vue3': resolveFromRoot('packages/vue3/src'),
        '@gray-ui/tokens': resolveFromRoot('packages/tokens/src'),
      },
    },
  },
});
