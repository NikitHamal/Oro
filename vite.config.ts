import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** `vite build` builds the original page at /. `vite build --mode v2` builds /v2 into dist-v2. */
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: mode === "v2"
    ? { outDir: "dist-v2", rollupOptions: { input: path.resolve(__dirname, "v2/index.html") } }
    : {},
}));
