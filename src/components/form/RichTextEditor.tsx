import { Color } from "@tiptap/extension-color";
import { FontFamily } from "@tiptap/extension-font-family";
import { Highlight } from "@tiptap/extension-highlight";
import { Image } from "@tiptap/extension-image";
import { Link } from "@tiptap/extension-link";
import { Placeholder } from "@tiptap/extension-placeholder";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { Table } from "@tiptap/extension-table";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableRow } from "@tiptap/extension-table-row";
import { TextAlign } from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { Underline } from "@tiptap/extension-underline";
import { Markdown } from "@tiptap/markdown";
import StarterKit from "@tiptap/starter-kit";
import { html as htmlLanguage } from "@codemirror/lang-html";
import { markdown as markdownLanguage } from "@codemirror/lang-markdown";
import CodeMirror from "@uiw/react-codemirror";
import DOMPurify from "dompurify";
import {
  FontSize,
  MenuButtonAddImage,
  MenuButtonAddTable,
  MenuButtonAlignCenter,
  MenuButtonAlignJustify,
  MenuButtonAlignLeft,
  MenuButtonAlignRight,
  MenuButtonBlockquote,
  MenuButtonBold,
  MenuButtonBulletedList,
  MenuButtonCode,
  MenuButtonHighlightColor,
  MenuButtonItalic,
  MenuButtonOrderedList,
  MenuButtonRedo,
  MenuButtonStrikethrough,
  MenuButtonSubscript,
  MenuButtonSuperscript,
  MenuButtonTextColor,
  MenuButtonUnderline,
  MenuButtonUndo,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectFontFamily,
  MenuSelectFontSize,
  MenuSelectHeading,
  RichTextEditor,
  useRichTextEditorContext,
  type RichTextEditorRef,
} from "mui-tiptap";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
import {
  AppBox,
  AppButton,
  AppFormHelperText,
  AppInputLabel,
} from "../material-ui-component-wrappers";
import { formatCodeSource } from "../form-input/CodeEditorInput";

import styles from "../../styles/FormInput.module.scss";

type RichTextEditorMode = "visual" | "html" | "markdown";

const isHtmlContent = (content: string): boolean =>
  /^\s*(?:<!doctype\s+html|<!--|<[a-z][\w:-]*(?:\s|\/?>))/i.test(content);

// Component for adding images (needs editor context)
const ImageButton: React.FC = () => {
  const editor = useRichTextEditorContext();
  return (
    <MenuButtonAddImage
      onClick={() => {
        const url = window.prompt("Enter image URL:");
        if (url && editor) {
          editor.chain().focus().setImage({ src: url }).run();
        }
      }}
    />
  );
};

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

/**
 * Rich Text Editor Component
 * Comprehensive MUI-based rich text editor with extensive formatting options
 * Features:
 * - Text formatting: Bold, Italic, Underline, Strikethrough, Code, Subscript, Superscript
 * - Headings (H1-H6)
 * - Font family and size selection
 * - Text and highlight colors
 * - Lists (bulleted, numbered)
 * - Text alignment (left, center, right, justify)
 * - Blockquotes
 * - Links
 * - Images
 * - Tables
 * - Undo/Redo
 * - Outputs HTML for storage
 */
const RichTextEditorComponent: React.FC<RichTextEditorProps> = ({
  className,
  value,
  onChange,
  label,
  error = false,
  helperText,
  disabled = false,
  required = false,
  placeholder = "Enter text...",
}) => {
  const editorRef = useRef<RichTextEditorRef>(null);
  const hasSyncedValueRef = useRef(false);
  const lastEmittedValueRef = useRef<string | undefined>();
  const [mode, setMode] = useState<RichTextEditorMode>("visual");
  const [htmlSource, setHtmlSource] = useState(value ?? "");
  const [markdownSource, setMarkdownSource] = useState("");
  const [markdownDirty, setMarkdownDirty] = useState(false);
  const [previewHtml, setPreviewHtml] = useState(value ?? "");
  const [formatting, setFormatting] = useState(false);

  const handleFormatHtml = async (): Promise<void> => {
    if (disabled || formatting) return;
    setFormatting(true);
    try {
      const source = mode === "html" ? htmlSource : (value ?? "");
      if (!source.trim()) return;
      const formatted = await formatCodeSource(source, "html");
      setHtmlSource(formatted);
      setPreviewHtml(formatted);
      if (mode !== "html") {
        setMode("html");
      }
      if (formatted !== value) {
        lastEmittedValueRef.current = formatted;
        onChange(formatted);
      }
    } finally {
      setFormatting(false);
    }
  };

  const emitHtml = useCallback((html: string) => {
    lastEmittedValueRef.current = html;
    onChange(html);
  }, [onChange]);

  const sanitizedPreview = useMemo(
    () => DOMPurify.sanitize(previewHtml, { USE_PROFILES: { html: true } }),
    [previewHtml],
  );

  // Configure all extensions
  const extensions = useMemo(
    () => [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
        link: false, // Exclude from StarterKit since we're adding it separately
        underline: false, // Exclude from StarterKit since we're adding it separately
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "rich-text-link",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TextStyle,
      FontSize,
      Color,
      FontFamily,
      Highlight,
      Subscript,
      Superscript,
      Image,
      Table,
      TableRow,
      TableHeader,
      TableCell,
      Markdown,
      Placeholder.configure({
        placeholder,
      }),
    ],
    [placeholder],
  );

  // Keep HTML as the form value. Plain text/Markdown supplied by a caller is
  // upgraded once so the visual editor always receives equivalent HTML.
  useEffect(() => {
    const editor = editorRef.current?.editor;
    if (!editor || editor.isDestroyed) {
      return;
    }

    const incoming = value ?? "";
    if (hasSyncedValueRef.current && incoming === lastEmittedValueRef.current) {
      return;
    }

    hasSyncedValueRef.current = true;
    const contentType = incoming.trim() && !isHtmlContent(incoming)
      ? "markdown"
      : "html";
    editor.commands.setContent(incoming, {
      emitUpdate: false,
      contentType,
    });

    const html = contentType === "markdown" ? editor.getHTML() : incoming;
    lastEmittedValueRef.current = incoming;
    setHtmlSource(html);
    setMarkdownSource(contentType === "markdown" ? incoming : editor.getMarkdown());
    setMarkdownDirty(false);
    setPreviewHtml(html);

    if (contentType === "markdown" && incoming.trim()) {
      emitHtml(html);
    }
  }, [emitHtml, value]);

  const handleModeChange = (nextMode: RichTextEditorMode) => {
    if (nextMode === mode) return;

    const editor = editorRef.current?.editor;
    if (!editor || editor.isDestroyed) {
      setMode(nextMode);
      return;
    }

    if (mode === "visual") {
      const currentHtml = editor.getHTML();
      setHtmlSource(currentHtml);
      setPreviewHtml(currentHtml);

      if (nextMode === "markdown") {
        setMarkdownSource(editor.getMarkdown());
        setMarkdownDirty(false);
      }
    } else if (mode === "html") {
      editor.commands.setContent(htmlSource, {
        emitUpdate: false,
        contentType: "html",
      });
      const currentHtml = editor.getHTML();
      setPreviewHtml(htmlSource);

      if (nextMode === "markdown") {
        setMarkdownSource(editor.getMarkdown());
        setMarkdownDirty(false);
      } else {
        emitHtml(htmlSource);
      }

      // Preserve the exact HTML draft until Markdown is actually edited.
      if (!htmlSource.trim()) setPreviewHtml("");
      else setPreviewHtml(nextMode === "markdown" ? currentHtml : htmlSource);
    } else {
      const currentHtml = editor.getHTML();
      if (markdownDirty) {
        setHtmlSource(currentHtml);
        setPreviewHtml(currentHtml);
      } else {
        editor.commands.setContent(htmlSource, {
          emitUpdate: false,
          contentType: "html",
        });
        setPreviewHtml(htmlSource);
      }

      if (nextMode === "html") {
        setHtmlSource(markdownDirty ? currentHtml : htmlSource);
      } else {
        emitHtml(markdownDirty ? currentHtml : htmlSource);
      }
    }

    setMode(nextMode);
  };

  const handleSourceChange = (source: string) => {
    if (mode === "html") {
      setHtmlSource(source);
      setPreviewHtml(source);
      // Keep the HTML exactly as authored. Only the preview is sanitized.
      emitHtml(source);
      return;
    }

    setMarkdownSource(source);
    setMarkdownDirty(true);
    const editor = editorRef.current?.editor;
    if (!editor || editor.isDestroyed) return;

    editor.commands.setContent(source, {
      emitUpdate: false,
      contentType: "markdown",
    });
    const html = source.trim() ? editor.getHTML() : "";
    setHtmlSource(html);
    setPreviewHtml(html);
    emitHtml(html);
  };

  return (
    <AppBox className={`${styles["rich-text-editor-wrapper"]} ${styles["outlined-input"]} ${className ?? ""}`.trim()}>
      {label && (
        <AppInputLabel
          shrink
          disableAnimation
          required={required}
          error={error}
          className={`${styles["rich-text-editor-label"]} ${error ? styles["rich-text-editor-label--error"] : ""}`}
        >
          {label}
        </AppInputLabel>
      )}
      <AppBox
        className={`${styles["rich-text-editor"]} ${error ? styles["rich-text-editor--error"] : ""} ${disabled ? styles["rich-text-editor--disabled"] : ""}`}
      >
        <div className={styles["rich-text-editor-modebar"]}>
          <div className={styles["rich-text-editor-modebar__controls"]}>
            <span className={styles["rich-text-editor-modebar__label"]}>EDITING MODE</span>
            <div
              className={styles["rich-text-editor-mode-switch"]}
              role="group"
              aria-label={`${label ?? "Rich text editor"} editing mode`}
            >
              {([
                ["visual", "Visual editor"],
                ["html", "HTML source"],
                ["markdown", "Markdown"],
              ] as const).map(([nextMode, title]) => (
                <button
                  key={nextMode}
                  type="button"
                  className={`${styles["rich-text-editor-mode-switch__button"]} ${mode === nextMode ? styles["rich-text-editor-mode-switch__button--active"] : ""}`}
                  aria-pressed={mode === nextMode}
                  disabled={disabled}
                  onClick={() => handleModeChange(nextMode)}
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <AppButton
              type="button"
              variant="outlined"
              size="small"
              startIcon={<AutoFixHighOutlinedIcon fontSize="small" />}
              disabled={disabled || formatting || !(mode === "html" ? htmlSource : value)?.trim()}
              onClick={() => void handleFormatHtml()}
              className={styles["rich-text-editor-prettier-button"]}
            >
              {formatting ? "Formatting…" : "Prettier"}
            </AppButton>
            <span className={styles["rich-text-editor-modebar__note"]}>
              Saved as HTML · switch modes without losing your text
            </span>
          </div>
        </div>

        <div
          className={styles["rich-text-editor-visual"]}
          hidden={mode !== "visual"}
          aria-hidden={mode !== "visual"}
        >
          <RichTextEditor
            ref={editorRef}
            extensions={extensions}
            content={isHtmlContent(value ?? "") ? value ?? "" : ""}
            onUpdate={({ editor }) => {
              const html = editor.getHTML();
              setHtmlSource(html);
              setPreviewHtml(html);
              emitHtml(html);
            }}
            editable={!disabled}
            className={styles["rich-text-editor-component"]}
            renderControls={(editor) => {
              if (!editor || editor.isDestroyed) {
                return null;
              }

              return (
                <MenuControlsContainer>
                {/* Headings and Font Controls */}
                <MenuSelectHeading />
                <MenuSelectFontFamily
                  options={[
                    // Sans-serif fonts
                    { label: "Arial", value: "Arial" },
                    { label: "Helvetica", value: "Helvetica" },
                    { label: "Verdana", value: "Verdana" },
                    { label: "Trebuchet MS", value: "Trebuchet MS" },
                    { label: "Tahoma", value: "Tahoma" },
                    { label: "Geneva", value: "Geneva" },
                    { label: "Lucida Grande", value: "Lucida Grande" },
                    {
                      label: "Lucida Sans Unicode",
                      value: "Lucida Sans Unicode",
                    },
                    { label: "Century Gothic", value: "Century Gothic" },
                    {
                      label: "Franklin Gothic Medium",
                      value: "Franklin Gothic Medium",
                    },
                    { label: "Gill Sans", value: "Gill Sans" },
                    { label: "Impact", value: "Impact" },
                    { label: "Optima", value: "Optima" },
                    { label: "Segoe UI", value: "Segoe UI" },
                    { label: "Calibri", value: "Calibri" },
                    { label: "Candara", value: "Candara" },
                    { label: "Corbel", value: "Corbel" },
                    { label: "Myriad Pro", value: "Myriad Pro" },
                    { label: "Futura", value: "Futura" },
                    { label: "Roboto", value: "Roboto" },
                    { label: "Open Sans", value: "Open Sans" },
                    { label: "Lato", value: "Lato" },
                    { label: "Montserrat", value: "Montserrat" },
                    { label: "Raleway", value: "Raleway" },
                    { label: "Ubuntu", value: "Ubuntu" },
                    { label: "Source Sans Pro", value: "Source Sans Pro" },
                    { label: "PT Sans", value: "PT Sans" },
                    { label: "Nunito", value: "Nunito" },
                    { label: "Poppins", value: "Poppins" },
                    { label: "Inter", value: "Inter" },
                    // Serif fonts
                    { label: "Times New Roman", value: "Times New Roman" },
                    { label: "Georgia", value: "Georgia" },
                    { label: "Palatino", value: "Palatino" },
                    { label: "Garamond", value: "Garamond" },
                    { label: "Book Antiqua", value: "Book Antiqua" },
                    { label: "Baskerville", value: "Baskerville" },
                    { label: "Bodoni MT", value: "Bodoni MT" },
                    { label: "Cambria", value: "Cambria" },
                    { label: "Constantia", value: "Constantia" },
                    { label: "Didot", value: "Didot" },
                    { label: "Hoefler Text", value: "Hoefler Text" },
                    { label: "Lucida Bright", value: "Lucida Bright" },
                    { label: "Minion Pro", value: "Minion Pro" },
                    { label: "Perpetua", value: "Perpetua" },
                    { label: "Rockwell", value: "Rockwell" },
                    { label: "Times", value: "Times" },
                    { label: "Playfair Display", value: "Playfair Display" },
                    { label: "Merriweather", value: "Merriweather" },
                    { label: "Lora", value: "Lora" },
                    { label: "Crimson Text", value: "Crimson Text" },
                    { label: "PT Serif", value: "PT Serif" },
                    { label: "Libre Baskerville", value: "Libre Baskerville" },
                    // Monospace fonts
                    { label: "Courier New", value: "Courier New" },
                    { label: "Courier", value: "Courier" },
                    { label: "Monaco", value: "Monaco" },
                    { label: "Consolas", value: "Consolas" },
                    { label: "Lucida Console", value: "Lucida Console" },
                    { label: "Menlo", value: "Menlo" },
                    { label: "Monaco", value: "Monaco" },
                    { label: "Source Code Pro", value: "Source Code Pro" },
                    { label: "Roboto Mono", value: "Roboto Mono" },
                    { label: "Fira Code", value: "Fira Code" },
                    { label: "Inconsolata", value: "Inconsolata" },
                    // Decorative/Display fonts
                    { label: "Comic Sans MS", value: "Comic Sans MS" },
                    { label: "Brush Script MT", value: "Brush Script MT" },
                    { label: "Papyrus", value: "Papyrus" },
                    { label: "Chalkduster", value: "Chalkduster" },
                    { label: "Marker Felt", value: "Marker Felt" },
                    { label: "Bradley Hand", value: "Bradley Hand" },
                    { label: "Snell Roundhand", value: "Snell Roundhand" },
                    { label: "Zapfino", value: "Zapfino" },
                    { label: "Dancing Script", value: "Dancing Script" },
                    { label: "Pacifico", value: "Pacifico" },
                    { label: "Lobster", value: "Lobster" },
                    { label: "Bebas Neue", value: "Bebas Neue" },
                    { label: "Oswald", value: "Oswald" },
                    { label: "Anton", value: "Anton" },
                    { label: "Righteous", value: "Righteous" },
                  ]}
                />
                <MenuSelectFontSize />
                <MenuDivider />
  
                {/* Text Formatting */}
                <MenuButtonBold />
                <MenuButtonItalic />
                <MenuButtonUnderline />
                <MenuButtonStrikethrough />
                <MenuButtonCode />
                <MenuButtonSubscript />
                <MenuButtonSuperscript />
                <MenuDivider />
  
                {/* Colors */}
                <MenuButtonTextColor />
                <MenuButtonHighlightColor />
                <MenuDivider />
  
                {/* Lists and Alignment */}
                <MenuButtonBulletedList />
                <MenuButtonOrderedList />
                <MenuButtonBlockquote />
                <MenuButtonAlignLeft />
                <MenuButtonAlignCenter />
                <MenuButtonAlignRight />
                <MenuButtonAlignJustify />
                <MenuDivider />
  
                {/* Media and Tables */}
                <ImageButton />
                <MenuButtonAddTable />
  
                {/* Undo/Redo */}
                <MenuButtonUndo />
                <MenuButtonRedo />
                </MenuControlsContainer>
              );
            }}
          />
        </div>

        {mode !== "visual" && (
          <div className={styles["rich-text-editor-source"]}>
            <div className={styles["rich-text-editor-source__header"]}>
              <div>
                <span className={styles["rich-text-editor-source__eyebrow"]}>
                  {mode === "html" ? "HTML SOURCE" : "MARKDOWN SOURCE"}
                </span>
                <span className={styles["rich-text-editor-source__hint"]}>
                  {mode === "html"
                    ? "Write HTML directly. The preview updates as you type."
                    : "Write Markdown. It converts to HTML as you type."}
                </span>
              </div>
              <span className={styles["rich-text-editor-source__format"]}>FORMATS TO HTML</span>
            </div>

            <div className={styles["rich-text-editor-source__panels"]}>
              <section className={styles["rich-text-editor-source__panel"]}>
                <div className={styles["rich-text-editor-source__panel-title"]}>
                  <span>Source</span>
                  <span>{mode === "html" ? "HTML" : "Markdown"}</span>
                </div>
                <div className={styles["rich-text-editor-code-frame"]}>
                  <CodeMirror
                    value={mode === "html" ? htmlSource : markdownSource}
                    onChange={handleSourceChange}
                    extensions={[
                      mode === "html" ? htmlLanguage() : markdownLanguage(),
                    ]}
                    editable={!disabled}
                    className={styles["rich-text-editor-code"]}
                    aria-label={`${label} ${mode} source`}
                    basicSetup={{
                      lineNumbers: true,
                      foldGutter: true,
                      highlightActiveLine: true,
                      bracketMatching: true,
                      closeBrackets: true,
                    }}
                  />
                </div>
              </section>

              <section className={styles["rich-text-editor-source__panel"]}>
                <div className={styles["rich-text-editor-source__panel-title"]}>
                  <span>Live preview</span>
                  <span className={styles["rich-text-editor-source__safe-label"]}>
                    Safe render
                  </span>
                </div>
                <div className={styles["rich-text-editor-preview"]}>
                  {sanitizedPreview ? (
                    <div dangerouslySetInnerHTML={{ __html: sanitizedPreview }} />
                  ) : (
                    <div className={styles["rich-text-editor-preview__empty"]}>
                      <span aria-hidden="true">✦</span>
                      <span>Your rendered content will appear here</span>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </div>
        )}
      </AppBox>
      {helperText && (
        <AppFormHelperText
          error={error}
          className={styles["rich-text-editor-helper-text"]}
        >
          {helperText}
        </AppFormHelperText>
      )}
    </AppBox>
  );
};

export default RichTextEditorComponent;
