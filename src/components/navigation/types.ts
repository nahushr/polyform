import type { ReactNode } from "react";

export interface NavigationTheme {
  accentColor?: string;
  accentSoftColor?: string;
  textColor?: string;
  mutedColor?: string;
  borderColor?: string;
  surfaceColor?: string;
}

export interface NavigationEntry {
  id: string;
  label: string;
  icon?: string;
  customIcon?: ReactNode;
  count?: string | number;
  badge?: string;
  disabled?: boolean;
}

export interface NavigationSection {
  id: string;
  label?: string;
  entries: readonly NavigationEntry[];
}

export type TopNavigationIcon =
  | "assistant"
  | "todo"
  | "calendar"
  | "messages"
  | "profile"
  | "settings"
  | "security"
  | "appearance"
  | "logout";

export interface TopNavigationAction {
  id: string;
  label: string;
  icon?: TopNavigationIcon;
  customIcon?: ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface TopNavigationProfileItem extends TopNavigationAction {
  description?: string;
  checked?: boolean;
  danger?: boolean;
}

export interface NavigationBarOptions {
  accountLabel?: string;
  actions?: readonly TopNavigationAction[];
  profile?: {
    name: string;
    email?: string;
    role?: string;
    items: readonly TopNavigationProfileItem[];
  };
  onBrandClick?: () => void;
  onAction?: (id: string) => void;
  onProfileAction?: (id: string) => void;
  icons?: Partial<Record<TopNavigationIcon, ReactNode>>;
}

export interface PolyFormNavigationLabels {
  navigation: string;
  collapse: string;
  expand: string;
  brandMarkAlt: string;
}

export interface PolyFormSidebarNavigationProps {
  sections: readonly NavigationSection[];
  footerEntries?: readonly NavigationEntry[];
  activeEntryId?: string;
  collapsed?: boolean;
  sidebarMaxHeight?: number | string;
  labels: Pick<PolyFormNavigationLabels, "navigation">;
  theme?: NavigationTheme;
  onNavigate?: (entry: NavigationEntry) => void;
}

export interface PolyFormNavigationProps extends PolyFormSidebarNavigationProps {
  brand: { name: string; mark?: string; logoUrl?: string };
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  children?: ReactNode;
  className?: string;
  labels: PolyFormNavigationLabels;
  topBar?: NavigationBarOptions;
}

export interface PolyFormNavigationBarProps extends NavigationBarOptions {
  brand: PolyFormNavigationProps["brand"];
  labels: PolyFormNavigationLabels;
  navigationOpen: boolean;
  onToggleNavigation: () => void;
  theme?: NavigationTheme;
}
