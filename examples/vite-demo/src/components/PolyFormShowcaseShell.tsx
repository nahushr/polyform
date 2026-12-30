import { useEffect, useMemo, useState, type ReactNode } from "react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { PolyFormComponentCard } from "@simplishelf/polyform";
import polyformLogo from "../../../../assets/polyform-logo.png";
import { compileShowcaseComponent } from "./compileShowcaseCode";
import "../styles/PolyFormShowcaseShell.css";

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
  showCount?: boolean;
  items: readonly ShowcaseComponentItem[];
}

export interface PolyFormShowcaseShellProps {
  sections: readonly ShowcaseSection[];
  version?: string;
}

function ShowcaseCard({ item }: Readonly<{ item: ShowcaseComponentItem }>): JSX.Element {
  return (
    <PolyFormComponentCard
      id={item.id}
      title={item.name}
      subtitle={item.description}
      code={item.code ?? ""}
      preview={item.render}
      compiler={compileShowcaseComponent}
      showModeTabs={Boolean(item.code)}
      showDeviceTabs
    />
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
                      {sec.showCount !== false && (
                        <span className="pf-nav-count">{sec.items.length}</span>
                      )}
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
