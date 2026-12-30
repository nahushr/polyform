import React, { useState } from "react";
import Popover from "@mui/material/Popover";
import PolyFormText, { type PolyFormTextProps } from "../fonts/PolyFormText";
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

type ChipTextProps = Omit<PolyFormTextProps, "variant" | "component"> & {
  kind?: "inherit" | "secondary";
  component?: React.ElementType;
};

function ChipText({ kind = "inherit", component = "span", ...props }: ChipTextProps): JSX.Element {
  return <PolyFormText {...props} component={component} variant={kind === "secondary" ? "body2" : "inherit"} />;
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
                else if (variant === "outlined") {
                        return "transparent";
                    }
                    else {
                        return `color-mix(in srgb, ${resolvedColor} 10%, white)`;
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
  if (typeof value === "string") return value.split(/[|,]/).map((item) => item.trim()).filter(Boolean);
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
        slotProps={{ paper: { className: styles.gridAddressPopover } }}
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

type LabelChipRenderer = (label: React.ReactNode, overrides?: Partial<GridChipProps>) => JSX.Element;

function createLabelChipRenderer(defaults: Readonly<GridChipProps>): LabelChipRenderer {
  return (chipLabel, props = {}) => {
    const chipTone = props.tone ?? defaults.tone ?? "cyan";
    const chipColor = props.color ?? defaults.color ?? chipTone;
    const chipVariant = props.variant ?? defaults.variant ?? "soft";
    let variantClass = "";
    if (chipVariant === "outlined") variantClass = styles.gridChipOutlined;
    if (chipVariant === "solid") variantClass = styles.gridChipSolid;
    const itemTestId = props.testId ?? defaults.testId ?? "super-data-grid-chip";
    const itemClassName = props.className ?? defaults.className ?? "";
    const leadingIcon = props.leadingIcon ?? defaults.leadingIcon;
    const content = (
      <>
        {leadingIcon != null && <ChipText kind="inherit" component="span" className={styles.gridChipLeadingIcon} aria-hidden="true" data-test-id={`${itemTestId}-icon`}>{leadingIcon}</ChipText>}
        <span data-test-id={`${itemTestId}-label`}>{chipLabel}</span>
      </>
    );
    const className = `${styles.listChip} ${TONE_CLASSES[resolveTone(chipColor, chipTone)]} ${variantClass} ${(props.size ?? defaults.size) === "medium" ? styles.gridChipMedium : ""} ${itemClassName}`.trim();
    const sharedProps = {
      className,
      "data-test-id": itemTestId,
      "aria-label": props["aria-label"] ?? defaults["aria-label"],
      "aria-haspopup": props["aria-haspopup"] ?? defaults["aria-haspopup"],
      "aria-expanded": props["aria-expanded"] ?? defaults["aria-expanded"],
      title: props.title ?? defaults.title,
      style: chipInlineStyle(chipColor, chipVariant, props.style ?? defaults.style),
    };
    const clickHandler = props.onClick ?? defaults.onClick;
    return clickHandler ? (
      <button {...sharedProps} type="button" className={`${styles.gridChipButton} ${className}`} onClick={clickHandler} onMouseDown={props.onMouseDown ?? defaults.onMouseDown} disabled={props.disabled ?? defaults.disabled}>
        {content}
      </button>
    ) : <ChipText kind="inherit" component="span" {...sharedProps}>{content}</ChipText>;
  };
}

function renderStatusChip(props: Readonly<GridChipProps>, renderChip: LabelChipRenderer): JSX.Element {
  const record = asRecord(props.value);
  const raw = record?.status ?? record?.value ?? props.value;
  const key = getValueText(raw);
  const label = props.labels?.[key] || readText(record, ["label"]) || key || props.fallbackLabel || "";
  if (!String(label).trim()) return props.emptyText ? <ChipText kind="secondary" component="span">{props.emptyText}</ChipText> : <></>;
  const fontColor = props.fontColors?.[key] ?? props.fallbackFontColor;
  const selectedFontColor = fontColor && toneSet.has(fontColor) ? TONE_COLORS[fontColor as GridChipTone] : fontColor;
  return renderChip(String(label), {
    color: props.colors?.[key] ?? readText(record, ["color"]) ?? props.color ?? props.fallbackColor ?? props.tone,
    leadingIcon: props.icons?.[key] ?? props.fallbackIcon,
    testId: props.testId === "super-data-grid-chip" ? "grid-status-badge" : props.testId,
    style: selectedFontColor ? { color: selectedFontColor } : undefined,
  });
}

function renderCountChip(props: Readonly<GridChipProps>, renderChip: LabelChipRenderer): JSX.Element {
  const record = asRecord(props.value);
  const numeric = typeof props.value === "number" ? props.value : Number(record?.count ?? record?.value ?? props.value);
  const count = Number.isFinite(numeric) ? numeric : 0;
  const noun = props.countLabel?.trim();
  let countText = count.toLocaleString();
  if (noun) countText = `${noun} ${count.toLocaleString()}`;
  if (count <= 0 && props.zeroLabel) countText = props.zeroLabel;
  let content: React.ReactNode = countText;
  if (!(count <= 0 && props.zeroLabel) && noun) {
    content = <span className={styles.gridChipCount}>
      <ChipText kind="inherit" component="span" data-test-id={`${props.testId}-count-label`}>{noun}</ChipText>
      <ChipText kind="inherit" component="span" className={styles.gridChipCountValue} data-test-id={`${props.testId}-count-value`}>{count.toLocaleString()}</ChipText>
    </span>;
  }
  return renderChip(content, {
    leadingIcon: props.leadingIcon,
    disabled: (props.disabled ?? false) || count <= 0,
    "aria-label": props["aria-label"] ?? countText,
    testId: props.testId === "super-data-grid-chip" ? "grid-count-chip" : props.testId,
  });
}

function renderListChip(props: Readonly<GridChipProps>, renderChip: LabelChipRenderer): JSX.Element {
  const normalized = normalizeItems(props.value, props.items);
  const badges = normalized.map((item) => ({ item, label: recordLabel(asRecord(item)?.[props.labelField ?? ""] ?? item, props.labelField) })).filter((badge) => badge.label);
  if (!badges.length) return props.emptyText ? <ChipText kind="secondary" component="span">{props.emptyText}</ChipText> : <></>;
  const maxItems = props.maxItems ?? 4;
  const visible = badges.slice(0, Math.max(0, maxItems));
  const remaining = badges.length - visible.length;
  const listTestId = props.testId === "super-data-grid-chip" ? "grid-badge-list" : props.testId;
  return (
    <span className={`${styles.gridBadgeList} ${props.className ?? ""}`.trim()} data-test-id={listTestId}>
      {visible.map(({ item, label }, index) => {
        const record = asRecord(item);
        const itemTitle = readText(record, [props.titleField ?? "title", "description"]);
        const onClick = props.onItemClick ? (event: React.MouseEvent<HTMLButtonElement>) => {
          event.stopPropagation();
          props.onItemClick?.(item, props.row ?? {});
        } : props.onClick;
        return <React.Fragment key={getStableRecordKey(record?.id, `${label}-${index}`)}>{renderChip(label, {
          color: readText(record, ["color"]) || props.color,
          tone: resolveTone(readText(record, ["tone"]), props.tone ?? "cyan"),
          leadingIcon: (record?.icon ?? record?.leadingIcon) as React.ReactNode,
          title: itemTitle || undefined,
          "aria-label": label,
          onClick,
          testId: `${listTestId}-${index}`,
        })}</React.Fragment>;
      })}
      {remaining > 0 && renderChip(`+${remaining}`, {
        color: "slate",
        title: applyTemplate(props.moreItemsTitleTemplate, { count: String(remaining) }),
        testId: `${props.testId}-more`,
      })}
    </span>
  );
}

function renderDualChip(props: Readonly<GridChipProps>): JSX.Element {
  const segments = props.segments ?? [];
  const content = segments.map((segment, index) => {
    const segmentColor = segment.color ?? (segment.tone ? TONE_COLORS[segment.tone] : undefined) ?? props.color ?? TONE_COLORS.slate;
    return <React.Fragment key={`${segment.label}-${index}`}>
      {index > 0 && <span className={styles.gridSplitChipDivider} aria-hidden="true" />}
      <span className={styles.gridSplitChipSegment} style={{ "--grid-split-tone": segmentColor } as React.CSSProperties}>
        {segment.icon && <span className={styles.gridSplitChipIcon} aria-hidden="true">{segment.icon}</span>}
        <span>{segment.label}</span><strong>{segment.value}</strong>
      </span>
    </React.Fragment>;
  });
  const accessibleName = props["aria-label"] ?? segments.map((segment) => `${getValueText(segment.value)} ${segment.label}`).join(", ");
  const className = `${styles.gridSplitChip} ${props.className ?? ""}`.trim();
  return props.onClick ? (
    <button type="button" className={className} onClick={props.onClick} onMouseDown={props.onMouseDown} disabled={props.disabled} aria-label={accessibleName} data-test-id={props.testId === "super-data-grid-chip" ? "grid-split-count-chip" : props.testId} style={props.style}>{content}</button>
  ) : (
    <span className={`${className} ${styles.gridSplitChipStatic}`} aria-label={accessibleName} data-test-id={props.testId} style={props.style}>{content}</span>
  );
}

function renderAccountStatusChip(props: Readonly<GridChipProps>, renderChip: LabelChipRenderer): JSX.Element {
  const account = asRecord(props.value) ?? {};
  const isDeleted = account.isDeleted === true;
  const isConfirmed = account.emailConfirmed === true;
  const isLocked = account.locked === true;
  const labels = props.accountStatusLabels;
  let accountLabel = labels?.pending;
  if (isConfirmed) accountLabel = labels?.active;
  if (isDeleted) accountLabel = labels?.inactive;
  const lockedLabel = isLocked ? labels?.locked : labels?.unlocked;
  const lastLogin = props.formattedLastLogin || getValueText(account.lastLoginAt);
  const loginTitle = applyTemplate(labels?.lastLoginTitleTemplate, { value: lastLogin });
  let statusColor = "amber";
  if (isConfirmed) statusColor = "green";
  if (isDeleted) statusColor = "slate";
  return <span className={`${styles.gridUserStatus} ${props.className ?? ""}`.trim()} data-test-id={props.testId === "super-data-grid-chip" ? "grid-user-status-chips" : props.testId}>
    <span className={styles.gridBadgeList}>
      {accountLabel && renderChip(accountLabel, { color: props.colors?.[accountLabel] ?? props.color ?? statusColor, testId: `${props.testId}-account` })}
      {lockedLabel && renderChip(lockedLabel, { color: props.colors?.[lockedLabel] ?? props.color ?? (isLocked ? "rose" : "slate"), variant: "outlined", leadingIcon: isLocked ? <LockOutlinedIcon /> : <LockOpenOutlinedIcon />, testId: `${props.testId}-lock` })}
    </span>
    {lastLogin && <ChipText kind="secondary" component="span" className={styles.gridUserLastLogin} title={loginTitle}><AccessTimeOutlinedIcon aria-hidden="true" />{labels?.lastLoginPrefix}{lastLogin}</ChipText>}
  </span>;
}

function renderAddressChipList(props: Readonly<GridChipProps>): JSX.Element {
  const records = normalizeItems(props.value ?? props.addresses).map(asRecord).filter((item): item is Record<string, unknown> => item != null)
    .map((address, index) => ({ address, index }))
    .sort((left, right) => Number(right.address.isPrimary === true || right.address.primary === true) - Number(left.address.isPrimary === true || left.address.primary === true));
  const testId = props.testId === "super-data-grid-chip" ? "grid-address-chips" : props.testId ?? "grid-address-chips";
  if (!records.length) return props.emptyText ? <ChipText kind="secondary" component="span" data-test-id={props.testId}>{props.emptyText}</ChipText> : <></>;
  return <span className={`${styles.gridAddressChips} ${props.className ?? ""}`.trim()} data-test-id={testId}>
    {records.map(({ address, index }) => <AddressPopoverChip
      key={getStableRecordKey(address.addressId ?? address.id, String(index))}
      address={address}
      index={index}
      testId={testId}
      color={readText(address, ["color"]) || props.color}
      variant={props.variant ?? "soft"}
      addressLabels={props.addressLabels}
    />)}
  </span>;
}

/** One configurable chip for labels, status, counts, lists, paired counts, accounts, and addresses. */
export function OpsChip(props: Readonly<GridChipProps>): JSX.Element {
  const kind = props.kind ?? "label";
  const renderChip = createLabelChipRenderer(props);
  switch (kind) {
    case "status": return renderStatusChip(props, renderChip);
    case "count": return renderCountChip(props, renderChip);
    case "list": return renderListChip(props, renderChip);
    case "dual": return renderDualChip(props);
    case "account-status": return renderAccountStatusChip(props, renderChip);
    case "addresses": return renderAddressChipList(props);
    default: return renderChip(props.label ?? getValueText(props.value));
  }
}

export type OpsChipProps = GridChipProps;
export const GridChip = OpsChip;
export default OpsChip;
