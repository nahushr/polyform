import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import FormatBoldRoundedIcon from "@mui/icons-material/FormatBoldRounded";
import FormatItalicRoundedIcon from "@mui/icons-material/FormatItalicRounded";
import FormatUnderlinedRoundedIcon from "@mui/icons-material/FormatUnderlinedRounded";
import StrikethroughSRoundedIcon from "@mui/icons-material/StrikethroughSRounded";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";
import FormatListNumberedRoundedIcon from "@mui/icons-material/FormatListNumberedRounded";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import UndoRoundedIcon from "@mui/icons-material/UndoRounded";
import RedoRoundedIcon from "@mui/icons-material/RedoRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import FormatColorTextRoundedIcon from "@mui/icons-material/FormatColorTextRounded";
import TitleRoundedIcon from "@mui/icons-material/TitleRounded";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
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

type MarkdownListType = "ul" | "ol" | null;

function closeMarkdownList(listType: MarkdownListType): string {
  return listType ? `</${listType}>` : "";
}

function renderMarkdownLine(
  line: string,
  activeList: MarkdownListType,
): { html: string; listType: MarkdownListType } {
  const heading = /^(#{1,6})\s+/.exec(line);
  if (!line.trim()) return { html: closeMarkdownList(activeList), listType: null };
  if (heading) {
    const closeList = closeMarkdownList(activeList);
    const depth = heading[1]?.length ?? 1;
    const content = inlineMarkdown(line.slice(heading[0].length));
    return { html: `${closeList}<h${depth}>${content}</h${depth}>`, listType: null };
  }

  const bullet = /^\s*[-*+]\s+/.exec(line);
  const numbered = /^\s*\d+\.\s+/.exec(line);
  if (bullet || numbered) {
    const nextType = bullet ? "ul" : "ol";
    const openList = activeList === nextType ? "" : `${closeMarkdownList(activeList)}<${nextType}>`;
    const prefixLength = bullet?.[0].length ?? numbered?.[0].length ?? 0;
    return { html: `${openList}<li>${inlineMarkdown(line.slice(prefixLength))}</li>`, listType: nextType };
  }

  const closeList = closeMarkdownList(activeList);
  const quote = /^>\s?/.exec(line);
  const content = quote ? line.slice(quote[0].length) : line;
  const html = quote
    ? `<blockquote><p>${inlineMarkdown(content)}</p></blockquote>`
    : `<p>${inlineMarkdown(content)}</p>`;
  return { html: `${closeList}${html}`, listType: null };
}

const markdownToHtml = (source: string): string => {
  let listType: MarkdownListType = null;
  const result: string[] = [];
  for (const line of source.split(/\r?\n/)) {
    const rendered = renderMarkdownLine(line, listType);
    result.push(rendered.html);
    listType = rendered.listType;
  }
  return `${result.join("")}${closeMarkdownList(listType)}`;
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

function getEditorRange(editor: HTMLElement): Range | undefined {
  const selection = editor.ownerDocument.getSelection();
  if (!selection?.rangeCount) return undefined;
  const range = selection.getRangeAt(0);
  return editor.contains(range.commonAncestorContainer) ? range : undefined;
}

function placeCaretInside(element: HTMLElement, selection: Selection): void {
  const range = element.ownerDocument.createRange();
  range.selectNodeContents(element);
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);
}

function applyInlineCommand(editor: HTMLElement, tagName: string, style?: string): void {
  const selection = editor.ownerDocument.getSelection();
  if (!selection) return;
  const range = getEditorRange(editor) ?? editor.ownerDocument.createRange();
  if (!getEditorRange(editor)) {
    range.selectNodeContents(editor);
    range.collapse(false);
  }
  const current = range.commonAncestorContainer instanceof Element
    ? range.commonAncestorContainer.closest(tagName)
    : range.commonAncestorContainer.parentElement?.closest(tagName);
  if (current && editor.contains(current)) {
    const parent = current.parentNode;
    if (!parent) return;
    while (current.firstChild) parent.insertBefore(current.firstChild, current);
    current.remove();
    return;
  }
  const wrapper = editor.ownerDocument.createElement(tagName);
  if (style) wrapper.setAttribute("style", style);
  const fragment = range.extractContents();
  wrapper.appendChild(fragment);
  if (!wrapper.hasChildNodes()) wrapper.appendChild(editor.ownerDocument.createElement("br"));
  range.insertNode(wrapper);
  placeCaretInside(wrapper, selection);
}

function applyBlockCommand(editor: HTMLElement, tagName: string): void {
  const range = getEditorRange(editor);
  if (!range) return;
  const container = range.commonAncestorContainer;
  const parent = container instanceof Element ? container : container.parentElement;
  const block = parent?.closest("p,div,h1,h2,h3,h4,h5,h6,blockquote,pre");
  if (block && editor.contains(block)) {
    const replacement = editor.ownerDocument.createElement(tagName);
    while (block.firstChild) replacement.appendChild(block.firstChild);
    if (!replacement.hasChildNodes()) replacement.appendChild(editor.ownerDocument.createElement("br"));
    block.replaceWith(replacement);
    return;
  }
  const replacement = editor.ownerDocument.createElement(tagName);
  replacement.appendChild(range.extractContents());
  if (!replacement.hasChildNodes()) replacement.appendChild(editor.ownerDocument.createElement("br"));
  range.insertNode(replacement);
}

function unwrapList(list: Element, ownerDocument: Document): void {
  const fragment = ownerDocument.createDocumentFragment();
  while (list.firstChild) {
    const paragraph = ownerDocument.createElement("p");
    while (list.firstChild.firstChild) paragraph.appendChild(list.firstChild.firstChild);
    fragment.appendChild(paragraph);
    list.firstChild.remove();
  }
  list.replaceWith(fragment);
}

function replaceListType(list: Element, ownerDocument: Document, tagName: "ul" | "ol"): void {
  const replacement = ownerDocument.createElement(tagName);
  while (list.firstChild) replacement.appendChild(list.firstChild);
  list.replaceWith(replacement);
}

function createListAtRange(editor: HTMLElement, range: Range, tagName: "ul" | "ol"): void {
  const listElement = editor.ownerDocument.createElement(tagName);
  const item = editor.ownerDocument.createElement("li");
  item.appendChild(range.extractContents());
  if (!item.hasChildNodes()) item.appendChild(editor.ownerDocument.createElement("br"));
  listElement.appendChild(item);
  range.insertNode(listElement);
}

function applyListCommand(editor: HTMLElement, tagName: "ul" | "ol"): void {
  const range = getEditorRange(editor);
  if (!range) return;
  const container = range.commonAncestorContainer;
  const parent = container instanceof Element ? container : container.parentElement;
  const list = parent?.closest("ul,ol");
  if (!list || !editor.contains(list)) {
    createListAtRange(editor, range, tagName);
    return;
  }
  if (list.tagName.toLowerCase() === tagName) {
    unwrapList(list, editor.ownerDocument);
    return;
  }
  replaceListType(list, editor.ownerDocument, tagName);
}

const INLINE_COMMAND_TAGS: Readonly<Record<string, string>> = {
  bold: "strong",
  italic: "em",
  underline: "u",
  strikeThrough: "s",
};

function applyLinkCommand(editor: HTMLElement, argument: string): void {
  const range = getEditorRange(editor);
  if (!range) return;
  const anchor = editor.ownerDocument.createElement("a");
  anchor.href = argument;
  anchor.rel = "noopener noreferrer";
  anchor.appendChild(range.extractContents());
  if (!anchor.hasChildNodes()) anchor.textContent = argument;
  range.insertNode(anchor);
}

function applyImageCommand(editor: HTMLElement, argument: string): void {
  const range = getEditorRange(editor);
  if (!range) return;
  const image = editor.ownerDocument.createElement("img");
  image.src = argument;
  image.alt = "";
  range.insertNode(image);
}

function applyRichTextCommand(editor: HTMLElement, command: string, argument?: string): void {
  const inlineTag = INLINE_COMMAND_TAGS[command];
  if (inlineTag) {
    applyInlineCommand(editor, inlineTag);
    return;
  }
  if (command === "foreColor") {
    applyInlineCommand(editor, "span", `color: ${argument ?? "inherit"}`);
    return;
  }
  if (command === "formatBlock") {
    applyBlockCommand(editor, (argument ?? "p").replace(/[<>]/g, ""));
    return;
  }
  if (command === "insertUnorderedList" || command === "insertOrderedList") {
    applyListCommand(editor, command === "insertUnorderedList" ? "ul" : "ol");
    return;
  }
  if (command === "createLink" && argument) {
    applyLinkCommand(editor, argument);
    return;
  }
  if (command === "insertImage" && argument) {
    applyImageCommand(editor, argument);
  }
}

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
  const lastVisualHtmlRef = useRef<string | null>(null);
  const undoStackRef = useRef<string[]>([]);
  const redoStackRef = useRef<string[]>([]);
  const initialHtml = useMemo(() => isHtmlContent(value ?? "") ? value ?? "" : markdownToHtml(value ?? ""), [value]);
  const preview = useMemo(() => sanitizeHtml(htmlSource || initialHtml), [htmlSource, initialHtml]);

  useEffect(() => {
    if (lastEmittedRef.current === value) {
      lastEmittedRef.current = null;
      return;
    }
    const incoming = isHtmlContent(value ?? "") ? value ?? "" : markdownToHtml(value ?? "");
    const safeIncoming = sanitizeHtml(incoming);
    setHtmlSource(incoming);
    setMarkdownSource(isHtmlContent(value ?? "") ? htmlToMarkdown(incoming) : value ?? "");
    if (editorRef.current && editorRef.current.innerHTML !== safeIncoming) {
      editorRef.current.innerHTML = safeIncoming;
    }
    lastVisualHtmlRef.current = safeIncoming;
  }, [value]);

  const emitHtml = useCallback((html: string): void => {
    setHtmlSource(html);
    lastEmittedRef.current = html;
    onChange(html);
  }, [onChange]);

  const handleVisualInput = (recordHistory = true): void => {
    const html = editorRef.current?.innerHTML ?? "";
    const previous = lastVisualHtmlRef.current;
    if (recordHistory && previous != null && previous !== html) {
      undoStackRef.current.push(previous);
      if (undoStackRef.current.length > 100) undoStackRef.current.shift();
      redoStackRef.current = [];
    }
    lastVisualHtmlRef.current = html;
    setMarkdownSource(htmlToMarkdown(html));
    emitHtml(html);
  };

  const runCommand = (command: string, argument?: string): void => {
    if (disabled || !editorRef.current) return;
    const editor = editorRef.current;
    if (command === "undo" || command === "redo") {
      const source = command === "undo" ? undoStackRef.current : redoStackRef.current;
      const target = source.pop();
      if (!target) return;
      const destination = command === "undo" ? redoStackRef.current : undoStackRef.current;
      destination.push(editor.innerHTML);
      editor.innerHTML = target;
      lastVisualHtmlRef.current = target;
      handleVisualInput(false);
      return;
    }
    editor.focus();
    applyRichTextCommand(editor, command, argument);
    handleVisualInput();
  };

  const runToolbarAction = (event: MouseEvent<HTMLButtonElement>, command: string, argument?: string): void => {
    event.preventDefault();
    runCommand(command, argument);
  };

  useEffect(() => {
    if (mode !== "visual" || !editorRef.current) return;
    const safeHtml = sanitizeHtml(htmlSource || initialHtml);
    if (editorRef.current.innerHTML !== safeHtml) {
      editorRef.current.innerHTML = safeHtml;
    }
    lastVisualHtmlRef.current = safeHtml;
  }, [mode, htmlSource, initialHtml]);

  const setModeValue = (nextMode: RichTextEditorMode): void => {
    if (nextMode === mode) return;
    let currentHtml = htmlSource || initialHtml;
    if (mode === "visual" && editorRef.current) {
      currentHtml = editorRef.current.innerHTML;
    } else if (mode === "markdown") {
      currentHtml = markdownToHtml(markdownSource);
    }
    const formattedHtml = formatCodeSource(currentHtml, "html");
    const formattedMd = formatCodeSource(htmlToMarkdown(formattedHtml), "markdown");
    setHtmlSource(formattedHtml);
    setMarkdownSource(formattedMd);
    setMode(nextMode);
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
  const handleFormatHtml = (): void => {
    if (disabled || formatting) return;
    setFormatting(true);
    try {
      const formatted = formatCodeSource(mode === "html" ? htmlSource : initialHtml, "html");
      setHtmlSource(formatted);
      emitHtml(formatted);
      if (mode !== "html") setMode("html");
    } finally { setFormatting(false); }
  };

  const toolbarButton = (title: string, command: string, icon: ReactNode, argument?: string) => (
    <button
      key={title}
      type="button"
      aria-label={title}
      title={title}
      disabled={disabled}
      onMouseDown={(event) => runToolbarAction(event, command, argument)}
      className={styles["rich-text-toolbar-button"]}
    >
      {icon}
    </button>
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
          <AppButton type="button" variant="outlined" size="small" startIcon={<AutoFixHighOutlinedIcon sx={{ fontSize: 16 }} />} disabled={disabled || formatting || !(mode === "html" ? htmlSource : value)?.trim()} onClick={handleFormatHtml} className={styles["rich-text-editor-prettier-button"]}>{formatting ? "Formatting…" : "Format"}</AppButton>
        </div>

        {mode === "visual" && <>
          <div className={styles["rich-text-toolbar"]} role="toolbar" aria-label="Text formatting">
            <div className={styles["rich-text-toolbar-group"]}>
              {toolbarButton("Bold", "bold", <FormatBoldRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Italic", "italic", <FormatItalicRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Underline", "underline", <FormatUnderlinedRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Strikethrough", "strikeThrough", <StrikethroughSRoundedIcon sx={{ fontSize: 18 }} />)}
            </div>
            <span className={styles["rich-text-toolbar-divider"]} aria-hidden="true" />
            <div className={styles["rich-text-toolbar-group"]}>
              {toolbarButton("Heading", "formatBlock", <TitleRoundedIcon sx={{ fontSize: 18 }} />, "h2")}
              {toolbarButton("Bullet list", "insertUnorderedList", <FormatListBulletedRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Numbered list", "insertOrderedList", <FormatListNumberedRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Blockquote", "formatBlock", <FormatQuoteRoundedIcon sx={{ fontSize: 18 }} />, "blockquote")}
            </div>
            <span className={styles["rich-text-toolbar-divider"]} aria-hidden="true" />
            <div className={styles["rich-text-toolbar-group"]}>
              <button type="button" aria-label="Insert link" title="Insert link" className={styles["rich-text-toolbar-button"]} disabled={disabled} onMouseDown={makeLink}>
                <LinkRoundedIcon sx={{ fontSize: 18 }} />
              </button>
              <button type="button" aria-label="Insert image" title="Insert image" className={styles["rich-text-toolbar-button"]} disabled={disabled} onMouseDown={addImage}>
                <ImageOutlinedIcon sx={{ fontSize: 17 }} />
              </button>
              <label className={styles["rich-text-color-control"]} title="Text color" aria-label="Text color">
                <FormatColorTextRoundedIcon sx={{ fontSize: 17 }} />
                <input type="color" defaultValue="#173e2c" disabled={disabled} onChange={(event) => runCommand("foreColor", event.target.value)} />
              </label>
            </div>
            <span className={styles["rich-text-toolbar-divider"]} aria-hidden="true" />
            <div className={styles["rich-text-toolbar-group"]}>
              {toolbarButton("Undo", "undo", <UndoRoundedIcon sx={{ fontSize: 18 }} />)}
              {toolbarButton("Redo", "redo", <RedoRoundedIcon sx={{ fontSize: 18 }} />)}
            </div>
          </div>
          <div
            ref={editorRef}
            className={styles["rich-text-editor-component"]}
            contentEditable={!disabled}
            suppressContentEditableWarning
            data-placeholder={placeholder}
            aria-label={label ?? "Rich text editor"}
            onInput={() => handleVisualInput()}
          />
        </>}

        {mode !== "visual" && <div className={styles["rich-text-editor-source"]}>
          <div className={styles["rich-text-editor-source__panels"]}>
            <section className={styles["rich-text-editor-source__panel"]}>
              <div className={styles["rich-text-editor-source__panel-title"]}><span>Source</span><span>{mode === "html" ? "HTML" : "Markdown"}</span></div>
              {mode === "html" ? <CodeEditorInput value={htmlSource || initialHtml} language="html" showLanguageSelector={false} showToolbar={false} borderless onChange={handleHtmlChange} disabled={disabled} /> : <CodeEditorInput value={markdownSource} language="markdown" showLanguageSelector={false} showToolbar={false} borderless onChange={handleMarkdownChange} disabled={disabled} />}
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
