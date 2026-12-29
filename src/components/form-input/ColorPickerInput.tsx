import {
  forwardRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
} from "react";

import { PaletteOutlined as PaletteOutlinedIcon } from "../material-ui-component-wrappers/icons";
import {
  AppBox,
  AppIconButton,
  AppInputAdornment,
  AppPopover,
  AppTextField,
  AppTypography,
  type TextFieldProps,
} from "../material-ui-component-wrappers";

import formStyles from "../../styles/FormInput.module.scss";
import styles from "./ColorPickerInput.module.scss";

export interface ColorPickerInputProps extends Omit<
  TextFieldProps,
  "value" | "onChange" | "variant" | "margin"
> {
  value: string | null | undefined;
  onChange: (value: string) => void;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
}

const COLOR_PALETTE = [
  "#0E7490", "#0891B2", "#06B6D4", "#14B8A6", "#0F766E", "#22C55E",
  "#84CC16", "#EAB308", "#F97316", "#EF4444", "#E11D48", "#EC4899",
  "#A855F7", "#7C3AED", "#6366F1", "#3B82F6", "#475569", "#0F172A",
  "#FFFFFF", "#CBD5E1", "#94A3B8", "#64748B", "#78350F", "#854D0E",
] as const;

const colorToHex = (color: string | null | undefined): string | null => {
  const value = color?.trim() ?? "";
  const hex = /^#([\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.exec(value)?.[1];
  if (hex) {
    const normalized = hex.length === 3
      ? hex.split("").map((character) => character + character).join("")
      : hex.slice(0, 6);
    return `#${normalized.toUpperCase()}`;
  }

  const rgb = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i.exec(value);
  if (rgb) {
    const channels = rgb.slice(1, 4).map((channel) =>
      Math.min(255, Number(channel)).toString(16).padStart(2, "0"),
    );
    return `#${channels.join("").toUpperCase()}`;
  }

  return null;
};

const ColorPickerInput = forwardRef<HTMLDivElement, ColorPickerInputProps>(
  (
    {
      value,
      onChange,
      variant = "outlined",
      margin = "none",
      fullWidth = true,
      label = "Color",
      disabled = false,
      error = false,
      helperText,
      required = false,
      InputLabelProps,
      InputProps,
      inputProps,
      className,
      onClick,
      onFocus,
      ...props
    },
    ref,
  ) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [draftHex, setDraftHex] = useState("");
    const isOpen = Boolean(anchorEl);
    const selectedHex = colorToHex(value);

    const openPicker = (event: MouseEvent<HTMLButtonElement>): void => {
      setDraftHex(selectedHex ?? "");
      setAnchorEl(event.currentTarget);
    };
    const handleFieldClick = (event: MouseEvent<HTMLDivElement>): void => {
      onClick?.(event);
      if (disabled || isOpen) return;
      setDraftHex(selectedHex ?? "");
      setAnchorEl(event.currentTarget);
    };
    const handleFieldFocus = (
      event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    ): void => {
      onFocus?.(event);
    };
    const handleHexChange = (nextValue: string): void => {
      setDraftHex(nextValue);
      if (!nextValue.trim()) {
        onChange("");
        return;
      }
      const normalized = colorToHex(nextValue);
      if (normalized) onChange(normalized);
    };
    const chooseColor = (color: string): void => {
      setDraftHex(color);
      onChange(color);
    };
    const swatchStyle = value
      ? ({ "--color-picker-swatch": value } as CSSProperties)
      : undefined;

    return (
      <AppBox ref={ref} className={`${styles.root} ${className ?? ""}`.trim()}>
        <input
          aria-hidden="true"
          className={styles.nativeColorValue}
          tabIndex={-1}
          type="color"
          value={(selectedHex ?? "#0E7490").toLowerCase()}
          onChange={(event) => chooseColor(event.target.value.toUpperCase())}
          disabled={disabled}
        />
        <AppTextField
          variant={variant}
          margin={margin}
          fullWidth={fullWidth}
          label={label}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          error={error}
          helperText={helperText}
          required={required}
          placeholder="#0E7490 or rgb(14, 116, 144)"
          className={`${variant === "outlined" ? formStyles["outlined-input"] : formStyles["filled-input"]} ${className ?? ""}`.trim()}
          onClick={handleFieldClick}
          onFocus={handleFieldFocus}
          InputLabelProps={{ shrink: true, ...InputLabelProps }}
          InputProps={{
            disableUnderline: variant === "filled",
            ...InputProps,
            endAdornment: (
              <AppInputAdornment position="end" className={styles.actionAdornment}>
                {InputProps?.endAdornment}
                <span
                  aria-hidden="true"
                  className={styles.selectedSwatch}
                  style={swatchStyle}
                />
                <AppIconButton
                  aria-label="Open color picker"
                  title="Choose a color"
                  className={styles.openButton}
                  disabled={disabled}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={openPicker}
                  size="small"
                >
                  <PaletteOutlinedIcon fontSize="small" />
                </AppIconButton>
              </AppInputAdornment>
            ),
          }}
          inputProps={inputProps}
          {...props}
        />
        <AppPopover
          open={isOpen}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{ paper: { className: styles.popover } }}
        >
          <AppBox className={styles.popoverContent}>
            <AppBox className={styles.popoverHeading}>
              <AppBox>
                <AppTypography component="h3" className={styles.title}>
                  Choose a color
                </AppTypography>
                <AppTypography component="p" className={styles.subtitle}>
                  Select a brand color or enter a hex value.
                </AppTypography>
              </AppBox>
              <span
                aria-label={selectedHex ? `Current color ${selectedHex}` : "No color selected"}
                className={styles.currentSwatch}
                style={selectedHex
                  ? ({ "--color-picker-swatch": selectedHex } as CSSProperties)
                  : undefined}
              />
            </AppBox>

            <AppTypography component="p" className={styles.sectionLabel}>
              Suggested colors
            </AppTypography>
            <AppBox className={styles.palette}>
              {COLOR_PALETTE.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select color ${color}`}
                  aria-pressed={selectedHex === color}
                  title={color}
                  className={`${styles.paletteColor} ${selectedHex === color ? styles.paletteColorSelected : ""}`}
                  style={{ "--color-picker-swatch": color } as CSSProperties}
                  onClick={() => chooseColor(color)}
                  disabled={disabled}
                />
              ))}
            </AppBox>

            <AppBox className={styles.customColorRow}>
              <label className={styles.customColorButton}>
                <input
                  aria-label="Color picker"
                  type="color"
                  value={selectedHex ?? "#0E7490"}
                  onChange={(event) => chooseColor(event.target.value.toUpperCase())}
                  onInput={(event) => chooseColor(event.currentTarget.value.toUpperCase())}
                  disabled={disabled}
                />
                <span aria-hidden="true" className={styles.customColorIcon}>
                  <PaletteOutlinedIcon fontSize="small" />
                </span>
                <span>Custom color</span>
              </label>
              <AppTextField
                label="Hex"
                size="small"
                variant="outlined"
                value={draftHex}
                onChange={(event) => handleHexChange(event.target.value)}
                placeholder="#0E7490"
                error={Boolean(draftHex) && !colorToHex(draftHex)}
                helperText={Boolean(draftHex) && !colorToHex(draftHex) ? "Enter a valid hex or RGB color" : undefined}
                className={styles.hexInput}
                inputProps={{ "aria-label": "Hex color value" }}
              />
            </AppBox>
          </AppBox>
        </AppPopover>
      </AppBox>
    );
  },
);

ColorPickerInput.displayName = "ColorPickerInput";

export default ColorPickerInput;
