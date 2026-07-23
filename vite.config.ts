import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        code: "src/code.ts",
        ui: "src/ui.html",
      },

      output: {
        entryFileNames: "[name].js",
      },
    },
  },
});
