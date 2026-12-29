import { useState } from "react";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import UnfoldLessOutlinedIcon from "@mui/icons-material/UnfoldLessOutlined";
import UnfoldMoreOutlinedIcon from "@mui/icons-material/UnfoldMoreOutlined";
import { AppButton } from "../material-ui-component-wrappers";
import styles from "./TableAsJson.module.scss";

export interface TableAsJsonProps {
  data: unknown;
  title?: string | null;
  subtitle?: string | null;
  labels?: Partial<TableAsJsonLabels>;
  showCopyButton?: boolean;
  card?: boolean;
  showHeader?: boolean;
  defaultExpandRoot?: boolean;
  className?: string;
}

/** Complete caller-owned copy and type labels for the expandable JSON tree. */
export interface TableAsJsonLabels {
  arrayType: string;
  objectType: string;
  emptyEntries: string;
  nullValue: string;
  undefinedValue: string;
  booleanType: string;
  numberType: string;
  nullType: string;
  undefinedType: string;
  stringType: string;
  rootLabel: string;
  subtitle: string;
  expandAll: string;
  collapseAll: string;
  copyJson: string;
  copied: string;
  rawJson: string;
  treeView: string;
  expandAllAriaLabel: string;
  collapseAllAriaLabel: string;
}

export const DEFAULT_TABLE_AS_JSON_LABELS: TableAsJsonLabels = {
  arrayType: "Array",
  objectType: "Object",
  emptyEntries: "No entries",
  nullValue: "null",
  undefinedValue: "undefined",
  booleanType: "boolean",
  numberType: "number",
  nullType: "null",
  undefinedType: "undefined",
  stringType: "string",
  rootLabel: "Root",
  subtitle: "Explore fields and nested values",
  expandAll: "Expand all",
  collapseAll: "Collapse all",
  copyJson: "Copy JSON",
  copied: "Copied",
  rawJson: "Raw",
  treeView: "Tree",
  expandAllAriaLabel: "Expand all fields",
  collapseAllAriaLabel: "Collapse all fields",
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

type JsonEntry = readonly [string, unknown];

const getEntries = (value: unknown): JsonEntry[] | undefined => {
  if (Array.isArray(value)) return value.map((item, index) => [`[${index}]`, item] as const);
  if (isRecord(value)) return Object.entries(value);
  return undefined;
};

const getValueType = (value: unknown, labels: TableAsJsonLabels): string => {
  if (value === null) return labels.nullType;
  if (value === undefined) return labels.undefinedType;
  if (typeof value === "boolean") return labels.booleanType;
  if (typeof value === "number" || typeof value === "bigint") return labels.numberType;
  if (typeof value === "string") return labels.stringType;
  return typeof value;
};

const getTypeClassName = (valueType: string, labels: TableAsJsonLabels): string => {
  if (valueType === labels.booleanType) return styles.typeBoolean;
  if (valueType === labels.numberType) return styles.typeNumber;
  if (valueType === labels.nullType || valueType === labels.undefinedType) return styles.typeNull;
  return styles.typeString;
};

const getDisplayValue = (value: unknown, labels: TableAsJsonLabels): string => {
  if (value === null) return labels.nullValue;
  if (value === undefined) return labels.undefinedValue;
  if (typeof value === "function") return `ƒ ${value.name || "fn"}()`;
  if (typeof value === "object") {
    try {
      return JSON.stringify(value) ?? "{}";
    } catch {
      return "[unserializable value]";
    }
  }
  if (typeof value === "string") return value;
  if (typeof value === "symbol") return value.description ? `Symbol(${value.description})` : "Symbol()";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number" || typeof value === "bigint") return value.toString();
  return "";
};

type JsonNodeProps = {
  label: string;
  value: unknown;
  depth: number;
  expandAll: boolean | null;
  defaultExpandRoot?: boolean;
  labels: TableAsJsonLabels;
  root?: boolean;
};

const JsonContainerNode = ({
  label,
  depth,
  expandAll,
  defaultExpandRoot = true,
  labels,
  root = false,
  entries,
  isArray,
}: JsonNodeProps & { entries: JsonEntry[]; isArray: boolean }): JSX.Element => (
  <details
    className={`${styles.node} ${root ? styles.rootNode : ""}`}
    open={expandAll ?? (root && defaultExpandRoot)}
  >
    <summary className={styles.summary}>
      <span className={styles.chevron} aria-hidden="true" />
      <span className={styles.key}>{label}</span>
      <span className={`${styles.typeBadge} ${isArray ? styles.typeArray : styles.typeObject}`}>
        {isArray ? labels.arrayType : labels.objectType}
        <span className={styles.count}>{entries.length}</span>
      </span>
    </summary>
    <div className={`${styles.children} ${depth === 0 ? styles.rootChildren : ""}`}>
      {entries.length > 0 ? entries.map(([childLabel, childValue]) => (
        <JsonNode
          key={childLabel}
          label={childLabel}
          value={childValue}
          depth={depth + 1}
          expandAll={expandAll}
          labels={labels}
        />
      )) : <div className={styles.empty}>{labels.emptyEntries}</div>}
    </div>
  </details>
);

const JsonNode = (props: JsonNodeProps): JSX.Element => {
  const { label, value, labels } = props;
  const entries = getEntries(value);
  if (entries !== undefined) {
    return <JsonContainerNode {...props} entries={entries} isArray={Array.isArray(value)} />;
  }

  const valueType = getValueType(value, labels);
  const typeClassName = getTypeClassName(valueType, labels);
  const displayValue = getDisplayValue(value, labels);

  return (
    <div className={styles.leaf}>
      <span className={styles.key}>{label}</span>
      <span className={`${styles.value} ${valueType === labels.booleanType ? styles.booleanValue : ""}`}>
        {displayValue}
      </span>
      <span className={`${styles.typeBadge} ${typeClassName}`}>{valueType}</span>
    </div>
  );
};

/** Expandable JSON tree viewer with Expand all, Collapse all, and Copy JSON controls. */
export function TableAsJson({
  data,
  title,
  subtitle,
  labels: customLabels,
  showCopyButton = true,
  card = false,
  showHeader = true,
  defaultExpandRoot = true,
  className,
}: Readonly<TableAsJsonProps>): JSX.Element {
  const labels: TableAsJsonLabels = {
    ...DEFAULT_TABLE_AS_JSON_LABELS,
    ...customLabels,
  };
  const [copied, setCopied] = useState(false);
  const [expandAll, setExpandAll] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<"tree" | "raw">("tree");

  const resolvedTitle = title ?? "";
  const resolvedSubtitle = subtitle ?? "";
  const hasHeading = Boolean(resolvedTitle || resolvedSubtitle);

  const copyJson = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className={`${styles.root} ${card ? "" : styles.rootBorderless} ${className ?? ""}`.trim()}
      aria-label={resolvedTitle || "JSON Tree"}
    >
      {showHeader && (
        <header className={`${styles.header} ${hasHeading ? "" : styles.headerNoHeading}`}>
          {hasHeading && (
            <div className={styles.heading}>
              {resolvedTitle && <h3 className={styles.title}>{resolvedTitle}</h3>}
              {resolvedSubtitle && <span className={styles.subtitle}>{resolvedSubtitle}</span>}
            </div>
          )}
          <div className={styles.controls}>
            {viewMode === "tree" && (
              <>
                <AppButton
                  className={styles.controlButton}
                  variant="outlined"
                  color="success"
                  size="small"
                  type="button"
                  onClick={() => setExpandAll(true)}
                  aria-label={labels.expandAllAriaLabel}
                  data-test-id="json-tree-expand-all"
                  startIcon={<UnfoldMoreOutlinedIcon />}
                >
                  {labels.expandAll}
                </AppButton>
                <AppButton
                  className={styles.controlButton}
                  variant="outlined"
                  color="success"
                  size="small"
                  type="button"
                  onClick={() => setExpandAll(false)}
                  aria-label={labels.collapseAllAriaLabel}
                  data-test-id="json-tree-collapse-all"
                  startIcon={<UnfoldLessOutlinedIcon />}
                >
                  {labels.collapseAll}
                </AppButton>
              </>
            )}
            <AppButton
              className={`${styles.controlButton} ${viewMode === "raw" ? styles.controlButtonActive : ""}`.trim()}
              variant="outlined"
              color="success"
              size="small"
              type="button"
              onClick={() => setViewMode((current) => (current === "tree" ? "raw" : "tree"))}
              data-test-id="json-tree-toggle-raw"
              startIcon={viewMode === "tree" ? <CodeOutlinedIcon /> : <AccountTreeOutlinedIcon />}
            >
              {viewMode === "tree" ? labels.rawJson : labels.treeView}
            </AppButton>
            {showCopyButton && (
              <AppButton
                className={styles.copyButton}
                variant="contained"
                color="success"
                size="small"
                type="button"
                onClick={() => void copyJson()}
                data-test-id="json-tree-copy"
                startIcon={copied ? <CheckRoundedIcon /> : <ContentCopyOutlinedIcon />}
              >
                {copied ? labels.copied : labels.copyJson}
              </AppButton>
            )}
          </div>
        </header>
      )}
      {viewMode === "raw" ? (
        <div className={styles.rawSurface}>
          <pre className={styles.rawCode}>
            <code>{JSON.stringify(data, null, 2)}</code>
          </pre>
        </div>
      ) : (
        <div className={styles.tree}>
          <JsonNode
            label={labels.rootLabel}
            value={data}
            depth={0}
            expandAll={expandAll}
            defaultExpandRoot={defaultExpandRoot}
            labels={labels}
            root
          />
        </div>
      )}
    </section>
  );
}

export default TableAsJson;
