import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The bench imports the REAL skill example components from
// .agents/skills/micro-ui/references/examples, which live above this dir — so
// fs.allow must reach the repo root, and `@` resolves _kit's `@/lib/utils`.
const repoRoot = path.resolve(import.meta.dirname, "../../");
const nm = (p: string) => path.resolve(import.meta.dirname, "node_modules", p);

export default defineConfig({
  root: import.meta.dirname,
  server: {
    host: "127.0.0.1",
    port: 3064,
    fs: { allow: [repoRoot] },
  },
  resolve: {
    // The example components live outside this root, so their bare imports must
    // be pinned to the bench's own node_modules (and deduped to one React).
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "framer-motion": nm("framer-motion"),
      "react-dom": nm("react-dom"),
      react: nm("react"),
    },
    dedupe: ["react", "react-dom", "framer-motion"],
  },
  // The out-of-root example files fall back to esbuild, which defaults to the
  // classic JSX runtime (needs a global React). Force the automatic runtime so
  // they import react/jsx-runtime instead.
  esbuild: { jsx: "automatic", jsxImportSource: "react" },
});
