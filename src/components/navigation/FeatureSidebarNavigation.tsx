import { useState, type ReactNode } from "react";

import styles from "./FeatureSidebarNavigation.module.scss";

export interface FeatureSidebarEntry {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: string | number;
  reviewed?: boolean;
  statusIcon?: ReactNode;
  statusLabel?: string;
  disabled?: boolean;
}

export interface FeatureSidebarSection {
  id: string;
  label: string;
  entries: readonly FeatureSidebarEntry[];
}

export interface FeatureSidebarLink {
  id: string;
  label: string;
}

export interface FeatureSidebarNavigationProps {
  introduction?: FeatureSidebarEntry;
  sections: readonly FeatureSidebarSection[];
  activeEntryId?: string | null;
  quickLinks?: readonly FeatureSidebarLink[];
  labels: {
    navigation: string;
    featureModules: string;
    inThisFeature: string;
    reviewed?: string;
  };
  maxHeight?: number | string;
  onNavigate?: (entry: FeatureSidebarEntry) => void;
  onQuickLinkNavigate?: (link: FeatureSidebarLink) => void;
}

function SidebarEntry({
  entry,
  active,
  reviewedLabel,
  onNavigate,
}: Readonly<{
  entry: FeatureSidebarEntry;
  active: boolean;
  reviewedLabel: string;
  onNavigate?: (entry: FeatureSidebarEntry) => void;
}>): JSX.Element {
  return (
    <button
      type="button"
      className={`${styles.entry} ${active ? styles.entryActive : ""}`}
      aria-current={active ? "page" : undefined}
      disabled={entry.disabled}
      onClick={() => onNavigate?.(entry)}
    >
      {entry.reviewed ? (
        <span className={styles.reviewed} role="img" aria-label={reviewedLabel} title={reviewedLabel}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      ) : (
        <span className={styles.reviewedSpacer} aria-hidden="true" />
      )}
      {entry.statusIcon && (
        <span className={styles.statusIcon} role="img" aria-label={entry.statusLabel} title={entry.statusLabel}>
          {entry.statusIcon}
        </span>
      )}
      <span className={styles.icon} aria-hidden="true">{entry.icon}</span>
      <span className={styles.label}>{entry.label}</span>
      {entry.count != null && <span className={styles.count}>{entry.count}</span>}
    </button>
  );
}

/** Grouped, host-driven sidebar for feature sections and optional quick links. */
export function FeatureSidebarNavigation({
  introduction,
  sections,
  activeEntryId,
  quickLinks = [],
  labels,
  maxHeight = "min(78vh, 900px)",
  onNavigate,
  onQuickLinkNavigate,
}: Readonly<FeatureSidebarNavigationProps>): JSX.Element {
  const [internalActiveId, setInternalActiveId] = useState(introduction?.id ?? sections[0]?.entries[0]?.id ?? "");
  const selectedId = activeEntryId === undefined ? internalActiveId : activeEntryId;
  const selectEntry = (entry: FeatureSidebarEntry): void => {
    if (activeEntryId === undefined) setInternalActiveId(entry.id);
    onNavigate?.(entry);
  };
  const reviewedLabel = labels.reviewed ?? "Reviewed";

  return (
    <nav className={styles.sidebar} aria-label={labels.navigation} style={{ maxHeight }}>
      {introduction && (
        <div className={styles.introduction}>
          <SidebarEntry entry={introduction} active={selectedId === introduction.id} reviewedLabel={reviewedLabel} onNavigate={selectEntry} />
        </div>
      )}
      <div className={styles.heading}>{labels.featureModules}</div>
      <div className={styles.sections}>
        {sections.map((section) => (
          <section className={styles.section} key={section.id} aria-label={section.label}>
            <h2 className={styles.sectionLabel}>{section.label}</h2>
            {section.entries.map((entry) => (
              <SidebarEntry key={entry.id} entry={entry} active={selectedId === entry.id} reviewedLabel={reviewedLabel} onNavigate={selectEntry} />
            ))}
          </section>
        ))}
      </div>
      {quickLinks.length > 0 && (
        <section className={styles.quickLinks} aria-label={labels.inThisFeature}>
          <h2 className={styles.quickLinksTitle}>{labels.inThisFeature}</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button type="button" className={styles.quickLink} onClick={() => onQuickLinkNavigate?.(link)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </nav>
  );
}

export default FeatureSidebarNavigation;
