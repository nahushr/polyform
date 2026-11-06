import { useEffect, useRef, useState, type CSSProperties } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { css } from "@codemirror/lang-css";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { python } from "@codemirror/lang-python";
import { sql } from "@codemirror/lang-sql";
import { placeholder as codePlaceholder } from "@codemirror/view";

import {
  AppBox,
  AppFormHelperText,
  AppMenuItem,
  AppTextField,
} from "../material-ui-component-wrappers";

import styles from "./CodeEditorInput.module.scss";

export const CODE_LANGUAGES = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "sql", label: "SQL" },
  { value: "json", label: "JSON" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "plain-text", label: "Plain text" },
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number]["value"];

const PRETTIER_PARSER_BY_LANGUAGE: Partial<Record<CodeLanguage, string>> = {
  html: "html",
  css: "css",
  javascript: "babel",
  typescript: "babel-ts",
};

export const formatCodeSource = async (
  source: string,
  language: CodeLanguage,
): Promise<string> => {
  const parser = PRETTIER_PARSER_BY_LANGUAGE[language];
  if (!parser || !source.trim()) return source;

  try {
    const [prettier, htmlPlugin, postcssPlugin, babelPlugin, estreePlugin] =
      await Promise.all([
        import("prettier/standalone"),
        import("prettier/plugins/html"),
        import("prettier/plugins/postcss"),
        import("prettier/plugins/babel"),
        import("prettier/plugins/estree"),
      ]);
    return await prettier.format(source, {
      parser,
      plugins: [htmlPlugin, postcssPlugin, babelPlugin, estreePlugin],
      printWidth: 100,
      tabWidth: 2,
      useTabs: false,
    });
  } catch {
    // Preserve malformed or unsupported source rather than blocking an upload.
    return source;
  }
};

export interface CodeEditorInputProps {
  value?: string;
  maxHeight?: string;
  onChange: (value: string) => void;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  language?: CodeLanguage;
  placeholder?: string;
  showLanguageSelector?: boolean;
  /** Format externally loaded HTML before it is shown in the editor. */
  formatHtmlOnLoad?: boolean;
  /** Format supported source files before they are shown in the editor. */
  formatOnLoad?: boolean;
}

const CodeEditorInput = ({
  value = "",
  maxHeight,
  onChange,
  label,
  required = false,
  disabled = false,
  error = false,
  helperText,
  language: initialLanguage = "typescript",
  placeholder: placeholderText,
  showLanguageSelector = true,
  formatHtmlOnLoad = false,
  formatOnLoad = false,
}: CodeEditorInputProps): JSX.Element => {
  const [language, setLanguage] = useState<CodeLanguage>(initialLanguage);
  const [displayValue, setDisplayValue] = useState(value);
  const lastEditorValueRef = useRef<string | null>(null);
  const editorFrameStyle: CSSProperties & {
    "--polyform-code-editor-max-height"?: string;
  } = maxHeight ? { "--polyform-code-editor-max-height": maxHeight } : {};

  useEffect(() => setLanguage(initialLanguage), [initialLanguage]);

  useEffect(() => {
    // User edits are already in progress. Format only initial or externally
    // supplied values so the editor never reformats on every keystroke.
    if (lastEditorValueRef.current === value) {
      lastEditorValueRef.current = null;
      setDisplayValue(value);
      return;
    }
    const shouldFormat =
      formatOnLoad || (formatHtmlOnLoad && language === "html");
    const parser = PRETTIER_PARSER_BY_LANGUAGE[language];
    if (!shouldFormat || !parser) {
      setDisplayValue(value);
      return;
    }
    setDisplayValue(value);
    if (!value.trim()) return;

    let active = true;
    const source = value;

    void formatCodeSource(source, language).then((formatted) => {
      if (!active || formatted === source) return;
      setDisplayValue(formatted);
    });

    return () => {
      active = false;
    };
  }, [formatHtmlOnLoad, formatOnLoad, language, value]);

  const handleEditorChange = (nextValue: string): void => {
    lastEditorValueRef.current = nextValue;
    setDisplayValue(nextValue);
    onChange(nextValue);
  };

  const extensions = (() => {
    switch (language) {
      case "typescript":
        return [javascript({ typescript: true, jsx: true })];
      case "javascript":
        return [javascript({ jsx: true })];
      case "python":
        return [python()];
      case "sql":
        return [sql()];
      case "json":
        return [json()];
      case "html":
        return [html()];
      case "css":
        return [css()];
      default:
        return [];
    }
  })();

  return (
    <AppBox className={styles.root}>
      <AppBox className={styles.toolbar}>
        {label && (
          <AppBox component="label" className={styles.label}>
            {label}
            {required && <span className={styles.requiredAsterisk}> *</span>}
          </AppBox>
        )}
        {showLanguageSelector && (
          <AppTextField
            select
            size="small"
            label="Language"
            value={language}
            disabled={disabled}
            onChange={(event) =>
              setLanguage(event.target.value as CodeLanguage)
            }
            className={styles.languageSelect}
          >
            {CODE_LANGUAGES.map((option) => (
              <AppMenuItem key={option.value} value={option.value}>
                {option.label}
              </AppMenuItem>
            ))}
          </AppTextField>
        )}
      </AppBox>
      <AppBox
        className={`${styles.editorFrame} ${error ? styles.editorError : ""} ${disabled ? styles.editorDisabled : ""}`}
        style={editorFrameStyle}
      >
        <CodeMirror
          value={displayValue}
          onChange={handleEditorChange}
          extensions={[
            ...extensions,
            ...(placeholderText ? [codePlaceholder(placeholderText)] : []),
          ]}
          editable={!disabled}
          className={styles.editor}
          aria-label={label ?? "Code editor"}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            bracketMatching: true,
            closeBrackets: true,
          }}
        />
      </AppBox>
      {helperText && (
        <AppFormHelperText error={error}>{helperText}</AppFormHelperText>
      )}
    </AppBox>
  );
};

export default CodeEditorInput;
