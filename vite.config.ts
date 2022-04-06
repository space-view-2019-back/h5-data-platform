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
  server: {
    host: "0.0.0.0",
    // proxy: {
    //   "/search": {
    //     target: "http://192.168.10.192:9090",
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/search/, ""),
    //   },
    // },
  },
  base: "./",
  resolve: {
    alias: {
      "@": pathResolve("src"),
    },
  },
  build: {
    minify: "terser",
    terserOptions: {
      compress: {
        //生产环境时移除console
        drop_console: true,
        drop_debugger: true,
      },
    },
    // 指定输出路径，默认'dist'
    outDir: "dist",
    // 指定生成静态资源的存放路径(相对于build.outDir)
    assetsDir: "assets",
    // terserOptions: {
    //   compress: {
    //     //生产环境时移除console
    //     // drop_console: true,
    //     // drop_debugger: true,
    //   },
    // },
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
