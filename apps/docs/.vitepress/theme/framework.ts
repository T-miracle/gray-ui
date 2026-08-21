import { ref } from 'vue';

export type DocumentationFramework = 'vue2' | 'vue3' | 'react';

const frameworkStorageKey = 'gray-ui-docs-framework';

/** Stores the framework selected for all framework-specific documentation content. */
export const selectedFramework = ref<DocumentationFramework>('react');

/** Restores the URL selection first, then falls back to the browser preference. */
export function initializeFramework(): void {
  if (typeof window === 'undefined') return;

  const urlFramework = new URLSearchParams(window.location.search).get('framework');
  const storedFramework = window.localStorage.getItem(frameworkStorageKey);
  const value = urlFramework ?? storedFramework;

  if (value === 'vue2' || value === 'vue3' || value === 'react') selectedFramework.value = value;
}

/** Persists a framework selection and makes it shareable through the current URL. */
export function selectFramework(framework: DocumentationFramework): void {
  selectedFramework.value = framework;

  if (typeof window === 'undefined') return;

  window.localStorage.setItem(frameworkStorageKey, framework);
  const url = new URL(window.location.href);
  url.searchParams.set('framework', framework);
  window.history.replaceState(window.history.state, '', url);
}
