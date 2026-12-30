import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as PolyForm from "../../index";
import type { ComponentType } from "react";

export type PolyFormShowcaseModuleResolver = (specifier: string) => unknown | Promise<unknown>;
export type PolyFormShowcaseCompiler = (source: string) => Promise<ComponentType | null>;

const restrictedIdentifiers = new Set([
  "constructor",
  "eval",
  "Function",
  "globalThis",
  "importScripts",
  "process",
  "Proxy",
  "prototype",
  "Reflect",
  "require",
  "__proto__",
]);

export async function compilePolyFormComponent(
  source: string,
  resolveModule?: PolyFormShowcaseModuleResolver,
): Promise<ComponentType | null> {
  const namedExport = /export\s+(?:const|function|class)\s+([A-Z]\w*)/.exec(source);
  if (!namedExport && !/export\s+default\b/.test(source)) return null;

  const compiler = (await import("typescript")).default;
  const sourceFile = compiler.createSourceFile(
    "polyform-showcase.tsx",
    source,
    compiler.ScriptTarget.Latest,
    true,
    compiler.ScriptKind.TSX,
  );
  const importSpecifiers = new Set<string>();
  const validateNode = (node: import("typescript").Node): void => {
    if (compiler.isImportDeclaration(node) && compiler.isStringLiteral(node.moduleSpecifier)) {
      importSpecifiers.add(node.moduleSpecifier.text);
    }
    if (compiler.isCallExpression(node) && node.expression.kind === compiler.SyntaxKind.ImportKeyword) {
      throw new TypeError("The preview does not support dynamic imports.");
    }
    if (
      (compiler.isIdentifier(node) && restrictedIdentifiers.has(node.text)) ||
      (compiler.isStringLiteral(node) && restrictedIdentifiers.has(node.text))
    ) {
      throw new TypeError(`The preview does not allow access to ${node.getText(sourceFile)}.`);
    }
    compiler.forEachChild(node, validateNode);
  };
  validateNode(sourceFile);

  const transpiled = compiler.transpileModule(source, {
    compilerOptions: {
      esModuleInterop: true,
      jsx: compiler.JsxEmit.ReactJSX,
      module: compiler.ModuleKind.CommonJS,
      target: compiler.ScriptTarget.ES2020,
    },
    reportDiagnostics: true,
  });
  const diagnostic = transpiled.diagnostics?.find(
    (entry) => entry.category === compiler.DiagnosticCategory.Error,
  );
  if (diagnostic) {
    throw new TypeError(compiler.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
  }

  const modules = new Map<string, unknown>([
    ["react", React],
    ["react/jsx-runtime", ReactJsxRuntime],
    ["@simplishelf/polyform", PolyForm],
  ]);
  const externalSpecifiers = [...importSpecifiers].filter((specifier) => !modules.has(specifier));
  for (const specifier of externalSpecifiers) {
    if (!resolveModule) {
      throw new TypeError(`The preview cannot resolve ${specifier}. Pass resolveModule to provide it.`);
    }
    modules.set(specifier, await resolveModule(specifier));
  }

  const module = { exports: {} as Record<string, unknown> };
  const requireModule = (specifier: string): unknown => {
    if (modules.has(specifier)) return modules.get(specifier);
    throw new TypeError(`The preview cannot resolve ${specifier}.`);
  };

  // The component preview intentionally evaluates authored TSX after restricting its imports and syntax.
  // NOSONAR: this is the live code preview feature exposed by this component.
  const execute = new Function("require", "module", "exports", transpiled.outputText) as ( // NOSONAR
    require: (specifier: string) => unknown,
    module: { exports: Record<string, unknown> },
    exports: Record<string, unknown>,
  ) => void;
  execute(requireModule, module, module.exports); // NOSONAR

  const candidate = module.exports.default ?? (namedExport ? module.exports[namedExport[1] ?? ""] : undefined);
  if (typeof candidate !== "function") {
    throw new TypeError("Export a React component to render this source in Preview.");
  }
  return candidate as ComponentType;
}
