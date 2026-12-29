import { resolve } from "path";
import dts from "unplugin-dts/vite";
import { defineConfig } from "vite";

const __dirname = import.meta.dirname;

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "runtime",
      formats: ["es"],
      fileName: "runtime",
    },
  },
  plugins: [
    dts({
      bundleTypes: true,
      tsconfigPath: resolve(__dirname, "tsconfig.json"),
    }),
  ],
});
