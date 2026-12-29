const pad = (value: number, width = 2): string => String(value).padStart(width, "0");

/** Format a date using the small token set used by PolyForm's public controls. */
export const formatDatePattern = (date: Date, pattern = "MM/dd/yyyy"): string => {
  if (Number.isNaN(date.getTime())) return "";
  const tokens: Record<string, string> = {
    yyyy: String(date.getFullYear()),
    yy: pad(date.getFullYear() % 100),
    MM: pad(date.getMonth() + 1),
    M: String(date.getMonth() + 1),
    dd: pad(date.getDate()),
    d: String(date.getDate()),
    HH: pad(date.getHours()),
    H: String(date.getHours()),
    hh: pad((date.getHours() % 12) || 12),
    h: String((date.getHours() % 12) || 12),
    mm: pad(date.getMinutes()),
    m: String(date.getMinutes()),
    ss: pad(date.getSeconds()),
    a: date.getHours() < 12 ? "AM" : "PM",
  };
  return pattern.replace(/yyyy|yy|MM|M|dd|d|HH|H|hh|h|mm|m|ss|a/g, (token) => tokens[token] ?? token);
};

export const isValidDate = (date: Date): boolean => !Number.isNaN(date.getTime());

export const toLocalDateInputValue = (date: Date | null | undefined): string => {
  if (!date || !isValidDate(date)) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const toLocalDateTimeInputValue = (date: Date | null | undefined): string => {
  if (!date || !isValidDate(date)) return "";
  return `${toLocalDateInputValue(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

