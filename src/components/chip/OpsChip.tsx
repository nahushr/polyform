import React, { useState } from "react";
import Popover from "@mui/material/Popover";
import Typography, { type TypographyProps } from "@mui/material/Typography";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import styles from "./OpsChip.module.scss";

export interface GridShippingAddressCellLabels {
  addressTitle?: string;
  primary?: string;
  email?: string;
  phone?: string;
  emptyText?: string;
}

type GridShippingAddressData = Record<string, string | boolean>;

type ChipTextProps = Omit<TypographyProps, "variant" | "component"> & {
  kind?: "inherit" | "secondary";
  component?: React.ElementType;
};

function ChipText({ kind = "inherit", component = "span", ...props }: ChipTextProps): JSX.Element {
  return <Typography {...props} component={component} variant={kind === "secondary" ? "body2" : "inherit"} />;
}

export type GridChipTone =
  | "primary" | "info" | "success" | "warning" | "error"
  | "purple" | "neutral" | "teal" | "cyan" | "indigo" | "orange" | "slate"
  | "blue" | "green" | "amber" | "rose";
export type GridChipVariant = "soft" | "outlined" | "solid";
export type GridChipSize = "small" | "medium";
export type GridChipKind = "label" | "status" | "count" | "list" | "dual" | "account-status" | "addresses";

export interface GridChipItem {
  label?: React.ReactNode;
  value?: React.ReactNode;
  color?: string;
  variant?: GridChipVariant;
  tone?: GridChipTone;
  icon?: React.ReactNode;
  leadingIcon?: React.ReactNode;
  title?: string;
  id?: string | number;
}

export interface GridChipSegment {
  label: string;
  value: React.ReactNode;
  color?: string;
  tone?: GridChipTone;
  icon?: React.ReactNode;
}

export interface GridChipAccountStatusLabels {
  active: string;
  inactive: string;
  pending: string;
  locked: string;
  unlocked: string;
  lastLoginPrefix?: string;
  lastLoginTitleTemplate?: string;
}

export interface GridChipAddressLabels {
  addressTitleTemplate?: string;
  triggerAriaTemplate?: string;
  shippingCell?: GridShippingAddressCellLabels;
}

export interface GridChipProps {
  /** Selects a reusable chip layout. All layouts share this component and color API. */
  kind?: GridChipKind;
  label?: React.ReactNode;
  value?: unknown;
  /** Any CSS color value. For lists and dual chips this is the fallback for each item. */
  color?: string;
  leadingIcon?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  onMouseDown?: React.MouseEventHandler<HTMLButtonElement>;
  tone?: GridChipTone;
  variant?: GridChipVariant;
  size?: GridChipSize;
  /** @deprecated Leading status dots are no longer rendered. */
  dot?: boolean;
  disabled?: boolean;
  testId?: string;
  className?: string;
  title?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
  "aria-haspopup"?: React.AriaAttributes["aria-haspopup"];
  "aria-expanded"?: React.AriaAttributes["aria-expanded"];
  /** Status-mode text/icon overrides keyed by the raw status value. */
  labels?: Readonly<Record<string, string>>;
  /** Display copy for account-status mode; omitted status labels are not rendered. */
  accountStatusLabels?: GridChipAccountStatusLabels;
  /** Optional display and accessibility copy for address chips and their popovers. */
  addressLabels?: GridChipAddressLabels;
  colors?: Readonly<Record<string, string>>;
  fontColors?: Readonly<Record<string, string>>;
  icons?: Readonly<Record<string, React.ReactNode>>;
  fallbackLabel?: string;
  fallbackIcon?: React.ReactNode;
  fallbackColor?: string;
  fallbackFontColor?: string;
  /** List-mode data. `value` may also be the list when `items` is omitted. */
  items?: readonly GridChipItem[];
  labelField?: string;
  titleField?: string;
  maxItems?: number;
  row?: Readonly<Record<string, unknown>>;
  onItemClick?: (item: unknown, row: Readonly<Record<string, unknown>>) => void;
  /** Count-mode noun and zero state. */
  countLabel?: string;
  zeroLabel?: string;
  /** Optional title template for the overflow chip. Supports `{count}`. */
  moreItemsTitleTemplate?: string;
  /** Dual-mode segments; each segment may override the shared `color`. */
  segments?: readonly GridChipSegment[];
  /** Address-mode data can be passed as `addresses` or `value`. */
  addresses?: readonly unknown[] | null;
  emptyText?: string;
  formattedLastLogin?: string;
}

const TONE_CLASSES: Record<GridChipTone, string> = {
  primary: styles.listChipCyan,
  info: styles.listChipBlue,
  success: styles.listChipGreen,
  warning: styles.listChipAmber,
  error: styles.listChipRose,
  neutral: styles.listChipSlate,
  indigo: styles.listChipBlue,
  orange: styles.listChipAmber,
  cyan: styles.listChipCyan,
  blue: styles.listChipBlue,
  green: styles.listChipGreen,
  amber: styles.listChipAmber,
  rose: styles.listChipRose,
  purple: styles.listChipPurple,
  teal: styles.listChipTeal,
  slate: styles.listChipSlate,
};

const TONE_COLORS: Record<GridChipTone, string> = {
  primary: "#0e7490", info: "#1d4ed8", success: "#047857", warning: "#92400e",
  error: "#be123c", purple: "#6d28d9", neutral: "#475569", teal: "#0f766e",
  cyan: "#0e7490", indigo: "#1d4ed8", orange: "#92400e", slate: "#475569",
  blue: "#1d4ed8", green: "#047857", amber: "#92400e", rose: "#be123c",
};

const toneSet = new Set<string>(Object.keys(TONE_COLORS));

const asRecord = (value: unknown): Record<string, unknown> | undefined =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;

const readText = (record: Record<string, unknown> | undefined, fields: readonly string[]): string => {
  for (const field of fields) {
    const value = record?.[field];
    if (typeof value === "string" || typeof value === "number") {
      const text = String(value).trim();
      if (text) return text;
    }
  }
  return "";
};

const getValueText = (value: unknown): string => {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  if (value instanceof Date) return value.toLocaleString();
  if (Array.isArray(value)) return value.map(getValueText).filter(Boolean).join(", ");
  const record = asRecord(value);
  if (!record) return "";
  const label = readText(record, ["label", "name", "title", "value", "id"]);
  if (label) return label;
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
};

const getStableRecordKey = (value: unknown, fallback: string): string =>
  typeof value === "string" || typeof value === "number" ? String(value) : fallback;

const resolveTone = (value?: string, fallback: GridChipTone = "cyan"): GridChipTone =>
  value && toneSet.has(value) ? value as GridChipTone : fallback;

function contrastText(color: string): string {
  const normalized = color.trim();
  if (!normalized.startsWith("#")) return "#fff";
  const source = normalized.slice(1);
  if (source.length !== 3 && source.length !== 6) return "#fff";
  if ([...source].some((character) => !"0123456789abcdefABCDEF".includes(character))) return "#fff";
  const hex = source.length === 3 ? [...source].map((part) => `${part}${part}`).join("") : source;
  const channels = [0, 2, 4].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const luminance = channels.reduce((total, channel, index) => total + (channel <= 0.03928
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][index], 0);
  return luminance > 0.45 ? "#172033" : "#fff";
}

function chipInlineStyle(color: string | undefined, variant: GridChipVariant, style?: React.CSSProperties): React.CSSProperties {
  const resolvedColor = (() => {
    if (color) {
        if (toneSet.has(color)) {
            return TONE_COLORS[color as GridChipTone];
        }
        else {
            return color;
        }
    }
    else {
        return TONE_COLORS.cyan;
    }
})();
  const directColor = color && !toneSet.has(color);
  return {
    "--grid-chip-solid-bg": resolvedColor,
    "--grid-chip-solid-text": contrastText(resolvedColor),
    ...((() => {
    if (directColor) {
        return {
            color: resolvedColor,
            borderColor: variant === "outlined" ? resolvedColor : `color-mix(in srgb, ${resolvedColor} 30%, white)`,
            backgroundColor: (() => {
                if (variant === "solid") {
                    return resolvedColor;
                }
                else {
                    if (variant === "outlined") {
                        return "transparent";
                    }
                    else {
                        return `color-mix(in srgb, ${resolvedColor} 10%, white)`;
                    }
                }
            })(),
        };
    }
    else {
        return {};
    }
})()),
    ...style,
  } as unknown as React.CSSProperties;
}

function recordLabel(item: unknown, labelField?: string): string {
  if (typeof item === "string" || typeof item === "number") return String(item).trim();
  return readText(asRecord(item), [labelField ?? "", "name", "label", "value", "locationName", "id"]);
}

function applyTemplate(template: string | undefined, values: Readonly<Record<string, string>>): string | undefined {
  if (!template) return undefined;
  return Object.entries(values).reduce((result, [key, value]) => result.split(`{${key}}`).join(value), template);
}

function normalizeItems(value: unknown, items?: readonly GridChipItem[]): readonly unknown[] {
  if (items) return items;
  if (Array.isArray(value)) return value;
  if (typeof value === "string") return value.split(/\s*[|,]\s*/).filter(Boolean);
  return value == null ? [] : [value];
}

function AddressPopoverChip({
  address,
  index,
  testId,
  color,
  variant,
  addressLabels,
}: Readonly<{ address: Record<string, unknown>; index: number; testId: string; color?: string; variant: GridChipVariant; addressLabels?: GridChipAddressLabels }>): JSX.Element {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const nickname = readText(address, ["nickname", "addressNickname", "addressName", "label"]);
  const type = readText(address, ["addressType", "type"]);
  const city = readText(address, ["city"]);
  const state = readText(address, ["state"]);
  const postalCode = readText(address, ["postalCode", "zipCode"]);
  const citySummary = [city, [state, postalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  const label = nickname || type || applyTemplate(addressLabels?.addressTitleTemplate, { index: String(index + 1) }) || "";
  const addressVariantValue = readText(address, ["variant"]);
  const addressVariant: GridChipVariant = addressVariantValue === "solid" || addressVariantValue === "outlined"
    ? addressVariantValue
    : variant;
  const addressData: GridShippingAddressData = {
    id: getStableRecordKey(address.addressId ?? address.id, String(index)),
    type,
    nickname,
    primary: address.isPrimary === true || address.primary === true,
    recipient: readText(address, ["recipient", "name", "contactName"]),
    streetAddress: readText(address, ["streetAddress", "street1", "addressLine1"]),
    streetAddress2: readText(address, ["streetAddress2", "street2", "addressLine2"]),
    streetAddress3: readText(address, ["streetAddress3", "street3", "addressLine3"]),
    city,
    state,
    postalCode,
    country: readText(address, ["country"]),
    countryCode: readText(address, ["phoneCountryCode", "countryCode"]),
    email: readText(address, ["email", "emailAddress"]),
    phone: readText(address, ["phone", "phoneNumber"]),
  };
  const open = anchorEl != null;
  return (
    <>
      <OpsChip
        label={<>{label && <span>{label}</span>}{citySummary && citySummary !== label && <ChipText kind="inherit" component="span" className={styles.gridAddressChipSummary}>{citySummary}</ChipText>}</>}
        color={color}
        variant={addressVariant}
        className={`${styles.gridAddressChip} ${addressVariant === "outlined" ? styles.gridAddressChipOutlined : ""}`.trim()}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={applyTemplate(addressLabels?.triggerAriaTemplate, { label, citySummary }) || undefined}
        data-test-id={`${testId}-${addressData.id}`}
        onClick={(event) => {
          event.stopPropagation();
          setAnchorEl(event.currentTarget);
        }}
      />
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{ className: styles.gridAddressPopover }}
      >
        <AddressPopoverContent address={addressData} labels={addressLabels?.shippingCell} testId={`${testId}-${addressData.id}`} />
      </Popover>
    </>
  );
}

function AddressPopoverContent({
  address,
  labels,
  testId,
}: Readonly<{ address: GridShippingAddressData; labels?: GridShippingAddressCellLabels; testId: string }>): JSX.Element {
  const read = (...keys: string[]): string => {
    for (const key of keys) {
      const value = address[key];
      if (typeof value === "string" && value.trim()) return value.trim();
    }
    return "";
  };
  const title = read("nickname", "type", "addressType") || labels?.addressTitle || "Address";
  const recipient = read("recipient", "name", "contactName");
  const streets = [read("streetAddress", "street1", "addressLine1"), read("streetAddress2", "street2", "addressLine2"), read("streetAddress3", "street3", "addressLine3")].filter(Boolean);
  const locality = [read("city"), [read("state"), read("postalCode", "zipCode")].filter(Boolean).join(" "), read("country")].filter(Boolean);
  const email = read("email", "emailAddress");
  const phone = read("phone", "phoneNumber");

  return (
    <section className={styles.gridAddressPreview} data-test-id={testId}>
      <header className={styles.gridAddressPreviewHeader}>
        <strong>{title}</strong>
        {(address.primary === true || address.isPrimary === true) && (
          <span className={styles.gridAddressPrimary}>{labels?.primary || "Primary"}</span>
        )}
      </header>
      {recipient && <p className={styles.gridAddressRecipient}>{recipient}</p>}
      {streets.map((street, index) => <p key={`${street}-${index}`}>{street}</p>)}
      {locality.length > 0 && <p>{locality.join(", ")}</p>}
      {(email || phone) && (
        <div className={styles.gridAddressContact}>
          {email && <a href={`mailto:${email}`}>{labels?.email ? `${labels.email}: ` : ""}{email}</a>}
          {phone && <a href={`tel:${phone}`}>{labels?.phone ? `${labels.phone}: ` : ""}{phone}</a>}
        </div>
      )}
    </section>
  );
}

/** One configurable chip for labels, status, counts, lists, paired counts, accounts, and addresses. */
export function OpsChip({
  kind = "label",
  label,
  value,
  color,
  leadingIcon,
  onClick,
  onMouseDown,
  tone = "cyan",
  variant = "soft",
  size = "small",
  disabled = false,
  testId = "super-data-grid-chip",
  className,
  title,
  style,
  "aria-label": ariaLabel,
  "aria-haspopup": ariaHasPopup,
  "aria-expanded": ariaExpanded,
  labels,
  colors,
  fontColors,
  icons,
  fallbackLabel,
  fallbackIcon,
  fallbackColor,
  fallbackFontColor,
  items,
  labelField,
  titleField,
  maxItems = 4,
  row = {},
  onItemClick,
  countLabel,
  zeroLabel,
  moreItemsTitleTemplate,
  segments = [],
  addresses,
  emptyText,
  formattedLastLogin,
  accountStatusLabels,
  addressLabels,
}: Readonly<GridChipProps>): JSX.Element {
  const renderLabelChip = (chipLabel: React.ReactNode, props: Partial<GridChipProps> = {}): JSX.Element => {
    const chipTone = props.tone ?? tone;
    const chipColor = props.color ?? color ?? chipTone;
    const chipVariant = props.variant ?? variant;
    const toneClass = TONE_CLASSES[resolveTone(chipColor, chipTone)];
    const variantClass = (() => {
    if (chipVariant === "outlined") {
        return styles.gridChipOutlined;
    }
    else {
        if (chipVariant === "solid") {
            return styles.gridChipSolid;
        }
        else {
            return "";
        }
    }
})();
    const sizeClass = (props.size ?? size) === "medium" ? styles.gridChipMedium : "";
    const itemTestId = props.testId ?? testId;
    const content = (
      <>
        {(props.leadingIcon ?? leadingIcon) != null && (
          <ChipText kind="inherit" component="span" className={styles.gridChipLeadingIcon} aria-hidden="true" data-test-id={`${itemTestId}-icon`} data-testid={`${itemTestId}-icon`}>
            {props.leadingIcon ?? leadingIcon}
          </ChipText>
        )}
        <span data-test-id={`${itemTestId}-label`} data-testid={`${itemTestId}-label`}>
          {chipLabel}
        </span>
      </>
    );
    const sharedProps = {
      className: `${styles.listChip} ${toneClass} ${variantClass} ${sizeClass} ${props.className ?? className ?? ""}`.trim(),
      "data-test-id": itemTestId,
      "data-testid": itemTestId,
      "aria-label": props["aria-label"] ?? ariaLabel,
      "aria-haspopup": props["aria-haspopup"] ?? ariaHasPopup,
      "aria-expanded": props["aria-expanded"] ?? ariaExpanded,
      title: props.title ?? title,
      style: chipInlineStyle(chipColor, chipVariant, props.style ?? style),
    };
    const clickHandler = props.onClick ?? onClick;
    return clickHandler ? (
      <button
        {...sharedProps}
        type="button"
        className={`${styles.gridChipButton} ${sharedProps.className}`}
        onClick={clickHandler}
        onMouseDown={props.onMouseDown ?? onMouseDown}
        disabled={props.disabled ?? disabled}
      >
        {content}
      </button>
    ) : (
      <ChipText kind="inherit" component="span" {...sharedProps}>
        {content}
      </ChipText>
    );
  };

  if (kind === "status") {
    const record = asRecord(value);
    const raw = record?.status ?? record?.value ?? value;
    const key = getValueText(raw);
    const statusLabel = labels?.[key] || readText(record, ["label"]) || key || fallbackLabel || "";
    if (!String(statusLabel).trim()) return emptyText ? <ChipText kind="secondary" component="span">{emptyText}</ChipText> : <></>;
    const selectedColor = colors?.[key] ?? (readText(record, ["color"]) || color || fallbackColor || tone);
    const selectedIcon = icons?.[key] ?? fallbackIcon;
    const fontColor = fontColors?.[key] ?? fallbackFontColor;
    return renderLabelChip(String(statusLabel), {
      color: selectedColor,
      leadingIcon: selectedIcon,
      testId: testId === "super-data-grid-chip" ? "grid-status-badge" : testId,
      style: (() => {
    if (fontColor) {
        return { color: toneSet.has(fontColor) ? TONE_COLORS[fontColor as GridChipTone] : fontColor };
    }
    else {
        return undefined;
    }
})(),
    });
  }

  if (kind === "count") {
    const record = asRecord(value);
    const numeric = typeof value === "number" ? value : Number(record?.count ?? record?.value ?? value);
    const count = Number.isFinite(numeric) ? numeric : 0;
    const noun = countLabel?.trim();
    const countText = (() => {
    if (count <= 0 && zeroLabel) {
        return zeroLabel;
    }
    else {
        if (noun) {
            return `${noun} ${count.toLocaleString()}`;
        }
        else {
            return count.toLocaleString();
        }
    }
})();
    const chipContent = (() => {
    if (count <= 0 && zeroLabel) {
        return countText;
    }
    else {
        if (noun) {
            return (<span className={styles.gridChipCount}>
          <ChipText kind="inherit" component="span" data-test-id={`${testId}-count-label`} data-testid={`${testId}-count-label`}>{noun}</ChipText>
          <ChipText kind="inherit" component="span" className={styles.gridChipCountValue} data-test-id={`${testId}-count-value`} data-testid={`${testId}-count-value`}>{count.toLocaleString()}</ChipText>
        </span>);
        }
        else {
            return countText;
        }
    }
})();
    return renderLabelChip(chipContent, {
      leadingIcon,
      disabled: disabled || count <= 0,
      "aria-label": ariaLabel ?? countText,
      testId: testId === "super-data-grid-chip" ? "grid-count-chip" : testId,
    });
  }

  if (kind === "list") {
    const normalized = normalizeItems(value, items);
    const badges = normalized.map((item) => ({ item, label: recordLabel(asRecord(item)?.[labelField ?? ""] ?? item, labelField) }))
      .filter((badge) => badge.label);
    if (!badges.length) return emptyText ? <ChipText kind="secondary" component="span">{emptyText}</ChipText> : <></>;
    const visible = badges.slice(0, Math.max(0, maxItems));
    const remaining = badges.length - visible.length;
    return (
      <span className={`${styles.gridBadgeList} ${className ?? ""}`.trim()} data-test-id={testId === "super-data-grid-chip" ? "grid-badge-list" : testId}>
        {visible.map(({ item, label: itemLabel }, index) => {
          const record = asRecord(item);
          const itemColor = readText(record, ["color"]) || color;
          const itemTone = resolveTone(readText(record, ["tone"]), tone);
          const itemTitle = readText(record, [titleField ?? "title", "description"]);
          const itemIcon = record?.icon ?? record?.leadingIcon;
          return (
            <React.Fragment key={getStableRecordKey(record?.id, `${itemLabel}-${index}`)}>
              {renderLabelChip(itemLabel, {
                color: itemColor,
                tone: itemTone,
                leadingIcon: itemIcon as React.ReactNode,
                title: itemTitle || undefined,
                "aria-label": itemLabel,
                onClick: onItemClick ? (event) => {
                  event.stopPropagation();
                  onItemClick(item, row);
                } : onClick,
                testId: `${testId === "super-data-grid-chip" ? "grid-badge-list" : testId}-${index}`,
              })}
            </React.Fragment>
          );
        })}
        {remaining > 0 && renderLabelChip(`+${remaining}`, {
          color: "slate",
          title: applyTemplate(moreItemsTitleTemplate, { count: String(remaining) }),
          testId: `${testId}-more`,
        })}
      </span>
    );
  }

  if (kind === "dual") {
    const content = segments.map((segment, index) => {
      const segmentColor = segment.color ?? (segment.tone ? TONE_COLORS[segment.tone] : undefined) ?? color ?? TONE_COLORS.slate;
      return (
        <React.Fragment key={`${segment.label}-${index}`}>
          {index > 0 && <span className={styles.gridSplitChipDivider} aria-hidden="true" />}
          <span className={styles.gridSplitChipSegment} style={{ "--grid-split-tone": segmentColor } as React.CSSProperties}>
            {segment.icon && <span className={styles.gridSplitChipIcon} aria-hidden="true">{segment.icon}</span>}
            <span>{segment.label}</span>
            <strong>{segment.value}</strong>
          </span>
        </React.Fragment>
      );
    });
    const name = ariaLabel ?? segments.map((segment) => `${getValueText(segment.value)} ${segment.label}`).join(", ");
    const sharedClass = `${styles.gridSplitChip} ${className ?? ""}`.trim();
    return (() => {
    if (onClick) {
        return (<button type="button" className={sharedClass} onClick={onClick} onMouseDown={onMouseDown} disabled={disabled} aria-label={name} data-test-id={testId === "super-data-grid-chip" ? "grid-split-count-chip" : testId} style={style}>
        {content}
      </button>);
    }
    else {
        return (<span className={`${sharedClass} ${styles.gridSplitChipStatic}`} aria-label={name} data-test-id={testId} style={style}>
        {content}
      </span>);
    }
})();
  }

  if (kind === "account-status") {
    const account = asRecord(value) ?? {};
    const isDeleted = account.isDeleted === true;
    const isConfirmed = account.emailConfirmed === true;
    const isLocked = account.locked === true;
    const accountLabel = (() => {
    if (isDeleted) {
        return accountStatusLabels?.inactive;
    }
    else {
        if (isConfirmed) {
            return accountStatusLabels?.active;
        }
        else {
            return accountStatusLabels?.pending;
        }
    }
})();
    const lockedLabel = isLocked ? accountStatusLabels?.locked : accountStatusLabels?.unlocked;
    const lastLogin = formattedLastLogin || getValueText(account.lastLoginAt);
    const loginTitle = applyTemplate(accountStatusLabels?.lastLoginTitleTemplate, { value: lastLogin });
    return (
      <span className={`${styles.gridUserStatus} ${className ?? ""}`.trim()} data-test-id={testId === "super-data-grid-chip" ? "grid-user-status-chips" : testId}>
        <span className={styles.gridBadgeList}>
          {accountLabel && renderLabelChip(accountLabel, {
            color: colors?.[accountLabel] ?? color ?? ((() => {
    if (isDeleted) {
        return "slate";
    }
    else {
        if (isConfirmed) {
            return "green";
        }
        else {
            return "amber";
        }
    }
})()),
            testId: `${testId}-account`,
          })}
          {lockedLabel && renderLabelChip(lockedLabel, {
            color: colors?.[lockedLabel] ?? color ?? (isLocked ? "rose" : "slate"),
            variant: "outlined",
            leadingIcon: isLocked ? <LockOutlinedIcon /> : <LockOpenOutlinedIcon />,
            testId: `${testId}-lock`,
          })}
        </span>
        {lastLogin && <ChipText kind="secondary" component="span" className={styles.gridUserLastLogin} title={loginTitle}>
          <AccessTimeOutlinedIcon aria-hidden="true" />
          {accountStatusLabels?.lastLoginPrefix}{lastLogin}
        </ChipText>}
      </span>
    );
  }

  if (kind === "addresses") {
    const records = normalizeItems(value ?? addresses).map(asRecord).filter((item): item is Record<string, unknown> => item != null)
      .map((address, index) => ({ address, index }))
      .sort((a, b) => Number(b.address.isPrimary === true || b.address.primary === true) - Number(a.address.isPrimary === true || a.address.primary === true));
    if (!records.length) return emptyText ? <ChipText kind="secondary" component="span" data-test-id={testId}>{emptyText}</ChipText> : <></>;
    return (
      <span className={`${styles.gridAddressChips} ${className ?? ""}`.trim()} data-test-id={testId === "super-data-grid-chip" ? "grid-address-chips" : testId}>
        {records.map(({ address, index }) => (
          <AddressPopoverChip
            key={getStableRecordKey(address.addressId ?? address.id, String(index))}
            address={address}
            index={index}
            testId={testId === "super-data-grid-chip" ? "grid-address-chips" : testId}
            color={readText(address, ["color"]) || color}
            variant={variant}
            addressLabels={addressLabels}
          />
        ))}
      </span>
    );
  }

  const singleLabel = label ?? getValueText(value);
  return renderLabelChip(singleLabel);
}

export type OpsChipProps = GridChipProps;
export const GridChip = OpsChip;
export default OpsChip;
