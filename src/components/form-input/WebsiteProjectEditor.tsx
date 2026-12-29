import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type React from "react";
import CodeEditorInput, {
  formatCodeSource,
  type CodeLanguage,
} from "./CodeEditorInput";
import {
  AppBox,
  AppButton,
  AppIconButton,
  AppTypography,
} from "../material-ui-component-wrappers";
import {
  CancelOutlined,
  CheckCircle,
  CreateNewFolderOutlined,
  Delete,
  DriveFolderUpload,
  EditOutlined,
  InsertDriveFile,
  NoteAddOutlined,
  UploadFile,
  Visibility,
} from "../material-ui-component-wrappers/icons";
import styles from "./WebsiteProjectEditor.module.scss";

export type WebsiteProjectFile = {
  path: string;
  content: string;
  contentEncoding: "UTF-8" | "BASE64";
  contentType: string;
};

export type WebsiteProject = {
  folders: string[];
  files: WebsiteProjectFile[];
};

export interface WebsiteProjectEditorProps {
  className?: string;
  value: WebsiteProject;
  onChange: (value: WebsiteProject) => void;
  previewValues?: Record<string, string>;
  disabled?: boolean;
  maxFiles?: number;
  maxUploadBytes?: number;
  previewHeight?: number;
  renderSidebarNavigation?: (
    props: WebsiteProjectEditorSidebarRenderProps,
  ) => React.ReactNode;
}

export interface WebsiteProjectEditorSidebarRenderProps {
  data: { folders: readonly string[]; files: readonly { path: string }[] };
  selectedPath: string | null;
  selectedFolderPath: string | null;
  expandedFolders: readonly string[];
  disabled: boolean;
  onSelectFile: (path: string) => void;
  onSelectFolder: (path: string) => void;
  onToggleFolder: (path: string) => void;
  onImportFolder: () => void;
  onUploadFiles: () => void;
  onNewFile: () => void;
  onNewFolder: () => void;
  children: React.ReactNode;
  footer: React.ReactNode;
}

type FileTreeEntry = {
  path: string;
  name: string;
  depth: number;
  kind: "file" | "folder";
  children?: FileTreeEntry[];
};

const DEFAULT_MAX_FILES = 500;
const DEFAULT_MAX_UPLOAD_BYTES = 25 * 1024 * 1024;
const EMPTY_PREVIEW_VALUES: Record<string, string> = {};
const REQUIRED_ROOT_FOLDERS = [
  "assets",
  "components",
  "data",
  "pages",
  "scripts",
  "styles",
] as const;
const REQUIRED_ROOT_FOLDER_SET = new Set<string>(REQUIRED_ROOT_FOLDERS);
const TEXT_FILE_EXTENSIONS = new Set([
  "htm", "html", "css", "cjs", "js", "jsx", "mjs", "ts", "tsx", "json",
  "svg", "txt", "md", "xml", "yml", "yaml", "webmanifest", "map",
]);
const MIME_BY_EXTENSION: Record<string, string> = {
  css: "text/css",
  html: "text/html",
  htm: "text/html",
  js: "text/javascript",
  mjs: "text/javascript",
  cjs: "text/javascript",
  jsx: "text/javascript",
  ts: "text/typescript",
  tsx: "text/typescript",
  json: "application/json",
  svg: "image/svg+xml",
  txt: "text/plain",
  xml: "application/xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  ico: "image/x-icon",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  mp4: "video/mp4",
  webm: "video/webm",
};

const normalizeProjectPath = (path: string): string =>
  path
    .replace(/\\/g, "/")
    .split("/")
    .filter((part) => part && part !== ".")
    .join("/");

const isHomepageFile = (path: string): boolean =>
  normalizeProjectPath(path).toLocaleLowerCase() === "index.html";

const isRequiredRootFolder = (path: string): boolean =>
  REQUIRED_ROOT_FOLDER_SET.has(normalizeProjectPath(path).toLocaleLowerCase());

const ensureRequiredProjectStructure = (
  project: WebsiteProject,
): WebsiteProject => {
  const folders = Array.isArray(project.folders) ? project.folders : [];
  const files = Array.isArray(project.files) ? project.files : [];
  const requiredFolders = REQUIRED_ROOT_FOLDERS.filter(
    (folder) => !folders.some((existing) => existing.toLocaleLowerCase() === folder),
  );
  if (requiredFolders.length === 0) return project;

  return {
    ...project,
    folders: [...new Set([...folders, ...requiredFolders])].sort((left, right) =>
      left.localeCompare(right, undefined, { numeric: true }),
    ),
    files,
  };
};

const isSafeProjectPath = (path: string): boolean => {
  const normalized = normalizeProjectPath(path);
  const firstSegment = normalized.split("/")[0]?.toLowerCase();
  return (
    normalized.length > 0 &&
    !normalized.startsWith("/") &&
    !normalized.split("/").some((part) => part === "..") &&
    !/^[a-z]:/i.test(normalized) &&
    !["cname", "200.html"].includes(normalized.toLowerCase()) &&
    firstSegment !== "products" &&
    firstSegment !== "_expo"
  );
};

const extensionForPath = (path: string): string =>
  path.split(".").pop()?.toLowerCase() ?? "";

const getFileTypeBadge = (
  path: string,
): { extension: string; type: string } => {
  const fileName = path.split("/").pop() ?? path;
  const extension = fileName.includes(".") ? extensionForPath(fileName) : "";

  if (["html", "htm"].includes(extension)) return { extension, type: "html" };
  if (["js", "jsx", "mjs", "cjs"].includes(extension)) {
    return { extension, type: "javascript" };
  }
  if (["ts", "tsx"].includes(extension))
    return { extension, type: "typescript" };
  if (["css", "scss", "sass", "less"].includes(extension)) {
    return { extension, type: "css" };
  }
  if (extension === "json") return { extension, type: "json" };
  if (extension === "svg") return { extension, type: "svg" };
  if (
    ["png", "jpg", "jpeg", "webp", "gif", "ico", "avif"].includes(extension)
  ) {
    return { extension, type: "image" };
  }
  if (["woff", "woff2", "ttf", "otf"].includes(extension)) {
    return { extension, type: "font" };
  }
  if (extension === "md") return { extension, type: "markdown" };
  if (extension === "csv") return { extension, type: "data" };
  if (["txt", "xml", "yml", "yaml", "webmanifest", "map"].includes(extension)) {
    return { extension, type: "text" };
  }
  if (extension === "pdf") return { extension, type: "pdf" };
  if (["mp4", "webm", "mov", "m4v"].includes(extension))
    return { extension, type: "video" };
  if (["mp3", "wav", "ogg", "m4a"].includes(extension))
    return { extension, type: "audio" };
  if (["zip", "gz", "tar", "7z", "rar"].includes(extension))
    return { extension, type: "archive" };
  return { extension, type: "other" };
};

const FileTypeBadge = ({ path }: { path: string }): React.JSX.Element => {
  const badge = getFileTypeBadge(path);
  const imageColors: Record<string, string> = {
    png: "#15966b",
    jpg: "#d28b17",
    jpeg: "#d28b17",
    webp: "#5265c7",
    gif: "#a448b5",
    ico: "#64748b",
    avif: "#0e8b9c",
  };
  const imageColor = imageColors[badge.extension] ?? "#15966b";

  return (
    <span
      className={styles.fileTypeBadge}
      data-file-type={badge.type}
      data-extension={badge.extension || "unknown"}
      aria-hidden="true"
    >
      {(() => {
    if (badge.type === "javascript") {
        return (<svg viewBox="0 0 32 32" focusable="false">
          <rect width="32" height="32" rx="5" fill="#F7DF1E"/>
          <text x="28" y="27" textAnchor="end" fill="#111111" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="800" letterSpacing="-1.1">
            JS
          </text>
        </svg>);
    }
    else {
        if (badge.type === "typescript") {
            return (<svg viewBox="0 0 32 32" focusable="false">
          <rect width="32" height="32" rx="5" fill="#3178C6"/>
          <text x="28" y="27" textAnchor="end" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="800" letterSpacing="-1.1">
            TS
          </text>
        </svg>);
        }
        else {
            if (badge.type === "html") {
                return (<svg viewBox="0 0 32 32" focusable="false">
          <path d="M4 2h24l-2.2 25L16 30 6.2 27 4 2Z" fill="#E34F26"/>
          <path d="M16 5v21.8l7.6-2.2L25.4 5H16Z" fill="#EF652A"/>
          <text x="16" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="800">
            5
          </text>
        </svg>);
            }
            else {
                if (badge.type === "css") {
                    return (<svg viewBox="0 0 32 32" focusable="false">
          <path d="M4 2h24l-2.2 25L16 30 6.2 27 4 2Z" fill="#1572B6"/>
          <path d="M16 5v21.8l7.6-2.2L25.4 5H16Z" fill="#33A9DC"/>
          <text x="16" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="800">
            3
          </text>
        </svg>);
                }
                else {
                    if (badge.type === "json") {
                        return (<svg viewBox="0 0 32 32" focusable="false">
          <rect x="1" y="1" width="30" height="30" rx="6" fill="#F1F8E9"/>
          <path d="M13 8h-2.2c-1.4 0-2.3.9-2.3 2.3v3.2c0 1.3-.7 2.2-2 2.5 1.3.3 2 1.2 2 2.5v3.2c0 1.4.9 2.3 2.3 2.3H13M19 8h2.2c1.4 0 2.3.9 2.3 2.3v3.2c0 1.3.7 2.2 2 2.5-1.3.3-2 1.2-2 2.5v3.2c0 1.4-.9 2.3-2.3 2.3H19" fill="none" stroke="#5B8C22" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>);
                    }
                    else {
                        if (badge.type === "image") {
                            return (<svg viewBox="0 0 32 32" focusable="false">
          <path d="M7 2.5h12l7 7V28a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2Z" fill="#FFFFFF" stroke={imageColor} strokeWidth="2"/>
          <path d="M19 3v7h7" fill="#E9F7F0" stroke={imageColor} strokeWidth="1.6"/>
          <circle cx="12" cy="15" r="2" fill={imageColor}/>
          <path d="m7.5 24 5-5 3.2 3 3.1-3.1 5.7 5.1v2h-17v-2Z" fill={imageColor}/>
          <text x="16" y="28" textAnchor="middle" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontSize="5.4" fontWeight="800">
            {badge.extension.toUpperCase().slice(0, 4)}
          </text>
        </svg>);
                        }
                        else {
                            if (badge.type === "svg") {
                                return (<svg viewBox="0 0 32 32" focusable="false">
          <path d="M7 2.5h12l7 7V28a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2Z" fill="#F1F8FF" stroke="#6A9ED2" strokeWidth="1.7"/>
          <path d="M19 3v7h7" fill="#D9ECFF" stroke="#6A9ED2" strokeWidth="1.5"/>
          <path d="M22 15c-1.1-1.2-2.6-1.8-4.5-1.8-3 0-5 1.5-5 3.5 0 2.3 2.4 2.8 4.6 3.1 1.7.2 2.7.5 2.7 1.3 0 .8-.9 1.3-2.4 1.3-1.4 0-2.8-.6-4.1-1.7l-1.8 2.2c1.5 1.5 3.6 2.3 5.9 2.3 3.3 0 5.5-1.5 5.5-3.9 0-2.1-1.7-2.9-4.4-3.3-1.9-.3-2.9-.5-2.9-1.3 0-.6.7-1 1.9-1 1.2 0 2.4.5 3.4 1.3l1.6-2Z" fill="#5B8C22"/>
        </svg>);
                            }
                            else {
                                return (<svg viewBox="0 0 32 32" focusable="false">
          <path d="M7 2.5h12l7 7V28a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7"/>
          <path d="M19 3v7h7" fill="currentColor" opacity=".15" stroke="currentColor" strokeWidth="1.5"/>
          <text x="16" y="21" textAnchor="middle" fill="currentColor" fontFamily="Arial, sans-serif" fontSize={badge.type === "font" ? "11" : "8"} fontWeight="800">
            {(() => {
                                        if (badge.type === "json") {
                                            return "{ }";
                                        }
                                        else {
                                            if (badge.type === "font") {
                                                return "Aa";
                                            }
                                            else {
                                                if (badge.type === "markdown") {
                                                    return "M↓";
                                                }
                                                else {
                                                    if (badge.type === "video") {
                                                        return "▶";
                                                    }
                                                    else {
                                                        if (badge.type === "audio") {
                                                            return "♫";
                                                        }
                                                        else {
                                                            if (badge.type === "pdf") {
                                                                return "PDF";
                                                            }
                                                            else {
                                                                if (badge.type === "archive") {
                                                                    return "ZIP";
                                                                }
                                                                else {
                                                                    if (badge.type === "data") {
                                                                        return "CSV";
                                                                    }
                                                                    else {
                                                                        if (badge.type === "text") {
                                                                            return badge.extension.toUpperCase().slice(0, 3) ||
                                                                                "TXT";
                                                                        }
                                                                        else {
                                                                            return badge.extension.toUpperCase().slice(0, 4) ||
                                                                                "FILE";
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    })()}
          </text>
        </svg>);
                            }
                        }
                    }
                }
            }
        }
    }
})()}
    </span>
  );
};

const contentTypeForPath = (path: string, suppliedType?: string): string =>
  suppliedType && suppliedType !== "application/octet-stream"
    ? suppliedType
    : (MIME_BY_EXTENSION[extensionForPath(path)] ?? "application/octet-stream");

const encodeBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }
  return window.btoa(binary);
};

const decodeBase64Text = (value: string): string => {
  const binary = window.atob(value);
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

const getRelativePath = (file: File): string => {
  const directoryFile = file as File & { webkitRelativePath?: string };
  return directoryFile.webkitRelativePath || file.name;
};

const normalizeImportedPaths = (files: File[]): Map<File, string> => {
  const paths = files.map((file) =>
    normalizeProjectPath(getRelativePath(file)),
  );
  const firstSegments = paths.map((path) => path.split("/")[0]);
  const commonRoot = firstSegments.every(
    (segment) => segment === firstSegments[0],
  )
    ? firstSegments[0]
    : "";
  const stripRoot = Boolean(
    commonRoot && paths.some((path) => path.includes("/")),
  );
  return new Map(
    files.map((file, index) => {
      const importedPath = paths[index] ?? file.name;
      return [
        file,
        stripRoot && importedPath.startsWith(`${commonRoot}/`)
          ? importedPath.slice(commonRoot.length + 1)
          : importedPath,
      ];
    }),
  );
};

const collectParentFolders = (path: string): string[] => {
  const parts = normalizeProjectPath(path).split("/").slice(0, -1);
  return parts.map((_, index) => parts.slice(0, index + 1).join("/"));
};

const buildFileTree = (
  project: WebsiteProject,
  expandedFolders: ReadonlySet<string>,
): FileTreeEntry[] => {
  const folders = new Set(
    project.folders.map(normalizeProjectPath).filter(Boolean),
  );
  for (const folder of [...folders]) {
    for (const parent of collectParentFolders(`${folder}/placeholder`))
      folders.add(parent);
  }
  for (const file of project.files) {
    for (const folder of collectParentFolders(file.path)) folders.add(folder);
  }
  const foldersByParent = new Map<string, string[]>();
  for (const folder of folders) {
    const parent = folder.split("/").slice(0, -1).join("/");
    foldersByParent.set(parent, [
      ...(foldersByParent.get(parent) ?? []),
      folder,
    ]);
  }
  const filesByParent = new Map<string, WebsiteProjectFile[]>();
  for (const file of project.files) {
    const path = normalizeProjectPath(file.path);
    const parent = path.split("/").slice(0, -1).join("/");
    filesByParent.set(parent, [
      ...(filesByParent.get(parent) ?? []),
      { ...file, path },
    ]);
  }
  const sortPaths = (left: string, right: string): number =>
    left.localeCompare(right, undefined, {
      numeric: true,
      sensitivity: "base",
    });
  const appendChildren = (parent: string, depth: number): FileTreeEntry[] => {
    const childFolders = (foldersByParent.get(parent) ?? []).sort(sortPaths);
    const childFiles = (filesByParent.get(parent) ?? []).sort((left, right) =>
      sortPaths(left.path, right.path),
    );
    const entries: FileTreeEntry[] = [];

    for (const path of childFolders) {
      entries.push({
        path,
        name: path.split("/").pop() ?? path,
        depth,
        kind: "folder",
        children: expandedFolders.has(path)
          ? appendChildren(path, depth + 1)
          : [],
      });
    }
    for (const file of childFiles) {
      entries.push({
        path: file.path,
        name: file.path.split("/").pop() ?? file.path,
        depth,
        kind: "file",
      });
    }
    return entries;
  };

  return appendChildren("", 0);
};

const getLanguage = (path: string): CodeLanguage => {
  const extension = extensionForPath(path);
  if (extension === "html" || extension === "htm" || extension === "svg")
    return "html";
  if (extension === "css") return "css";
  if (["js", "mjs", "cjs", "jsx"].includes(extension)) return "javascript";
  if (["ts", "tsx"].includes(extension)) return "typescript";
  if (extension === "json" || extension === "webmanifest") return "json";
  return "plain-text";
};

const resolveLocalPath = (sourcePath: string, fromPath: string): string => {
  const source = sourcePath.split(/[?#]/, 1)[0] ?? sourcePath;
  if (!source || source.startsWith("//") || /^[a-z]+:/i.test(source)) return "";
  const baseParts = source.startsWith("/")
    ? []
    : normalizeProjectPath(fromPath).split("/").slice(0, -1);
  for (const part of source.replace(/^\//, "").split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") {
      baseParts.pop();
    } else {
      let decoded = part;
      if (part.includes("%")) {
        try {
          decoded = decodeURIComponent(part);
        } catch {
          decoded = part;
        }
      }
      baseParts.push(decoded);
    }
  }
  return normalizeProjectPath(baseParts.join("/"));
};

const relativeProjectPath = (fromPath: string, targetPath: string): string => {
  const fromParts = normalizeProjectPath(fromPath).split("/").slice(0, -1);
  const targetParts = normalizeProjectPath(targetPath).split("/");
  let sharedParts = 0;
  while (
    sharedParts < fromParts.length &&
    sharedParts < targetParts.length &&
    fromParts[sharedParts] === targetParts[sharedParts]
  ) {
    sharedParts += 1;
  }
  return [
    ...fromParts.slice(sharedParts).map(() => ".."),
    ...targetParts.slice(sharedParts),
  ].join("/");
};

const rewriteFileReference = (
  reference: string,
  fromPath: string,
  oldPath: string,
  newPath: string,
  oldFileName: string,
): string => {
  if (!reference.includes(oldFileName) && !reference.includes(oldPath)) {
    return reference;
  }
  const suffixIndex = reference.search(/[?#]/);
  const sourcePath = (
    suffixIndex < 0 ? reference : reference.slice(0, suffixIndex)
  ).replace(/\\/g, "/");
  const suffix = suffixIndex < 0 ? "" : reference.slice(suffixIndex);
  let resolvedPath = "";
  try {
    resolvedPath = resolveLocalPath(sourcePath, fromPath);
  } catch {
    return reference;
  }
  if (resolvedPath !== oldPath) return reference;

  if (sourcePath.startsWith("/")) return `/${newPath}${suffix}`;
  const relativePath = relativeProjectPath(fromPath, newPath);
  const prefix =
    sourcePath.startsWith("./") && !relativePath.startsWith("../") ? "./" : "";
  return `${prefix}${relativePath}${suffix}`;
};

function rewriteCssUrlReferences(css: string, rewrite: (reference: string) => string): string {
  const lower = css.toLowerCase();
  let result = "";
  let cursor = 0;
  while (cursor < css.length) {
    const start = lower.indexOf("url(", cursor);
    if (start < 0) return result + css.slice(cursor);
    let end = start + 4;
    let quote = "";
    while (end < css.length) {
      const character = css[end] ?? "";
      if (character === "\\") {
        end += 2;
        continue;
      }
      if ((character === "'" || character === '"') && !quote) quote = character;
      else if (character === quote) quote = "";
      else if (character === ")" && !quote) break;
      end += 1;
    }
    if (end >= css.length) return result + css.slice(cursor);

    const inner = css.slice(start + 4, end);
    const leading = inner.match(/^\s*/)?.[0] ?? "";
    const trailing = inner.match(/\s*$/)?.[0] ?? "";
    const rawReference = inner.slice(leading.length, inner.length - trailing.length);
    const innerQuote = rawReference[0] === "'" || rawReference[0] === '"' ? rawReference[0] : "";
    const reference = innerQuote && rawReference.endsWith(innerQuote)
      ? rawReference.slice(1, -1)
      : rawReference;
    const replacement = innerQuote
      ? leading + innerQuote + rewrite(reference) + innerQuote + trailing
      : leading + rewrite(reference) + trailing;
    result += css.slice(cursor, start) + "url(" + replacement + ")";
    cursor = end + 1;
  }
  return result;
}

function rewriteQuotedReferences(content: string, rewrite: (reference: string) => string): string {
  let result = "";
  let cursor = 0;
  while (cursor < content.length) {
    const quoteIndex = content.slice(cursor).search(/["'`]/);
    if (quoteIndex < 0) return result + content.slice(cursor);
    const start = cursor + quoteIndex;
    const quote = content[start] ?? "";
    let end = start + 1;
    while (end < content.length) {
      if (content[end] === "\\") {
        end += 2;
        continue;
      }
      if (content[end] === quote) break;
      if (content[end] === "\n" || content[end] === "\r") break;
      end += 1;
    }
    if (end >= content.length || content[end] !== quote) {
      result += content.slice(cursor, start + 1);
      cursor = start + 1;
      continue;
    }
    result += content.slice(cursor, start + 1) + rewrite(content.slice(start + 1, end)) + quote;
    cursor = end + 1;
  }
  return result;
}

const rewriteProjectReferences = (
  files: WebsiteProjectFile[],
  oldPath: string,
  newPath: string,
): WebsiteProjectFile[] => {
  const oldFileName = oldPath.split("/").pop() ?? oldPath;
  return files.map((file) => {
    if (file.contentEncoding !== "UTF-8") return file;
    if (!file.content.includes(oldFileName) && !file.content.includes(oldPath)) {
      return file;
    }
    const rewrite = (reference: string): string =>
      rewriteFileReference(reference, file.path, oldPath, newPath, oldFileName);
    const cssUpdated = rewriteCssUrlReferences(file.content, (reference) => rewrite(reference.trim()));
    const content = rewriteQuotedReferences(cssUpdated, rewrite);
    return content === file.content ? file : { ...file, content };
  });
};

const toDataUrl = (file: WebsiteProjectFile): string => {
  if (file.contentEncoding === "BASE64") {
    return `data:${file.contentType};base64,${file.content}`;
  }
  return `data:${file.contentType};charset=utf-8,${encodeURIComponent(file.content)}`;
};

const rewriteCssAssets = (
  css: string,
  cssPath: string,
  files: Map<string, WebsiteProjectFile>,
): string => rewriteCssUrlReferences(css, (source) => {
  const assetPath = resolveLocalPath(source.trim(), cssPath);
  const asset = files.get(assetPath);
  return asset ? toDataUrl(asset) : source;
});

const buildPreviewDocument = (
  project: WebsiteProject,
  previewValues: Record<string, string>,
  entryPath: string,
): string => {
  const normalizedEntryPath = normalizeProjectPath(entryPath);
  const entry = project.files.find(
    (file) => normalizeProjectPath(file.path) === normalizedEntryPath,
  );
  if (!entry) {
    return "<!doctype html><html><body><main><h1>Add an index.html file to preview this project.</h1></main></body></html>";
  }
  const files = new Map(
    project.files.map((file) => [normalizeProjectPath(file.path), file]),
  );
  const htmlPaths = [...files.keys()].filter((path) => /\.html?$/i.test(path));
  let html =
    entry.contentEncoding === "BASE64"
      ? decodeBase64Text(entry.content)
      : entry.content;
  html = html.replace(/\{\{([A-Z0-9_]+)\}\}/g, (token, key: string) => {
    const value = previewValues[key];
    if (value == null) return token;
    return value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  });

  html = html.replace(
    /<link\b(?=[^>]*\brel\s*=\s*["']?stylesheet)([^>]*?)\bhref\s*=\s*(["'])([^"']+)\2([^>]*)>/gi,
    (tag, before, _quote, href, after) => {
      const cssPath = resolveLocalPath(String(href), normalizedEntryPath);
      const cssFile = files.get(cssPath);
      if (!cssFile) return tag;
      const cssText =
        cssFile.contentEncoding === "BASE64"
          ? decodeBase64Text(cssFile.content)
          : cssFile.content;
      return `<style${before}${after}>${rewriteCssAssets(cssText, cssPath, files).replace(/<\/style/gi, "<\\/style")}</style>`;
    },
  );
  html = html.replace(
    /<script\b([^>]*?)\bsrc\s*=\s*(["'])([^"']+)\2([^>]*)>(?:\s*)<\/script>/gi,
    (tag, before, _quote, src, after) => {
      const scriptPath = resolveLocalPath(String(src), normalizedEntryPath);
      const scriptFile = files.get(scriptPath);
      if (!scriptFile || scriptFile.contentEncoding === "BASE64") return tag;
      const attributes = `${String(before)}${String(after)}`;
      return `<script${attributes}>${scriptFile.content.replace(/<\/script/gi, "<\\/script")}</script>`;
    },
  );
  html = html.replace(
    /\b(src|poster|href)=(['"])([^'"]+)\2/gi,
    (attribute, name, quote, source) => {
      const rawSource = String(source);
      if (
        rawSource.startsWith("#") ||
        rawSource.startsWith("data:") ||
        rawSource.startsWith("blob:")
      )
        return attribute;
      const resolvedPath = resolveLocalPath(rawSource, normalizedEntryPath);
      if (name.toLowerCase() === "href" && /\.html?$/i.test(resolvedPath))
        return attribute;
      const asset = files.get(resolvedPath);
      return asset ? `${name}=${quote}${toDataUrl(asset)}${quote}` : attribute;
    },
  );
  const navigationScript = `<script>(function(){var entry=${JSON.stringify(normalizedEntryPath).replace(/</g, "\\u003c")};var pages=${JSON.stringify(htmlPaths).replace(/</g, "\\u003c")};document.addEventListener('click',function(event){var link=event.target&&event.target.closest?event.target.closest('a[href]'):null;if(!link)return;var href=link.getAttribute('href')||'';if(!href||href.charAt(0)==='#'||/^(?:[a-z]+:|\\/\\/)/i.test(href))return;var url=new URL(href,'https://website-project-preview.invalid/'+entry);if(url.pathname==='/products'&&${JSON.stringify(previewValues.STORE_DOMAIN ?? "")}){event.preventDefault();window.open('https://'+${JSON.stringify(previewValues.STORE_DOMAIN ?? "")}+'/products','_blank','noopener');return}var path=decodeURIComponent(url.pathname.replace(/^\\//,''));if(pages.indexOf(path)>=0){event.preventDefault();parent.postMessage({type:'website-project-navigate',path:path},'*')}})})()</script>`;
  html = html.includes("</body>")
    ? html.replace(/<\/body>/i, `${navigationScript}</body>`)
    : `${html}${navigationScript}`;
  const previewPolicy =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self' data: blob: https:; img-src data: blob: https:; style-src 'unsafe-inline' data: blob: https:; script-src 'unsafe-inline' 'unsafe-eval' data: blob: https:; connect-src 'none'; frame-src 'none';\">";
  return /<head\b[^>]*>/i.test(html)
    ? html.replace(/<head\b[^>]*>/i, (head) => `${head}${previewPolicy}`)
    : `${previewPolicy}${html}`;
};

const WebsiteProjectEditor = ({
  className,
  value: incomingProject,
  onChange,
  previewValues = EMPTY_PREVIEW_VALUES,
  disabled = false,
  maxFiles = DEFAULT_MAX_FILES,
  maxUploadBytes = DEFAULT_MAX_UPLOAD_BYTES,
  previewHeight = 520,
  renderSidebarNavigation,
}: WebsiteProjectEditorProps): React.JSX.Element => {
  const folderInputRef = useRef<HTMLInputElement>(null);
  const filesInputRef = useRef<HTMLInputElement>(null);
  const [selectedPath, setSelectedPath] = useState(() =>
    incomingProject.files.find((file) => isHomepageFile(file.path))?.path ??
    incomingProject.files[0]?.path ??
    "",
  );
  const [selectedFolder, setSelectedFolder] = useState("");
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    () => new Set(),
  );
  const fileTreeRef = useRef<HTMLDivElement>(null);
  // Keep native drag feedback out of React state so high-frequency drag events don't rerender CodeMirror or the preview.
  const draggedPathRef = useRef<string | null>(null);
  const draggedTreeNodeRef = useRef<HTMLElement | null>(null);
  const dropTargetRowRef = useRef<HTMLElement | null>(null);
  const [previewPath, setPreviewPath] = useState(() =>
    incomingProject.files.find((file) => isHomepageFile(file.path))?.path ??
    incomingProject.files[0]?.path ??
    "",
  );
  const [renamingPath, setRenamingPath] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState("");
  const [entryDraft, setEntryDraft] = useState("");
  const [entryKind, setEntryKind] = useState<"file" | "folder" | null>(null);
  const [activePanel, setActivePanel] = useState<"editor" | "preview">(
    "editor",
  );
  const [uploadError, setUploadError] = useState("");
  const previewFrameRef = useRef<HTMLIFrameElement>(null);
  const project = useMemo(
    () => ensureRequiredProjectStructure(incomingProject),
    [incomingProject],
  );
  const hasMountedProject = useRef(false);

  useEffect(() => {
    if (!hasMountedProject.current) {
      hasMountedProject.current = true;
      return;
    }
    if (project !== incomingProject) onChange(project);
  }, [incomingProject, onChange, project]);

  const files = useMemo(
    () => new Map(project.files.map((file) => [file.path, file])),
    [project.files],
  );
  const selectedFile = files.get(selectedPath);
  const fileTree = useMemo(
    () => buildFileTree(project, expandedFolders),
    [project, expandedFolders],
  );
  const previewDocument = useMemo(
    () => buildPreviewDocument(project, previewValues, previewPath),
    [project, previewValues, previewPath],
  );
  const totalBytes = useMemo(
    () => project.files.reduce((total, file) => total + file.content.length, 0),
    [project.files],
  );

  const setDragPresentation = (sourcePath: string): void => {
    const fileTree = fileTreeRef.current;
    fileTree?.setAttribute("data-dragging", "true");
    fileTree?.setAttribute(
      "data-root-drop-available",
      sourcePath.includes("/") &&
        normalizeProjectPath(sourcePath).toLocaleLowerCase() !== "index.html"
        ? "true"
        : "false",
    );
    fileTree?.closest<HTMLElement>('[data-test-id="website-project-editor"]')
      ?.setAttribute("data-dragging", "true");
    if (previewFrameRef.current) {
      previewFrameRef.current.style.pointerEvents = "none";
    }
  };

  const clearDragPresentation = useCallback((): void => {
    draggedTreeNodeRef.current?.classList.remove(styles.draggingFile);
    if (dropTargetRowRef.current) {
      dropTargetRowRef.current.removeAttribute("data-drop-target");
      dropTargetRowRef.current
        .querySelector(`.${styles.treeEntry}`)
        ?.removeAttribute("data-drop-hint");
    }
    fileTreeRef.current?.removeAttribute("data-drop-target");
    fileTreeRef.current?.removeAttribute("data-dragging");
    fileTreeRef.current?.removeAttribute("data-root-drop-available");
    fileTreeRef.current
      ?.closest<HTMLElement>('[data-test-id="website-project-editor"]')
      ?.removeAttribute("data-dragging");
    if (previewFrameRef.current) {
      previewFrameRef.current.style.pointerEvents = "";
    }
    draggedTreeNodeRef.current = null;
    dropTargetRowRef.current = null;
    draggedPathRef.current = null;
  }, []);

  useEffect(() => {
    const handleWindowDragOver = (event: DragEvent): void => {
      if (draggedPathRef.current) {
        event.preventDefault();
      }
    };
    const handleWindowDrop = (event: DragEvent): void => {
      if (draggedPathRef.current) {
        event.preventDefault();
        clearDragPresentation();
      }
    };
    const handleWindowDragEnd = (): void => {
      clearDragPresentation();
    };
    window.addEventListener("dragover", handleWindowDragOver);
    window.addEventListener("drop", handleWindowDrop);
    window.addEventListener("dragend", handleWindowDragEnd);
    return () => {
      window.removeEventListener("dragover", handleWindowDragOver);
      window.removeEventListener("drop", handleWindowDrop);
      window.removeEventListener("dragend", handleWindowDragEnd);
    };
  }, [clearDragPresentation]);

  useEffect(() => {
    const handlePreviewNavigation = (event: MessageEvent<unknown>): void => {
      if (event.source !== previewFrameRef.current?.contentWindow) return;
      if (event.origin !== "null") return;
      if (!event.data || typeof event.data !== "object") return;
      const request = event.data as { type?: unknown; path?: unknown };
      if (
        request.type !== "website-project-navigate" ||
        typeof request.path !== "string"
      )
        return;
      const requestedPath = normalizeProjectPath(request.path);
      if (
        project.files.some(
          (file) => normalizeProjectPath(file.path) === requestedPath,
        )
      ) {
        setPreviewPath(requestedPath);
      }
    };
    window.addEventListener("message", handlePreviewNavigation);
    return () => window.removeEventListener("message", handlePreviewNavigation);
  }, [project.files]);

  const updateProject = (next: WebsiteProject): void => {
    onChange(
      ensureRequiredProjectStructure({
        ...next,
        folders: [
          ...new Set(next.folders.map(normalizeProjectPath).filter(Boolean)),
        ].sort((left, right) =>
          left.localeCompare(right, undefined, { numeric: true }),
        ),
        files: next.files
          .map((file) => ({ ...file, path: normalizeProjectPath(file.path) }))
          .sort((left, right) =>
            left.path.localeCompare(right.path, undefined, { numeric: true }),
          ),
      }),
    );
  };

  const activateTreeEntry = (entry: FileTreeEntry): void => {
    if (entry.kind === "folder") {
      setSelectedFolder(entry.path);
      setExpandedFolders((current) => {
        const next = new Set(current);
        if (next.has(entry.path)) next.delete(entry.path);
        else next.add(entry.path);
        return next;
      });
      return;
    }
    setSelectedPath(entry.path);
    setSelectedFolder(entry.path.split("/").slice(0, -1).join("/"));
    setActivePanel("editor");
  };

  const importFolder = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (selectedFiles.length === 0) return;
    setUploadError("");
    if (selectedFiles.length > maxFiles) {
      setUploadError(`Choose at most ${maxFiles} files per website project.`);
      return;
    }
    const inputBytes = selectedFiles.reduce(
      (total, file) => total + file.size,
      0,
    );
    if (inputBytes > maxUploadBytes) {
      setUploadError(
        `The selected project is larger than ${Math.round(maxUploadBytes / 1024 / 1024)} MB.`,
      );
      return;
    }
    const importedPaths = normalizeImportedPaths(selectedFiles);
    const imported: WebsiteProjectFile[] = [];
    for (const file of selectedFiles) {
      const path = importedPaths.get(file) ?? normalizeProjectPath(file.name);
      if (!isSafeProjectPath(path)) {
        setUploadError(`The project contains an unsafe file path: ${path}`);
        return;
      }
      const contentType = contentTypeForPath(path, file.type);
      if (TEXT_FILE_EXTENSIONS.has(extensionForPath(path))) {
        const source = await file.text();
        const language = getLanguage(path);
        const content = ["html", "css", "javascript", "typescript"].includes(
          language,
        )
          ? await formatCodeSource(source, language)
          : source;
        imported.push({
          path,
          content,
          contentEncoding: "UTF-8",
          contentType,
        });
      } else {
        imported.push({
          path,
          content: encodeBase64(await file.arrayBuffer()),
          contentEncoding: "BASE64",
          contentType,
        });
      }
    }
    const mergedFiles = new Map(project.files.map((file) => [file.path, file]));
    for (const file of imported) mergedFiles.set(file.path, file);
    if (mergedFiles.size > maxFiles) {
      setUploadError(`This project would contain more than ${maxFiles} files.`);
      return;
    }
    const mergedFolders = new Set(project.folders);
    for (const file of imported) {
      for (const folder of collectParentFolders(file.path))
        mergedFolders.add(folder);
    }
    updateProject({
      folders: [...mergedFolders],
      files: [...mergedFiles.values()],
    });
    const indexFile = imported.find((file) => file.path === "index.html");
    if (indexFile) setSelectedPath(indexFile.path);
    setActivePanel("editor");
  };

  const handleCreateEntry = (): void => {
    const name = entryDraft.trim().replace(/\\/g, "/").replace(/^\/+/, "");
    if (!name) {
      setUploadError("Enter a name for the new file or folder.");
      return;
    }
    if (name.split("/").some((part) => part === "..")) {
      setUploadError(
        "Use a path inside the project folder; parent folder paths are not allowed.",
      );
      return;
    }
    const path = normalizeProjectPath(
      [selectedFolder, name].filter(Boolean).join("/"),
    );
    if (!isSafeProjectPath(path)) {
      setUploadError("Use a simple relative name inside the project folder.");
      return;
    }
    if (entryKind === "folder") {
      if (
        project.folders.some(
          (folder) =>
            normalizeProjectPath(folder).toLocaleLowerCase() ===
            path.toLocaleLowerCase(),
        )
      ) {
        setUploadError("That folder already exists.");
        return;
      }
      const folders = new Set([
        ...project.folders,
        ...collectParentFolders(`${path}/placeholder`),
      ]);
      updateProject({ ...project, folders: [...folders] });
      setSelectedFolder(path);
      setExpandedFolders(
        (current) => new Set([...current, ...collectParentFolders(path)]),
      );
    } else if (entryKind === "file") {
      if (
        project.files.some(
          (file) =>
            normalizeProjectPath(file.path).toLocaleLowerCase() ===
            path.toLocaleLowerCase(),
        )
      ) {
        setUploadError("A file with that name already exists.");
        return;
      }
      if (project.files.length >= maxFiles) {
        setUploadError(
          `This project already has the maximum of ${maxFiles} files.`,
        );
        return;
      }
      const file: WebsiteProjectFile = {
        path,
        content: "",
        contentEncoding: "UTF-8",
        contentType: contentTypeForPath(path),
      };
      updateProject({
        ...project,
        folders: [...project.folders, ...collectParentFolders(path)],
        files: [...project.files, file],
      });
      setSelectedPath(path);
      setExpandedFolders(
        (current) => new Set([...current, ...collectParentFolders(path)]),
      );
    }
    setUploadError("");
    setEntryDraft("");
    setEntryKind(null);
    setActivePanel("editor");
  };

  const handleDeleteFile = (path: string): void => {
    if (disabled || isHomepageFile(path)) return;
    const nextFiles = project.files.filter((file) => file.path !== path);
    updateProject({ ...project, files: nextFiles });
    if (selectedPath === path) setSelectedPath(nextFiles[0]?.path ?? "");
    if (previewPath === path) setPreviewPath(nextFiles[0]?.path ?? "");
    if (renamingPath === path) setRenamingPath(null);
  };

  const handleBeginRename = (path: string): void => {
    if (isHomepageFile(path)) return;
    const file = files.get(path);
    if (!file) return;
    setUploadError("");
    setRenamingPath(path);
    setRenameDraft(file.path.split("/").pop() ?? file.path);
  };

  const handleCancelRename = (): void => {
    setRenamingPath(null);
    setRenameDraft("");
  };

  const handleRenameFile = (path: string): void => {
    if (isHomepageFile(path)) return;
    const file = files.get(path);
    const nextName = renameDraft.trim();
    if (!file) return;
    if (
      !nextName ||
      nextName === "." ||
      nextName === ".." ||
      /[\\/]/.test(nextName)
    ) {
      setUploadError("Enter a file name without a folder path.");
      return;
    }

    const parentPath = path.split("/").slice(0, -1).join("/");
    const nextPath = normalizeProjectPath(
      [parentPath, nextName].filter(Boolean).join("/"),
    );
    if (!isSafeProjectPath(nextPath)) {
      setUploadError("That file name is not allowed in this project.");
      return;
    }
    if (nextPath === path) {
      setUploadError("");
      handleCancelRename();
      return;
    }
    const normalizedNextPath = nextPath.toLocaleLowerCase();
    const fileAlreadyExists = project.files.some(
      (candidate) =>
        candidate.path !== path &&
        candidate.path.toLocaleLowerCase() === normalizedNextPath,
    );
    const folderAlreadyExists = project.folders.some(
      (folder) => folder.toLocaleLowerCase() === normalizedNextPath,
    );
    if (fileAlreadyExists || folderAlreadyExists) {
      setUploadError("A file or folder with that name already exists.");
      return;
    }

    const referencedFiles = rewriteProjectReferences(
      project.files,
      path,
      nextPath,
    );
    const nextFiles = referencedFiles.map((candidate) => {
      if (candidate.path !== path) return candidate;
      return {
        ...candidate,
        path: nextPath,
        contentType:
          MIME_BY_EXTENSION[extensionForPath(nextPath)] ??
          candidate.contentType,
      };
    });
    updateProject({ ...project, files: nextFiles });
    if (selectedPath === path) setSelectedPath(nextPath);
    if (previewPath === path) setPreviewPath(nextPath);
    setUploadError("");
    handleCancelRename();
  };

  const handleMoveFile = (sourcePath: string, targetFolder: string): void => {
    const sourceFile = files.get(sourcePath);
    const normalizedTarget = normalizeProjectPath(targetFolder);
    if (!sourceFile || disabled) return;

    const sourceParent = normalizeProjectPath(sourcePath)
      .split("/")
      .slice(0, -1)
      .join("/");
    if (sourceParent === normalizedTarget) return;
    if (normalizeProjectPath(sourcePath).toLocaleLowerCase() === "index.html") {
      setUploadError(
        "index.html must stay in the project root because it is the storefront homepage.",
      );
      return;
    }

    const targetExists =
      normalizedTarget === "" ||
      project.folders.some(
        (folder) => normalizeProjectPath(folder) === normalizedTarget,
      ) ||
      project.files.some((file) =>
        normalizeProjectPath(file.path).startsWith(`${normalizedTarget}/`),
      );
    if (!targetExists) {
      setUploadError("Choose an existing folder for this file.");
      return;
    }

    const fileName =
      normalizeProjectPath(sourcePath).split("/").pop() ?? sourcePath;
    const nextPath = normalizeProjectPath(
      normalizedTarget ? `${normalizedTarget}/${fileName}` : fileName,
    );
    if (!isSafeProjectPath(nextPath)) {
      setUploadError("That folder is not allowed in this project.");
      return;
    }

    const normalizedNextPath = nextPath.toLocaleLowerCase();
    const fileAlreadyExists = project.files.some(
      (file) =>
        file.path !== sourcePath &&
        normalizeProjectPath(file.path).toLocaleLowerCase() ===
          normalizedNextPath,
    );
    const folderAlreadyExists = project.folders.some(
      (folder) =>
        normalizeProjectPath(folder).toLocaleLowerCase() === normalizedNextPath,
    );
    if (fileAlreadyExists || folderAlreadyExists) {
      setUploadError(
        "A file or folder with that name already exists in the destination.",
      );
      return;
    }

    const rewrittenFiles = rewriteProjectReferences(
      project.files,
      sourcePath,
      nextPath,
    );
    const nextFiles = rewrittenFiles.map((file) =>
      file.path === sourcePath ? { ...file, path: nextPath } : file,
    );
    updateProject({ ...project, files: nextFiles });
    if (selectedPath === sourcePath) setSelectedPath(nextPath);
    if (previewPath === sourcePath) setPreviewPath(nextPath);
    setSelectedFolder(normalizedTarget);
    if (normalizedTarget) {
      setExpandedFolders((current) => {
        const next = new Set(current);
        for (const parent of collectParentFolders(
          `${normalizedTarget}/placeholder`,
        ))
          next.add(parent);
        return next;
      });
    }
    setUploadError("");
  };

  const renderTreeEntries = (entries: FileTreeEntry[]): React.JSX.Element[] =>
    entries.map((entry) => {
      const isFolder = entry.kind === "folder";
      const isExpanded = isFolder && expandedFolders.has(entry.path);
      const canDragFile =
        !isFolder &&
        !disabled &&
        entry.path.toLocaleLowerCase() !== "index.html";
      const isProtectedHomepage = !isFolder && isHomepageFile(entry.path);
      const isRenaming =
        entry.kind === "file" &&
        !isProtectedHomepage &&
        renamingPath === entry.path;
      const treeEntryClass = `${styles.treeEntry} ${isFolder ? styles.folderEntry : ""} ${selectedPath === entry.path ? styles.selectedEntry : ""}`;
      const testId = `website-project-tree-${entry.kind}-${entry.path.replace(/\//g, "-")}`;

      const getDropDestination = (): string | null => {
        const dragged = draggedPathRef.current;
        if (!dragged || dragged.toLocaleLowerCase() === "index.html") return null;
        if (dragged === entry.path) return null;
        const destinationFolder = isFolder
          ? entry.path
          : entry.path.split("/").slice(0, -1).join("/");
        const sourceFolder = dragged.split("/").slice(0, -1).join("/");
        if (sourceFolder === destinationFolder) return null;
        return destinationFolder;
      };

      return (
        <div
          className={styles.treeNode}
          key={`${entry.kind}:${entry.path}`}
          data-kind={entry.kind}
        >
          <div
            className={styles.treeRow}
            onDragOver={(event) => {
              const destination = getDropDestination();
              if (destination === null) return;
              event.preventDefault();
              event.stopPropagation();
              if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
              if (dropTargetRowRef.current !== event.currentTarget) {
                dropTargetRowRef.current?.removeAttribute("data-drop-target");
                dropTargetRowRef.current
                  ?.querySelector(`.${styles.treeEntry}`)
                  ?.removeAttribute("data-drop-hint");
                event.currentTarget.setAttribute("data-drop-target", "true");
                const hint = destination ? `Move to ${destination}/` : "Move to root";
                event.currentTarget
                  .querySelector(`.${styles.treeEntry}`)
                  ?.setAttribute("data-drop-hint", hint);
                dropTargetRowRef.current = event.currentTarget;
              }
            }}
            onDragEnter={(event) => {
              const destination = getDropDestination();
              if (destination === null) return;
              event.preventDefault();
              event.stopPropagation();
              if (dropTargetRowRef.current === event.currentTarget) return;
              dropTargetRowRef.current?.removeAttribute("data-drop-target");
              dropTargetRowRef.current
                ?.querySelector(`.${styles.treeEntry}`)
                ?.removeAttribute("data-drop-hint");
              event.currentTarget.setAttribute("data-drop-target", "true");
              const hint = destination ? `Move to ${destination}/` : "Move to root";
              event.currentTarget
                .querySelector(`.${styles.treeEntry}`)
                ?.setAttribute("data-drop-hint", hint);
              dropTargetRowRef.current = event.currentTarget;
            }}
            onDragLeave={(event) => {
              if (
                event.relatedTarget &&
                event.currentTarget.contains(event.relatedTarget as Node | null)
              ) {
                return;
              }
              event.currentTarget.removeAttribute("data-drop-target");
              event.currentTarget
                .querySelector(`.${styles.treeEntry}`)
                ?.removeAttribute("data-drop-hint");
              if (dropTargetRowRef.current === event.currentTarget) {
                dropTargetRowRef.current = null;
              }
            }}
            onDrop={(event) => {
              const destination = getDropDestination();
              if (destination === null) return;
              event.preventDefault();
              event.stopPropagation();
              const sourcePath =
                event.dataTransfer.getData("application/x-website-project-file") ||
                draggedPathRef.current;
              if (sourcePath) {
                handleMoveFile(sourcePath, destination);
              }
              clearDragPresentation();
            }}
          >
            {(() => {
    if (isRenaming) {
        return (<div className={treeEntryClass} data-depth={entry.depth} data-test-id={testId}>
                <span className={styles.treeIcon} aria-hidden="true">
                  <FileTypeBadge path={entry.path}/>
                </span>
                <input className={styles.treeRenameInput} value={renameDraft} aria-label={`New name for ${entry.path}`} disabled={disabled} autoFocus onChange={(event) => setRenameDraft(event.target.value)} onKeyDown={(event) => {
                if (event.key === "Enter")
                    handleRenameFile(entry.path);
                if (event.key === "Escape")
                    handleCancelRename();
            }} data-test-id={`website-project-rename-input-${entry.path.replace(/\//g, "-")}`}/>
              </div>);
    }
    else {
        return (<button type="button" className={treeEntryClass} data-depth={entry.depth} onClick={() => activateTreeEntry(entry)} onDragStart={canDragFile
                ? (event) => {
                    if (event.dataTransfer) {
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("application/x-website-project-file", entry.path);
                        event.dataTransfer.setData("text/plain", entry.path);
                    }
                    draggedPathRef.current = entry.path;
                    setDragPresentation(entry.path);
                    const treeNode = event.currentTarget.closest('[data-kind="file"]');
                    if (treeNode instanceof HTMLElement) {
                        treeNode.classList.add(styles.draggingFile);
                        draggedTreeNodeRef.current = treeNode;
                    }
                }
                : undefined} onDragEnd={canDragFile ? clearDragPresentation : undefined} draggable={canDragFile} title={(() => {
                if (isFolder) {
                    return `${entry.path} · Drop a file here to move it into this folder`;
                }
                else {
                    if (entry.path.toLocaleLowerCase() === "index.html") {
                        return `${entry.path} · The storefront homepage stays in the project root`;
                    }
                    else {
                        return `${entry.path} · Drag into a folder or another file to move`;
                    }
                }
            })()} aria-label={(() => {
                if (isFolder) {
                    return `Folder ${entry.path}, ${isExpanded ? "expanded" : "collapsed"}; drop files here to move them`;
                }
                else {
                    if (entry.path.toLocaleLowerCase() === "index.html") {
                        return `File ${entry.path}; storefront homepage stays in project root`;
                    }
                    else {
                        return `File ${entry.path}; draggable into folders or other files`;
                    }
                }
            })()} aria-expanded={isFolder ? isExpanded : undefined} data-expanded={isFolder ? isExpanded : undefined} disabled={disabled} data-test-id={testId}>
                <span className={styles.treeIcon} aria-hidden="true">
                  {!isFolder ? (<FileTypeBadge path={entry.path}/>) : (<span className={styles.folderChevron} data-expanded={isExpanded}>
                      <svg viewBox="0 0 16 16" focusable="false">
                        <path d="m5.5 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>)}
                </span>
                <span className={styles.treeName}>{entry.name}</span>
              </button>);
    }
})()}
            {isFolder && !isRequiredRootFolder(entry.path) && (
              <div className={styles.treeActions}>
                <AppIconButton
                  size="small"
                  className={styles.fileDeleteButton}
                  aria-label={`Delete folder ${entry.path}`}
                  title={`Delete folder ${entry.path} and its contents`}
                  disabled={disabled}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleDeleteFolder(entry.path);
                  }}
                  data-test-id={`website-project-delete-folder-${entry.path.replace(/\//g, "-")}`}
                >
                  <Delete fontSize="small" />
                </AppIconButton>
              </div>
            )}
            {!isFolder && !isProtectedHomepage && (
              <div
                className={`${styles.treeActions} ${isRenaming ? styles.treeActionsEditing : ""}`}
              >
                {isRenaming ? (
                  <>
                    <AppIconButton
                      size="small"
                      className={styles.fileSaveButton}
                      aria-label={`Save file name ${renameDraft}`}
                      title="Save file name"
                      disabled={disabled}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleRenameFile(entry.path);
                      }}
                      data-test-id={`website-project-save-rename-${entry.path.replace(/\//g, "-")}`}
                    >
                      <CheckCircle fontSize="small" />
                    </AppIconButton>
                    <AppIconButton
                      size="small"
                      className={styles.fileCancelButton}
                      aria-label={`Cancel renaming ${entry.path}`}
                      title="Cancel rename"
                      disabled={disabled}
                      onClick={(event) => {
                        event.stopPropagation();
                        handleCancelRename();
                      }}
                      data-test-id={`website-project-cancel-rename-${entry.path.replace(/\//g, "-")}`}
                    >
                      <CancelOutlined fontSize="small" />
                    </AppIconButton>
                  </>
                ) : (
                  <AppIconButton
                    size="small"
                    className={styles.fileEditButton}
                    aria-label={`Rename ${entry.path}`}
                    title={`Rename ${entry.path}`}
                    disabled={disabled}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleBeginRename(entry.path);
                    }}
                    data-test-id={`website-project-rename-${entry.path.replace(/\//g, "-")}`}
                  >
                    <EditOutlined fontSize="small" />
                  </AppIconButton>
                )}
                {!isRenaming && (
                  <AppIconButton
                    size="small"
                    className={styles.fileDeleteButton}
                    aria-label={`Delete ${entry.path}`}
                    title={`Delete ${entry.path}`}
                    disabled={disabled}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleDeleteFile(entry.path);
                    }}
                    data-test-id={`website-project-delete-${entry.path.replace(/\//g, "-")}`}
                  >
                    <Delete fontSize="small" />
                  </AppIconButton>
                )}
              </div>
            )}
          </div>
          {isFolder && isExpanded && (entry.children?.length ?? 0) > 0 && (
            <div
              className={styles.treeChildren}
              role="presentation"
              aria-label={`${entry.name} contents`}
            >
              {renderTreeEntries(entry.children ?? [])}
            </div>
          )}
        </div>
      );
    });

  const handleDeleteFolder = (path: string): void => {
    if (disabled || isRequiredRootFolder(path)) return;
    const prefix = `${path}/`;
    const nextFiles = project.files.filter(
      (file) => !file.path.startsWith(prefix),
    );
    const nextFolders = project.folders.filter(
      (folder) => folder !== path && !folder.startsWith(prefix),
    );
    updateProject({ ...project, folders: nextFolders, files: nextFiles });
    if (selectedPath.startsWith(prefix))
      setSelectedPath(nextFiles[0]?.path ?? "");
    if (selectedFolder === path || selectedFolder.startsWith(prefix))
      setSelectedFolder("");
    if (renamingPath?.startsWith(prefix)) setRenamingPath(null);
    setExpandedFolders(
      (current) =>
        new Set(
          [...current].filter(
            (folder) => folder !== path && !folder.startsWith(prefix),
          ),
        ),
    );
  };

  const handleFileContentChange = (content: string): void => {
    if (!selectedFile) return;
    updateProject({
      ...project,
      files: project.files.map((file) =>
        file.path === selectedPath
          ? { ...file, content, contentEncoding: "UTF-8" }
          : file,
      ),
    });
  };

  const renderFileContent = (): React.JSX.Element => {
    if (!selectedFile) {
      return (
        <div className={styles.emptyEditor}>
          <InsertDriveFile aria-hidden="true" />
          <AppTypography variant="subtitle1">
            Choose a file to edit
          </AppTypography>
          <AppTypography variant="body2">
            Import a website folder or create your first file.
          </AppTypography>
        </div>
      );
    }
    if (selectedFile.contentEncoding === "BASE64") {
      if (selectedFile.contentType.startsWith("image/")) {
        return (
          <div className={styles.assetPreview}>
            <img src={toDataUrl(selectedFile)} alt={selectedFile.path} />
            <AppTypography variant="body2">{selectedFile.path}</AppTypography>
          </div>
        );
      }
      return (
        <div className={styles.binaryPreview}>
          <InsertDriveFile aria-hidden="true" />
          <AppTypography variant="subtitle1">Binary asset</AppTypography>
          <AppTypography variant="body2">
            This file is included in the published project.
          </AppTypography>
        </div>
      );
    }
    return (
      <CodeEditorInput
        value={selectedFile.content}
        onChange={handleFileContentChange}
        language={getLanguage(selectedFile.path)}
        showLanguageSelector={false}
        formatOnLoad={["html", "css", "javascript", "typescript"].includes(
          getLanguage(selectedFile.path),
        )}
        maxHeight="58vh"
        label={selectedFile.path}
        disabled={disabled}
      />
    );
  };

  const sidebarChildren = (
    <>
      <input
        ref={folderInputRef}
        className={styles.hiddenInput}
        type="file"
        multiple
        aria-label="Import website folder"
        onChange={(event) => void importFolder(event)}
        onClick={(event) => {
          const input = event.currentTarget;
          input.setAttribute("webkitdirectory", "");
          input.setAttribute("directory", "");
        }}
      />
      <input
        ref={filesInputRef}
        className={styles.hiddenInput}
        type="file"
        multiple
        aria-label="Upload website files"
        onChange={(event) => void importFolder(event)}
      />
      <div
        ref={fileTreeRef}
        className={styles.fileTree}
        role="tree"
        tabIndex={0}
        aria-label="Website project files"
        data-test-id="website-project-file-tree"
        onDragOver={(event) => {
          const dragged = draggedPathRef.current;
          if (!dragged || dragged.toLocaleLowerCase() === "index.html") return;
          const sourceFolder = dragged.split("/").slice(0, -1).join("/");
          if (!sourceFolder) return;
          if (
            event.target instanceof HTMLElement &&
            event.target.closest(`.${styles.treeRow}`)
          ) {
            return;
          }
          event.preventDefault();
          event.dataTransfer.dropEffect = "move";
          if (!fileTreeRef.current?.hasAttribute("data-drop-target")) {
            fileTreeRef.current?.setAttribute("data-drop-target", "root");
          }
        }}
        onDragLeave={(event) => {
          if (
            event.relatedTarget &&
            event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            return;
          }
          fileTreeRef.current?.removeAttribute("data-drop-target");
        }}
        onDrop={(event) => {
          const dragged = draggedPathRef.current;
          if (!dragged || dragged.toLocaleLowerCase() === "index.html") return;
          const sourceFolder = dragged.split("/").slice(0, -1).join("/");
          if (!sourceFolder) return;
          if (
            event.target instanceof HTMLElement &&
            event.target.closest(`.${styles.treeRow}`)
          ) {
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          handleMoveFile(dragged, "");
          clearDragPresentation();
        }}
      >
        {fileTree.length === 0 ? (
          <div className={styles.fileTreeEmpty}>No files yet</div>
        ) : (
          renderTreeEntries(fileTree)
        )}
        <div
          className={styles.rootDropZone}
          data-test-id="website-project-root-drop-zone"
          onDragOver={(event) => {
            if (!draggedPathRef.current?.includes("/")) return;
            event.preventDefault();
            event.stopPropagation();
            event.dataTransfer.dropEffect = "move";
            event.currentTarget.setAttribute("data-drop-target", "true");
          }}
          onDragLeave={(event) => {
            event.currentTarget.removeAttribute("data-drop-target");
          }}
          onDrop={(event) => {
            const dragged = draggedPathRef.current;
            if (!dragged?.includes("/")) return;
            event.preventDefault();
            event.stopPropagation();
            handleMoveFile(dragged, "");
            clearDragPresentation();
          }}
        >
          Move to project root
        </div>
      </div>
    </>
  );
  const sidebarFooter = (
    <div className={styles.projectStats}>
      <span>{project.folders.length} folders</span>
      <span>{project.files.length} files</span>
      <span>{(totalBytes / 1024).toFixed(0)} KB</span>
    </div>
  );
  const sidebarRenderProps: WebsiteProjectEditorSidebarRenderProps = {
    data: {
      folders: project.folders,
      files: project.files.map((file) => ({ path: file.path })),
    },
    selectedPath,
    selectedFolderPath: selectedFolder,
    expandedFolders: [...expandedFolders],
    disabled,
    onSelectFile: (path) => {
      const file = files.get(normalizeProjectPath(path));
      if (file) activateTreeEntry({ path: file.path, name: file.path.split("/").pop() ?? file.path, depth: 1, kind: "file" });
    },
    onSelectFolder: (path) => setSelectedFolder(normalizeProjectPath(path)),
    onToggleFolder: (path) => {
      const normalizedPath = normalizeProjectPath(path);
      setExpandedFolders((current) => {
        const next = new Set(current);
        if (next.has(normalizedPath)) next.delete(normalizedPath);
        else next.add(normalizedPath);
        return next;
      });
    },
    onImportFolder: () => folderInputRef.current?.click(),
    onUploadFiles: () => filesInputRef.current?.click(),
    onNewFile: () => {
      setEntryKind("file");
      setEntryDraft("untitled.html");
    },
    onNewFolder: () => {
      setEntryKind("folder");
      setEntryDraft("new-folder");
    },
    children: sidebarChildren,
    footer: sidebarFooter,
  };

  return (
    <AppBox
      className={`${styles.root} ${className ?? ""}`.trim()}
      data-test-id="website-project-editor"
    >
        {entryKind && (
          <div className={styles.createEntry}>
            <label htmlFor="website-project-entry-name">
              {entryKind === "folder" ? "Folder name" : "File name"}
              {selectedFolder && <span> in {selectedFolder}/</span>}
            </label>
            <input
              id="website-project-entry-name"
              value={entryDraft}
              onChange={(event) => setEntryDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleCreateEntry();
                if (event.key === "Escape") setEntryKind(null);
              }}
              autoFocus
              data-test-id="website-project-entry-name"
            />
            <AppButton
              size="small"
              onClick={handleCreateEntry}
              data-test-id="website-project-create-entry"
            >
              Create
            </AppButton>
            <AppButton
              size="small"
              variant="text"
              onClick={() => setEntryKind(null)}
            >
              Cancel
            </AppButton>
          </div>
        )}

        {uploadError && (
          <div className={styles.error} role="alert">
            {uploadError}
          </div>
        )}

        <div className={styles.workspace}>
          {renderSidebarNavigation ? (
            renderSidebarNavigation(sidebarRenderProps)
          ) : (
            <aside className={styles.filePane} aria-label="Website project files">
            <div className={styles.filePaneHeading}>
              <span className={styles.explorerLabel}>EXPLORER</span>
              <div
                className={styles.explorerActions}
                role="toolbar"
                aria-label="Project file actions"
              >
                <AppIconButton
                  size="small"
                  className={styles.explorerAction}
                  aria-label="Import folder"
                  title="Import folder"
                  onClick={() => folderInputRef.current?.click()}
                  disabled={disabled}
                  data-test-id="website-project-import-folder"
                >
                  <DriveFolderUpload fontSize="small" />
                </AppIconButton>
                <AppIconButton
                  size="small"
                  className={styles.explorerAction}
                  aria-label="Upload files"
                  title="Upload files"
                  onClick={() => filesInputRef.current?.click()}
                  disabled={disabled}
                  data-test-id="website-project-upload-files"
                >
                  <UploadFile fontSize="small" />
                </AppIconButton>
                <AppIconButton
                  size="small"
                  className={styles.explorerAction}
                  aria-label="New file"
                  title="New file"
                  onClick={() => {
                    setEntryKind("file");
                    setEntryDraft("untitled.html");
                  }}
                  disabled={disabled}
                  data-test-id="website-project-add-file"
                >
                  <NoteAddOutlined fontSize="small" />
                </AppIconButton>
                <AppIconButton
                  size="small"
                  className={styles.explorerAction}
                  aria-label="New folder"
                  title="New folder"
                  onClick={() => {
                    setEntryKind("folder");
                    setEntryDraft("new-folder");
                  }}
                  disabled={disabled}
                  data-test-id="website-project-add-folder"
                >
                  <CreateNewFolderOutlined fontSize="small" />
                </AppIconButton>
              </div>
            </div>
            {sidebarChildren}
            {sidebarFooter}
          </aside>
          )}

          <section
            className={styles.editorPane}
            aria-label="Project editor and preview"
          >
            <div className={styles.editorToolbar}>
              <div className={styles.activeFile}>
                <InsertDriveFile fontSize="small" />
                <span>
                  {activePanel === "preview"
                    ? "index.html · live preview"
                    : selectedPath || "No file selected"}
                </span>
              </div>
              <div
                className={styles.panelTabs}
                role="tablist"
                aria-label="Editor view"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePanel === "editor"}
                  className={
                    activePanel === "editor" ? styles.activePanelTab : ""
                  }
                  onClick={() => setActivePanel("editor")}
                  data-test-id="website-project-editor-tab"
                >
                  Editor
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePanel === "preview"}
                  className={
                    activePanel === "preview" ? styles.activePanelTab : ""
                  }
                  onClick={() => setActivePanel("preview")}
                  data-test-id="website-project-preview-tab"
                >
                  <Visibility fontSize="small" /> Preview
                </button>
              </div>
            </div>
            {activePanel === "editor" ? (
              <div className={styles.codeSurface}>{renderFileContent()}</div>
            ) : (
              <iframe
                key={previewPath}
                ref={previewFrameRef}
                title="Website project preview"
                className={styles.previewFrame}
                srcDoc={previewDocument}
                sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
                height={previewHeight}
                data-test-id="website-project-preview"
              />
            )}
            <div className={styles.editorFooter}>
              <span>
                <strong>Homepage</strong>{" "}
                {project.files.some((file) => isHomepageFile(file.path))
                  ? "index.html"
                  : "Add index.html to enable preview and publish"}
              </span>
              <span>Changes save when you update the template</span>
            </div>
          </section>
        </div>
      </AppBox>
  );
};

export default WebsiteProjectEditor;
