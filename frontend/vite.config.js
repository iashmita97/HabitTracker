import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // while developing, /api calls go to your local backend
      "/api": "http://localhost:5000",
    },
  },
  build: {
    outDir: "dist",
  },
});
