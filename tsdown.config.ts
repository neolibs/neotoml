import { defineConfig } from "tsdown";

export default defineConfig({
  exports: true,
  dts: false,
  deps: { onlyBundle: ["smol-toml"] },
  outputOptions: { comments: false },
  inputOptions: { experimental: { attachDebugInfo: "none" } },
});
