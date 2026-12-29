import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { AppBox, AppButton, AppFormHelperText, AppInputLabel } from "../material-ui-component-wrappers";
import CodeEditorInput, { formatCodeSource } from "../form-input/CodeEditorInput";
import { sanitizeHtml } from "../../utils/sanitizeHtml";
import styles from "../../styles/FormInput.module.scss";

type RichTextEditorMode = "visual" | "html" | "markdown";
export interface RichTextEditorProps {
  className?: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
}

const isHtmlContent = (content: string): boolean => /^\s*(?:<!doctype\s+html|<!--|<[a-z][\w:-]*(?:\s|\/?>))/i.test(content);
const escapeHtml = (value: string): string => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const markdownToHtml = (source: string): string => {
  const lines = source.split(/\r?\n/);
  const result: string[] = [];
  let listType: "ul" | "ol" | null = null;
  const closeList = (): void => { if (listType) result.push(`</${listType}>`); listType = null; };
  for (const line of lines) {
    const heading = /^(#{1,6})\s+/.exec(line);
    const bullet = /^\s*[-*+]\s+/.exec(line);
    const numbered = /^\s*\d+\.\s+/.exec(line);
    if (!line.trim()) { closeList(); continue; }
    if (heading) { closeList(); const depth = heading[1]?.length ?? 1; result.push(`<h${depth}>${inlineMarkdown(line.slice(heading[0].length))}</h${depth}>`); continue; }
    if (bullet || numbered) {
      const nextType = bullet ? "ul" : "ol";
      if (listType !== nextType) { closeList(); result.push(`<${nextType}>`); listType = nextType; }
      const prefixLength = bullet?.[0].length ?? numbered?.[0].length ?? 0;
      result.push(`<li>${inlineMarkdown(line.slice(prefixLength))}</li>`);
      continue;
    }
    closeList();
    if (/^>\s?/.test(line)) result.push(`<blockquote><p>${inlineMarkdown(line.replace(/^>\s?/, ""))}</p></blockquote>`);
    else result.push(`<p>${inlineMarkdown(line)}</p>`);
  }
  closeList();
  return result.join("");
};

function linkMarkdown(source: string): string {
  let result = "";
  let cursor = 0;
  while (cursor < source.length) {
    const labelStart = source.indexOf("[", cursor);
    if (labelStart < 0) return result + source.slice(cursor);
    const linkStart = source.indexOf("](", labelStart + 1);
    const linkEnd = linkStart < 0 ? -1 : source.indexOf(")", linkStart + 2);
    if (linkStart < 0 || linkEnd < 0) {
      result += source.slice(cursor, labelStart + 1);
      cursor = labelStart + 1;
      continue;
    }
    const label = source.slice(labelStart + 1, linkStart);
    const url = source.slice(linkStart + 2, linkEnd);
    const validUrl = (url.startsWith("https://") || url.startsWith("http://")) && !/\s/.test(url);
    if (!label || !validUrl) {
      result += source.slice(cursor, labelStart + 1);
      cursor = labelStart + 1;
      continue;
    }
    result += source.slice(cursor, labelStart);
    result += `<a href="${url}">${label}</a>`;
    cursor = linkEnd + 1;
  }
  return result;
}

const inlineMarkdown = (value: string): string => linkMarkdown(escapeHtml(value)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/__([^_]+)__/g, "<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g, "<em>$1</em>")
  .replace(/_([^_]+)_/g, "<em>$1</em>"));

const htmlToMarkdown = (html: string): string => {
  if (typeof DOMParser === "undefined") return html.trim();
  const doc = new DOMParser().parseFromString(html, "text/html");
  const block = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (!(node instanceof Element)) return Array.from(node.childNodes).map(block).join("");
    const content = Array.from(node.childNodes).map(block).join("");
    const tag = node.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag)) return `${"#".repeat(Number(tag[1]))} ${content}\n\n`;
    if (tag === "p" || tag === "div") return `${content}\n\n`;
    if (tag === "strong" || tag === "b") return `**${content}**`;
    if (tag === "em" || tag === "i") return `*${content}*`;
    if (tag === "code") return `\`${content}\``;
    if (tag === "li") return `- ${content}\n`;
    if (tag === "br") return "\n";
    if (tag === "a") return `[${content}](${node.getAttribute("href") ?? ""})`;
    return content;
  };
  return Array.from(doc.body.childNodes).map(block).join("").trim();
};

const RichTextEditorComponent = ({
  className,
  value,
  onChange,
  label,
  error = false,
  helperText,
  disabled = false,
  required = false,
  placeholder = "Enter text...",
}: RichTextEditorProps): JSX.Element => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<RichTextEditorMode>("visual");
  const [htmlSource, setHtmlSource] = useState("");
  const [markdownSource, setMarkdownSource] = useState("");
  const [formatting, setFormatting] = useState(false);
  const lastEmittedRef = useRef<string | null>(null);
  const initialHtml = useMemo(() => isHtmlContent(value ?? "") ? value ?? "" : markdownToHtml(value ?? ""), [value]);
  const preview = useMemo(() => sanitizeHtml(htmlSource || initialHtml), [htmlSource, initialHtml]);

  useEffect(() => {
    if (lastEmittedRef.current === value) {
      lastEmittedRef.current = null;
      return;
    }
    const incoming = isHtmlContent(value ?? "") ? value ?? "" : markdownToHtml(value ?? "");
    setHtmlSource(incoming);
    setMarkdownSource(isHtmlContent(value ?? "") ? htmlToMarkdown(incoming) : value ?? "");
    if (editorRef.current && editorRef.current.innerHTML !== sanitizeHtml(incoming)) {
      editorRef.current.innerHTML = sanitizeHtml(incoming);
    }
  }, [value]);

  const emitHtml = useCallback((html: string): void => {
    setHtmlSource(html);
    lastEmittedRef.current = html;
    onChange(html);
  }, [onChange]);

  const handleVisualInput = (): void => {
    const html = editorRef.current?.innerHTML ?? "";
    setMarkdownSource(htmlToMarkdown(html));
    emitHtml(html);
  };

  const runCommand = (command: string, argument?: string): void => {
    if (disabled || !editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, argument);
    handleVisualInput();
  };

  const runToolbarAction = (event: MouseEvent<HTMLButtonElement>, command: string, argument?: string): void => {
    event.preventDefault();
    runCommand(command, argument);
  };

  const setModeValue = (nextMode: RichTextEditorMode): void => {
    if (nextMode === mode) return;
    const currentHtml = editorRef.current?.innerHTML ?? htmlSource ?? initialHtml;
    setHtmlSource(currentHtml);
    setMarkdownSource(htmlToMarkdown(currentHtml));
    setMode(nextMode);
    if (nextMode === "visual" && editorRef.current) editorRef.current.innerHTML = sanitizeHtml(currentHtml);
  };

  const handleHtmlChange = (source: string): void => {
    setHtmlSource(source);
    emitHtml(source);
  };
  const handleMarkdownChange = (source: string): void => {
    setMarkdownSource(source);
    const html = markdownToHtml(source);
    setHtmlSource(html);
    emitHtml(html);
  };
  const handleFormatHtml = async (): Promise<void> => {
    if (disabled || formatting) return;
    setFormatting(true);
    try {
      const formatted = await formatCodeSource(mode === "html" ? htmlSource : initialHtml, "html");
      setHtmlSource(formatted);
      emitHtml(formatted);
      if (mode !== "html") setMode("html");
    } finally { setFormatting(false); }
  };

  const toolbarButton = (title: string, command: string, argument?: string) => (
    <AppButton key={title} type="button" size="small" variant="text" aria-label={title} title={title} disabled={disabled} onMouseDown={(event) => runToolbarAction(event, command, argument)} className={styles["rich-text-toolbar-button"]}>{title}</AppButton>
  );
  const makeLink = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    const url = window.prompt("Enter a link URL");
    if (url && /^https?:\/\//i.test(url)) runCommand("createLink", url);
  };
  const addImage = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    const url = window.prompt("Enter an image URL");
    if (url && /^https?:\/\//i.test(url)) runCommand("insertImage", url);
  };

  return (
    <AppBox className={`${styles["rich-text-editor-wrapper"]} ${styles["outlined-input"]} ${className ?? ""}`.trim()}>
      {label && <AppInputLabel shrink disableAnimation required={required} error={error} className={`${styles["rich-text-editor-label"]} ${error ? styles["rich-text-editor-label--error"] : ""}`}>{label}</AppInputLabel>}
      <AppBox className={`${styles["rich-text-editor"]} ${error ? styles["rich-text-editor--error"] : ""} ${disabled ? styles["rich-text-editor--disabled"] : ""}`}>
        <div className={styles["rich-text-editor-modebar"]}>
          <div className={styles["rich-text-editor-modebar__controls"]}>
            <span className={styles["rich-text-editor-modebar__label"]}>EDITING MODE</span>
            <fieldset className={styles["rich-text-editor-mode-switch"]} aria-label={`${label ?? "Rich text editor"} editing mode`}>
              <legend className={styles["rich-text-editor-mode-switch__legend"]}>Editing mode</legend>
              {([["visual", "Visual editor"], ["html", "HTML source"], ["markdown", "Markdown"]] as const).map(([nextMode, title]) => (
                <button key={nextMode} type="button" className={`${styles["rich-text-editor-mode-switch__button"]} ${mode === nextMode ? styles["rich-text-editor-mode-switch__button--active"] : ""}`} aria-pressed={mode === nextMode} disabled={disabled} onClick={() => setModeValue(nextMode)}>{title}</button>
              ))}
            </fieldset>
          </div>
          <AppButton type="button" variant="outlined" size="small" disabled={disabled || formatting || !(mode === "html" ? htmlSource : value)?.trim()} onClick={() => void handleFormatHtml()} className={styles["rich-text-editor-prettier-button"]}>{formatting ? "Formatting…" : "Format HTML"}</AppButton>
        </div>

        {mode === "visual" && <>
          <div className={styles["rich-text-toolbar"]} role="toolbar" aria-label="Text formatting">
            {toolbarButton("Bold", "bold")}{toolbarButton("Italic", "italic")}{toolbarButton("Underline", "underline")}{toolbarButton("Strike", "strikeThrough")}
            {toolbarButton("H2", "formatBlock", "h2")}{toolbarButton("• List", "insertUnorderedList")}{toolbarButton("1. List", "insertOrderedList")}{toolbarButton("Quote", "formatBlock", "blockquote")}
            {toolbarButton("Undo", "undo")}{toolbarButton("Redo", "redo")}
            <button type="button" className={styles["rich-text-toolbar-button"]} disabled={disabled} onMouseDown={makeLink}>Link</button>
            <button type="button" className={styles["rich-text-toolbar-button"]} disabled={disabled} onMouseDown={addImage}>Image</button>
            <label className={styles["rich-text-color-control"]}>Text color<input type="color" disabled={disabled} onChange={(event) => runCommand("foreColor", event.target.value)} /></label>
          </div>
          <div
            ref={editorRef}
            className={styles["rich-text-editor-component"]}
            contentEditable={!disabled}
            suppressContentEditableWarning
            data-placeholder={placeholder}
            aria-label={label ?? "Rich text editor"}
            onInput={handleVisualInput}
          />
        </>}

        {mode !== "visual" && <div className={styles["rich-text-editor-source"]}>
          <div className={styles["rich-text-editor-source__header"]}>
            <div><span className={styles["rich-text-editor-source__eyebrow"]}>{mode === "html" ? "HTML SOURCE" : "MARKDOWN SOURCE"}</span><span className={styles["rich-text-editor-source__hint"]}>{mode === "html" ? "Write HTML directly. The preview updates as you type." : "Write Markdown. It converts to HTML as you type."}</span></div>
            <span className={styles["rich-text-editor-source__format"]}>FORMATS TO HTML</span>
          </div>
          <div className={styles["rich-text-editor-source__panels"]}>
            <section className={styles["rich-text-editor-source__panel"]}>
              <div className={styles["rich-text-editor-source__panel-title"]}><span>Source</span><span>{mode === "html" ? "HTML" : "Markdown"}</span></div>
              {mode === "html" ? <CodeEditorInput value={htmlSource || initialHtml} language="html" showLanguageSelector={false} onChange={handleHtmlChange} disabled={disabled} /> : <CodeEditorInput value={markdownSource} language="markdown" showLanguageSelector={false} onChange={handleMarkdownChange} disabled={disabled} />}
            </section>
            <section className={styles["rich-text-editor-source__panel"]}>
              <div className={styles["rich-text-editor-source__panel-title"]}><span>Live preview</span><span className={styles["rich-text-editor-source__safe-label"]}>Safe render</span></div>
              <div className={styles["rich-text-editor-preview"]}>{preview ? <div dangerouslySetInnerHTML={{ __html: preview }} /> : <div className={styles["rich-text-editor-preview__empty"]}><span aria-hidden="true">✦</span><span>Your rendered content will appear here</span></div>}</div>
            </section>
          </div>
        </div>}
      </AppBox>
      {helperText && <AppFormHelperText error={error} className={styles["rich-text-editor-helper-text"]}>{helperText}</AppFormHelperText>}
    </AppBox>
  );
};

export default RichTextEditorComponent;
