import { useEffect, useMemo, useState, type ReactNode } from "react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import polyformLogo from "../../../../assets/polyform-logo.png";
import "./PolyFormShowcaseShell.css";

export interface ShowcaseComponentItem {
  id: string;
  name: string;
  description: string;
  tags: readonly string[];
  code?: string;
  render: () => ReactNode;
}

export interface ShowcaseSection {
  id: string;
  group: string;
  label: string;
  description: string;
  icon: ReactNode;
  verified?: boolean;
  items: readonly ShowcaseComponentItem[];
}

export interface PolyFormShowcaseShellProps {
  sections: readonly ShowcaseSection[];
  version?: string;
}

const KEYWORDS = new Set([
  "import", "export", "from", "const", "let", "var", "function", "return",
  "type", "interface", "as", "new", "async", "await", "true", "false",
  "null", "undefined", "default",
]);

const isIdentifierStart = (character: string): boolean =>
  /[A-Za-z_$]/.test(character);
const isIdentifierPart = (character: string): boolean =>
  /[A-Za-z0-9_$]/.test(character);
const isDigit = (character: string): boolean => character >= "0" && character <= "9";

function renderHighlightedTsx(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let plainStart = 0;
  let index = 0;
  let key = 0;
  while (index < code.length) {
    const current = code[index] ?? "";
    let end = index;
    let cls = "";
    if (code.startsWith("//", index)) {
      end = code.indexOf("\n", index);
      if (end < 0) end = code.length;
      cls = "pf-tok-comment";
    } else if (code.startsWith("/*", index)) {
      const close = code.indexOf("*/", index + 2);
      end = close < 0 ? code.length : close + 2;
      cls = "pf-tok-comment";
    } else if (current === "\"" || current === "'" || current === "`") {
      const quote = current;
      end = index + 1;
      while (end < code.length) {
        if (code[end] === "\\") {
          end += 2;
          continue;
        }
        if (code[end] === quote) {
          end += 1;
          break;
        }
        end += 1;
      }
      cls = "pf-tok-str";
    } else if (current === "<" && (code[index + 1] === "/" || isIdentifierStart(code[index + 1] ?? ""))) {
      end = index + (code[index + 1] === "/" ? 2 : 1);
      const nameStart = end;
      while (end < code.length && /[A-Za-z0-9_.-]/.test(code[end] ?? "")) end += 1;
      const name = code.slice(nameStart, end);
      cls = /^[A-Z]/.test(name) ? "pf-tok-comp" : "pf-tok-tag";
    } else if (isDigit(current)) {
      end = index + 1;
      while (end < code.length && (isDigit(code[end] ?? "") || code[end] === ".")) end += 1;
      cls = "pf-tok-num";
    } else if (isIdentifierStart(current)) {
      end = index + 1;
      while (end < code.length && isIdentifierPart(code[end] ?? "")) end += 1;
      const token = code.slice(index, end);
      if (KEYWORDS.has(token)) {
        cls = "pf-tok-kw";
      } else {
        let next = end;
        while (next < code.length && /\s/.test(code[next] ?? "")) next += 1;
        if (code[next] === "=") cls = "pf-tok-prop";
      }
    }

    if (!cls || end <= index) {
      index += 1;
      continue;
    }
    if (index > plainStart) nodes.push(code.slice(plainStart, index));
    nodes.push(<span key={key++} className={cls}>{code.slice(index, end)}</span>);
    index = end;
    plainStart = end;
  }
  if (plainStart < code.length) nodes.push(code.slice(plainStart));
  return nodes;
}

function ShowcaseCard({ item }: Readonly<{ item: ShowcaseComponentItem }>): JSX.Element {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const handleCopy = async (): Promise<void> => {
    if (!item.code) return;
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article id={item.id} className="pf-card">
      <header className="pf-card-header">
        <div style={{ flex: "1 1 280px", minWidth: 0 }}>
          <div className="pf-card-title-row">
            <h2 className="pf-card-title">{item.name}</h2>
          </div>
          <p className="pf-card-desc">{item.description}</p>
        </div>

        {item.code && (
          <div className="pf-card-tabs" role="tablist" aria-label={`${item.name} view mode`}>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              className={`pf-card-tab ${tab === "preview" ? "pf-card-tab--active" : ""}`}
              onClick={() => setTab("preview")}
            >
              <VisibilityOutlinedIcon sx={{ fontSize: 15 }} />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              className={`pf-card-tab ${tab === "code" ? "pf-card-tab--active" : ""}`}
              onClick={() => setTab("code")}
            >
              <CodeRoundedIcon sx={{ fontSize: 15 }} />
              React Code
            </button>
          </div>
        )}
      </header>

      <div className="pf-card-body">
        {(() => {
    if (tab === "code" && item.code) {
        return (<div className="pf-code-wrap">
            <div className="pf-code-toolbar">
              <span>TSX · @simplishelf/polyform</span>
              <button type="button" className="pf-copy-btn" onClick={() => void handleCopy()}>
                {copied ? <CheckRoundedIcon sx={{ fontSize: 14 }}/> : <ContentCopyOutlinedIcon sx={{ fontSize: 14 }}/>}
                {copied ? "Copied" : "Copy code"}
              </button>
            </div>
            <pre className="pf-code-pre">
              <code>{renderHighlightedTsx(item.code)}</code>
            </pre>
          </div>);
    }
    else {
        return (item.render());
    }
})()}
      </div>
    </article>
  );
}

export function PolyFormShowcaseShell({
  sections,
  version = "v0.1.9",
}: Readonly<PolyFormShowcaseShellProps>): JSX.Element {
  const [activeSectionId, setActiveSectionId] = useState<string>(sections[0]?.id ?? "");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setMobileNavOpen(false);
    };
    const mediaQuery = window.matchMedia("(min-width: 901px)");
    const handleDesktopResize = (event: MediaQueryListEvent): void => {
      if (event.matches) setMobileNavOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleDesktopResize);
    document.body.classList.add("pf-nav-open");

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleDesktopResize);
      document.body.classList.remove("pf-nav-open");
    };
  }, [mobileNavOpen]);

  const totalComponents = useMemo(
    () => sections.reduce(
      (sum, sec) => sum + (sec.id === "introduction" ? 0 : sec.items.length),
      0,
    ),
    [sections],
  );

  const groupedSections = useMemo(() => {
    const map = new Map<string, ShowcaseSection[]>();
    for (const sec of sections) {
      const list = map.get(sec.group) ?? [];
      list.push(sec);
      map.set(sec.group, list);
    }
    return Array.from(map.entries());
  }, [sections]);

  const query = searchQuery.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    if (query) {
      const matches: Array<ShowcaseComponentItem & { sectionLabel: string }> = [];
      for (const sec of sections) {
        for (const item of sec.items) {
          const hay = `${item.name} ${item.description} ${item.tags.join(" ")} ${sec.label}`.toLowerCase();
          if (hay.includes(query)) {
            matches.push({ ...item, sectionLabel: sec.label });
          }
        }
      }
      return matches;
    }
    const active = sections.find((sec) => sec.id === activeSectionId) ?? sections[0];
    return active ? active.items.map((item) => ({ ...item, sectionLabel: active.label })) : [];
  }, [activeSectionId, query, sections]);

  const activeSection = sections.find((sec) => sec.id === activeSectionId) ?? sections[0];

  return (
    <div className="pf-shell">
      <header className="pf-topbar">
        <button
          type="button"
          className="pf-mobile-nav-toggle"
          aria-label={mobileNavOpen ? "Close section navigation" : "Open section navigation"}
          aria-expanded={mobileNavOpen}
          aria-controls="pf-section-navigation"
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          {mobileNavOpen ? <CloseRoundedIcon sx={{ fontSize: 21 }} /> : <MenuRoundedIcon sx={{ fontSize: 21 }} />}
        </button>

        <div className="pf-brand">
          <img className="pf-brand-logo" src={polyformLogo} alt="PolyForm" />
          <span className="pf-brand-version">{version}</span>
        </div>

        <div className="pf-search-wrap">
          <span className="pf-search-icon" aria-hidden="true">
            <SearchRoundedIcon sx={{ fontSize: 18 }} />
          </span>
          <input
            type="search"
            className="pf-search-input"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setMobileNavOpen(false);
            }}
            placeholder={`Search ${totalComponents} PolyForm components, controls, or tags...`}
            aria-label="Search PolyForm components"
          />
        </div>

        <div className="pf-topbar-actions">
          <div className="pf-topbar-stats">
            <span className="pf-stat-pill">{totalComponents} Components</span>
            <span className="pf-stat-pill">{sections.length} Sections</span>
          </div>

          <a
            className="pf-github-link"
            href="https://github.com/nahushr/polyform"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View PolyForm on GitHub"
            title="View PolyForm on GitHub"
          >
            <GitHubIcon sx={{ fontSize: 19 }} />
          </a>
        </div>
      </header>

      <div className="pf-body">
        {mobileNavOpen && (
          <button
            type="button"
            className="pf-mobile-nav-backdrop"
            aria-label="Close section navigation"
            onClick={() => setMobileNavOpen(false)}
          />
        )}
        <aside
          id="pf-section-navigation"
          className={`pf-sidebar ${mobileNavOpen ? "pf-sidebar--open" : ""}`}
          aria-label="PolyForm sections"
        >
          {groupedSections.map(([groupLabel, groupItems]) => (
            <div key={groupLabel}>
              <div className="pf-nav-group-label">{groupLabel}</div>
              <nav className="pf-nav-list">
                {groupItems.map((sec) => {
                  const isActive = !query && sec.id === activeSection?.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      className={`pf-nav-btn ${isActive ? "pf-nav-btn--active" : ""}`}
                      onClick={() => {
                        setSearchQuery("");
                        setActiveSectionId(sec.id);
                        setMobileNavOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      <span className="pf-nav-btn-left">
                        {sec.verified && (
                          <span className="pf-nav-check" title="Reviewed & verified" aria-label="Verified">
                            <CheckRoundedIcon sx={{ fontSize: 14 }} />
                          </span>
                        )}
                        {sec.icon}
                        <span className="pf-nav-btn-label">{sec.label}</span>
                      </span>
                      <span className="pf-nav-count">{sec.items.length}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </aside>

        <main className="pf-main">
          <div className="pf-section-header">
            <div>
              <h1 className="pf-section-title">
                {query ? `Search results for "${searchQuery.trim()}"` : activeSection?.label}
              </h1>
              <p className="pf-section-desc">
                {(() => {
    if (query) {
        return `Showing ${visibleItems.length} matching component${visibleItems.length === 1 ? "" : "s"} across all sections.`;
    }
    else {
        return activeSection?.description;
    }
})()}
              </p>
            </div>
          </div>

          {visibleItems.length === 0 ? (
            <div className="pf-card">
              <div className="pf-card-body" style={{ textAlign: "center", color: "#5c7268", padding: 48 }}>
                No components match "{searchQuery.trim()}". Try clearing the search box.
              </div>
            </div>
          ) : (
            visibleItems.map((item) => <ShowcaseCard key={item.id} item={item} />)
          )}
        </main>
      </div>
    </div>
  );
}
