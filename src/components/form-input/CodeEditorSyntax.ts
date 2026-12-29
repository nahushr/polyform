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
      index = next - 1;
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

function formatBraceCode(source: string, isCss = false): string {
  let result = "";
  let depth = 0;
  let parenDepth = 0;
  const indent = (): string => "  ".repeat(Math.max(0, depth));
  const appendNewLine = (): void => {
    result = result.trimEnd();
    if (result) result += "\n";
    result += indent();
  };

  let index = 0;
  while (index < source.length) {
    const character = source[index] ?? "";
    const next = source[index + 1] ?? "";
    if (isQuote(character)) {
      const end = readQuotedEnd(source, index);
      result += source.slice(index, end);
      index = end;
      continue;
    }
    if (character === "/" && next === "/") {
      const end = readLineCommentEnd(source, index);
      result += source.slice(index, end);
      index = end;
      continue;
    }
    if (character === "/" && next === "*") {
      const end = readBlockCommentEnd(source, index);
      result += source.slice(index, end);
      index = end;
      continue;
    }

    switch (character) {
      case "(":
        parenDepth += 1;
        result += character;
        break;
      case ")":
        parenDepth = Math.max(0, parenDepth - 1);
        result += character;
        break;
      case "{":
        result = result.trimEnd();
        if (result && !result.endsWith("\n")) result += " ";
        result += "{";
        depth += 1;
        appendNewLine();
        break;
      case "}": {
        depth = Math.max(0, depth - 1);
        appendNewLine();
        result += "}";
        const upcoming = source[nextNonWhitespaceIndex(source, index + 1)] ?? "";
        if (upcoming && upcoming !== "}" && upcoming !== ";" && upcoming !== "," && upcoming !== ")") {
          appendNewLine();
          if (isCss && depth === 0) result += "\n";
        }
        break;
      }
      case ";": {
        result = result.trimEnd() + ";";
        const upcoming = source[nextNonWhitespaceIndex(source, index + 1)] ?? "";
        if (parenDepth === 0 && upcoming && upcoming !== "}") appendNewLine();
        break;
      }
      case "\r":
        break;
      case "\n":
        if (!result.trimEnd().endsWith("{") && !result.trimEnd().endsWith(";")) appendNewLine();
        break;
      case " ":
      case "\t":
        if (result && !result.endsWith(" ") && !result.endsWith("\n")) result += " ";
        break;
      default:
        result += character;
    }
    index += 1;
  }

  const cleaned: string[] = [];
  let previousBlank = false;
  for (const rawLine of result.split("\n")) {
    const line = rawLine.trimEnd();
    const blank = line.length === 0;
    if (!blank || !previousBlank) cleaned.push(line);
    previousBlank = blank;
  }
  return cleaned.join("\n").trim();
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

function tokenizeMarkup(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  let insideTag = false;
  let expectingTagName = false;
  while (index < source.length) {
    if (!insideTag && source.startsWith("<!--", index)) {
      const closing = source.indexOf("-->", index + 4);
      const end = closing < 0 ? source.length : closing + 3;
      addToken(result, source, index, end, "comment");
      index = end;
      continue;
    }
    if (!insideTag && source.startsWith("<!", index)) {
      const closing = source.indexOf(">", index + 2);
      const end = closing < 0 ? source.length : closing + 1;
      addToken(result, source, index, end, "keyword");
      index = end;
      continue;
    }
    if (!insideTag && source[index] === "<") {
      const closeStart = source[index + 1] === "/" ? index + 2 : index + 1;
      const bracketEnd = closeStart === index + 2 ? closeStart : index + 1;
      addToken(result, source, index, bracketEnd, "operator");
      index = bracketEnd;
      insideTag = true;
      expectingTagName = true;
      continue;
    }
    if (!insideTag) {
      const start = index;
      while (index < source.length && source[index] !== "<") index += 1;
      addToken(result, source, start, index);
      continue;
    }
    const character = source[index] ?? "";
    if (isWhitespace(character)) {
      const start = index;
      while (index < source.length && isWhitespace(source[index] ?? "")) index += 1;
      addToken(result, source, start, index);
      continue;
    }
    if (source.startsWith("/>", index)) {
      addToken(result, source, index, index + 2, "operator");
      index += 2;
      insideTag = false;
      continue;
    }
    if (character === ">") {
      addToken(result, source, index, index + 1, "operator");
      index += 1;
      insideTag = false;
      continue;
    }
    if (isQuote(character)) {
      const end = readQuotedEnd(source, index);
      addToken(result, source, index, end, "string");
      index = end;
      continue;
    }
    if (character === "=") {
      addToken(result, source, index, index + 1, "operator");
      index += 1;
      continue;
    }
    const end = readMarkupNameEnd(source, index);
    if (end > index) {
      addToken(result, source, index, end, expectingTagName ? "tag" : "attr");
      expectingTagName = false;
      index = end;
      continue;
    }
    addToken(result, source, index, index + 1);
    index += 1;
  }
  return result;
}

function tokenizeCss(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  while (index < source.length) {
    const character = source[index] ?? "";
    if (source.startsWith("/*", index)) {
      const end = readBlockCommentEnd(source, index);
      addToken(result, source, index, end, "comment");
      index = end;
      continue;
    }
    if (isQuote(character)) {
      const end = readQuotedEnd(source, index);
      addToken(result, source, index, end, "string");
      index = end;
      continue;
    }
    if (character === "@") {
      const end = readIdentifierEnd(source, index + 1);
      addToken(result, source, index, end, "keyword");
      index = Math.max(end, index + 1);
      continue;
    }
    if (character === "." || character === "#" || character === ":") {
      const end = readMarkupNameEnd(source, index + 1);
      if (end > index + 1) {
        const candidate = source.slice(index + 1, end);
        const isColor = character === "#" && candidate.length >= 3 && candidate.length <= 8 && [...candidate].every((part) => isDigit(part) || "abcdefABCDEF".includes(part));
        addToken(result, source, index, end, isColor ? "number" : "selector");
        index = end;
        continue;
      }
    }
    if (isDigit(character)) {
      let end = readNumberEnd(source, index);
      while (end < source.length && isIdentifierPart(source[end] ?? "")) end += 1;
      if (source[end] === "%") end += 1;
      addToken(result, source, index, end, "number");
      index = end;
      continue;
    }
    if (isIdentifierStart(character) || character === "-") {
      const end = readMarkupNameEnd(source, index);
      const next = nextNonWhitespaceIndex(source, end);
      const kind: TokenKind = source[next] === ":" ? "property" : source[next] === "(" ? "function" : "property";
      addToken(result, source, index, end, kind);
      index = end;
      continue;
    }
    if ("{}();:,".includes(character)) {
      addToken(result, source, index, index + 1, "operator");
      index += 1;
      continue;
    }
    const start = index;
    index += 1;
    while (index < source.length && !isWhitespace(source[index] ?? "") && !"{}();:,".includes(source[index] ?? "")) index += 1;
    addToken(result, source, start, index);
  }
  return result;
}

function tokenizeJson(source: string): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  while (index < source.length) {
    const character = source[index] ?? "";
    if (isWhitespace(character)) {
      const start = index;
      while (index < source.length && isWhitespace(source[index] ?? "")) index += 1;
      addToken(result, source, start, index);
      continue;
    }
    if (isQuote(character)) {
      const end = readQuotedEnd(source, index);
      const next = nextNonWhitespaceIndex(source, end);
      addToken(result, source, index, end, source[next] === ":" ? "property" : "string");
      index = end;
      continue;
    }
    if (isIdentifierStart(character)) {
      const end = readIdentifierEnd(source, index);
      const word = source.slice(index, end);
      const kind = word === "true" || word === "false" || word === "null" ? "keyword" : undefined;
      addToken(result, source, index, end, kind);
      index = end;
      continue;
    }
    if (isDigit(character) || (character === "-" && isDigit(source[index + 1] ?? ""))) {
      const end = readNumberEnd(source, character === "-" ? index + 1 : index);
      addToken(result, source, index, end, "number");
      index = end;
      continue;
    }
    if ("{}[],:".includes(character)) addToken(result, source, index, index + 1, "operator");
    else addToken(result, source, index, index + 1);
    index += 1;
  }
  return result;
}

function tokenizeCode(source: string, language: CodeLanguage): CodeToken[] {
  const result: CodeToken[] = [];
  let index = 0;
  const pythonComments = language === "python" || language === "yaml";
  while (index < source.length) {
    const character = source[index] ?? "";
    const next = source[index + 1] ?? "";
    if (isWhitespace(character)) {
      const start = index;
      while (index < source.length && isWhitespace(source[index] ?? "")) index += 1;
      addToken(result, source, start, index);
      continue;
    }
    if ((pythonComments && character === "#") || (!pythonComments && character === "/" && next === "/") || (language === "sql" && character === "-" && next === "-")) {
      const end = readLineCommentEnd(source, index);
      addToken(result, source, index, end, "comment");
      index = end;
      continue;
    }
    if (character === "/" && next === "*") {
      const end = readBlockCommentEnd(source, index);
      addToken(result, source, index, end, "comment");
      index = end;
      continue;
    }
    if (isQuote(character)) {
      const end = readQuotedEnd(source, index);
      addToken(result, source, index, end, "string");
      index = end;
      continue;
    }
    if (isDigit(character)) {
      const end = readNumberEnd(source, index);
      addToken(result, source, index, end, "number");
      index = end;
      continue;
    }
    if (isIdentifierStart(character)) {
      const end = readIdentifierEnd(source, index);
      const word = source.slice(index, end);
      const nextCharacter = source[nextNonWhitespaceIndex(source, end)] ?? "";
      let kind: TokenKind | undefined;
      if (KEYWORDS[language]?.has(word.toLowerCase())) kind = "keyword";
      else if (nextCharacter === "(") kind = "function";
      addToken(result, source, index, end, kind);
      index = end;
      continue;
    }
    const pair = character + next;
    if (["===", "!=="].includes(source.slice(index, index + 3))) {
      addToken(result, source, index, index + 3, "operator");
      index += 3;
      continue;
    }
    if (["=>", "==", "!=", "<=", ">=", "&&", "||"].includes(pair)) {
      addToken(result, source, index, index + 2, "operator");
      index += 2;
      continue;
    }
    if ("+-*/%=<>!&|^".includes(character)) addToken(result, source, index, index + 1, "operator");
    else addToken(result, source, index, index + 1);
    index += 1;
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
