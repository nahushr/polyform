<p align="center">
  <img src="assets/polyform-logo.png" alt="PolyForm" width="420" />
</p>

<p align="center">
  Data-agnostic, config-driven React components and local datasets built on TypeScript, React Hook Form, and MUI.
</p>

<p align="center">
  <a href="https://polyform.surge.sh"><img alt="Live demo on polyform.surge.sh" src="https://img.shields.io/badge/demo-polyform.surge.sh-087d70?style=flat-square" /></a>
  <a href="https://stackblitz.com/fork/github/nahushr/polyform?file=examples%2Fvite-demo%2Fsrc%2FApp.tsx&amp;startScript=dev%3Aexample"><img alt="Open in StackBlitz" src="https://img.shields.io/badge/StackBlitz-try%20online-1389FD?style=flat-square" /></a>
  <img alt="React 18+" src="https://img.shields.io/badge/React-18%2B-61DAFB?style=flat-square&logo=react&logoColor=111827" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-types%20included-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-087d70?style=flat-square" />
</p>

## Live Catalog & Docs

Explore every component, live preview, React snippet, and bundled dataset at:

### → [https://polyform.surge.sh](https://polyform.surge.sh)

## Why PolyForm?

We built PolyForm to stop rewriting the same complex form controls, editors, filter builders, modals, and data lists across every React app.

**Why not just raw MUI?**

- **Ready-to-ship patterns, not bare primitives:** MUI gives you building blocks (`TextField`, `Select`, `Dialog`). PolyForm wraps them into cohesive, standardized controls alongside real-world composites—rich text/code editors, AND/OR filter builders, saved views, file upload cards, payment widgets, and navigation shells.
- **Data-agnostic by design:** Zero hardcoded business logic or mock data inside components. Pass your own data via props and drop them into any backend or state layer.
- **Zero extra data dependencies:** Countries, states, cities, zip codes, timezones, currencies, phone codes, icons, emojis, and categories ship as self-contained local JSON datasets.
- **Consistent styling & form-library flexibility:** Scoped SCSS Modules keep controls consistent, while explicit `value` and `onChange` props let each app own form state and validation.

**How developers benefit:** Build production forms and admin UIs in minutes instead of days, with exact copy-paste React code matching every live preview on [polyform.surge.sh](https://polyform.surge.sh).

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

## Reusable Preview Card

Use `PolyFormComponentCard` to show a title, subtitle, editable React source, and a live preview with Desktop, Tablet, and Mobile viewport controls. When `preview` is omitted, the card compiles and renders the exported component from `code`.

```tsx
import "@simplishelf/polyform/style.css";
import { PolyFormComponentCard } from "@simplishelf/polyform";

const code = `export default function GreetingCard() {
  return <section><h2>Hello from PolyForm</h2></section>;
}`;

export function Example() {
  return (
    <PolyFormComponentCard
      title="Greeting card"
      subtitle="Edit the React source and run it in the preview."
      code={code}
    />
  );
}
```

## Controlled PolyForm

Every field config requires a `value` and an `onChange` handler. Values can be strings, numbers, arrays, dates, files, or other application data. `style` and a custom `component` are optional; a custom component replaces that field type's default renderer.

```tsx
import { useState } from "react";
import "@simplishelf/polyform/style.css";
import { FieldType, PolyForm, type FormCardConfig } from "@simplishelf/polyform";
import productTags from "@simplishelf/polyform/data/product-tags.json";

export function ContactForm() {
  const [values, setValues] = useState({ name: "", interests: [] as string[] });

  const cards: FormCardConfig<typeof values>[] = [
    {
      header: "Contact details",
      sections: [
        {
          fields: [
            {
              name: "name",
              label: "Name",
              type: FieldType.Text,
              value: values.name,
              onChange: (value) => setValues((current) => ({ ...current, name: String(value ?? "") })),
            },
            {
              name: "interests",
              label: "Interests",
              type: FieldType.MultiSelect,
              options: productTags,
              value: values.interests,
              onChange: (value) => setValues((current) => ({ ...current, interests: value })),
            },
          ],
        },
      ],
    },
  ];

  return <PolyForm cards={cards} />;
}
```

Set `component` on a field config to replace its built-in control. PolyForm passes that component the current `value`, `onChange`, disabled and error state, plus the field name and label.

## License

[MIT](./LICENSE)
