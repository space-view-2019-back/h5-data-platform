import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { resolve } from "path";
const { visualizer } = require("rollup-plugin-visualizer");

function pathResolve(dir) {
  return resolve(__dirname, ".", dir);
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx(), visualizer()],
  resolve: {
    alias: {
      "@": pathResolve("src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // 分包
          if (id.includes("node_modules")) {
            return id
              .toString()
              .split("node_modules/")[1]
              .split("/")[0]
              .toString();
          }
        },
      },
    },
  },
});
