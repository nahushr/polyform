import { useMemo, useState, type MouseEvent, type KeyboardEvent } from "react";
import { AppBox, AppButton, AppButtonBase, AppInputAdornment, AppPopover, AppTypography } from "../material-ui-component-wrappers";
import { ArrowBack, ArrowForward, DateRange as DateRangeIcon } from "../material-ui-component-wrappers/icons";
import TextFieldInput from "./TextFieldInput";
import { formatDatePattern, isValidDate } from "../../utils/dateFormat";
import styles from "./DateRangePickerInput.module.scss";

export interface DateRangeValue { start: Date | null; end: Date | null; }
export interface DateRangePickerInputProps {
  className?: string;
  value: DateRangeValue | null | undefined;
  onChange: (value: DateRangeValue) => void;
  label?: string;
  minDate?: Date;
  maxDate?: Date;
  format?: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

const atMidnight = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const sameDay = (a: Date | null, b: Date): boolean => Boolean(
  a?.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate(),
);
const addMonths = (date: Date, count: number): Date => new Date(date.getFullYear(), date.getMonth() + count, 1);
const formatInput = (start: Date | null, end: Date | null, pattern: string): string => {
  if (!start) return "";
  const first = formatDatePattern(start, pattern);
  return end ? `${first} – ${formatDatePattern(end, pattern)}` : `${first} – Select end date`;
};

const DateRangePickerInput = ({
  value,
  onChange,
  className,
  label = "Date range",
  minDate,
  maxDate,
  format = "MM/dd/yyyy",
  disabled = false,
  required = false,
  error = false,
  helperText,
}: DateRangePickerInputProps): JSX.Element => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [selectingEnd, setSelectingEnd] = useState(false);
  const [month, setMonth] = useState(() => {
    const initial = value?.start ?? new Date();
    return new Date(initial.getFullYear(), initial.getMonth(), 1);
  });
  const start = value?.start && isValidDate(value.start) ? atMidnight(value.start) : null;
  const end = value?.end && isValidDate(value.end) ? atMidnight(value.end) : null;
  const days = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const startGrid = new Date(firstDay);
    startGrid.setDate(1 - firstDay.getDay());
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(startGrid);
      day.setDate(startGrid.getDate() + index);
      return day;
    });
  }, [month]);
  const open = Boolean(anchorEl);
  const dateLabel = formatInput(start, end, format);
  let summary = "No dates selected";
  if (start) {
    summary = formatDatePattern(start, format);
    summary += end ? ` – ${formatDatePattern(end, format)}` : " – …";
  }

  const openPicker = (event: MouseEvent<HTMLDivElement>): void => {
    if (disabled) return;
    setSelectingEnd(Boolean(start && !end));
    setMonth(new Date((start ?? new Date()).getFullYear(), (start ?? new Date()).getMonth(), 1));
    setAnchorEl(event.currentTarget);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (disabled || !["Enter", " ", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    setSelectingEnd(Boolean(start && !end));
    setAnchorEl(event.currentTarget);
  };
  const chooseDay = (date: Date): void => {
    const selected = atMidnight(date);
    if ((minDate && selected < atMidnight(minDate)) || (maxDate && selected > atMidnight(maxDate))) return;
    if (!selectingEnd || !start) {
      onChange({ start: selected, end: null });
      setSelectingEnd(true);
      return;
    }
    onChange(selected < start ? { start: selected, end: start } : { start, end: selected });
    setSelectingEnd(false);
    setAnchorEl(null);
  };
  const clearRange = (): void => {
    onChange({ start: null, end: null });
    setSelectingEnd(false);
  };

  return (
    <AppBox className={`${styles.root} ${className ?? ""}`.trim()}>
      <TextFieldInput
        label={label}
        value={dateLabel}
        disabled={disabled}
        required={required}
        error={error}
        helperText={helperText}
        placeholder="Select a date range"
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        inputProps={{ readOnly: true, "aria-label": label }}
        InputProps={{ endAdornment: <AppInputAdornment position="end"><DateRangeIcon fontSize="small" /></AppInputAdornment> }}
      />
      <AppPopover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{ paper: { className: styles.calendarPopover } }}
      >
        <AppBox className={styles.pickerHeader}>
          <AppTypography variant="body2" className={styles.pickerTitle}>Choose a date range</AppTypography>
          <AppTypography variant="caption" className={styles.pickerHint}>{selectingEnd ? "Select an end date" : "Select a start date"}</AppTypography>
        </AppBox>
        <AppBox className={styles.monthNavigation}>
          <AppButton type="button" size="small" onClick={() => setMonth((current) => addMonths(current, -1))} aria-label="Previous month"><ArrowBack fontSize="small" /></AppButton>
          <strong>{month.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</strong>
          <AppButton type="button" size="small" onClick={() => setMonth((current) => addMonths(current, 1))} aria-label="Next month"><ArrowForward fontSize="small" /></AppButton>
        </AppBox>
        <div className={styles.calendarGrid} role="grid" aria-label={month.toLocaleDateString(undefined, { month: "long", year: "numeric" })}>
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span className={styles.weekday} role="columnheader" key={day}>{day}</span>)}
          {days.map((day) => {
            const inMonth = day.getMonth() === month.getMonth();
            const isStart = sameDay(start, day);
            const isEnd = sameDay(end, day);
            const between = Boolean(start && end && day > start && day < end);
            const outOfRange = Boolean((minDate && day < atMidnight(minDate)) || (maxDate && day > atMidnight(maxDate)));
            return (
              <AppButtonBase
                type="button"
                key={day.toISOString()}
                role="gridcell"
                aria-label={day.toLocaleDateString()}
                aria-selected={isStart || isEnd || between}
                disabled={outOfRange}
                onClick={() => chooseDay(day)}
                className={[styles.rangeDay, !inMonth && styles.otherMonth, between && styles.rangeDayInRange, (isStart || isEnd) && styles.rangeDaySelected].filter(Boolean).join(" ")}
              >
                {day.getDate()}
              </AppButtonBase>
            );
          })}
        </div>
        <AppBox className={styles.pickerActions}>
          <AppButton type="button" size="small" variant="text" disabled={!start && !end} onClick={clearRange} className={styles.clearButton}>Clear range</AppButton>
          <AppTypography variant="caption" className={styles.rangeSummary}>{summary}</AppTypography>
        </AppBox>
      </AppPopover>
    </AppBox>
  );
};

export default DateRangePickerInput;
