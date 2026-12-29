import type { ReactNode } from "react";
import { AppTab, AppTabs } from "../admin-ui/mui";
import styles from "./NavTabButtons.module.scss";

export interface NavTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface NavTabButtonsProps {
  items: readonly NavTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}

/**
 * Full-width tab buttons that share available space and scroll horizontally
 * when the item list is wider than its container.
 */
const NavTabButtons = ({
  items,
  activeId,
  onChange,
  ariaLabel = "Navigation tabs",
  className,
}: Readonly<NavTabButtonsProps>): JSX.Element => {
  const selectedId = items.some((item) => item.id === activeId) ? activeId : false;

  return (
    <div className={[styles.root, className].filter(Boolean).join(" ")}>
      <AppTabs
        value={selectedId}
        onChange={(_event, value: unknown) => {
          if (typeof value === "string") onChange(value);
        }}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label={ariaLabel}
        className={styles.tabs}
      >
        {items.map((item) => (
          <AppTab
            key={item.id}
            value={item.id}
            disabled={item.disabled}
            icon={item.icon == null ? undefined : <span className={styles.icon}>{item.icon}</span>}
            iconPosition={item.icon ? "start" : undefined}
            className={styles.tab}
            label={
              <span className={styles.label}>
                <span className={styles.labelText}>{item.label}</span>
                {item.badge !== undefined && (
                  <span className={styles.badge}>{item.badge}</span>
                )}
              </span>
            }
          />
        ))}
      </AppTabs>
    </div>
  );
};

export default NavTabButtons;
