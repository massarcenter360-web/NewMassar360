import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    outDir: ".output/public",
    emptyOutDir: false,  // Don't empty the directory, keep our index.html
    rollupOptions: {
      input: path.resolve(__dirname, "src/main.tsx"),
    },
  },
});