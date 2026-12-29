<p align="center">
  <img src="assets/polyform-logo.png" alt="PolyForm" width="420" />
</p>

<p align="center">
  Data-agnostic, config-driven React components and local datasets built with TypeScript, React Hook Form, and MUI.
</p>

<p align="center">
  <a href="https://polyform.surge.sh"><img alt="Live demo on polyform.surge.sh" src="https://img.shields.io/badge/demo-polyform.surge.sh-087d70?style=flat-square" /></a>
  <a href="https://stackblitz.com/fork/github/nahushr/polyform?file=examples%2Fvite-demo%2Fsrc%2FApp.tsx&amp;startScript=dev%3Aexample"><img alt="Open in StackBlitz" src="https://img.shields.io/badge/StackBlitz-try%20online-1389FD?style=flat-square" /></a>
  <img alt="React 18+" src="https://img.shields.io/badge/React-18%2B-61DAFB?style=flat-square&logo=react&logoColor=111827" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-types%20included-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-087d70?style=flat-square" />
</p>

## Live Catalog & Docs

Browse every component, live preview, React code snippet, and dataset at:

### → [https://polyform.surge.sh](https://polyform.surge.sh)

## Install

```bash
npm install @simplishelf/polyform react react-dom react-hook-form @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## Quick Start

```tsx
import "@simplishelf/polyform/style.css";
import { TextFieldInput } from "@simplishelf/polyform";
import { useState } from "react";

export function Example() {
  const [name, setName] = useState("");
  return (
    <TextFieldInput
      label="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}
```

## Local Development

```bash
npm ci
npm run dev:example   # http://localhost:7001
npm run build         # library + types
npm test              # vitest
```

## License

[MIT](./LICENSE)
