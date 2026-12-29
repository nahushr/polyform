import React, { useEffect, useRef, useState } from "react";
import Alert, { type AlertColor } from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import type { ToastRecord } from "./types";
import { toastStore } from "./toastStore";

interface ToastNotificationProps {
  toast: ToastRecord;
  closeButtonAriaLabel: string;
  hideProgressBar?: boolean;
  closeOnClick?: boolean;
  pauseOnHover?: boolean;
}

const severityMap: Record<string, AlertColor> = {
  success: "success",
  error: "error",
  info: "info",
  warning: "warning",
  default: "info",
};

const CloseIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const ToastNotification: React.FC<ToastNotificationProps> = ({
  toast,
  closeButtonAriaLabel,
  hideProgressBar = false,
  closeOnClick = true,
  pauseOnHover = true,
}) => {
  const { id = "toast-default", content = "", type = "info", options, visible = true } = toast ?? {};
  const opts = options ?? {};
  const autoClose = opts.autoClose ?? 5000;
  const isHideProgressBar = opts.hideProgressBar ?? hideProgressBar;
  const isCloseOnClick = opts.closeOnClick ?? closeOnClick;
  const isPauseOnHover = opts.pauseOnHover ?? pauseOnHover;

  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);

  const remainingRef = useRef<number>(
    typeof autoClose === "number" ? autoClose : 0,
  );
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );

  // Setup auto-close timer and progress countdown
  useEffect(() => {
    if (typeof autoClose !== "number" || autoClose <= 0) return;

    if (!isPaused) {
      startTimeRef.current = Date.now();
      timerRef.current = setTimeout(() => {
        toastStore.dismiss(id);
      }, remainingRef.current);

      const intervalMs = 25;
      progressIntervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const currentRemaining = Math.max(0, remainingRef.current - elapsed);
        const percent = (currentRemaining / autoClose) * 100;
        setProgress(percent);
      }, intervalMs);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [autoClose, id, isPaused]);

  const handleMouseEnter = (): void => {
    if (isPauseOnHover && typeof autoClose === "number" && autoClose > 0) {
      const elapsed = Date.now() - startTimeRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      setIsPaused(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }
  };

  const handleMouseLeave = (): void => {
    if (isPauseOnHover && typeof autoClose === "number" && autoClose > 0) {
      setIsPaused(false);
    }
  };

  const handleClick = (): void => {
    if (isCloseOnClick) {
      toastStore.dismiss(id);
    }
  };

  const handleCloseButtonClick = (e: React.MouseEvent): void => {
    e.stopPropagation();
    toastStore.dismiss(id);
  };

  const severity = severityMap[type] ?? "info";

  // Tailwind CSS styling classes mapped to toast type & theme
  const typeClasses: Record<string, string> = {
    success:
      "tw-bg-emerald-600 tw-text-white tw-border-emerald-500 bg-emerald-600 text-white border-emerald-500",
    error:
      "tw-bg-rose-600 tw-text-white tw-border-rose-500 bg-rose-600 text-white border-rose-500",
    warning:
      "tw-bg-amber-500 tw-text-white tw-border-amber-400 bg-amber-500 text-white border-amber-400",
    info: "tw-bg-blue-600 tw-text-white tw-border-blue-500 bg-blue-600 text-white border-blue-500",
    default:
      "tw-bg-slate-800 tw-text-white tw-border-slate-700 bg-slate-800 text-white border-slate-700",
  };

  const currentTypeClass = typeClasses[type] ?? typeClasses.default;
  const typeColors: Record<string, { background: string; border: string }> = {
    success: { background: "#059669", border: "#34d399" },
    error: { background: "#e11d48", border: "#fb7185" },
    warning: { background: "#d97706", border: "#fbbf24" },
    info: { background: "#2563eb", border: "#60a5fa" },
    default: { background: "#1e293b", border: "#475569" },
  };
  const currentColors = typeColors[type] ?? typeColors.default;

  return (
    <div
      role="alert"
      aria-live="polite"
      data-test-id={opts.dataTestId || `toast-item-${id}`}
      data-toast-type={type}
      className={`ops-toast-item tw-pointer-events-auto tw-relative tw-overflow-hidden tw-rounded-xl tw-shadow-xl tw-border tw-transition-all tw-duration-300 pointer-events-auto relative overflow-hidden rounded-xl shadow-xl border transition-all duration-300 ${currentTypeClass} ${opts.className ?? ""}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : "translate3d(0, -10px, 0) scale(0.95)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
        borderRadius: 12,
        border: `1px solid ${currentColors.border}`,
        boxShadow: "0 10px 25px -5px rgb(0 0 0 / 0.18), 0 8px 10px -6px rgb(0 0 0 / 0.14)",
        backgroundColor: currentColors.background,
        color: "#ffffff",
        pointerEvents: "auto",
        transition: "opacity 180ms ease, transform 180ms ease",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Alert
        severity={severity}
        variant="filled"
        icon={opts.icon !== undefined ? opts.icon : undefined}
        action={
          <IconButton
            size="small"
            aria-label={closeButtonAriaLabel}
            color="inherit"
            onClick={handleCloseButtonClick}
            className="tw-text-white tw-opacity-80 hover:tw-opacity-100 tw-p-1 text-white opacity-80 hover:opacity-100 p-1"
          >
            <CloseIcon />
          </IconButton>
        }
        className="ops-toast-alert tw-bg-transparent tw-text-inherit !tw-bg-transparent !tw-text-inherit !tw-shadow-none !tw-p-3"
        sx={{
          backgroundColor: "transparent !important",
          color: "inherit !important",
          boxShadow: "none !important",
          padding: "12px 16px !important",
          "& .MuiAlert-icon": {
            color: "inherit !important",
            marginRight: "12px",
          },
          "& .MuiAlert-message": {
            padding: "0 !important",
            fontSize: "0.9375rem",
            fontWeight: 500,
            lineHeight: 1.4,
            overflowWrap: "anywhere",
          },
          "& .MuiAlert-action": {
            paddingLeft: "12px",
            marginRight: "-4px",
          },
        }}
      >
        {isCloseOnClick ? (
          <button
            type="button"
            aria-label={closeButtonAriaLabel}
            onClick={handleClick}
            style={{
              width: "100%",
              border: 0,
              background: "transparent",
              padding: 0,
              textAlign: "left",
              color: "inherit",
              font: "inherit",
              cursor: "pointer",
            }}
          >
            {content || (toast as any)?.message}
          </button>
        ) : content || (toast as any)?.message}
      </Alert>

      {/* Tailwind CSS progress countdown bar */}
      {!isHideProgressBar && typeof autoClose === "number" && autoClose > 0 && (
        <div
          className="ops-toast-progress tw-absolute tw-bottom-0 tw-left-0 tw-h-[3px] tw-bg-white/40 tw-transition-all absolute bottom-0 left-0 h-[3px] bg-white/40 transition-all"
          style={{
            width: `${progress}%`,
            transitionDuration: isPaused ? "0ms" : "25ms",
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 3,
            backgroundColor: "rgba(255,255,255,0.45)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
