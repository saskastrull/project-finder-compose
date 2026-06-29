/// <reference types="vite/client" />

// Enables TypeScript support for .vue files
// Allows importing Vue components without type errors
declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}