import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  server: {
    port: 5173,
    open: true,
  },
  build: {
    target: "es2022",
    sourcemap: false,
  },
});
