import { Component, useCallback, useEffect, useState, type CSSProperties, type ComponentType, type ErrorInfo, type ReactNode } from "react";
import CodeEditorInput from "../form-input/CodeEditorInput";
import PolyFormPressable from "../buttons/PolyFormPressable";
import PolyFormText from "../fonts/PolyFormText";
import {
  compilePolyFormComponent,
  type PolyFormShowcaseCompiler,
  type PolyFormShowcaseModuleResolver,
} from "./compilePolyFormComponent";
import styles from "./PolyFormComponentCard.module.scss";

export type PolyFormComponentCardMode = "preview" | "code";
export type PolyFormPreviewViewport = "desktop" | "tablet" | "mobile";

export interface PolyFormComponentCardStyleSlots {
  root?: CSSProperties;
  header?: CSSProperties;
  title?: CSSProperties;
  subtitle?: CSSProperties;
  body?: CSSProperties;
  toolbar?: CSSProperties;
  preview?: CSSProperties;
  viewport?: CSSProperties;
  editor?: CSSProperties;
}

export interface PolyFormComponentCardClassSlots {
  root?: string;
  header?: string;
  title?: string;
  subtitle?: string;
  body?: string;
  toolbar?: string;
  preview?: string;
  viewport?: string;
  editor?: string;
}

export interface PolyFormComponentCardProps {
  id?: string;
  /** Card heading. */
  title: string;
  /** Supporting text shown below the heading. */
  subtitle: string;
  /** Complete React component source. The default preview compiles and renders this source. */
  code: string;
  /** Optional existing component preview; code can still be edited and run. */
  preview?: ReactNode | (() => ReactNode);
  /** Resolve imports used by the supplied source. React and PolyForm imports are built in. */
  resolveModule?: PolyFormShowcaseModuleResolver;
  /** Optional custom compiler for a host application's modules or runtime. */
  compiler?: PolyFormShowcaseCompiler;
  initialMode?: PolyFormComponentCardMode;
  initialViewport?: PolyFormPreviewViewport;
  showHeader?: boolean;
  showHeading?: boolean;
  showModeTabs?: boolean;
  showDeviceTabs?: boolean;
  className?: string;
  style?: CSSProperties;
  classes?: PolyFormComponentCardClassSlots;
  styles?: PolyFormComponentCardStyleSlots;
}

function PreviewFactory({ render }: Readonly<{ render: () => ReactNode }>): ReactNode {
  return <>{render()}</>;
}

class PreviewErrorBoundary extends Component<
  Readonly<{ children: ReactNode }>,
  Readonly<{ error: Error | null }>
> {
  state: Readonly<{ error: Error | null }> = { error: null };

  static getDerivedStateFromError(error: Error): Readonly<{ error: Error }> {
    return { error };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
    // Keep the preview failure inside this card so the rest of the showcase remains usable.
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <div className={styles.previewError} role="alert">
          <PolyFormText variant="fieldLabel">Preview could not render</PolyFormText>
          <PolyFormText variant="secondary">{this.state.error.message}</PolyFormText>
        </div>
      );
    }
    return this.props.children;
  }
}

function getSlotClass(
  slot: keyof PolyFormComponentCardClassSlots,
  classes: PolyFormComponentCardClassSlots | undefined,
): string {
  return [styles[slot], classes?.[slot]].filter(Boolean).join(" ");
}

const viewportClasses: Record<PolyFormPreviewViewport, string> = {
  desktop: styles.viewportDesktop,
  tablet: styles.viewportTablet,
  mobile: styles.viewportMobile,
};

export function PolyFormComponentCard({
  title,
  subtitle,
  code,
  preview,
  resolveModule,
  compiler,
  initialMode = "preview",
  initialViewport = "desktop",
  showHeader = true,
  showHeading = true,
  showModeTabs = true,
  showDeviceTabs = true,
  className,
  style,
  classes,
  styles: slotStyles,
  id,
}: Readonly<PolyFormComponentCardProps>): JSX.Element {
  const [mode, setMode] = useState<PolyFormComponentCardMode>(initialMode);
  const [viewport, setViewport] = useState<PolyFormPreviewViewport>(initialViewport);
  const [editorCode, setEditorCode] = useState(code);
  const [compiledComponent, setCompiledComponent] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const compileSource = useCallback(async (source: string): Promise<ComponentType | null> => {
    return compiler ? compiler(source) : compilePolyFormComponent(source, resolveModule);
  }, [compiler, resolveModule]);
  const hasPreview = preview != null;

  const runSource = useCallback(async (source: string): Promise<void> => {
    setRunning(true);
    setError(null);
    try {
      const component = await compileSource(source);
      if (!component) throw new Error("The code must export a React component.");
      setCompiledComponent(() => component);
      setMode("preview");
    } catch (compileError) {
      setError(compileError instanceof Error ? compileError.message : "Could not render this component.");
    } finally {
      setRunning(false);
    }
  }, [compileSource]);

  const copySource = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(editorCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    setEditorCode(code);
    setCompiledComponent(null);
    setError(null);
    if (!hasPreview && code.trim()) void runSource(code);
  }, [code, hasPreview, runSource]);

  const rootClassName = [getSlotClass("root", classes), className].filter(Boolean).join(" ");
  const renderPreview = (): ReactNode => {
    if (compiledComponent) {
      const RenderedComponent = compiledComponent;
      return (
        <PreviewErrorBoundary key={editorCode}>
          <RenderedComponent />
        </PreviewErrorBoundary>
      );
    }
    const previewContent = typeof preview === "function" ? <PreviewFactory render={preview} /> : preview;
    return previewContent ?? (
      <div className={styles.emptyPreview}>
        <PolyFormText variant="secondary">Run the component source to see its preview.</PolyFormText>
      </div>
    );
  };

  return (
    <section id={id} className={rootClassName} style={{ ...slotStyles?.root, ...style }}>
      {showHeader && (
        <header className={getSlotClass("header", classes)} style={slotStyles?.header}>
          {showHeading && (
            <div className={styles.headingCopy}>
              <PolyFormText variant="subheader" className={getSlotClass("title", classes)} style={slotStyles?.title}>
                {title}
              </PolyFormText>
              <PolyFormText variant="secondary" className={getSlotClass("subtitle", classes)} style={slotStyles?.subtitle}>
                {subtitle}
              </PolyFormText>
            </div>
          )}
          {(showModeTabs || showDeviceTabs) && (
            <div className={styles.headerControls}>
              {showModeTabs && (
                <div className={styles.modeTabs} role="tablist" aria-label={`${title} view`}>
                  <PolyFormPressable
                    className={`${styles.modeTab} ${mode === "preview" ? styles.modeTabActive : ""}`}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: mode === "preview" }}
                    onPress={() => setMode("preview")}
                  >
                    Preview
                  </PolyFormPressable>
                  <PolyFormPressable
                    className={`${styles.modeTab} ${mode === "code" ? styles.modeTabActive : ""}`}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: mode === "code" }}
                    onPress={() => setMode("code")}
                  >
                    React Code
                  </PolyFormPressable>
                </div>
              )}
              {showDeviceTabs && (
                <div className={getSlotClass("toolbar", classes)} style={slotStyles?.toolbar} role="tablist" aria-label="Preview device size">
                  {(["desktop", "tablet", "mobile"] as const).map((device) => (
                    <PolyFormPressable
                      key={device}
                      className={`${styles.deviceTab} ${viewport === device ? styles.deviceTabActive : ""}`}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: viewport === device }}
                      onPress={() => setViewport(device)}
                    >
                      {device === "mobile" ? "Mobile" : device[0]?.toUpperCase() + device.slice(1)}
                    </PolyFormPressable>
                  ))}
                </div>
              )}
            </div>
          )}
        </header>
      )}

      <div className={getSlotClass("body", classes)} style={slotStyles?.body}>
        {mode === "preview" ? (
          <div className={getSlotClass("preview", classes)} style={slotStyles?.preview}>
            <div
              className={`${getSlotClass("viewport", classes)} ${viewportClasses[viewport]}`}
              style={slotStyles?.viewport}
              data-viewport={viewport}
            >
              <div className={styles.previewCanvas}>
                <PreviewErrorBoundary>{renderPreview()}</PreviewErrorBoundary>
              </div>
            </div>
            {error && <PolyFormText className={styles.error} variant="secondary" color="error">{error}</PolyFormText>}
          </div>
        ) : (
          <div className={getSlotClass("editor", classes)} style={slotStyles?.editor}>
            <div className={styles.editorActions}>
              <PolyFormPressable className={styles.actionButton} onPress={() => void copySource()}>
                {copied ? "Copied" : "Copy code"}
              </PolyFormPressable>
              {editorCode !== code && (
                <PolyFormPressable className={styles.actionButton} onPress={() => {
                  setEditorCode(code);
                  setError(null);
                  setCompiledComponent(null);
                  if (!hasPreview && code.trim()) void runSource(code);
                }}>
                  Reset
                </PolyFormPressable>
              )}
              <PolyFormPressable className={styles.actionButton} disabled={running} onPress={() => void runSource(editorCode)}>
                {running ? "Running…" : "Run in Preview"}
              </PolyFormPressable>
            </div>
            <CodeEditorInput
              value={editorCode}
              onChange={(nextCode) => { setEditorCode(nextCode); setError(null); }}
              language="typescript"
              showLanguageSelector={false}
              showToolbar
              maxHeight="680px"
            />
            {error && <PolyFormText className={styles.error} variant="secondary" color="error">{error}</PolyFormText>}
          </div>
        )}
      </div>
    </section>
  );
}

export default PolyFormComponentCard;
