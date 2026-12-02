import { defineConfig } from "vite";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  resolve: { dedupe: ["react", "react-dom"] },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/")) return "vendor";
          if (id.endsWith("/src/core/icons.generated.ts")) return "maotaui-icons";
        },
      },
    },
  },
  server: { fs: { allow: [".."] } },
});
