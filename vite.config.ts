import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath } from "url";
import checker from "vite-plugin-checker";

// https://vite.dev/config/
export default defineConfig(() => ({
  build: {
    sourcemap: true,
  },
  plugins: [
    vue(),
    checker({
      vueTsc: {
        tsconfigPath: "tsconfig.app.json",
        root: ".",
      },
      eslint: {
        useFlatConfig: true,
        lintCommand: 'eslint "./src/**/*.{ts,vue}"',
      },
      stylelint: {
        lintCommand: 'stylelint "**/*.{scss,vue}"',
      },
    }),
  ],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
  },
}));
