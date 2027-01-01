import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    // Prime lazy gallery dependencies together, so the first visit to a design
    // doesn't invalidate the running React renderer during local development.
    include: [
      "embla-carousel-react", "react-compare-slider", "react-day-picker", "react-day-picker/locale",
      "react-colorful", "input-otp", "fflate", "react-dropzone", "react-resizable-panels",
      "@number-flow/react", "@tanstack/react-table", "d3-shape", "cmdk",
    ],
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|react-router)\//.test(id)) {
            return "react";
          }
          if (id.includes("node_modules/motion")) return "motion";
          if (id.includes("node_modules/radix-ui")) return "radix";
        },
      },
    },
  },
});
