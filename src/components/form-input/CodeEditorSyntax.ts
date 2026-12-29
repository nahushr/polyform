export const CODE_LANGUAGES = [
  { value: "typescript", label: "TypeScript" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C / C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "sql", label: "SQL" },
  { value: "json", label: "JSON" },
  { value: "yaml", label: "YAML" },
  { value: "xml", label: "XML" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "scss", label: "SCSS" },
  { value: "markdown", label: "Markdown" },
  { value: "plain-text", label: "Plain text" },
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number]["value"];
export type TokenKind =
  | "keyword"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "tag"
  | "attr"
  | "property"
  | "selector"
  | "function";

export interface CodeToken {
  text: string;
  kind?: TokenKind;
  start: number;
}

const VOID_TAGS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
  "meta", "param", "source", "track", "wbr",
]);

const KEYWORDS: Partial<Record<CodeLanguage, ReadonlySet<string>>> = {
  sql: new Set("select from where join left right inner outer on as distinct order by group having limit insert into values update set delete create table null is not and or like ilike in true false case when then else end count sum avg desc asc".split(" ")),
  javascript: new Set("const let var function return if else for while class new import export from async await try catch throw null undefined true false default interface type".split(" ")),
  typescript: new Set("const let var function return if else for while class new import export from async await try catch throw null undefined true false default interface type string number boolean void".split(" ")),
  python: new Set("def return if elif else for while class import from as async await try except raise none true false and or not in is pass".split(" ")),
  java: new Set("public private protected static final void int long float double boolean class new return if else for while import package null true false".split(" ")),
  cpp: new Set("int float double char bool void class struct const auto return if else for while include using namespace true false nullptr".split(" ")),
  go: new Set("package import func return if else for range type struct interface var const nil true false go defer".split(" ")),
  rust: new Set("fn let mut pub use mod struct enum impl trait return if else match loop while for in self true false none some".split(" ")),
  php: new Set("function return if else foreach as class public private static new echo null true false".split(" ")),
};

const isWhitespace = (value: string): boolean =>
  value === " " || value === "\t" || value === "\n" || value === "\r";

const isDigit = (value: string): boolean => value >= "0" && value <= "9";

const isIdentifierStart = (value: string): boolean =>
  (value >= "a" && value <= "z") ||
  (value >= "A" && value <= "Z") ||
  value === "_" || value === "$";

const isIdentifierPart = (value: string): boolean => isIdentifierStart(value) || isDigit(value);

const isQuote = (value: string): boolean => value === "'" || value === "\"" || value === "`";

function readIdentifierEnd(source: string, start: number): number {
  let end = start + 1;
  while (end < source.length && isIdentifierPart(source[end] ?? "")) end += 1;
  return end;
}

function readMarkupNameEnd(source: string, start: number): number {
  let end = start;
  while (end < source.length) {
    const character = source[end] ?? "";
    if (!isIdentifierPart(character) && character !== "-" && character !== ":" && character !== ".") break;
    end += 1;
  }
  return end;
}

function readNumberEnd(source: string, start: number): number {
  let end = start;
  let hasDecimal = false;
  while (end < source.length) {
    const character = source[end] ?? "";
    if (isDigit(character)) {
      end += 1;
      continue;
    }
    if (character === "." && !hasDecimal && isDigit(source[end + 1] ?? "")) {
      hasDecimal = true;
      end += 1;
      continue;
    }
    break;
  }
  return end;
}

function readQuotedEnd(source: string, start: number): number {
  const quote = source[start] ?? "";
  let end = start + 1;
  while (end < source.length) {
    const character = source[end] ?? "";
    if (character === "\\") {
      end += 2;
      continue;
    }
    if (character === quote) return end + 1;
    end += 1;
  }
  return source.length;
}

function readLineCommentEnd(source: string, start: number): number {
  let end = start;
  while (end < source.length && source[end] !== "\n") end += 1;
  return end;
}

function readBlockCommentEnd(source: string, start: number): number {
  const closing = source.indexOf("*/", start + 2);
  return closing < 0 ? source.length : closing + 2;
}

function nextNonWhitespaceIndex(source: string, start: number): number {
  let index = start;
  while (index < source.length && isWhitespace(source[index] ?? "")) index += 1;
  return index;
}

function addToken(
  result: CodeToken[],
  source: string,
  start: number,
  end: number,
  kind?: TokenKind,
): void {
  if (end > start) result.push({ text: source.slice(start, end), start, kind });
}

function splitAdjacentHtmlTags(source: string): string {
  let result = "";
  let quote = "";
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index] ?? "";
    result += character;
    if (quote) {
      if (character === "\\") {
        result += source[index + 1] ?? "";
        index += 1;
      } else if (character === quote) {
        quote = "";
      }
      continue;
    }
    if (isQuote(character)) {
      quote = character;
      continue;
    }
    if (character !== ">") continue;
    const next = nextNonWhitespaceIndex(source, index + 1);
    if (source[next] === "<") {
      result += "\n";
    }
  }
  return result;
}

function readHtmlTagName(line: string): string {
  if (!line.startsWith("<") || line.startsWith("<!")) return "";
  let start = 1;
  if (line[start] === "/") start += 1;
  if (!isIdentifierStart(line[start] ?? "")) return "";
  const end = readMarkupNameEnd(line, start);
  return line.slice(start, end).toLowerCase();
}

function formatHtml(source: string): string {
  let depth = 0;
  const lines: string[] = [];
  const expanded = splitAdjacentHtmlTags(source.trim());
  for (const rawLine of expanded.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    const isClosing = line.startsWith("</");
    const tagName = readHtmlTagName(line);
    if (isClosing) depth = Math.max(0, depth - 1);
    lines.push(`${"  ".repeat(depth)}${line}`);
    const opensContainer = tagName && !isClosing && !line.endsWith("/>") && !line.includes("</") && !VOID_TAGS.has(tagName);
    if (opensContainer) depth += 1;
  }
  return lines.join("\n");
}

function formatMarkdown(source: string): string {
  const lines = source.split("\r\n").join("\n").split("\r").join("\n").split("\n");
  const result: string[] = [];
  let previousBlank = true;
  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const blank = line.length === 0;
    if (!blank || !previousBlank) result.push(line);
    previousBlank = blank;
  }
  return result.join("\n").trim();
}

interface BraceFormatState {
  result: string;
  depth: number;
  parenDepth: number;
}

function appendBraceNewLine(state: BraceFormatState): void {
  state.result = state.result.trimEnd();
  if (state.result) state.result += "\n";
  state.result += "  ".repeat(Math.max(0, state.depth));
}

function appendBraceStringOrComment(source: string, index: number, state: BraceFormatState): number | undefined {
  const character = source[index] ?? "";
  const next = source[index + 1] ?? "";
  if (isQuote(character)) {
    const end = readQuotedEnd(source, index);
    state.result += source.slice(index, end);
    return end;
  }
  if (character === "/" && next === "/") {
    const end = readLineCommentEnd(source, index);
    state.result += source.slice(index, end);
    return end;
  }
  if (character === "/" && next === "*") {
    const end = readBlockCommentEnd(source, index);
    state.result += source.slice(index, end);
    return end;
  }
  return undefined;
}

function formatClosingBrace(source: string, index: number, state: BraceFormatState, isCss: boolean): void {
  state.depth = Math.max(0, state.depth - 1);
  appendBraceNewLine(state);
  state.result += "}";
  const upcoming = source[nextNonWhitespaceIndex(source, index + 1)] ?? "";
  if (!upcoming || upcoming === "}" || upcoming === ";" || upcoming === "," || upcoming === ")") return;
  appendBraceNewLine(state);
  if (isCss && state.depth === 0) state.result += "\n";
}

function formatBraceCharacter(source: string, index: number, state: BraceFormatState, isCss: boolean): void {
  const character = source[index] ?? "";
  switch (character) {
    case "(":
      state.parenDepth += 1;
      state.result += character;
      return;
    case ")":
      state.parenDepth = Math.max(0, state.parenDepth - 1);
      state.result += character;
      return;
    case "{":
      state.result = state.result.trimEnd();
      if (state.result && !state.result.endsWith("\n")) state.result += " ";
      state.result += "{";
      state.depth += 1;
      appendBraceNewLine(state);
      return;
    case "}":
      formatClosingBrace(source, index, state, isCss);
      return;
    case ";": {
      state.result = state.result.trimEnd() + ";";
      const upcoming = source[nextNonWhitespaceIndex(source, index + 1)] ?? "";
      if (state.parenDepth === 0 && upcoming && upcoming !== "}") appendBraceNewLine(state);
      return;
    }
    case "\r":
      return;
    case "\n": {
      const line = state.result.trimEnd();
      if (!line.endsWith("{") && !line.endsWith(";")) appendBraceNewLine(state);
      return;
    }
    case " ":
    case "\t":
      if (state.result && !state.result.endsWith(" ") && !state.result.endsWith("\n")) state.result += " ";
      return;
    default:
      state.result += character;
  }
}

function collapseBlankLines(source: string): string {
  const cleaned: string[] = [];
  let previousBlank = false;
  for (const rawLine of source.split("\n")) {
    const line = rawLine.trimEnd();
    const blank = line.length === 0;
    if (!blank || !previousBlank) cleaned.push(line);
    previousBlank = blank;
  }
  return cleaned.join("\n").trim();
}

function formatBraceCode(source: string, isCss = false): string {
  const state: BraceFormatState = { result: "", depth: 0, parenDepth: 0 };
  let index = 0;
  while (index < source.length) {
    const end = appendBraceStringOrComment(source, index, state);
    if (end !== undefined) {
      index = end;
      continue;
    }
    formatBraceCharacter(source, index, state, isCss);
    index += 1;
  }
  return collapseBlankLines(state.result);
}

const SQL_CLAUSES = new Set([
  "select", "from", "join", "left", "right", "inner", "full", "cross",
  "where", "having", "order", "group", "limit", "offset", "union",
  "insert", "update", "delete", "values", "set",
]);
const SQL_LOGIC = new Set(["and", "or"]);

function formatSql(source: string): string {
  const words = source.trim().split(/\s+/).filter(Boolean);
  return words.map((word, index) => {
    const lower = word.toLowerCase();
    const formatted = SQL_CLAUSES.has(lower) || SQL_LOGIC.has(lower) ? word.toUpperCase() : word;
    if (index === 0) return formatted;
    if (SQL_LOGIC.has(lower)) return `\n  ${formatted}`;
    if (SQL_CLAUSES.has(lower)) return `\n${formatted}`;
    return ` ${formatted}`;
  }).join("");
}

export function formatCodeSource(source: string, language: CodeLanguage): string {
  if (!source.trim()) return source;
  if (language === "json") {
    try {
      return `${JSON.stringify(JSON.parse(source), null, 2)}\n`;
    } catch {
      return source;
    }
  }
  if (language === "html" || language === "xml") return formatHtml(source);
  if (language === "css" || language === "scss") return formatBraceCode(source, true);
  if (language === "sql") return formatSql(source);
  if (language === "markdown" || language === "yaml" || language === "python") return formatMarkdown(source);
  if (["javascript", "typescript", "java", "cpp", "go", "rust", "php"].includes(language)) {
    return formatBraceCode(source);
  }
  return source;
}

interface TokenSpan {
  end: number;
  kind?: TokenKind;
}

interface MarkupSpan extends TokenSpan {
  insideTag: boolean;
  expectingTagName: boolean;
}

function scanMarkupText(source: string, index: number): MarkupSpan {
  if (source.startsWith("<!--", index)) {
    const closing = source.indexOf("-->", index + 4);
    return { end: closing < 0 ? source.length : closing + 3, kind: "comment", insideTag: false, expectingTagName: false };
  }
  if (source.startsWith("<!", index)) {
    const closing = source.indexOf(">", index + 2);
    return { end: closing < 0 ? source.length : closing + 1, kind: "keyword", insideTag: false, expectingTagName: false };
  }
  if (source[index] === "<") {
    const end = source[index + 1] === "/" ? index + 2 : index + 1;
    return { end, kind: "operator", insideTag: true, expectingTagName: true };
  }
  let end = index + 1;
  while (end < source.length && source[end] !== "<") end += 1;
  return { end, insideTag: false, expectingTagName: false };
}

function scanMarkupTag(source: string, index: number, expectingTagName: boolean): MarkupSpan {
  const character = source[index] ?? "";
  if (isWhitespace(character)) {
    let end = index + 1;
    while (end < source.length && isWhitespace(source[end] ?? "")) end += 1;
    return { end, insideTag: true, expectingTagName };
  }
  if (source.startsWith("/>", index)) return { end: index + 2, kind: "operator", insideTag: false, expectingTagName: false };
  if (character === ">") return { end: index + 1, kind: "operator", insideTag: false, expectingTagName: false };
  if (isQuote(character)) return { end: readQuotedEnd(source, index), kind: "string", insideTag: true, expectingTagName };
  if (character === "=") return { end: index + 1, kind: "operator", insideTag: true, expectingTagName };
  const nameEnd = readMarkupNameEnd(source, index);
  if (nameEnd > index) return { end: nameEnd, kind: expectingTagName ? "tag" : "attr", insideTag: true, expectingTagName: false };
  return { end: index + 1, insideTag: true, expectingTagName };
}

function tokenizeMarkup(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  let insideTag = false;
  let expectingTagName = false;
  while (index < source.length) {
    const span: MarkupSpan = insideTag
      ? scanMarkupTag(source, index, expectingTagName)
      : scanMarkupText(source, index);
    addToken(result, source, index, span.end, span.kind);
    index = span.end;
    insideTag = span.insideTag;
    expectingTagName = span.expectingTagName;
  }
  return result;
}

function isCssHexColor(value: string): boolean {
  if (value.length < 3 || value.length > 8) return false;
  return [...value].every((character) => isDigit(character) || "abcdefABCDEF".includes(character));
}

function scanCssSelector(source: string, index: number): TokenSpan | undefined {
  const character = source[index] ?? "";
  if (character !== "." && character !== "#" && character !== ":") return undefined;
  const end = readMarkupNameEnd(source, index + 1);
  if (end === index + 1) return undefined;
  const candidate = source.slice(index + 1, end);
  const kind: TokenKind = character === "#" && isCssHexColor(candidate) ? "number" : "selector";
  return { end, kind };
}

function scanCssNumber(source: string, index: number): TokenSpan {
  let end = readNumberEnd(source, index);
  while (end < source.length && isIdentifierPart(source[end] ?? "")) end += 1;
  if (source[end] === "%") end += 1;
  return { end, kind: "number" };
}

function scanCssIdentifier(source: string, index: number): TokenSpan | undefined {
  const character = source[index] ?? "";
  if (!isIdentifierStart(character) && character !== "-") return undefined;
  const end = Math.max(index + 1, readMarkupNameEnd(source, index));
  const next = nextNonWhitespaceIndex(source, end);
  const kind: TokenKind = source[next] === "(" ? "function" : "property";
  return { end, kind };
}

function scanCssToken(source: string, index: number): TokenSpan {
  const character = source[index] ?? "";
  if (source.startsWith("/*", index)) return { end: readBlockCommentEnd(source, index), kind: "comment" };
  if (isQuote(character)) return { end: readQuotedEnd(source, index), kind: "string" };
  if (character === "@") return { end: Math.max(index + 1, readIdentifierEnd(source, index + 1)), kind: "keyword" };
  const selector = scanCssSelector(source, index);
  if (selector) return selector;
  if (isDigit(character)) return scanCssNumber(source, index);
  const identifier = scanCssIdentifier(source, index);
  if (identifier) return identifier;
  if ("{}();:,".includes(character)) return { end: index + 1, kind: "operator" };
  let end = index + 1;
  while (end < source.length && !isWhitespace(source[end] ?? "") && !"{}();:,".includes(source[end] ?? "")) end += 1;
  return { end };
}

function tokenizeCss(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  while (index < source.length) {
    const span = scanCssToken(source, index);
    addToken(result, source, index, span.end, span.kind);
    index = span.end;
  }
  return result;
}

function isJsonNumberStart(source: string, index: number): boolean {
  const character = source[index] ?? "";
  return isDigit(character) || (character === "-" && isDigit(source[index + 1] ?? ""));
}

function scanJsonToken(source: string, index: number): TokenSpan {
  const character = source[index] ?? "";
  if (isWhitespace(character)) {
    let end = index + 1;
    while (end < source.length && isWhitespace(source[end] ?? "")) end += 1;
    return { end };
  }
  if (isQuote(character)) {
    const end = readQuotedEnd(source, index);
    const next = nextNonWhitespaceIndex(source, end);
    return { end, kind: source[next] === ":" ? "property" : "string" };
  }
  if (isIdentifierStart(character)) {
    const end = readIdentifierEnd(source, index);
    const word = source.slice(index, end);
    const kind: TokenKind | undefined = word === "true" || word === "false" || word === "null" ? "keyword" : undefined;
    return { end, kind };
  }
  if (isJsonNumberStart(source, index)) {
    const start = character === "-" ? index + 1 : index;
    return { end: readNumberEnd(source, start), kind: "number" };
  }
  if ("{}[],:".includes(character)) return { end: index + 1, kind: "operator" };
  return { end: index + 1 };
}

function tokenizeJson(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  while (index < source.length) {
    const span = scanJsonToken(source, index);
    addToken(result, source, index, span.end, span.kind);
    index = span.end;
  }
  return result;
}

function scanCodeComment(source: string, index: number, language: CodeLanguage): TokenSpan | undefined {
  const character = source[index] ?? "";
  const next = source[index + 1] ?? "";
  const hashComments = language === "python" || language === "yaml";
  const slashComment = !hashComments && character === "/" && next === "/";
  const sqlComment = language === "sql" && character === "-" && next === "-";
  if ((hashComments && character === "#") || slashComment || sqlComment) {
    return { end: readLineCommentEnd(source, index), kind: "comment" };
  }
  if (character === "/" && next === "*") return { end: readBlockCommentEnd(source, index), kind: "comment" };
  return undefined;
}

function scanCodeIdentifier(source: string, index: number, language: CodeLanguage): TokenSpan {
  const end = readIdentifierEnd(source, index);
  const word = source.slice(index, end).toLowerCase();
  const nextCharacter = source[nextNonWhitespaceIndex(source, end)] ?? "";
  let kind: TokenKind | undefined;
  if (KEYWORDS[language]?.has(word)) kind = "keyword";
  else if (nextCharacter === "(") kind = "function";
  return { end, kind };
}

function scanCodeOperator(source: string, index: number): TokenSpan {
  const character = source[index] ?? "";
  const triple = source.slice(index, index + 3);
  if (triple === "===" || triple === "!==") return { end: index + 3, kind: "operator" };
  const pair = character + (source[index + 1] ?? "");
  if (["=>", "==", "!=", "<=", ">=", "&&", "||"].includes(pair)) return { end: index + 2, kind: "operator" };
  return "+-*/%=<>!&|^".includes(character)
    ? { end: index + 1, kind: "operator" }
    : { end: index + 1 };
}

function scanCodeToken(source: string, index: number, language: CodeLanguage): TokenSpan {
  const character = source[index] ?? "";
  if (isWhitespace(character)) {
    let end = index + 1;
    while (end < source.length && isWhitespace(source[end] ?? "")) end += 1;
    return { end };
  }
  const comment = scanCodeComment(source, index, language);
  if (comment) return comment;
  if (isQuote(character)) return { end: readQuotedEnd(source, index), kind: "string" };
  if (isDigit(character)) return { end: readNumberEnd(source, index), kind: "number" };
  if (isIdentifierStart(character)) return scanCodeIdentifier(source, index, language);
  return scanCodeOperator(source, index);
}

function tokenizeCode(source: string, language: CodeLanguage): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  while (index < source.length) {
    const span = scanCodeToken(source, index, language);
    addToken(result, source, index, span.end, span.kind);
    index = span.end;
  }
  return result;
}

export function tokenizeSource(source: string, language: CodeLanguage): CodeToken[] {
  if (!source) return [{ text: "", start: 0 }];
  if (language === "html" || language === "xml") return tokenizeMarkup(source);
  if (language === "css" || language === "scss") return tokenizeCss(source);
  if (language === "json") return tokenizeJson(source);
  return tokenizeCode(source, language);
}
