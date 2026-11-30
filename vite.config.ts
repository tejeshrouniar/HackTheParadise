import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const searchVerification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
  return {
  base: "./",
  plugins: [react(), {
    name: "search-console-verification",
    transformIndexHtml(html) {
      const tag = searchVerification
        ? `<meta name="google-site-verification" content="${searchVerification.replace(/[&\"<>]/g, (character) => ({ "&": "&amp;", "\"": "&quot;", "<": "&lt;", ">": "&gt;" })[character]!)}" />`
        : "";
      return html.replace("<!-- GOOGLE_SITE_VERIFICATION -->", tag);
    },
  }],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          supabase: ["@supabase/supabase-js"],
          motion: ["framer-motion"],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: false,
    proxy: {
      "/api": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
      "/music-api": {
        target: "https://api.freetouse.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/music-api/, ""),
      },
    },
  },
  };
});
