import { useState, type CSSProperties } from "react";

import styles from "./PolyFormNavigation.module.scss";
import type {
  NavigationEntry,
  NavigationTheme,
  PolyFormSidebarNavigationProps,
} from "./types";

const themeVars = (theme?: NavigationTheme): CSSProperties => ({
  ...(theme?.accentColor ? { "--nav-accent": theme.accentColor } : {}),
  ...(theme?.accentSoftColor ? { "--nav-accent-soft": theme.accentSoftColor } : {}),
  ...(theme?.textColor ? { "--nav-text": theme.textColor } : {}),
  ...(theme?.mutedColor ? { "--nav-muted": theme.mutedColor } : {}),
  ...(theme?.borderColor ? { "--nav-border": theme.borderColor } : {}),
  ...(theme?.surfaceColor ? { "--nav-surface": theme.surfaceColor } : {}),
} as CSSProperties);

function NavigationGlyph({ name }: Readonly<{ name: string }>): JSX.Element {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name.toLowerCase()) {
    case "dashboard":
    case "home":
      return <svg {...common}><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="5" rx="1" /><rect x="13" y="10" width="8" height="11" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /></svg>;
    case "users":
    case "people":
      return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1" /></svg>;
    case "groups":
      return <svg {...common}><circle cx="12" cy="6" r="2.5" /><circle cx="5" cy="11" r="2" /><circle cx="19" cy="11" r="2" /><path d="M7 19v-2a5 5 0 0 1 10 0v2M2 20v-2a4 4 0 0 1 4-4m16 6v-2a4 4 0 0 0-4-4" /></svg>;
    case "leads":
      return <svg {...common}><circle cx="10" cy="8" r="3" /><path d="M3 20v-1a7 7 0 0 1 12-4m4-5v6m-3-3h6" /></svg>;
    case "package":
      return <svg {...common}><path d="M3 8 12 3l9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9M8 5l9 5" /></svg>;
    case "products":
    case "catalog":
      return <svg {...common}><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7M12 11v10" /></svg>;
    case "messages":
    case "message":
    case "inbox":
      return <svg {...common}><path d="M4 4h16v16H4z" /><path d="M4 13h4l2 3h4l2-3h4M8 8h8" /></svg>;
    case "orders":
    case "order":
      return <svg {...common}><path d="M5 4h14v17H5zM8 2v4m8-4v4M8 10h8m-8 4h8m-8 4h5" /></svg>;
    case "location":
    case "locations":
    case "store":
      return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "email":
    case "mail":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
    case "settings":
      return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.9.4l-.1.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.6-1.1 1.7 1.7 0 0 0-1.2.5l-.1.1-2.9-1.7.1-.2A1.7 1.7 0 0 0 6.3 16l-.1-.1v-3.4l.2-.1a1.7 1.7 0 0 0 1.1-1.6 1.7 1.7 0 0 0-.5-1.2l-.1-.1 1.7-2.9.2.1a1.7 1.7 0 0 0 1.9-.4l.1-.1h3.4l.1.2a1.7 1.7 0 0 0 1.6 1.1 1.7 1.7 0 0 0 1.2-.5l.1-.1 2.9 1.7-.1.2a1.7 1.7 0 0 0 .4 1.9l.1.1v3.4z" /></svg>;
    case "calendar":
      return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></svg>;
    case "payments":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></svg>;
    case "shipments":
      return <svg {...common}><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
    case "promos":
      return <svg {...common}><path d="M3 4h9l9 9-8 8-10-10z" /><circle cx="8" cy="8" r="1" /></svg>;
    case "templates":
      return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></svg>;
    case "help":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.4 1.9c-1.2 1-1.9 1.3-1.9 2.6m0 3h.01" /></svg>;
    case "file":
      return <svg {...common}><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7" /></svg>;
    case "folder":
      return <svg {...common}><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M3 9h18" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="M12 8v8m-4-4h8" /></svg>;
  }
}

function EntryIcon({ entry }: Readonly<{ entry: NavigationEntry }>): JSX.Element {
  if (entry.customIcon) return <span className={styles.entryIcon}>{entry.customIcon}</span>;
  return <span className={styles.entryIcon}><NavigationGlyph name={entry.icon ?? entry.label} /></span>;
}

function EntryButton({
  entry,
  active,
  collapsed,
  onNavigate,
}: Readonly<{
  entry: NavigationEntry;
  active: boolean;
  collapsed?: boolean;
  onNavigate?: (entry: NavigationEntry) => void;
}>): JSX.Element {
  return (
    <button
      type="button"
      className={`${styles.entry} ${active ? styles.entryActive : ""} ${entry.disabled ? styles.entryDisabled : ""}`}
      disabled={entry.disabled}
      aria-current={active ? "page" : undefined}
      aria-label={collapsed ? entry.label : undefined}
      title={collapsed ? entry.label : undefined}
      onClick={() => onNavigate?.(entry)}
    >
      <EntryIcon entry={entry} />
      {!collapsed && <span className={styles.entryLabel}>{entry.label}</span>}
      {!collapsed && entry.badge && <span className={styles.entryBadge}>{entry.badge}</span>}
      {!collapsed && entry.count != null && <span className={styles.entryCount}>{entry.count}</span>}
    </button>
  );
}

/** Responsive sidebar navigation with caller-provided sections, icons, counts, and labels. */
export function PolyFormSidebarNavigation({
  sections,
  footerEntries = [],
  activeEntryId,
  collapsed = false,
  sidebarMaxHeight,
  labels,
  theme,
  onNavigate,
}: Readonly<PolyFormSidebarNavigationProps>): JSX.Element {
  const [internalActiveId, setInternalActiveId] = useState(activeEntryId ?? "");
  const selectedId = activeEntryId ?? internalActiveId;
  const select = (entry: NavigationEntry): void => {
    if (activeEntryId == null) setInternalActiveId(entry.id);
    onNavigate?.(entry);
  };

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ""}`}
      style={{ ...themeVars(theme), ...(sidebarMaxHeight ? { maxHeight: sidebarMaxHeight } : {}) }}
    >
      <nav className={styles.sidebarNav} aria-label={labels.navigation}>
        {sections.map((section, index) => (
          <div key={section.id} className={styles.navSection}>
            {section.label && !collapsed && <span className={styles.sectionLabel}>{section.label}</span>}
            {section.entries.map((entry) => (
              <EntryButton
                key={entry.id}
                entry={entry}
                active={entry.id === selectedId}
                collapsed={collapsed}
                onNavigate={select}
              />
            ))}
            {index < sections.length - 1 && <div className={styles.sectionDivider} />}
          </div>
        ))}
        {footerEntries.length > 0 && (
          <div className={styles.sidebarFooter}>
            {footerEntries.map((entry) => (
              <EntryButton
                key={entry.id}
                entry={entry}
                active={entry.id === selectedId}
                collapsed={collapsed}
                onNavigate={select}
              />
            ))}
          </div>
        )}
      </nav>
    </aside>
  );
}

export default PolyFormSidebarNavigation;
