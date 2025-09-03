import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://basic-todo-app-f2w5.onrender.com",
        changeOrigin: true,
        secure: false
      }
    }
  }
});
