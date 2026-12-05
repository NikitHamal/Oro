import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const target = process.env.TARGET;
const alt = target === "v1" || target === "v2" || target === "v3";

// https://vite.dev/config/
// `vite build` emits the default (v3) to dist/. `TARGET=v1|v2|v3 vite build` emits to dist-<target>/<target>/index.html.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: alt ? { outDir: `dist-${target}`, rollupOptions: { input: path.resolve(__dirname, `${target}/index.html`) } } : undefined,
});
