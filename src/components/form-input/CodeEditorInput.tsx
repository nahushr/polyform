import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AppBox, AppFormHelperText, AppMenuItem, AppTextField } from "../material-ui-component-wrappers";
import styles from "./CodeEditorInput.module.scss";

export const CODE_LANGUAGES = [
  { value: "typescript", label: "TypeScript" }, { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" }, { value: "java", label: "Java" }, { value: "cpp", label: "C / C++" },
  { value: "go", label: "Go" }, { value: "rust", label: "Rust" }, { value: "php", label: "PHP" },
  { value: "sql", label: "SQL" }, { value: "json", label: "JSON" }, { value: "yaml", label: "YAML" },
  { value: "xml", label: "XML" }, { value: "html", label: "HTML" }, { value: "css", label: "CSS" },
  { value: "scss", label: "SCSS" }, { value: "markdown", label: "Markdown" }, { value: "plain-text", label: "Plain text" },
] as const;
export type CodeLanguage = (typeof CODE_LANGUAGES)[number]["value"];

const formatHtml = (source: string): string => {
  let depth = 0;
  return source.replace(/>\s*</g, ">\n<").split("\n").map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("</")) depth = Math.max(0, depth - 1);
    const output = `${"  ".repeat(depth)}${trimmed}`;
    if (/^<[a-z][^>]*[^/]?>$/i.test(trimmed) && !/^<(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i.test(trimmed)) depth += 1;
    return output;
  }).join("\n");
};

/** Local formatter for formats with a stable, unambiguous representation. */
export const formatCodeSource = (source: string, language: CodeLanguage): string => {
  if (!source.trim()) return source;
  if (language === "json") {
    try { return `${JSON.stringify(JSON.parse(source), null, 2)}\n`; } catch { return source; }
  }
  if (language === "html" || language === "xml") return formatHtml(source);
  return source;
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
  formatHtmlOnLoad?: boolean;
  formatOnLoad?: boolean;
}

type TokenKind = "keyword" | "string" | "number" | "comment" | "operator";
interface CodeToken { text: string; kind?: TokenKind; start: number; }
const keywordSets: Partial<Record<CodeLanguage, Set<string>>> = {
  sql: new Set("select from where join left right inner outer on as distinct order by group having limit insert into values update set delete create table null is not and or like ilike in true false case when then else end count sum avg desc asc".split(" ")),
  javascript: new Set("const let var function return if else for while class new import export from async await try catch throw null undefined true false default interface type".split(" ")),
  typescript: new Set("const let var function return if else for while class new import export from async await try catch throw null undefined true false default interface type string number boolean void".split(" ")),
  python: new Set("def return if elif else for while class import from as async await try except raise None True False and or not in is pass".split(" ")),
  java: new Set("public private protected static final void int long float double boolean class new return if else for while import package null true false".split(" ")),
  cpp: new Set("int float double char bool void class struct const auto return if else for while include using namespace true false nullptr".split(" ")),
  go: new Set("package import func return if else for range type struct interface var const nil true false go defer".split(" ")),
  rust: new Set("fn let mut pub use mod struct enum impl trait return if else match loop while for in self Self true false None Some".split(" ")),
  php: new Set("function return if else foreach as class public private static new echo null true false".split(" ")),
};

const tokenize = (source: string, language: CodeLanguage): CodeToken[] => {
  if (!source) return [{ text: "", start: 0 }];
  const commentPattern = language === "python" || language === "yaml"
    ? String.raw`#[^\n]*`
    : String.raw`(?:\/\/|--)[^\n]*|\/\*[\s\S]*?\*\/`;
  const matcher = new RegExp(String.raw`${commentPattern}|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b|===|!==|=>|==|!=|<=|>=|&&|\|\||[+*/%=<>!&|^-]`, "g");
  const result: CodeToken[] = [];
  let lastIndex = 0;
  for (const match of source.matchAll(matcher)) {
    const text = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) result.push({ text: source.slice(lastIndex, index), start: lastIndex });
    let kind: TokenKind | undefined;
    if (/^(?:\/\/|--|\/\*|#)/.test(text)) kind = "comment";
    else if (/^["'`]/.test(text)) kind = "string";
    else if (/^\d/.test(text)) kind = "number";
    else if (keywordSets[language]?.has(text.toLowerCase())) kind = "keyword";
    else if (/^(?:===|!==|=>|==|!=|<=|>=|&&|\|\||[+*/%=<>!&|^-])$/.test(text)) kind = "operator";
    result.push({ text, kind, start: index });
    lastIndex = index + text.length;
  }
  if (lastIndex < source.length) result.push({ text: source.slice(lastIndex), start: lastIndex });
  return result;
};

const CodeEditorInput = ({
  value = "", className, maxHeight, onChange, label, required = false, disabled = false,
  error = false, helperText, language: initialLanguage = "typescript", placeholder,
  showLanguageSelector = true, formatHtmlOnLoad = false, formatOnLoad = false,
}: CodeEditorInputProps): JSX.Element => {
  const [language, setLanguage] = useState<CodeLanguage>(initialLanguage);
  const [displayValue, setDisplayValue] = useState(value);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const lastEditorValueRef = useRef<string | null>(null);
  const canFormat = language === "json" || language === "html" || language === "xml";
  const editorFrameStyle: CSSProperties & { "--polyform-code-editor-max-height"?: string } = maxHeight ? { "--polyform-code-editor-max-height": maxHeight } : {};
  const tokens = useMemo(() => tokenize(displayValue, language), [displayValue, language]);
  const lineCount = displayValue.split("\n").length;

  useEffect(() => setLanguage(initialLanguage), [initialLanguage]);
  useEffect(() => {
    if (lastEditorValueRef.current === value) {
      lastEditorValueRef.current = null;
      setDisplayValue(value);
      return;
    }
    const shouldFormat = formatOnLoad || (formatHtmlOnLoad && language === "html");
    setDisplayValue(value);
    if (shouldFormat && (language === "html" || language === "xml" || language === "json")) {
      const formatted = formatCodeSource(value, language);
      setDisplayValue(formatted);
      if (formatted !== value) {
        lastEditorValueRef.current = formatted;
        onChange(formatted);
      }
    }
  }, [formatHtmlOnLoad, formatOnLoad, language, onChange, value]);

  const handleChange = (next: string): void => {
    lastEditorValueRef.current = next;
    setDisplayValue(next);
    onChange(next);
  };
  const handleScroll = (): void => {
    if (!textareaRef.current || !highlightRef.current) return;
    highlightRef.current.scrollTop = textareaRef.current.scrollTop;
    highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
  };
  const handleFormat = (): void => {
    const formatted = formatCodeSource(displayValue, language);
    if (formatted !== displayValue) handleChange(formatted);
  };
  const highlight: ReactNode = tokens.map((token) => token.kind
    ? <span className={styles[`token${token.kind[0]?.toUpperCase()}${token.kind.slice(1)}`]} key={`${token.start}:${token.kind}`}>{token.text}</span>
    : <span key={`${token.start}:plain`}>{token.text}</span>);

  return (
    <AppBox className={[styles.root, className].filter(Boolean).join(" ")}>
      {label && <AppBox component="label" className={styles.label}>{label}{required && <span className={styles.requiredAsterisk}> *</span>}</AppBox>}
      <AppBox className={`${styles.editorFrame} ${error ? styles.editorError : ""} ${disabled ? styles.editorDisabled : ""}`} style={editorFrameStyle}>
        <AppBox className={styles.toolbar}>
          <span className={styles.toolbarEyebrow}>{CODE_LANGUAGES.find((item) => item.value === language)?.label ?? "Code"}</span>
          <AppBox className={styles.toolbarActions}>
            {canFormat && <button type="button" className={styles.formatButton} disabled={disabled || !displayValue.trim()} onClick={handleFormat}>Format</button>}
            {showLanguageSelector && <AppTextField
              select size="small" fullWidth={false} value={language} disabled={disabled}
              inputProps={{ "aria-label": "Language" }}
              onChange={(event) => setLanguage(event.target.value as CodeLanguage)}
              className={styles.languageSelect}
            >{CODE_LANGUAGES.map((item) => <AppMenuItem key={item.value} value={item.value}>{item.label}</AppMenuItem>)}</AppTextField>}
          </AppBox>
        </AppBox>
        <div className={styles.editorSurface}>
          <div className={styles.lineNumbers} aria-hidden="true">{Array.from({ length: lineCount }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
          <div className={styles.codeViewport}>
            <pre className={styles.codeHighlight} ref={highlightRef} aria-hidden="true">{highlight}{displayValue.endsWith("\n") ? " " : "\n"}</pre>
            <textarea
              ref={textareaRef}
              className={styles.codeInput}
              value={displayValue}
              onChange={(event) => handleChange(event.target.value)}
              onScroll={handleScroll}
              disabled={disabled}
              placeholder={placeholder}
              spellCheck={false}
              aria-label={label ?? "Code editor"}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
            />
          </div>
        </div>
      </AppBox>
      {helperText && <AppFormHelperText error={error}>{helperText}</AppFormHelperText>}
    </AppBox>
  );
};

export default CodeEditorInput;
