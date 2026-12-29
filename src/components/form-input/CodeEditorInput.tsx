import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
import { AppBox, AppButton, AppFormHelperText, AppMenuItem, AppTextField } from "../material-ui-component-wrappers";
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
  const voidTags = /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  // Break adjacent block tags onto separate lines while keeping inline phrasing compact.
  const expanded = source
    .replace(/>\s*</g, ">\n<")
    .trim();
  const lines: string[] = [];
  for (const rawLine of expanded.split("\n")) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("</")) depth = Math.max(0, depth - 1);
    lines.push(`${"  ".repeat(depth)}${trimmed}`);
    const openMatch = /^<([a-z][a-z0-9-]*)\b[^>]*>$/i.exec(trimmed);
    const isSelfClosing = trimmed.endsWith("/>") || trimmed.includes("</");
    if (openMatch && !isSelfClosing && !voidTags.test(openMatch[1] ?? "")) {
      depth += 1;
    }
  }
  return lines.join("\n");
};

const formatMarkdown = (source: string): string =>
  source
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const formatBraceCode = (source: string, isCss = false): string => {
  const indentUnit = "  ";
  let out = "";
  let depth = 0;
  let inString: string | null = null;
  let inLineComment = false;
  let inBlockComment = false;
  let parenDepth = 0;
  const trimRight = () => {
    out = out.replace(/[ \t]+$/, "");
  };
  const newline = (d = depth) => {
    trimRight();
    if (out.length > 0 && !out.endsWith("\n")) out += "\n";
    out += indentUnit.repeat(Math.max(0, d));
  };

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i] ?? "";
    const next = source[i + 1] ?? "";

    if (inLineComment) {
      out += ch;
      if (ch === "\n") {
        inLineComment = false;
        out += indentUnit.repeat(Math.max(0, depth));
      }
      continue;
    }
    if (inBlockComment) {
      out += ch;
      if (ch === "*" && next === "/") {
        out += next;
        i += 1;
        inBlockComment = false;
      }
      continue;
    }
    if (inString) {
      out += ch;
      if (ch === "\\") {
        if (i + 1 < source.length) {
          out += source[i + 1];
          i += 1;
        }
      } else if (ch === inString) {
        inString = null;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      out += "//";
      i += 1;
      inLineComment = true;
      continue;
    }
    if (ch === "/" && next === "*") {
      out += "/*";
      i += 1;
      inBlockComment = true;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      out += ch;
      continue;
    }
    if (ch === "(") {
      parenDepth += 1;
      out += ch;
      continue;
    }
    if (ch === ")") {
      parenDepth = Math.max(0, parenDepth - 1);
      out += ch;
      continue;
    }

    if (ch === "{") {
      trimRight();
      if (out.length > 0 && !out.endsWith("\n") && !out.endsWith(" ")) out += " ";
      out += "{";
      depth += 1;
      newline();
      continue;
    }
    if (ch === "}") {
      depth = Math.max(0, depth - 1);
      newline();
      out += "}";
      // Look ahead for next non-whitespace char
      let j = i + 1;
      while (j < source.length && /\s/.test(source[j] ?? "")) j += 1;
      const upcoming = source[j] ?? "";
      if (upcoming && upcoming !== "}" && upcoming !== ";" && upcoming !== "," && upcoming !== ")") {
        newline();
        if (isCss && depth === 0) out = out.replace(/\n$/, "\n\n");
      }
      continue;
    }
    if (ch === ";" && parenDepth === 0) {
      trimRight();
      out += ";";
      let j = i + 1;
      while (j < source.length && /\s/.test(source[j] ?? "")) j += 1;
      const upcoming = source[j] ?? "";
      if (upcoming && upcoming !== "}") newline();
      continue;
    }
    if (ch === "\r") continue;
    if (ch === "\n") {
      if (out.endsWith("\n") || out.trimEnd().endsWith("{") || out.trimEnd().endsWith(";")) continue;
      newline();
      continue;
    }
    if (/\s/.test(ch)) {
      if (out.endsWith(" ") || out.endsWith("\n") || out.length === 0) continue;
      out += " ";
      continue;
    }
    if (isCss && ch === ":" && parenDepth === 0) {
      // Add space after CSS property colon (avoid pseudo-selectors like :root, :hover, ::before)
      const before = out.match(/([a-zA-Z0-9_-]+)$/)?.[1] ?? "";
      if (depth > 0 && before && !out.endsWith(":")) {
        out += ": ";
        while (i + 1 < source.length && (source[i + 1] === " " || source[i + 1] === "\t")) i += 1;
        continue;
      }
    }
    out += ch;
  }

  return out
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const formatSql = (source: string): string => {
  const normalized = source.replace(/\s+/g, " ").trim();
  const clauses = /\b(SELECT|FROM|LEFT\s+OUTER\s+JOIN|RIGHT\s+OUTER\s+JOIN|LEFT\s+JOIN|RIGHT\s+JOIN|INNER\s+JOIN|FULL\s+JOIN|CROSS\s+JOIN|JOIN|WHERE|GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT|OFFSET|UNION\s+ALL|UNION|INSERT\s+INTO|VALUES|UPDATE|SET|DELETE\s+FROM)\b/gi;
  return normalized
    .replace(clauses, (match, _g, offset: number) => (offset === 0 ? match.toUpperCase() : `\n${match.toUpperCase()}`))
    .replace(/\b(AND|OR)\b/gi, "\n  $1")
    .trim();
};

/** Local formatter supporting HTML, XML, JSON, CSS/SCSS, SQL, Markdown, and brace-based languages. */
export const formatCodeSource = (source: string, language: CodeLanguage): string => {
  if (!source.trim()) return source;
  if (language === "json") {
    try { return `${JSON.stringify(JSON.parse(source), null, 2)}\n`; } catch { return source; }
  }
  if (language === "html" || language === "xml") return formatHtml(source);
  if (language === "css" || language === "scss") return formatBraceCode(source, true);
  if (language === "sql") return formatSql(source);
  if (language === "markdown" || language === "yaml" || language === "python") return formatMarkdown(source);
  if (["javascript", "typescript", "java", "cpp", "go", "rust", "php"].includes(language)) {
    return formatBraceCode(source, false);
  }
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
  /** Render the top toolbar (language label, format button, selector). Defaults to true. */
  showToolbar?: boolean;
  /** Remove the outer rounded border when embedded inside another framed panel. */
  borderless?: boolean;
  /** Render the sticky bottom status bar (language, lines, characters). Defaults to !borderless. */
  showFooter?: boolean;
  formatHtmlOnLoad?: boolean;
  formatOnLoad?: boolean;
}

type TokenKind =
  | "keyword"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "tag"
  | "attr"
  | "property"
  | "selector"
  | "function";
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

const tokenizeHtml = (source: string): CodeToken[] => {
  const result: CodeToken[] = [];
  const matcher = /<!--[\s\S]*?-->|<![A-Za-z][^>]*>|<\/?[A-Za-z][\w:-]*|\/>|>|(?<=\s)[A-Za-z_:][\w:.-]*(?=\s*=)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|=/g;
  let lastIndex = 0;
  for (const match of source.matchAll(matcher)) {
    const text = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) result.push({ text: source.slice(lastIndex, index), start: lastIndex });
    let kind: TokenKind | undefined;
    if (text.startsWith("<!--")) kind = "comment";
    else if (text.startsWith("<!")) kind = "keyword";
    else if (/^<\/?[A-Za-z]/.test(text)) {
      const bracketLen = text.startsWith("</") ? 2 : 1;
      result.push({ text: text.slice(0, bracketLen), kind: "operator", start: index });
      result.push({ text: text.slice(bracketLen), kind: "tag", start: index + bracketLen });
      lastIndex = index + text.length;
      continue;
    } else if (text === ">" || text === "/>" || text === "=") kind = "operator";
    else if (/^["']/.test(text)) kind = "string";
    else kind = "attr";
    result.push({ text, kind, start: index });
    lastIndex = index + text.length;
  }
  if (lastIndex < source.length) result.push({ text: source.slice(lastIndex), start: lastIndex });
  return result;
};

const tokenizeCss = (source: string): CodeToken[] => {
  const result: CodeToken[] = [];
  const matcher = /\/\*[\s\S]*?\*\/|@[a-z-]+|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[0-9a-fA-F]{3,8}\b|[a-z-]+(?=\s*:)|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|deg|fr)?\b|[.#][a-zA-Z_-][\w-]*|:[a-z-]+(?=\s*[,{])|\b[a-z-]+(?=\()|[{}();:,]/gi;
  let lastIndex = 0;
  for (const match of source.matchAll(matcher)) {
    const text = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) result.push({ text: source.slice(lastIndex, index), start: lastIndex });
    let kind: TokenKind | undefined;
    if (text.startsWith("/*")) kind = "comment";
    else if (text.startsWith("@")) kind = "keyword";
    else if (/^["']/.test(text)) kind = "string";
    else if (/^#[0-9a-fA-F]{3,8}$/.test(text) || /^\d/.test(text)) kind = "number";
    else if (text.startsWith(".") || text.startsWith("#") || text.startsWith(":")) kind = "selector";
    else if (/^[{}();:,]$/.test(text)) kind = "operator";
    else if (source[index + text.length] === "(") kind = "function";
    else kind = "property";
    result.push({ text, kind, start: index });
    lastIndex = index + text.length;
  }
  if (lastIndex < source.length) result.push({ text: source.slice(lastIndex), start: lastIndex });
  return result;
};

const tokenizeJson = (source: string): CodeToken[] => {
  const result: CodeToken[] = [];
  const matcher = /"(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b|[{}[\],:]/g;
  let lastIndex = 0;
  for (const match of source.matchAll(matcher)) {
    const text = match[0];
    const index = match.index ?? 0;
    if (index > lastIndex) result.push({ text: source.slice(lastIndex, index), start: lastIndex });
    let kind: TokenKind | undefined;
    if (text.startsWith('"')) {
      const rest = source.slice(index + text.length).trimStart();
      kind = rest.startsWith(":") ? "property" : "string";
    } else if (/^(?:true|false|null)$/.test(text)) kind = "keyword";
    else if (/^-?\d/.test(text)) kind = "number";
    else kind = "operator";
    result.push({ text, kind, start: index });
    lastIndex = index + text.length;
  }
  if (lastIndex < source.length) result.push({ text: source.slice(lastIndex), start: lastIndex });
  return result;
};

const tokenize = (source: string, language: CodeLanguage): CodeToken[] => {
  if (!source) return [{ text: "", start: 0 }];
  if (language === "html" || language === "xml") return tokenizeHtml(source);
  if (language === "css" || language === "scss") return tokenizeCss(source);
  if (language === "json") return tokenizeJson(source);
  const commentPattern = language === "python" || language === "yaml"
    ? String.raw`#[^\n]*`
    : String.raw`(?:\/\/|--)[^\n]*|\/\*[\s\S]*?\*\/`;
  const matcher = new RegExp(String.raw`${commentPattern}|(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60(?:\\.|[^\x60\\])*\x60)|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*(?=\()|\b[A-Za-z_$][\w$]*\b|===|!==|=>|==|!=|<=|>=|&&|\|\||[+*/%=<>!&|^-]`, "g");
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
    else if (source[index + text.length] === "(") kind = "function";
    else if (/^(?:===|!==|=>|==|!=|<=|>=|&&|\|\||[+*/%=<>!&|^-])$/.test(text)) kind = "operator";
    result.push({ text, kind, start: index });
    lastIndex = index + text.length;
  }
  if (lastIndex < source.length) result.push({ text: source.slice(lastIndex), start: lastIndex });
  return result;
};

const CodeEditorInput = ({
  value = "", className, maxHeight = "26rem", onChange, label, required = false, disabled = false,
  error = false, helperText, language: initialLanguage = "typescript", placeholder,
  showLanguageSelector = true, showToolbar = true, borderless = false, showFooter, formatHtmlOnLoad = false, formatOnLoad = false,
}: CodeEditorInputProps): JSX.Element => {
  const [language, setLanguage] = useState<CodeLanguage>(initialLanguage);
  const activeLanguage = showLanguageSelector ? language : initialLanguage;
  const [displayValue, setDisplayValue] = useState(value);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const lastEditorValueRef = useRef<string | null>(null);
  const canFormat = activeLanguage !== "plain-text";
  const renderFooter = showFooter ?? !borderless;
  const editorFrameStyle: CSSProperties & { "--polyform-code-editor-max-height"?: string } = maxHeight ? { "--polyform-code-editor-max-height": maxHeight } : {};
  const tokens = useMemo(() => tokenize(displayValue, activeLanguage), [displayValue, activeLanguage]);
  const lineCount = displayValue.split("\n").length;
  const charCount = displayValue.length;
  const languageLabel = CODE_LANGUAGES.find((item) => item.value === activeLanguage)?.label ?? "Code";

  useEffect(() => setLanguage(initialLanguage), [initialLanguage]);
  useEffect(() => {
    if (lastEditorValueRef.current === value) {
      lastEditorValueRef.current = null;
      setDisplayValue(value);
      return;
    }
    const shouldFormat = formatOnLoad || (formatHtmlOnLoad && activeLanguage === "html");
    setDisplayValue(value);
    if (shouldFormat && (activeLanguage === "html" || activeLanguage === "xml" || activeLanguage === "json")) {
      const formatted = formatCodeSource(value, activeLanguage);
      setDisplayValue(formatted);
      if (formatted !== value) {
        lastEditorValueRef.current = formatted;
        onChange(formatted);
      }
    }
  }, [activeLanguage, formatHtmlOnLoad, formatOnLoad, onChange, value]);

  const handleChange = (next: string): void => {
    lastEditorValueRef.current = next;
    setDisplayValue(next);
    onChange(next);
  };
  const handleScroll = (): void => {
    if (!textareaRef.current) return;
    if (highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };
  const handleFormat = (): void => {
    const formatted = formatCodeSource(displayValue, activeLanguage);
    if (formatted !== displayValue) handleChange(formatted);
  };
  const highlight: ReactNode = tokens.map((token) => token.kind
    ? <span className={styles[`token${token.kind[0]?.toUpperCase()}${token.kind.slice(1)}`]} key={`${token.start}:${token.kind}`}>{token.text}</span>
    : <span key={`${token.start}:plain`}>{token.text}</span>);

  return (
    <AppBox className={[styles.root, className].filter(Boolean).join(" ")}>
      {label && <AppBox component="label" className={styles.label}>{label}{required && <span className={styles.requiredAsterisk}> *</span>}</AppBox>}
      <AppBox
        className={`${styles.editorFrame} ${error ? styles.editorError : ""} ${disabled ? styles.editorDisabled : ""}`}
        style={{
          ...editorFrameStyle,
          ...(borderless ? { border: "none", borderRadius: 0, boxShadow: "none" } : {}),
        }}
      >
        {showToolbar && (
          <AppBox className={styles.toolbar}>
            <span className={styles.toolbarEyebrow}>{languageLabel}</span>
            <AppBox className={styles.toolbarActions}>
              {canFormat && (
                <AppButton
                  type="button"
                  variant="outlined"
                  size="small"
                  startIcon={<AutoFixHighOutlinedIcon sx={{ fontSize: 16 }} />}
                  className={styles.formatButton}
                  disabled={disabled || !displayValue.trim()}
                  onClick={handleFormat}
                >
                  Format
                </AppButton>
              )}
              {showLanguageSelector && <AppTextField
                select size="small" fullWidth={false} value={language} disabled={disabled}
                inputProps={{ "aria-label": "Language" }}
                onChange={(event) => setLanguage(event.target.value as CodeLanguage)}
                className={styles.languageSelect}
              >{CODE_LANGUAGES.map((item) => <AppMenuItem key={item.value} value={item.value}>{item.label}</AppMenuItem>)}</AppTextField>}
            </AppBox>
          </AppBox>
        )}
        <div className={styles.editorSurface}>
          <div className={styles.lineNumbers} ref={lineNumbersRef} aria-hidden="true">{Array.from({ length: lineCount }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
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
        {renderFooter && (
          <div className={styles.footer}>
            <span className={styles.footerMeta}>
              <strong>{languageLabel}</strong>
              <span>{lineCount} {lineCount === 1 ? "line" : "lines"}</span>
              <span>{charCount} {charCount === 1 ? "char" : "chars"}</span>
            </span>
            <span className={styles.footerEncoding}>UTF-8</span>
          </div>
        )}
      </AppBox>
      {helperText && <AppFormHelperText error={error}>{helperText}</AppFormHelperText>}
    </AppBox>
  );
};

export default CodeEditorInput;
