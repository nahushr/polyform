import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ContrastOutlinedIcon from "@mui/icons-material/ContrastOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";

import styles from "./PolyFormNavigation.module.scss";
import type { NavigationTheme, PolyFormNavigationBarProps, TopNavigationIcon } from "./types";

const defaultIcons: Record<TopNavigationIcon, JSX.Element> = {
  assistant: <SmartToyOutlinedIcon fontSize="small" />,
  todo: <FactCheckOutlinedIcon fontSize="small" />,
  calendar: <CalendarMonthOutlinedIcon fontSize="small" />,
  messages: <ChatBubbleOutlineIcon fontSize="small" />,
  profile: <PersonOutlineIcon fontSize="small" />,
  settings: <SettingsOutlinedIcon fontSize="small" />,
  security: <SecurityOutlinedIcon fontSize="small" />,
  appearance: <ContrastOutlinedIcon fontSize="small" />,
  logout: <LogoutIcon fontSize="small" />,
};

const themeVars = (theme?: NavigationTheme): CSSProperties => ({
  ...(theme?.accentColor ? { "--nav-accent": theme.accentColor } : {}),
  ...(theme?.accentSoftColor ? { "--nav-accent-soft": theme.accentSoftColor } : {}),
  ...(theme?.textColor ? { "--nav-text": theme.textColor } : {}),
  ...(theme?.mutedColor ? { "--nav-muted": theme.mutedColor } : {}),
  ...(theme?.borderColor ? { "--nav-border": theme.borderColor } : {}),
  ...(theme?.surfaceColor ? { "--nav-surface": theme.surfaceColor } : {}),
} as CSSProperties);

export function PolyFormNavigationBar({
  brand,
  labels,
  accountLabel = labels.navigation,
  actions = [],
  profile,
  navigationOpen,
  onToggleNavigation,
  onBrandClick,
  onAction,
  onProfileAction,
  icons,
  theme,
}: Readonly<PolyFormNavigationBarProps>): JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const renderIcon = (icon?: TopNavigationIcon): JSX.Element => (
    icon ? (icons?.[icon] as JSX.Element | undefined) ?? defaultIcons[icon] : <CircleOutlinedIcon fontSize="small" />
  );

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleOutsidePointer = (event: PointerEvent): void => {
      if (!accountRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const handleEscape = (event: globalThis.KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        accountButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    menuRef.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleMenuKeys = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
    if (items.length === 0) return;
    event.preventDefault();
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = (() => {
    if (event.key === "Home") {
        return 0;
    }
    else {
        if (event.key === "End") {
            return items.length - 1;
        }
        else {
            return (index + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
        }
    }
})();
    items[next]?.focus();
  };

  const identity = (
    <>
      {brand.logoUrl ? (
        <img className={styles.topBrandLogo} src={brand.logoUrl} alt={labels.brandMarkAlt} />
      ) : (
        <span className={styles.topBrandMark} aria-label={labels.brandMarkAlt}>
          {brand.mark ?? brand.name.slice(0, 1)}
        </span>
      )}
      <span className={styles.topBrandName}>{brand.name}</span>
    </>
  );

  return (
    <header className={styles.topNavigation} style={themeVars(theme)} aria-label={labels.navigation}>
      <button
        type="button"
        className={styles.topAction}
        aria-label={navigationOpen ? labels.collapse : labels.expand}
        aria-expanded={navigationOpen}
        onClick={onToggleNavigation}
      >
        {navigationOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
      </button>
      {onBrandClick ? (
        <button type="button" className={styles.topBrand} onClick={onBrandClick}>{identity}</button>
      ) : (
        <div className={styles.topBrand}>{identity}</div>
      )}
      <div className={styles.topActions}>
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            className={styles.topAction}
            aria-label={action.label}
            title={action.label}
            disabled={action.disabled}
            onClick={() => onAction?.(action.id)}
          >
            {action.customIcon ?? renderIcon(action.icon)}
            {action.count != null && action.count > 0 && (
              <span className={styles.topBadge} aria-hidden="true">{action.count > 99 ? "99+" : action.count}</span>
            )}
          </button>
        ))}
      </div>
      {profile && (
        <div className={styles.topAccount} ref={accountRef}>
          <button
            ref={accountButton}
            type="button"
            className={styles.topAction}
            aria-label={accountLabel}
            title={accountLabel}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? menuId : undefined}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {renderIcon("profile")}
          </button>
          {menuOpen && (
            <div
              id={menuId}
              ref={menuRef}
              className={styles.topMenu}
              role="menu"
              tabIndex={-1}
              aria-label={accountLabel}
              onKeyDown={handleMenuKeys}
            >
              <div className={styles.topMenuIdentity}>
                <strong>{profile.name}</strong>
                {profile.email && <span>{profile.email}</span>}
                {profile.role && <span>{profile.role}</span>}
              </div>
              {profile.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role={item.checked == null ? "menuitem" : "menuitemcheckbox"}
                  aria-checked={item.checked}
                  className={`${styles.topMenuItem} ${item.danger ? styles.topMenuDanger : ""}`}
                  disabled={item.disabled}
                  onClick={() => {
                    setMenuOpen(false);
                    accountButton.current?.focus();
                    onProfileAction?.(item.id);
                  }}
                >
                  <span className={styles.topMenuIcon}>{item.customIcon ?? renderIcon(item.icon)}</span>
                  <span className={styles.topMenuCopy}>
                    <strong>{item.label}</strong>
                    {item.description && <small>{item.description}</small>}
                  </span>
                  {item.checked != null && <span className={styles.topMenuCheck} aria-hidden="true">{item.checked ? "✓" : ""}</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default PolyFormNavigationBar;
