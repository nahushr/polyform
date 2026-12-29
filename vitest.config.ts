import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const packageRoot = fileURLToPath(new URL(".", import.meta.url));
const sourceRoot = `${packageRoot}src`;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@simplishelf\/polyform\/style\.css$/,
        replacement: `${sourceRoot}/styles/typography.scss`,
      },
      {
        find: /^@simplishelf\/polyform\/mui$/,
        replacement: `${sourceRoot}/components/admin-ui/mui.ts`,
      },
      {
        find: /^@simplishelf\/polyform$/,
        replacement: `${sourceRoot}/index.ts`,
      },
      {
        find: /^@mui\/material\/styles$/,
        replacement: `${packageRoot}node_modules/@mui/material/node/styles/index.js`,
      },
      {
        find: /^@mui\/system\/(.+)$/,
        replacement: `${packageRoot}node_modules/@mui/system/$1`,
      },
      {
        find: /^@mui\/system$/,
        replacement: `${packageRoot}node_modules/@mui/system/index.js`,
      },
      { find: "@", replacement: sourceRoot },
    ],
  },
  test: {
    server: {
      deps: {
        inline: [
          "@mui/x-data-grid",
          "@mui/x-charts",
          "@simplishelf/super-data-grid",
        ],
      },
    },
    include: ["tests/**/*.test.tsx"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      reportsDirectory: "coverage",
      include: [
        "examples/vite-demo/src/App.tsx",
        "examples/vite-demo/src/components/DevicePreview.tsx",
        "src/components/form/PolyForm.tsx",
        "src/components/form/ReadOnlyField.tsx",
        "examples/vite-demo/src/utils/fillDemoFormData.ts",
        "src/components/form-input/ColorPickerInput.tsx",
        "src/components/form-input/DateRangePickerInput.tsx",
        "src/components/form-input/ImageSlotsUpload.tsx",
        "src/components/form-input/KeyValueInput.tsx",
        "src/components/form-input/KeyValueSelectInput.tsx",
        "src/components/form-input/LazyAutocompleteInput.tsx",
        "src/components/form-input/LeadLabels.tsx",
        "src/components/form-input/MultipleImageUploadInput.tsx",
        "src/components/form-input/MultiSelectInput.tsx",
        "src/components/form-input/PasswordInput.tsx",
        "src/components/form-input/RadioInput.tsx",
        "src/components/form-input/SliderInput.tsx",
        "src/components/form-input/TextFieldInput.tsx",
        "src/utils/stateCityMapper.ts",
      ],
    },
  },
});
