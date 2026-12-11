import { defineConfig } from "vite";

// JSX without importing React in every file (no extra plugin needed).
// Two pages: the portfolio (index.html) and the games page (games/index.html).
export default defineConfig({
  esbuild: { jsx: "automatic" },
  build: {
    rollupOptions: {
      input: { main: "index.html", games: "games/index.html" },
    },
  },
});
