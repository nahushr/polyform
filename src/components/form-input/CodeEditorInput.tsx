import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
import { AppBox, AppButton, AppFormHelperText, AppMenuItem, AppTextField, PolyFormText } from "../material-ui-component-wrappers";
import styles from "./CodeEditorInput.module.scss";

import { CODE_LANGUAGES, formatCodeSource, tokenizeSource, type CodeLanguage } from "./CodeEditorSyntax";

export { CODE_LANGUAGES, formatCodeSource } from "./CodeEditorSyntax";
export type { CodeLanguage } from "./CodeEditorSyntax";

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
  showToolbar?: boolean;
  borderless?: boolean;
  showFooter?: boolean;
  formatHtmlOnLoad?: boolean;
  formatOnLoad?: boolean;
}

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
  const tokens = useMemo(() => tokenizeSource(displayValue, activeLanguage), [displayValue, activeLanguage]);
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
    if (textareaRef.current) {
      textareaRef.current.scrollLeft = 0;
      textareaRef.current.scrollTop = 0;
    }
    if (highlightRef.current) {
      highlightRef.current.scrollLeft = 0;
      highlightRef.current.scrollTop = 0;
    }
    if (lineNumbersRef.current) lineNumbersRef.current.scrollTop = 0;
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
      {label && <PolyFormText component="label" variant="fieldLabel" className={styles.label} required={required}>{label}</PolyFormText>}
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
