import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import path from "node:path";

export default defineConfig({
  build: {
    lib: {
      // Your public entry
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "Library",
      // Vite will generate dist/index.js (ESM) + dist/index.cjs (CJS) via Rollup options below
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
      formats: ["es", "cjs"]
    },
    sourcemap: true,
    rollupOptions: {
      // Treat deps as external so consumers don't get them bundled
      external: [],
      output: {
        exports: "named"
      }
    }
  },
  plugins: [
    dts({
      entryRoot: "src",
      outDir: "dist",
      tsconfigPath: "tsconfig.json",
      rollupTypes: true
    })
  ]
});
