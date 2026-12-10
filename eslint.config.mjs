import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // Keep the Liquid Glass UI registry files in sync with upstream.
  {
    files: ["src/components/liquid-glass/dom-snapshot.ts"],
    rules: { "prefer-const": "off" },
  },
  {
    files: ["src/components/liquid-glass/glass-layer.tsx"],
    rules: { "react-hooks/refs": "off" },
  },
  globalIgnores([".next/**", "out/**", "coverage/**", "playwright-report/**", "test-results/**", "next-env.d.ts"]),
]);
