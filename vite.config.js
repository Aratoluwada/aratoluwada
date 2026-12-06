import { defineConfig } from "vite";

// JSX without importing React in every file (no extra plugin needed).
export default defineConfig({
  esbuild: { jsx: "automatic" },
});
