import { useEffect, useId, useRef, useState } from "react";
import type { JSX } from "react";
import styles from "./GifPicker.module.scss";

export interface GifPickerItem {
  id: string;
  title: string;
  url: string;
  previewUrl?: string;
}

interface GifPickerProps {
  className?: string;
  onSearchGifs: (query: string) => Promise<GifPickerItem[]>;
  onSelect: (gif: GifPickerItem) => void;
  disabled?: boolean;
}

const GifPicker = ({ onSearchGifs, onSelect, disabled = false, className }: GifPickerProps): JSX.Element => {
  const menuId = useId();
  const searchId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<GifPickerItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      void onSearchGifs(query)
        .then((results) => {
          if (active) setItems(results);
        })
        .catch((err: unknown) => {
          if (active) setError(err instanceof Error ? err.message : "Could not load GIFs.");
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, query.trim() ? 280 : 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [open, query, onSearchGifs]);

  useEffect(() => {
    if (!open) return undefined;
    searchRef.current?.focus();
    const handlePointerDown = (event: MouseEvent): void => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className={[styles.picker, className].filter(Boolean).join(" ")} ref={rootRef}>
      <button
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={styles.trigger}
        disabled={disabled}
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <span aria-hidden="true" className={styles.triggerIcon}>GIF</span>
        <span>GIF</span>
      </button>

      {open && (
        <dialog aria-label="GIF picker" className={styles.menu} id={menuId} open>
          <div className={styles.menuHeading}>
            <span>Choose a GIF</span>
            <span className={styles.poweredBy}>GIPHY</span>
          </div>

          <div className={styles.search}>
            <label className={styles.screenReaderOnly} htmlFor={searchId}>Search GIFs</label>
            <input
              autoComplete="off"
              id={searchId}
              placeholder="Search Giphy..."
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          {(() => {
    if (error) {
        return (<p className={styles.status} role="alert">{error}</p>);
    }
    else {
        if (loading) {
            return (<p className={styles.status} aria-live="polite">Loading GIFs…</p>);
        }
        else {
            if (items.length === 0) {
                return (<p className={styles.status}>No GIFs found.</p>);
            }
            else {
                return (<div className={styles.grid}>
              {items.map((gif) => (<button aria-label={`Insert GIF ${gif.title}`} className={styles.gifButton} key={gif.id} title={gif.title} type="button" onClick={() => {
                            onSelect(gif);
                            setOpen(false);
                            triggerRef.current?.focus();
                        }}>
                  <img src={gif.previewUrl || gif.url} alt={gif.title} loading="lazy"/>
                </button>))}
            </div>);
            }
        }
    }
})()}
        </dialog>
      )}
    </div>
  );
};

export default GifPicker;
