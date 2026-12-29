import { useEffect, useRef, useState, type CSSProperties } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { css } from "@codemirror/lang-css";
import { go } from "@codemirror/lang-go";
import { html } from "@codemirror/lang-html";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";
import { php } from "@codemirror/lang-php";
import { python } from "@codemirror/lang-python";
import { rust } from "@codemirror/lang-rust";
import { sass } from "@codemirror/lang-sass";
import { sql } from "@codemirror/lang-sql";
import { xml } from "@codemirror/lang-xml";
import { yaml } from "@codemirror/lang-yaml";
import { placeholder as codePlaceholder } from "@codemirror/view";

import {
  AppBox,
  AppButton,
  AppFormHelperText,
  AppMenuItem,
  AppTextField,
} from "../material-ui-component-wrappers";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";

import styles from "./CodeEditorInput.module.scss";

export const CODE_LANGUAGES = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C / C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "sql", label: "SQL" },
  { value: "json", label: "JSON" },
  { value: "yaml", label: "YAML" },
  { value: "xml", label: "XML" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "scss", label: "SCSS" },
  { value: "markdown", label: "Markdown" },
  { value: "plain-text", label: "Plain text" },
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number]["value"];

const PRETTIER_PARSER_BY_LANGUAGE: Partial<Record<CodeLanguage, string>> = {
  html: "html",
  css: "css",
  scss: "scss",
  javascript: "babel",
  typescript: "babel-ts",
};

export const formatCodeSource = async (
  source: string,
  language: CodeLanguage,
): Promise<string> => {
  if (!source.trim()) return source;
  if (language === "json") {
    try {
      return `${JSON.stringify(JSON.parse(source), null, 2)}\n`;
    } catch {
      return source;
    }
  }
  const parser = PRETTIER_PARSER_BY_LANGUAGE[language];
  if (!parser) return source;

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
  className?: string;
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
  className,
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
  const [formatting, setFormatting] = useState(false);
  const lastEditorValueRef = useRef<string | null>(null);
  const canPrettify =
    language === "json" || Boolean(PRETTIER_PARSER_BY_LANGUAGE[language]);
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

  const handleFormat = async (): Promise<void> => {
    if (disabled || formatting || !canPrettify || !displayValue.trim()) return;
    setFormatting(true);
    try {
      const formatted = await formatCodeSource(displayValue, language);
      if (formatted !== displayValue) {
        lastEditorValueRef.current = formatted;
        setDisplayValue(formatted);
        onChange(formatted);
      }
    } finally {
      setFormatting(false);
    }
  };

  const extensions = (() => {
    switch (language) {
      case "typescript":
        return [javascript({ typescript: true, jsx: true })];
      case "javascript":
        return [javascript({ jsx: true })];
      case "python":
        return [python()];
      case "java":
        return [java()];
      case "cpp":
        return [cpp()];
      case "go":
        return [go()];
      case "rust":
        return [rust()];
      case "php":
        return [php()];
      case "sql":
        return [sql()];
      case "json":
        return [json()];
      case "yaml":
        return [yaml()];
      case "xml":
        return [xml()];
      case "html":
        return [html()];
      case "css":
        return [css()];
      case "scss":
        return [sass()];
      case "markdown":
        return [markdown()];
      default:
        return [];
    }
  })();

  return (
    <AppBox className={[styles.root, className].filter(Boolean).join(" ")}>
      {label && (
        <AppBox component="label" className={styles.label}>
          {label}
          {required && <span className={styles.requiredAsterisk}> *</span>}
        </AppBox>
      )}
      <AppBox
        className={`${styles.editorFrame} ${error ? styles.editorError : ""} ${disabled ? styles.editorDisabled : ""}`}
        style={editorFrameStyle}
      >
        <AppBox className={styles.toolbar}>
          <span className={styles.toolbarEyebrow}>
            {CODE_LANGUAGES.find((option) => option.value === language)?.label ?? "Code"}
          </span>
          <AppBox className={styles.toolbarActions}>
            <AppButton
              type="button"
              variant="outlined"
              size="small"
              startIcon={<AutoFixHighOutlinedIcon sx={{ fontSize: 16 }} />}
              disabled={disabled || formatting || !canPrettify || !displayValue.trim()}
              onClick={() => void handleFormat()}
              className={styles.formatButton}
            >
              {formatting ? "Formatting…" : "Prettier"}
            </AppButton>
            {showLanguageSelector && (
              <AppTextField
                select
                size="small"
                fullWidth={false}
                value={language}
                disabled={disabled}
                inputProps={{ "aria-label": "Language" }}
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
        </AppBox>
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
