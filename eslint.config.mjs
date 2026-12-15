import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    ".agents/skills/**/references/examples/**",
    ".agents/skills/product-mock/**",
    ".claude/**",
    ".claude/worktrees/**",
    "out/**",
    "coverage/**",
    "artifacts/**",
  ]),
]);
