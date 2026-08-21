import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const sourceFiles = ['**/*.{js,mjs,cjs,ts,tsx,vue}'];
const typescriptFiles = ['**/*.{ts,tsx,vue}'];
const vue2Files = ['packages/vue2/**/*.vue'];
const vue3Files = ['packages/vue3/**/*.vue', 'apps/docs/**/*.vue'];
const reactFiles = ['packages/react/**/*.{ts,tsx}'];

/** Restricts a shareable flat configuration to one framework package. */
function scope(config, files) {
  return { ...config, files };
}

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.vitepress/cache/**',
      'apps/docs/public/demos/assets/**',
    ],
  },
  scope(eslint.configs.recommended, sourceFiles),
  ...tseslint.configs.recommended.map((config) => scope(config, typescriptFiles)),
  {
    files: sourceFiles,
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      sourceType: 'module',
    },
  },
  ...vue.configs['flat/vue2-recommended'].map((config) => scope(config, vue2Files)),
  ...vue.configs['flat/recommended'].map((config) => scope(config, vue3Files)),
  {
    files: [...vue2Files, ...vue3Files],
    languageOptions: {
      parserOptions: {
        // Let vue-eslint-parser delegate TypeScript blocks to the TypeScript parser.
        parser: tseslint.parser,
      },
    },
    rules: {
      // Public components intentionally use the library's required G prefix.
      'vue/multi-word-component-names': 'off',
    },
  },
  scope(react.configs.flat.recommended, reactFiles),
  scope(react.configs.flat['jsx-runtime'], reactFiles),
  {
    files: reactFiles,
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      // Use the stable Hooks contract without opting into React Compiler diagnostics.
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/rules-of-hooks': 'error',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  // Prettier owns formatting, so conflicting ESLint layout rules stay disabled.
  prettier,
];
