import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        code: "src/code.ts",
        ui: "ui.html",
      },

      output: {
        entryFileNames: "[name].js",
      },
    },
  },
});
