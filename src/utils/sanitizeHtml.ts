const ALLOWED_TAGS = new Set([
  "a", "b", "blockquote", "br", "code", "del", "div", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "li", "ol", "p", "pre", "s", "span", "strong", "sub", "sup", "table", "tbody", "td", "th", "thead", "tr", "u", "ul",
]);
const VOID_TAGS = new Set(["br", "hr", "img"]);
const ALLOWED_STYLE = new Set(["background-color", "color", "font-family", "font-size", "font-style", "font-weight", "text-align", "text-decoration"]);

const escapeText = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const safeUrl = (value: string): boolean => {
  const trimmed = value.trim();
  return !/^(?:javascript|vbscript|file):/i.test(trimmed) && !/^data:/i.test(trimmed);
};

/** Small allow-list HTML sanitizer for PolyForm previews and text labels. */
export const sanitizeHtml = (html: string): string => {
  if (typeof DOMParser === "undefined") {
    return html
      .replace(/<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
      .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/\s+(?:href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data):[\s\S]*?\1/gi, "")
      .replace(/<(?!\/?(?:a|b|blockquote|br|code|del|div|em|h[1-6]|hr|i|img|li|ol|p|pre|s|span|strong|sub|sup|table|tbody|td|th|thead|tr|u|ul)(?:\s|>|\/))[^>]*>/gi, "");
  }

  const documentNode = new DOMParser().parseFromString(html, "text/html");
  const serialize = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return escapeText(node.textContent ?? "");
    if (!(node instanceof Element)) return Array.from(node.childNodes).map(serialize).join("");
    const tag = node.tagName.toLowerCase();
    const contents = Array.from(node.childNodes).map(serialize).join("");
    if (!ALLOWED_TAGS.has(tag)) return contents;

    const attributes: string[] = [];
    for (const attribute of Array.from(node.attributes)) {
      const name = attribute.name.toLowerCase();
      const value = attribute.value;
      if (name === "style") {
        const styles = value.split(";").map((rule) => rule.trim()).filter(Boolean).flatMap((rule) => {
          const separator = rule.indexOf(":");
          if (separator < 0) return [];
          const property = rule.slice(0, separator).trim().toLowerCase();
          const styleValue = rule.slice(separator + 1).trim();
          if (!ALLOWED_STYLE.has(property) || /url\s*\(|expression\s*\(/i.test(styleValue)) return [];
          return [`${property}: ${styleValue}`];
        });
        if (styles.length) attributes.push(`style="${styles.join("; ").replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`);
      } else if (["href", "src"].includes(name) && safeUrl(value)) {
        attributes.push(`${name}="${value.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`);
      } else if (["alt", "title", "target", "rel"].includes(name)) {
        attributes.push(`${name}="${value.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`);
      }
    }
    if (tag === "a" && attributes.some((attribute) => attribute.startsWith("target=")) && !attributes.some((attribute) => attribute.startsWith("rel="))) {
      attributes.push('rel="noopener noreferrer"');
    }
    const openTag = `<${tag}${attributes.length ? ` ${attributes.join(" ")}` : ""}>`;
    return VOID_TAGS.has(tag) ? openTag : `${openTag}${contents}</${tag}>`;
  };

  return Array.from(documentNode.body.childNodes).map(serialize).join("");
};

