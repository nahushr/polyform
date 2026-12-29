import type { ReactNode } from "react";
import type { ToastOptions, ToastRecord } from "./types";

type Listener = () => void;

class ToastStore {
  private toasts: ToastRecord[] = [];
  private readonly listeners = new Set<Listener>();
  private defaultOptions: ToastOptions = {
    position: "top-right",
    autoClose: 5000,
    closeOnClick: true,
    pauseOnHover: true,
    theme: "colored",
    hideProgressBar: false,
  };

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  getToasts(): ToastRecord[] {
    return this.toasts;
  }

  setDefaultOptions(options: Partial<ToastOptions>): void {
    this.defaultOptions = { ...this.defaultOptions, ...options };
  }

  getDefaultOptions(): ToastOptions {
    return this.defaultOptions;
  }

  add(content: ReactNode, options?: ToastOptions): string | number {
    const mergedOptions: ToastOptions = {
      ...this.defaultOptions,
      ...options,
    };
    const id =
      mergedOptions.toastId ??
      `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    const existingIndex = this.toasts.findIndex((t) => t.id === id);
    if (existingIndex !== -1) {
      this.toasts = this.toasts.map((toast) => toast.id === id
        ? {
            ...toast,
            content,
            type: mergedOptions.type ?? toast.type,
            options: { ...toast.options, ...mergedOptions },
            visible: true,
          }
        : toast);
    } else {
      const newToast: ToastRecord = {
        id,
        content,
        type: mergedOptions.type ?? "default",
        createdAt: Date.now(),
        options: mergedOptions,
        visible: true,
      };

      this.toasts = [...this.toasts, newToast];
    }
    this.notify();
    return id;
  }

  dismiss(toastId?: string | number): void {
    if (toastId !== undefined) {
      const target = this.toasts.find((t) => t.id === toastId);
      if (target) {
        this.toasts = this.toasts.map((toast) => toast.id === toastId
          ? { ...toast, visible: false }
          : toast);
        target.options.onClose?.();
        this.notify();
        setTimeout(() => {
          this.toasts = this.toasts.filter((t) => t.id !== toastId);
          this.notify();
        }, 300);
      }
    } else {
      this.toasts.forEach((toast) => toast.options.onClose?.());
      this.toasts = this.toasts.map((toast) => ({ ...toast, visible: false }));
      this.notify();
      setTimeout(() => {
        this.toasts = [];
        this.notify();
      }, 300);
    }
  }

  isActive(toastId: string | number): boolean {
    return this.toasts.some((t) => t.id === toastId && t.visible);
  }

  update(
    toastId: string | number,
    options?: ToastOptions & { render?: ReactNode },
  ): void {
    if (this.toasts.some((toast) => toast.id === toastId)) {
      this.toasts = this.toasts.map((toast) => toast.id === toastId
        ? {
            ...toast,
            content: options && Object.prototype.hasOwnProperty.call(options, "render")
              ? options.render
              : toast.content,
            type: options?.type ?? toast.type,
            options: { ...toast.options, ...options },
            visible: true,
          }
        : toast);
      this.notify();
    }
  }

  clearWaitingQueue(): void {
    // Immediate presentation architecture
  }
}

export const toastStore = new ToastStore();

export interface ToastFunction {
  (content: ReactNode, options?: ToastOptions): string | number;
  success: (content: ReactNode, options?: ToastOptions) => string | number;
  error: (content: ReactNode, options?: ToastOptions) => string | number;
  info: (content: ReactNode, options?: ToastOptions) => string | number;
  warning: (content: ReactNode, options?: ToastOptions) => string | number;
  warn: (content: ReactNode, options?: ToastOptions) => string | number;
  dismiss: (toastId?: string | number) => void;
  isActive: (toastId: string | number) => boolean;
  update: (
    toastId: string | number,
    options?: ToastOptions & { render?: ReactNode },
  ) => void;
  clearWaitingQueue: () => void;
  loading: (content: ReactNode, options?: ToastOptions) => string | number;
}

export const toast: ToastFunction = Object.assign(
  (content: ReactNode, options?: ToastOptions) =>
    toastStore.add(content, options),
  {
    success: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "success" }),
    error: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "error" }),
    info: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "info" }),
    warning: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "warning" }),
    warn: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "warning" }),
    dismiss: (toastId?: string | number) => toastStore.dismiss(toastId),
    isActive: (toastId: string | number) => toastStore.isActive(toastId),
    update: (
      toastId: string | number,
      options?: ToastOptions & { render?: ReactNode },
    ) => toastStore.update(toastId, options),
    clearWaitingQueue: () => toastStore.clearWaitingQueue(),
    loading: (content: ReactNode, options?: ToastOptions) =>
      toastStore.add(content, { ...options, type: "info", autoClose: false }),
  },
);
