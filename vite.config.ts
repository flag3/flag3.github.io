import nkzw from "@nkzw/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    extends: [nkzw],
    ignorePatterns: ["src/pages.gen.ts"],
    env: { ...nkzw.env },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: {
      // React Three Fiber elements take Three.js props; TypeScript checks them.
      "react/no-unknown-property": "off",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: { typeAware: true, typeCheck: true },
  },
});
