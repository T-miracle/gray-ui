import { fileURLToPath, URL } from 'node:url';

/** Resolves monorepo packages so each demo executes the real component source. */
export const root = fileURLToPath(new URL('../..', import.meta.url));
export const resolveFromRoot = (path: string) =>
  fileURLToPath(new URL(`../../${path}`, import.meta.url));
/** Resolves demo-local dependencies, including the Vue 3 npm alias. */
export const resolveFromDemos = (path: string) =>
  fileURLToPath(new URL(`./${path}`, import.meta.url));
