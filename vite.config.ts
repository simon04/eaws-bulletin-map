import { defineConfig } from "vite-plus";

// hash of the inline handler `this.closest('.export-modal').style.display='none'`,
// i.e., the close button in linea's export dialog (abstract-export-modal.ts)
const lineaCloseHandler = "'sha256-yjoMaGv7SvJdtPa4pcOdAH3CPtVtcUaLz1fatb/bfN4='";

const contentSecurityPolicy = [
  "default-src 'self'",
  // wasm: SMET parser of linea; gitlab.io: preview of linea's interactive export
  `script-src 'self' 'wasm-unsafe-eval' 'unsafe-hashes' ${lineaCloseHandler} https://albina-euregio.gitlab.io/linea/`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  // bulletins may be loaded from any host using ?source=
  "connect-src 'self' data: blob: https:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

export default defineConfig({
  plugins: [
    {
      name: "content-security-policy",
      apply: "build",
      transformIndexHtml: () => [
        {
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: contentSecurityPolicy },
          injectTo: "head-prepend",
        },
      ],
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        main: "index.html",
        "new-ava-times": "new-ava-times.html",
      },
    },
    license: { fileName: "assets/license.txt" },
  },
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
