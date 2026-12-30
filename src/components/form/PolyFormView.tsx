import { Fragment, type CSSProperties, type ReactNode, type RefObject } from "react";
import { get, type FieldValues } from "react-hook-form";

import { PolyFormText } from "../material-ui-component-wrappers";
import type {
  FormCardConfig,
  PolyFormFieldConfig,
  RHFFieldConfig,
  PolyFormClassNames,
  PolyFormRenderContext,
  PolyFormSectionItem,
} from "./PolyForm";
import { isCustomFormItemConfig } from "./PolyForm";
import ReadOnlyField from "./ReadOnlyField";
import styles from "./PolyFormView.module.scss";

interface PolyFormViewProps<TFieldValues extends FieldValues> {
  cards: Array<FormCardConfig<TFieldValues>>;
  values?: TFieldValues;
  className?: string;
  style?: CSSProperties;
  classNames: PolyFormClassNames;
  rootRef: RefObject<HTMLDivElement>;
  lazyOptions: Record<string, { value: string | number; label: string }>;
  renderContext: PolyFormRenderContext<TFieldValues>;
}

const joinClassNames = (...classNames: Array<string | undefined>): string =>
  classNames.filter(Boolean).join(" ");

const renderSlot = <TFieldValues extends FieldValues>(
  slot: ReactNode | ((context: PolyFormRenderContext<TFieldValues>) => ReactNode),
  context: PolyFormRenderContext<TFieldValues>,
): ReactNode => (typeof slot === "function" ? slot(context) : slot);

const SummaryField = <TFieldValues extends FieldValues>({
  field,
  values,
  lazyOptions,
  className,
}: {
  field: PolyFormFieldConfig<TFieldValues> | RHFFieldConfig<TFieldValues>;
  values?: TFieldValues;
  lazyOptions: Record<string, { value: string | number; label: string }>;
  className?: string;
}): JSX.Element => {
  const { xs, sm } = field.gridSize ?? { xs: 12, sm: 6 };
  const renderValue = (value: unknown): ReactNode =>
    field.viewContent ? field.viewContent(value, values) : (
      <ReadOnlyField
        field={field as PolyFormFieldConfig<TFieldValues>}
        value={value}
        values={values}
        lazyOption={lazyOptions[String(field.name)]}
        className={styles["summary-field-content"]}
      />
    );
  let valueContent: ReactNode = null;

  if (values !== undefined) {
    valueContent = renderValue(get(values, field.name));
  } else {
    valueContent = renderValue("stateBinding" in field ? undefined : field.value);
  }

  return (
    <div
      className={joinClassNames(styles["summary-field"], className)}
      style={field.style}
      data-xs={xs}
      data-sm={sm}
    >
      {valueContent}
    </div>
  );
};

const SummaryItem = <TFieldValues extends FieldValues>({
  item,
  values,
  lazyOptions,
  className,
  renderContext,
}: {
  item: PolyFormSectionItem<TFieldValues>;
  values?: TFieldValues;
  lazyOptions: Record<string, { value: string | number; label: string }>;
  className?: string;
  renderContext: PolyFormRenderContext<TFieldValues>;
}): JSX.Element => {
  if (isCustomFormItemConfig(item)) {
    const { xs, sm } = item.gridSize ?? { xs: 12, sm: 12 };
    return (
      <div
        className={joinClassNames(styles["summary-field"], className, item.className)}
        style={item.style}
        data-xs={xs}
        data-sm={sm}
      >
        {renderSlot(item.component, renderContext)}
      </div>
    );
  }

  return (
    <SummaryField
      field={item}
      values={values}
      lazyOptions={lazyOptions}
      className={joinClassNames(className, item.className)}
    />
  );
};

/**
 * A separate, data-only presentation for PolyForm. It intentionally does not
 * render edit slots, field controls, or the edit form's grid and card elements.
 */
const PolyFormView = <TFieldValues extends FieldValues>({
  cards,
  values,
  className,
  style,
  classNames,
  rootRef,
  lazyOptions,
  renderContext,
}: PolyFormViewProps<TFieldValues>): JSX.Element => (
  <div
    ref={rootRef}
    className={joinClassNames(styles["view-root"], classNames.root, classNames.viewRoot, className)}
    style={style}
    data-polyform-root=""
    data-mode="view"
  >
    {cards.map((card, cardIndex) => {
      const cardKey = card.id ?? `view-card-${cardIndex}`;
      if (card.render) {
        return (
          <Fragment key={cardKey}>
            {card.render({ ...renderContext, className: card.className, style: card.style })}
          </Fragment>
        );
      }

      return (
      <article
        className={joinClassNames(
          styles["summary-card"],
          card.appearance === "embedded"
            ? styles["summary-card-embedded"]
            : undefined,
          card.spacing === "compact" ? styles["summary-card-compact"] : undefined,
          classNames.card,
          classNames.viewCard,
          card.className,
        )}
        data-polyform-view-card=""
        key={cardKey}
        style={card.style}
      >
        {(card.header || card.subtitle) && (
          <header
            className={joinClassNames(
              styles["summary-card-header"],
              classNames.cardHeader,
              classNames.viewCardHeader,
              card.headerClassName,
            )}
          >
            <div className={styles["summary-heading"]}>
              {card.header && (
                <PolyFormText
                  component="h2"
                  variant="h6"
                  sx={card.titleTypography}
                  className={joinClassNames(
                    styles["summary-title"],
                    classNames.cardTitle,
                    classNames.viewCardTitle,
                    card.titleClassName,
                  )}
                >
                  {card.header}
                </PolyFormText>
              )}
              {card.subtitle && (
                <PolyFormText
                  component="p"
                  variant="body2"
                  sx={card.subtitleTypography}
                  className={joinClassNames(
                    styles["summary-subtitle"],
                    classNames.cardSubtitle,
                    classNames.viewCardSubtitle,
                    card.subtitleClassName,
                  )}
                >
                  {card.subtitle}
                </PolyFormText>
              )}
            </div>
          </header>
        )}

        {card.header || card.subtitle ? (
          <div
            className={joinClassNames(
              styles["summary-card-divider"],
              classNames.cardDivider,
              classNames.viewCardDivider,
              card.dividerClassName,
            )}
          />
        ) : null}

        {card.customContent && renderSlot(card.customContent, renderContext)}

        {card.sections.map((section, sectionIndex) => (
          <section
            className={joinClassNames(
              styles["summary-section"],
              classNames.section,
              classNames.viewSection,
              section.className,
            )}
            style={section.style}
            key={`summary-section-${cardIndex}-${sectionIndex}`}
          >
            {section.title && (
              <>
                <h3
                  className={joinClassNames(
                    styles["summary-section-title"],
                    classNames.sectionTitle,
                    classNames.viewSectionTitle,
                    section.titleClassName,
                  )}
                >
                  {section.title}
                </h3>
                <div
                  className={joinClassNames(
                    styles["summary-section-divider"],
                    classNames.divider,
                    classNames.viewSectionDivider,
                    section.dividerClassName,
                  )}
                />
              </>
            )}

            {section.customContent && renderSlot(section.customContent, renderContext)}

            <div className={styles["summary-fields"]}>
              {section.fields.map((item) => (
                <SummaryItem
                  key={isCustomFormItemConfig(item) ? `custom:${item.id}` : String(item.name)}
                  item={item}
                  values={values}
                  lazyOptions={lazyOptions}
                  renderContext={renderContext}
                  className={joinClassNames(
                    classNames.fieldGridItem,
                    classNames.viewField,
                  )}
                />
              ))}
            </div>
          </section>
        ))}
      </article>
      );
    })}
  </div>
);

export default PolyFormView;
