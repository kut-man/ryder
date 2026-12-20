import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/ryder/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "firebase", test: /node_modules\/(@?firebase|idb)/ },
            { name: "auth0", test: /node_modules\/@auth0/ },
            {
              name: "react-vendor",
              test: /node_modules\/(react|react-dom|react-router)/,
            },
          ],
        },
      },
    },
  },
});
