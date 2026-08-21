import DefaultTheme from 'vitepress/theme';
import ComponentIframeDemo from './ComponentIframeDemo.vue';
import Layout from './Layout.vue';
import FrameworkContent from './components/FrameworkContent/index.vue';
import '@gray-ui/tokens/index.css';

/** Registers reusable iframe demos for component documentation pages. */
export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }: { app: { component: (name: string, component: unknown) => void } }) {
    app.component('ComponentIframeDemo', ComponentIframeDemo);
    app.component('FrameworkContent', FrameworkContent);
  },
};
