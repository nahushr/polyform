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

function sanitizeAttributes(element: Element): string[] {
  const escapeAttribute = (value: string): string => value.replace(/&/g, "&amp;").replace(/\"/g, "&quot;");
  const attributes: string[] = [];
  for (const attribute of Array.from(element.attributes)) {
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
      if (styles.length) attributes.push(`style="${escapeAttribute(styles.join("; "))}"`);
    } else if (["href", "src"].includes(name) && safeUrl(value)) {
      attributes.push(`${name}="${escapeAttribute(value)}"`);
    } else if (["alt", "title", "target", "rel"].includes(name)) {
      attributes.push(`${name}="${escapeAttribute(value)}"`);
    }
  }
  return attributes;
}

function serializeSanitizedNode(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return escapeText(node.textContent ?? "");
  if (!(node instanceof Element)) return Array.from(node.childNodes).map(serializeSanitizedNode).join("");
  const tag = node.tagName.toLowerCase();
  const contents = Array.from(node.childNodes).map(serializeSanitizedNode).join("");
  if (!ALLOWED_TAGS.has(tag)) return contents;

  const attributes = sanitizeAttributes(node);
  const hasTarget = attributes.some((attribute) => attribute.startsWith("target="));
  const hasRel = attributes.some((attribute) => attribute.startsWith("rel="));
  if (tag === "a" && hasTarget && !hasRel) attributes.push('rel="noopener noreferrer"');
  const openTag = "<" + tag + (attributes.length ? " " + attributes.join(" ") : "") + ">";
  return VOID_TAGS.has(tag) ? openTag : `${openTag}${contents}</${tag}>`;
}

/** Small allow-list HTML sanitizer for PolyForm previews and text labels. */
export const sanitizeHtml = (html: string): string => {
  if (typeof DOMParser === "undefined") {
    return escapeText(html);
  }

  const documentNode = new DOMParser().parseFromString(html, "text/html");
  return Array.from(documentNode.body.childNodes).map(serializeSanitizedNode).join("");
};

