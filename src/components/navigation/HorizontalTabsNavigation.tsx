import { useRef, type KeyboardEvent, type ReactNode } from "react";

import styles from "./HorizontalTabsNavigation.module.scss";

export interface HorizontalTabsNavigationItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface HorizontalTabsNavigationProps {
  tabs: readonly HorizontalTabsNavigationItem[];
  ariaLabel: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
  testId?: string;
  className?: string;
}

/** Accessible, controlled horizontal tab list with even-width tabs and horizontal overflow. */
export function HorizontalTabsNavigation({
  tabs,
  ariaLabel,
  selectedId,
  onSelect,
  testId = "horizontal-tabs-navigation",
  className,
}: Readonly<HorizontalTabsNavigationProps>): JSX.Element {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number): void => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const enabledIndexes = tabs.reduce<number[]>((indexes, tab, index) => {
      if (!tab.disabled) indexes.push(index);
      return indexes;
    }, []);
    if (enabledIndexes.length === 0) return;
    const currentPosition = enabledIndexes.indexOf(currentIndex);
    const nextIndex = (() => {
    if (event.key === "Home") {
        return enabledIndexes[0];
    }
    else {
        if (event.key === "End") {
            return enabledIndexes[enabledIndexes.length - 1];
        }
        else {
            return enabledIndexes[(Math.max(currentPosition, 0) + (event.key === "ArrowRight" ? 1 : enabledIndexes.length - 1)) % enabledIndexes.length];
        }
    }
})();
    tabRefs.current[nextIndex]?.focus();
    onSelect(tabs[nextIndex].id);
  };

  return (
    <div className={[styles.tabs, className].filter(Boolean).join(" ")} role="tablist" aria-label={ariaLabel}>
      {tabs.map((tab, index) => {
        const selected = selectedId === tab.id;
        return (
          <button
            key={tab.id}
            ref={(element) => { tabRefs.current[index] = element; }}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-disabled={tab.disabled || undefined}
            tabIndex={selected ? 0 : -1}
            className={[styles.tab, selected ? styles.tabSelected : ""].filter(Boolean).join(" ")}
            data-testid={`${testId}-tab-${tab.id}`}
            disabled={tab.disabled}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.icon && <span className={styles.icon} aria-hidden="true">{tab.icon}</span>}
            <span className={styles.label}>{tab.label}</span>
            {tab.badge != null && tab.badge !== "" && <span className={styles.badge}>{tab.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

export default HorizontalTabsNavigation;
