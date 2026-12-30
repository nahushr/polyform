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
  const componentExport = source.match(/export\s+(?:const|function|class)\s+([A-Z][A-Za-z0-9_]*)/);
  if (!componentExport && !/export\s+default\b/.test(source)) return null;

  const compiler = (await import("typescript")).default;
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
    throw new Error(compiler.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
  }

  const iconPaths = Array.from(
    source.matchAll(/from\s+["'](@mui\/icons-material\/[^"']+)["']/g),
    (match) => match[1] ?? "",
  );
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

  const execute = new Function("require", "module", "exports", transpiled.outputText) as (
    require: (id: string) => unknown,
    module: { exports: Record<string, unknown> },
    exports: Record<string, unknown>,
  ) => void;
  execute(requireModule, module, module.exports);

  const candidate = module.exports.default ?? (componentExport ? module.exports[componentExport[1] ?? ""] : undefined);
  if (typeof candidate !== "function") {
    throw new Error("The edited source must export a React component to render in Preview.");
  }
  return candidate as ComponentType;
}
