import { readFileSync } from "node:fs"
import { defineConfig } from "vite"
import { gui } from "@opencode/plugin/gui/vite"

export default defineConfig({
  plugins: [{
    name: "inline-ui-css",
    enforce: "pre",
    resolveId(id) { return id === "virtual:inline-ui-css" ? "\0virtual:inline-ui-css" : undefined },
    load(id) { return id === "\0virtual:inline-ui-css" ? `export default ${JSON.stringify(readFileSync(new URL("./src/styles.css", import.meta.url), "utf8"))}` : undefined },
  }, ...gui({ entry: "src/gui.tsx", outFile: "dist/gui-experimental.cjs" })],
})
