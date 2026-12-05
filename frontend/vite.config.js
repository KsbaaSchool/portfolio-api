import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/Projects": "http://localhost:5029",
      "/api/Account": "http://localhost:5029",
      "/api/BlogPost": "http://localhost:5029",
      "/api/Security": "http://localhost:5029",
    },
  },
});
