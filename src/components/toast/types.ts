import type { ReactNode } from "react";

export type ToastType = "success" | "error" | "info" | "warning" | "default";

export type ToastPosition =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

export type ToastTheme = "light" | "dark" | "colored";

export interface ToastOptions {
  type?: ToastType;
  position?: ToastPosition;
  autoClose?: number | false;
  toastId?: string | number;
  closeOnClick?: boolean;
  pauseOnHover?: boolean;
  hideProgressBar?: boolean;
  theme?: ToastTheme;
  dataTestId?: string;
  onClose?: () => void;
  className?: string;
  icon?: ReactNode | false;
}

export interface ToastRecord {
  id: string | number;
  content: ReactNode;
  type: ToastType;
  createdAt: number;
  options: ToastOptions;
  visible: boolean;
}

export interface ToastContainerProps {
  /** Required accessible name for each toast close control. */
  closeButtonAriaLabel?: string;
  position?: ToastPosition;
  autoClose?: number | false;
  hideProgressBar?: boolean;
  newestOnTop?: boolean;
  closeOnClick?: boolean;
  rtl?: boolean;
  pauseOnFocusLoss?: boolean;
  draggable?: boolean;
  pauseOnHover?: boolean;
  theme?: ToastTheme;
  limit?: number;
  className?: string;
  "data-test-id"?: string;
  dataTestId?: string;
}
