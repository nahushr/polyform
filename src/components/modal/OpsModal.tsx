import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./OpsModal.scss";

export type OpsModalCloseReason = "backdropClick" | "escapeKeyDown" | "closeButtonClick";
export type OpsModalMaxWidth = "xs" | "sm" | "md" | "lg" | "xl" | false;

export interface OpsModalTab {
  id: string;
  text: string;
  count?: number | string;
  icon?: ReactNode;
  testId?: string;
  countTestId?: string;
}

export interface OpsModalClassNames {
  paper?: string;
  header?: string;
  title?: string;
  subtitle?: string;
  closeButton?: string;
  content?: string;
  tabs?: string;
  tab?: string;
  tabPanel?: string;
  actions?: string;
}

export interface OpsModalProps extends Omit<HTMLAttributes<HTMLDivElement>, "onClose" | "title"> {
  open: boolean;
  onClose?: (event: {}, reason: OpsModalCloseReason) => void;
  children?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  tabs?: readonly OpsModalTab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  tabListLabel?: string;
  classNames?: OpsModalClassNames;
  wrapContent?: boolean;
  dataTestId?: string;
  "data-test-id"?: string;
  disableCloseButton?: boolean;
  closeButtonLabel: string;
  closeButtonTestId?: string;
  maxWidth?: OpsModalMaxWidth;
  fullWidth?: boolean;
  fullScreen?: boolean;
  closeOnBackdropClick?: boolean;
  disableEscapeKeyDown?: boolean;
  hideBackdrop?: boolean;
  keepMounted?: boolean;
  disablePortal?: boolean;
  surfaceClassName?: string;
  backdropClassName?: string;
  headerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  closeButtonClassName?: string;
  hideCloseButton?: boolean;
  PaperProps?: HTMLAttributes<HTMLDivElement>;
}

export interface OpsModalSectionProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  dividers?: boolean;
  disableSpacing?: boolean;
}

const joinClasses = (...classes: Array<string | undefined | false>): string =>
  classes.filter(Boolean).join(" ");

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "button:not([disabled])",
  "iframe",
  "object",
  "embed",
  "[contenteditable='true']",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

let activeModalCount = 0;
let bodyOverflowBeforeModal = "";

export const OpsModal = forwardRef<HTMLDivElement, OpsModalProps>(
  function OpsModal(
    {
      open,
      onClose,
      children,
      title,
      subtitle,
      actions,
      tabs,
      activeTab,
      onTabChange,
      tabListLabel,
      classNames = {},
      wrapContent = false,
      dataTestId,
      disableCloseButton = false,
      closeButtonLabel,
      closeButtonTestId,
      maxWidth = "md",
      fullWidth = false,
      fullScreen = false,
      closeOnBackdropClick = true,
      disableEscapeKeyDown = false,
      hideBackdrop = false,
      keepMounted = false,
      disablePortal = false,
      className,
      role: dialogRole = "dialog",
      surfaceClassName,
      backdropClassName,
      headerClassName,
      titleClassName,
      subtitleClassName,
      closeButtonClassName,
      hideCloseButton = false,
      PaperProps,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      onKeyDown,
      "data-test-id": dataTestIdAttribute,
      ...rootProps
    },
    forwardedRef,
  ): JSX.Element | null {
    const surfaceRef = useRef<HTMLDivElement | null>(null);
    const titleId = useId();
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const [uncontrolledActiveTab, setUncontrolledActiveTab] = useState(tabs?.[0]?.id);
    const selectedTab = tabs?.find((tab) => tab.id === (activeTab ?? uncontrolledActiveTab)) ?? tabs?.[0];
    const selectedTabIndex = selectedTab ? tabs?.findIndex((tab) => tab.id === selectedTab.id) ?? -1 : -1;
    const tabsId = useId();
    const panelId = `${tabsId}-panel`;
    const surfaceClasses = joinClasses(
      "ops-modal__surface",
      "MuiDialog-paper",
      PaperProps?.className,
      surfaceClassName,
      classNames.paper,
    );
    const labelledBy = ariaLabelledBy ?? (title != null ? titleId : undefined);

    const selectTab = (tabId: string): void => {
      setUncontrolledActiveTab(tabId);
      onTabChange?.(tabId);
    };

    const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>): void => {
      if (!tabs?.length) return;
      const { key } = event;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") return;
      event.preventDefault();
      const nextIndex = (() => {
    if (key === "Home") {
        return 0;
    }
    else {
        if (key === "End") {
            return tabs.length - 1;
        }
        else {
            return (selectedTabIndex + (key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
        }
    }
})();
      const nextTab = tabs[nextIndex];
      if (!nextTab) return;
      selectTab(nextTab.id);
      document.getElementById(`${tabsId}-tab-${nextIndex}`)?.focus();
    };

    useEffect(() => {
      if (!open || typeof document === "undefined") return undefined;

      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      if (activeModalCount === 0) {
        bodyOverflowBeforeModal = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
      activeModalCount += 1;

      const focusTarget = surfaceRef.current?.querySelector<HTMLElement>(
        "[data-ops-modal-autofocus], input[autofocus], textarea[autofocus], select[autofocus], button[autofocus]",
      ) ?? surfaceRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? surfaceRef.current;
      focusTarget?.focus({ preventScroll: true });

      return () => {
        activeModalCount = Math.max(0, activeModalCount - 1);
        if (activeModalCount === 0) document.body.style.overflow = bodyOverflowBeforeModal;
        previousFocusRef.current?.focus({ preventScroll: true });
      };
    }, [open]);

    const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      if (event.key === "Escape") {
        if (!disableEscapeKeyDown && onClose) {
          event.preventDefault();
          onClose(event, "escapeKeyDown");
        }
        return;
      }

      if (event.key !== "Tab" || !surfaceRef.current) return;
      const focusableItems = Array.from(
        surfaceRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);
      if (focusableItems.length === 0) {
        event.preventDefault();
        surfaceRef.current.focus();
        return;
      }

      const first = focusableItems[0];
      const last = focusableItems[focusableItems.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    if ((!open && !keepMounted) || typeof document === "undefined") return null;

    const modal = (
      <div
        {...rootProps}
        ref={forwardedRef}
        className={joinClasses("ops-modal", "MuiDialog-root", className)}
        hidden={!open}
        aria-hidden={!open || undefined}
        data-open={open ? "true" : "false"}
        data-hide-backdrop={hideBackdrop ? "true" : undefined}
        data-test-id={dataTestId ?? dataTestIdAttribute}
        onKeyDown={handleKeyDown}
      >
        <button
          type="button"
          className={joinClasses("ops-modal__backdrop", "MuiBackdrop-root", backdropClassName)}
          aria-label={closeButtonLabel}
          tabIndex={-1}
          disabled={!closeOnBackdropClick || !onClose}
          onClick={(event) => onClose?.(event, "backdropClick")}
        />
        <div
          {...PaperProps}
          ref={(element) => {
            surfaceRef.current = element;
          }}
          className={surfaceClasses}
          style={PaperProps?.style}
          data-max-width={maxWidth === false ? "none" : maxWidth}
          data-full-width={fullWidth ? "true" : undefined}
          data-full-screen={fullScreen ? "true" : undefined}
          role={dialogRole}
          aria-modal={open ? "true" : undefined}
          aria-label={ariaLabel}
          aria-labelledby={labelledBy}
          aria-describedby={ariaDescribedBy}
          tabIndex={-1}
        >
          {(title != null || subtitle != null || (onClose && !hideCloseButton && !disableCloseButton)) && (
            <OpsModalHeader id={titleId} className={joinClasses(headerClassName, classNames.header)}>
              {(title != null || subtitle != null) && (
                <div className="ops-modal__heading">
                  {title != null && <h2 className={joinClasses(titleClassName, classNames.title)}>{title}</h2>}
                  {subtitle != null && <p className={joinClasses(subtitleClassName, classNames.subtitle)}>{subtitle}</p>}
                </div>
              )}
              {onClose && !hideCloseButton && !disableCloseButton && (
                <button
                  type="button"
                  className={joinClasses("ops-modal__close", closeButtonClassName, classNames.closeButton)}
                  aria-label={closeButtonLabel}
                  data-test-id={closeButtonTestId}
                  onClick={(event) => onClose(event, "closeButtonClick")}
                >
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </OpsModalHeader>
          )}
          {tabs != null && tabs.length > 0 && (
            <div
              className={joinClasses("ops-modal__tabs", classNames.tabs)}
              role="tablist"
              aria-label={tabListLabel}
            >
              {tabs.map((tab, index) => {
                const selected = tab.id === selectedTab?.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    id={`${tabsId}-tab-${index}`}
                    role="tab"
                    aria-selected={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    className={joinClasses("ops-modal__tab", classNames.tab)}
                    data-active={selected ? "true" : undefined}
                    data-test-id={tab.testId}
                    onClick={() => selectTab(tab.id)}
                    onKeyDown={handleTabKeyDown}
                  >
                    {tab.icon != null && (
                      <span className="ops-modal__tab-icon" aria-hidden="true">{tab.icon}</span>
                    )}
                    <span>{tab.text}</span>
                    {tab.count != null && (
                      <span
                        className="ops-modal__tab-count"
                        data-test-id={tab.countTestId}
                        aria-label={`${tab.count} ${tab.text.toLowerCase()}`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
          {(() => {
    if (wrapContent || classNames.content != null || (tabs != null && tabs.length > 0)) {
        return (<OpsModalContent className={classNames.content}>
              {selectedTab ? (<div className={joinClasses("ops-modal__tab-panel", classNames.tabPanel)} id={panelId} role="tabpanel" aria-labelledby={`${tabsId}-tab-${selectedTabIndex}`} tabIndex={0}>
                  {children}
                </div>) : children}
            </OpsModalContent>);
    }
    else {
        return children;
    }
})()}
          {actions != null && (
            <OpsModalActions className={classNames.actions}>{actions}</OpsModalActions>
          )}
        </div>
      </div>
    );

    return disablePortal ? modal : createPortal(modal, document.body);
  },
);

export const OpsModalHeader = forwardRef<HTMLDivElement, OpsModalSectionProps>(
  function OpsModalHeader({ className, children, ...props }, ref): JSX.Element {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses("ops-modal__header", "MuiDialogTitle-root", className)}
      >
        {children}
      </div>
    );
  },
);

export const OpsModalContent = forwardRef<HTMLDivElement, OpsModalSectionProps>(
  function OpsModalContent({ className, dividers, children, ...props }, ref): JSX.Element {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "ops-modal__body",
          "MuiDialogContent-root",
          dividers && "ops-modal__body--dividers",
          className,
        )}
      >
        {children}
      </div>
    );
  },
);

export const OpsModalActions = forwardRef<HTMLDivElement, OpsModalSectionProps>(
  function OpsModalActions({ className, disableSpacing, children, ...props }, ref): JSX.Element {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "ops-modal__footer",
          "MuiDialogActions-root",
          disableSpacing && "ops-modal__footer--compact",
          className,
        )}
      >
        {children}
      </div>
    );
  },
);

export const OpsModalContentText = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function OpsModalContentText({ className, ...props }, ref): JSX.Element {
    return (
      <p
        {...props}
        ref={ref}
        className={joinClasses("ops-modal__content-text", "MuiDialogContentText-root", className)}
      />
    );
  },
);

OpsModal.displayName = "OpsModal";
OpsModalHeader.displayName = "OpsModalHeader";
OpsModalContent.displayName = "OpsModalContent";
OpsModalActions.displayName = "OpsModalActions";
OpsModalContentText.displayName = "OpsModalContentText";
