import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as ReactHookForm from "react-hook-form";
import { Paper } from "@mui/material";
import * as PolyForm from "@simplishelf/polyform";
import * as PolyFormMui from "@simplishelf/polyform/mui";
import currencyData from "@simplishelf/polyform/data/currencies.json";
import leadStatuses from "@simplishelf/polyform/data/lead-statuses.json";
import leadSources from "@simplishelf/polyform/data/lead-sources.json";
import productTags from "@simplishelf/polyform/data/product-tags.json";
import contactMethods from "@simplishelf/polyform/data/contact-methods.json";
import projectMetadataOptions from "@simplishelf/polyform/data/project-metadata-options.json";
import { FeatureIcon } from "./FeatureIcon";
import { fillDemoFormData } from "../utils/fillDemoFormData";
import type { ComponentType } from "react";

const styleModules = import.meta.glob("../styles/*.module.scss", {
  eager: true,
  import: "default",
}) as Record<string, unknown>;

const iconImporters: Record<string, () => Promise<unknown>> = {
  "@mui/icons-material/Add": () => import("@mui/icons-material/Add"),
  "@mui/icons-material/AddOutlined": () => import("@mui/icons-material/AddOutlined"),
  "@mui/icons-material/AppsOutlined": () => import("@mui/icons-material/AppsOutlined"),
  "@mui/icons-material/AssessmentOutlined": () => import("@mui/icons-material/AssessmentOutlined"),
  "@mui/icons-material/AssignmentReturnOutlined": () => import("@mui/icons-material/AssignmentReturnOutlined"),
  "@mui/icons-material/BoltRounded": () => import("@mui/icons-material/BoltRounded"),
  "@mui/icons-material/BusinessOutlined": () => import("@mui/icons-material/BusinessOutlined"),
  "@mui/icons-material/ChatBubbleOutlineRounded": () => import("@mui/icons-material/ChatBubbleOutlineRounded"),
  "@mui/icons-material/CheckCircleOutlineRounded": () => import("@mui/icons-material/CheckCircleOutlineRounded"),
  "@mui/icons-material/CheckRounded": () => import("@mui/icons-material/CheckRounded"),
  "@mui/icons-material/CloseRounded": () => import("@mui/icons-material/CloseRounded"),
  "@mui/icons-material/CodeRounded": () => import("@mui/icons-material/CodeRounded"),
  "@mui/icons-material/ContentCopyOutlined": () => import("@mui/icons-material/ContentCopyOutlined"),
  "@mui/icons-material/CreditCardOutlined": () => import("@mui/icons-material/CreditCardOutlined"),
  "@mui/icons-material/DashboardOutlined": () => import("@mui/icons-material/DashboardOutlined"),
  "@mui/icons-material/DeleteOutline": () => import("@mui/icons-material/DeleteOutline"),
  "@mui/icons-material/DeleteOutlineOutlined": () => import("@mui/icons-material/DeleteOutlineOutlined"),
  "@mui/icons-material/DownloadOutlined": () => import("@mui/icons-material/DownloadOutlined"),
  "@mui/icons-material/EditOutlined": () => import("@mui/icons-material/EditOutlined"),
  "@mui/icons-material/ErrorOutlineRounded": () => import("@mui/icons-material/ErrorOutlineRounded"),
  "@mui/icons-material/ExtensionOutlined": () => import("@mui/icons-material/ExtensionOutlined"),
  "@mui/icons-material/FileDownloadOutlined": () => import("@mui/icons-material/FileDownloadOutlined"),
  "@mui/icons-material/GitHub": () => import("@mui/icons-material/GitHub"),
  "@mui/icons-material/Inventory2Outlined": () => import("@mui/icons-material/Inventory2Outlined"),
  "@mui/icons-material/LabelOutlined": () => import("@mui/icons-material/LabelOutlined"),
  "@mui/icons-material/LocalOfferOutlined": () => import("@mui/icons-material/LocalOfferOutlined"),
  "@mui/icons-material/LocalShippingOutlined": () => import("@mui/icons-material/LocalShippingOutlined"),
  "@mui/icons-material/LocationOnOutlined": () => import("@mui/icons-material/LocationOnOutlined"),
  "@mui/icons-material/MenuRounded": () => import("@mui/icons-material/MenuRounded"),
  "@mui/icons-material/OpenInNewOutlined": () => import("@mui/icons-material/OpenInNewOutlined"),
  "@mui/icons-material/PeopleOutlineRounded": () => import("@mui/icons-material/PeopleOutlineRounded"),
  "@mui/icons-material/PersonAddAltOutlined": () => import("@mui/icons-material/PersonAddAltOutlined"),
  "@mui/icons-material/PublicOutlined": () => import("@mui/icons-material/PublicOutlined"),
  "@mui/icons-material/ReceiptLongOutlined": () => import("@mui/icons-material/ReceiptLongOutlined"),
  "@mui/icons-material/RefreshOutlined": () => import("@mui/icons-material/RefreshOutlined"),
  "@mui/icons-material/SaveOutlined": () => import("@mui/icons-material/SaveOutlined"),
  "@mui/icons-material/SearchRounded": () => import("@mui/icons-material/SearchRounded"),
  "@mui/icons-material/SecurityOutlined": () => import("@mui/icons-material/SecurityOutlined"),
  "@mui/icons-material/SettingsOutlined": () => import("@mui/icons-material/SettingsOutlined"),
  "@mui/icons-material/ShareOutlined": () => import("@mui/icons-material/ShareOutlined"),
  "@mui/icons-material/ShoppingBagOutlined": () => import("@mui/icons-material/ShoppingBagOutlined"),
  "@mui/icons-material/StarOutlineRounded": () => import("@mui/icons-material/StarOutlineRounded"),
  "@mui/icons-material/StorefrontOutlined": () => import("@mui/icons-material/StorefrontOutlined"),
  "@mui/icons-material/SupportAgentOutlined": () => import("@mui/icons-material/SupportAgentOutlined"),
  "@mui/icons-material/TuneOutlined": () => import("@mui/icons-material/TuneOutlined"),
  "@mui/icons-material/VerifiedOutlined": () => import("@mui/icons-material/VerifiedOutlined"),
  "@mui/icons-material/VisibilityOutlined": () => import("@mui/icons-material/VisibilityOutlined"),
  "@mui/icons-material/WarehouseOutlined": () => import("@mui/icons-material/WarehouseOutlined"),
  "@mui/icons-material/WarningAmberRounded": () => import("@mui/icons-material/WarningAmberRounded"),
  "@mui/icons-material/WidgetsOutlined": () => import("@mui/icons-material/WidgetsOutlined"),
};

export async function compileShowcaseComponent(source: string): Promise<ComponentType | null> {
  const componentExport = /export\s+(?:const|function|class)\s+([A-Z]\w*)/.exec(source);
  if (!componentExport && !/export\s+default\b/.test(source)) return null;

  const compiler = (await import("typescript")).default;
  assertSafeShowcaseSource(source, compiler);
  const transpiled = compiler.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      jsx: compiler.JsxEmit.ReactJSX,
      module: compiler.ModuleKind.CommonJS,
      target: compiler.ScriptTarget.ES2020,
    },
    reportDiagnostics: true,
  });
  const diagnostic = transpiled.diagnostics?.find((entry) => entry.category === compiler.DiagnosticCategory.Error);
  if (diagnostic) {
    throw new TypeError(compiler.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
  }

  const iconPaths = getIconImportPaths(source);
  const iconModules = new Map<string, unknown>();
  await Promise.all(iconPaths.map(async (path) => {
    const importer = iconImporters[path];
    if (!importer) throw new Error(`The demo runner does not know the icon import ${path}.`);
    iconModules.set(path, await importer());
  }));

  const module = { exports: {} as Record<string, unknown> };
  const moduleValues = new Map<string, unknown>([
    ["react", React],
    ["react/jsx-runtime", ReactJsxRuntime],
    ["react-hook-form", ReactHookForm],
    ["@mui/material", { Paper }],
    ["@simplishelf/polyform", PolyForm],
    ["@simplishelf/polyform/mui", PolyFormMui],
    ["@simplishelf/polyform/data/currencies.json", currencyData],
    ["@simplishelf/polyform/data/lead-statuses.json", leadStatuses],
    ["@simplishelf/polyform/data/lead-sources.json", leadSources],
    ["@simplishelf/polyform/data/product-tags.json", productTags],
    ["@simplishelf/polyform/data/contact-methods.json", contactMethods],
    ["@simplishelf/polyform/data/project-metadata-options.json", projectMetadataOptions],
    ["./FeatureIcon", { FeatureIcon }],
    ["../utils/fillDemoFormData", { fillDemoFormData }],
  ]);
  const requireModule = (id: string): unknown => {
    if (moduleValues.has(id)) return moduleValues.get(id);
    if (iconModules.has(id)) return iconModules.get(id);
    if (styleModules[id]) return styleModules[id];
    if (id.endsWith(".scss") || id.endsWith(".css")) return {};
    throw new Error(`The demo runner cannot resolve ${id}.`);
  };

  // The live showcase evaluates only source that passes the import and syntax checks above.
  // NOSONAR: running an edited example in the visitor's own tab is the purpose of this preview.
  const execute = new Function("require", "module", "exports", transpiled.outputText) as ( // NOSONAR
    require: (id: string) => unknown,
    module: { exports: Record<string, unknown> },
    exports: Record<string, unknown>,
  ) => void;
  // NOSONAR: the sandboxed module resolver rejects every import outside the explicit allowlist.
  execute(requireModule, module, module.exports); // NOSONAR

  const candidate = module.exports.default ?? (componentExport ? module.exports[componentExport[1] ?? ""] : undefined);
  if (typeof candidate !== "function") {
    throw new TypeError("The edited source must export a React component to render in Preview.");
  }
  return candidate as ComponentType;
}

const restrictedIdentifiers = new Set([
  "constructor",
  "document",
  "eval",
  "EventSource",
  "fetch",
  "Function",
  "globalThis",
  "Image",
  "indexedDB",
  "importScripts",
  "location",
  "localStorage",
  "navigator",
  "opener",
  "parent",
  "postMessage",
  "process",
  "Proxy",
  "prototype",
  "Reflect",
  "require",
  "self",
  "sessionStorage",
  "sendBeacon",
  "SharedWorker",
  "WebSocket",
  "Worker",
  "XMLHttpRequest",
  "__proto__",
]);

const isSupportedImport = (specifier: string): boolean =>
  specifier === "react" ||
  specifier === "react/jsx-runtime" ||
  specifier === "react-hook-form" ||
  specifier === "@mui/material" ||
  specifier === "@simplishelf/polyform" ||
  specifier.startsWith("@simplishelf/polyform/") ||
  Object.prototype.hasOwnProperty.call(iconImporters, specifier) ||
  Object.prototype.hasOwnProperty.call(styleModules, specifier) ||
  specifier.endsWith(".scss") ||
  specifier.endsWith(".css");

function assertSafeShowcaseSource(
  source: string,
  compiler: typeof import("typescript"),
): void {
  const sourceFile = compiler.createSourceFile(
    "showcase.tsx",
    source,
    compiler.ScriptTarget.Latest,
    true,
    compiler.ScriptKind.TSX,
  );

  const validateNode = (node: import("typescript").Node): void => {
    if (compiler.isImportDeclaration(node)) {
      const moduleSpecifier = node.moduleSpecifier;
      if (
        compiler.isStringLiteral(moduleSpecifier) &&
        !isSupportedImport(moduleSpecifier.text)
      ) {
        throw new TypeError(`The demo preview does not allow importing ${moduleSpecifier.text}.`);
      }
    }
    if (compiler.isCallExpression(node) && node.expression.kind === compiler.SyntaxKind.ImportKeyword) {
      throw new TypeError("The demo preview does not allow dynamic imports.");
    }
    if (
      (compiler.isIdentifier(node) && restrictedIdentifiers.has(node.text)) ||
      (compiler.isStringLiteral(node) && restrictedIdentifiers.has(node.text))
    ) {
      throw new TypeError(`The demo preview does not allow access to ${node.getText(sourceFile)}.`);
    }
    compiler.forEachChild(node, validateNode);
  };

  validateNode(sourceFile);
}

const getIconImportPaths = (source: string): string[] => {
  const paths: string[] = [];
  const iconImportPattern = /from\s+["'](@mui\/icons-material\/[^"']+)["']/g;
  let match: RegExpExecArray | null;
  while ((match = iconImportPattern.exec(source)) !== null) {
    paths.push(match[1] ?? "");
  }
  return paths;
};
