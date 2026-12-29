import styles from "./EmailTemplateSidebarNavigation.module.scss";

export interface EmailTemplateSidebarNavigationData {
  groups: readonly {
    id: string;
    label: string;
    templates: readonly { id: string; label: string }[];
  }[];
}

export interface EmailTemplateSidebarNavigationProps {
  data: EmailTemplateSidebarNavigationData;
  labels: { title: string; navigation: string; empty: string };
  selectedId: string;
  onSelect: (id: string) => void;
  disabled?: boolean;
  maxHeight?: number | string;
  className?: string;
}

/** Grouped, accessible template navigation with host-supplied content and labels. */
export function EmailTemplateSidebarNavigation({
  data,
  labels,
  selectedId,
  onSelect,
  disabled = false,
  maxHeight = "min(68vh, 640px)",
  className,
}: Readonly<EmailTemplateSidebarNavigationProps>): JSX.Element {
  const groups = data.groups.filter((group) => group.templates.length > 0);
  const count = groups.reduce((total, group) => total + group.templates.length, 0);

  return (
    <nav className={[styles.sidebar, className].filter(Boolean).join(" ")} aria-label={labels.navigation}>
      <h2 className={styles.title}>{labels.title}</h2>
      {count > 0 ? (
        <div className={styles.scroll} style={{ maxHeight }}>
          {groups.map((group) => (
            <section className={styles.group} key={group.id}>
              <h3 className={styles.groupLabel}>{group.label}</h3>
              <ul className={styles.items}>
                {group.templates.map((template) => {
                  const selected = template.id === selectedId;
                  return (
                    <li key={template.id}>
                      <button
                        type="button"
                        aria-current={selected ? "page" : undefined}
                        className={`${styles.item} ${selected ? styles.itemSelected : ""}`}
                        disabled={disabled}
                        onClick={() => onSelect(template.id)}
                      >
                        {template.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>{labels.empty}</p>
      )}
    </nav>
  );
}

export default EmailTemplateSidebarNavigation;
