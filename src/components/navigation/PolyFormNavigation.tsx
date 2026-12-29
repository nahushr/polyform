import { useEffect, useState } from "react";

import PolyFormNavigationBar from "./PolyFormNavigationBar";
import PolyFormSidebarNavigation from "./PolyFormSidebarNavigation";
import styles from "./PolyFormNavigation.module.scss";
import type { PolyFormNavigationProps } from "./types";

/** Application navigation with a configurable top bar, responsive sidebar, and page content. */
export function PolyFormNavigation(props: Readonly<PolyFormNavigationProps>): JSX.Element {
  const {
    brand,
    labels,
    theme,
    collapsed,
    onCollapsedChange,
    topBar,
    children,
    className,
    ...sidebarProps
  } = props;
  const [internalCollapsed, setInternalCollapsed] = useState(() => (
    typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(max-width: 640px)").matches
  ));
  const isCollapsed = collapsed ?? internalCollapsed;

  useEffect(() => {
    if (collapsed != null || typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    const updateForViewport = (): void => {
      setInternalCollapsed(mediaQuery.matches);
      onCollapsedChange?.(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", updateForViewport);
    return () => mediaQuery.removeEventListener("change", updateForViewport);
  }, [collapsed, onCollapsedChange]);

  const toggleNavigation = (): void => {
    const next = !isCollapsed;
    if (collapsed == null) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  return (
    <div className={[styles.navigationLayout, className].filter(Boolean).join(" ")}>
      <PolyFormNavigationBar
        {...topBar}
        brand={brand}
        labels={labels}
        theme={theme}
        navigationOpen={!isCollapsed}
        onToggleNavigation={toggleNavigation}
      />
      <div className={styles.navigationBody}>
        <PolyFormSidebarNavigation {...sidebarProps} labels={labels} theme={theme} collapsed={isCollapsed} />
        {children != null && <main className={styles.navigationContent}>{children}</main>}
      </div>
    </div>
  );
}

export default PolyFormNavigation;
