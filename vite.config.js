import { defineConfig } from "vite";

// GitHub Pages serves this project under the renamed repository path.
const readerVersion = process.env.GITHUB_SHA || "local-" + Date.now();
export default defineConfig({
  base: "/Oregon-Eventually/",
  define: { __READER_VERSION__: JSON.stringify(readerVersion) },
  plugins: [{
    name: "reader-version",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "reader-version.json",
        source: JSON.stringify({ version: readerVersion })
      });
    }
  }]
});
