import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const packageRoot = fileURLToPath(new URL(".", import.meta.url));
const externalPackages = [
  "react",
  "react-dom",
  "react-native",
  "react-hook-form",
  "@mui/material",
  "@mui/icons-material",
  "@mui/x-date-pickers",
  "@emotion/react",
  "@emotion/styled",
  "@codemirror",
  "@uiw/react-codemirror",
  "@tiptap",
  "mui-tiptap",
  "date-fns",
  "libphonenumber-js",
  "react-imask",
  "react-toastify",
  "@simplishelf/opscards",
  "@simplishelf/threadcraft",
];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": `${packageRoot}src`,
    },
  },
  build: {
    lib: {
      entry: {
        polyform: `${packageRoot}src/index.ts`,
        buttons: `${packageRoot}src/components/buttons/index.ts`,
        primitives: `${packageRoot}src/primitives.ts`,
        inputs: `${packageRoot}src/inputs.ts`,
        mui: `${packageRoot}src/components/admin-ui/mui.ts`,
        icons: `${packageRoot}src/components/admin-ui/icons.ts`,
        storefront: `${packageRoot}src/storefront/index.ts`,
        tables: `${packageRoot}src/tables.ts`,
      },
      formats: ["es"],
      fileName: (_format, entryName) => entryName === "polyform" ? "polyform.js" : `${entryName}.js`,
      cssFileName: "style",
    },
    rollupOptions: {
      external: (id) =>
        externalPackages.some((name) => id === name || id.startsWith(`${name}/`)),
    },
  },
});
