import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import type { ForwardedRef, ReactNode } from "react";
import { Controller, useFieldArray, useForm, useWatch, type Control, type Path, type UseFormSetValue } from "react-hook-form";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import {
  Button as AppButton,
  ToggleButton as AppToggleButton,
  ToggleButtonGroup as AppToggleButtonGroup,
} from "@mui/material";
import IconButton from "../buttons/IconButton";
import { PolyFormText } from "../fonts";
import SelectInput from "../form-input/SelectInput";
import TextFieldInput from "../form-input/TextFieldInput";
import styles from "./AndOrFilterBuilder.module.scss";

export type PolyFormFilterCombinator = "and" | "or";
export type PolyFormFilterDataType = "string" | "number" | "boolean" | "list" | "date" | "dateTime" | "time";

export interface PolyFormFilterField {
  field: string;
  headerName: string;
  type: PolyFormFilterDataType;
  filterable?: boolean;
}

export interface PolyFormFilterRule {
  id?: string | number;
  field: string;
  operator: string;
  value?: unknown;
}

export interface PolyFormFilterGroup {
  id?: string;
  combinator: PolyFormFilterCombinator;
  rules: Array<PolyFormFilterRule | PolyFormFilterGroup>;
}

/** Filter model is compatible with SuperDataGrid's flat and nested filter shape. */
export interface PolyFormFilterModel {
  items: PolyFormFilterRule[];
  logicOperator: PolyFormFilterCombinator;
  filterQuery?: PolyFormFilterGroup;
}

export interface AndOrFilterBuilderLabels {
  matchConditions: string;
  matchWithinGroup: string;
  combinators: Readonly<Record<PolyFormFilterCombinator, string>>;
  groupCombinatorAriaTemplate: string;
  addGroup: string;
  removeGroupTemplate: string;
  condition: string;
  removeConditionTemplate: string;
  column: string;
  chooseColumn: string;
  operator: string;
  chooseOperator: string;
  value: string;
  chooseValue: string;
  enterValue: string;
  separateValuesPlaceholder: string;
  noValueRequired: string;
  conditionsAccessibleName: string;
  booleanValues: Readonly<Record<"true" | "false", string>>;
  operators: Readonly<Record<string, string>>;
}

export interface AndOrFilterBuilderProps {
  columns: readonly PolyFormFilterField[];
  /** Controlled filter state. Pass this with `onChange` to keep values in caller state. */
  value?: PolyFormFilterModel;
  /** Initial state for uncontrolled usage. Prefer `value` for externally owned data. */
  initialModel?: PolyFormFilterModel;
  onChange: (model: PolyFormFilterModel) => void;
  resetKey?: string | number | boolean;
  title?: string;
  addConditionLabel?: string;
  emptyMessage?: string;
  startWithBlankCondition?: boolean;
  /** Render a read-only, nested summary of complete filter conditions below the editor. */
  showLivePreview?: boolean;
  livePreviewTitle?: string;
  labels?: Omit<Partial<AndOrFilterBuilderLabels>, "combinators" | "booleanValues" | "operators"> & {
    combinators?: Partial<Record<PolyFormFilterCombinator, string>>;
    booleanValues?: Partial<Record<"true" | "false", string>>;
    operators?: Readonly<Record<string, string>>;
  };
  className?: string;
}

export interface AndOrFilterBuilderHandle {
  getModel: () => PolyFormFilterModel;
}

interface FilterCondition {
  id: string;
  field: string;
  operator: string;
  value: unknown;
}

interface ConditionReference {
  kind: "condition";
  conditionId: string;
}

interface GroupReference {
  kind: "group";
  group: FilterGroupNode;
}

type FilterGroupRule = ConditionReference | GroupReference;

interface FilterGroupNode {
  id: string;
  combinator: PolyFormFilterCombinator;
  rules: FilterGroupRule[];
}

interface FilterFormValues {
  conditions: FilterCondition[];
}

interface FilterFormDefaults {
  values: FilterFormValues;
  root: FilterGroupNode;
}

const DEFAULT_MODEL: PolyFormFilterModel = { items: [], logicOperator: "and" };

const DEFAULT_LABELS: AndOrFilterBuilderLabels = {
  matchConditions: "Match conditions",
  matchWithinGroup: "Match within group",
  combinators: { and: "AND", or: "OR" },
  groupCombinatorAriaTemplate: "Combine conditions in group {groupNumber}",
  addGroup: "Add subgroup",
  removeGroupTemplate: "Remove condition group {groupNumber}",
  condition: "Condition",
  removeConditionTemplate: "Remove condition {conditionNumber}",
  column: "Column",
  chooseColumn: "Choose a column",
  operator: "Operator",
  chooseOperator: "Choose an operator",
  value: "Value",
  chooseValue: "Choose a value",
  enterValue: "Enter a value",
  separateValuesPlaceholder: "Separate values with ;",
  noValueRequired: "No value required",
  conditionsAccessibleName: "Filter conditions",
  booleanValues: { true: "True", false: "False" },
  operators: {
    contains: "contains",
    equals: "equals",
    startsWith: "starts with",
    endsWith: "ends with",
    isEmpty: "is empty",
    isNotEmpty: "is not empty",
    isAnyOf: "is one of",
    "=": "equals",
    "!=": "does not equal",
    ">": "greater than",
    ">=": "at least",
    "<": "less than",
    "<=": "at most",
    is: "is",
    not: "is not",
    after: "is after",
    onOrAfter: "is on or after",
    before: "is before",
    onOrBefore: "is on or before",
    timeIs: "is",
    timeBefore: "is before",
    timeAfter: "is after",
    isOneOf: "includes any of",
    isNotOneOf: "includes none of",
    containsOneOf: "contains any text",
  },
};

const TEXT_OPERATORS = ["contains", "equals", "startsWith", "endsWith", "isEmpty", "isNotEmpty"];
const NUMBER_OPERATORS = ["=", "!=", ">", ">=", "<", "<=", "isEmpty", "isNotEmpty"];
const DATE_OPERATORS = ["is", "not", "after", "onOrAfter", "before", "onOrBefore", "isEmpty", "isNotEmpty"];
const TIME_OPERATORS = ["timeIs", "timeBefore", "timeAfter", "isEmpty", "isNotEmpty"];
const LIST_OPERATORS = ["isOneOf", "isNotOneOf", "containsOneOf", "isEmpty", "isNotEmpty"];
const MULTI_VALUE_OPERATORS = new Set(["isAnyOf", "isOneOf", "isNotOneOf", "containsOneOf"]);

let idSequence = 0;
const createId = (prefix: string): string => {
  const randomUUID = globalThis.crypto?.randomUUID;
  if (typeof randomUUID === "function") return `${prefix}-${randomUUID.call(globalThis.crypto)}`;
  idSequence += 1;
  return `${prefix}-${Date.now()}-${idSequence}`;
};

function getOperators(column: PolyFormFilterField | undefined, labels: AndOrFilterBuilderLabels): Array<{ value: string; label: string }> {
  const operatorsByType: Readonly<Partial<Record<PolyFormFilterDataType, readonly string[]>>> = {
    list: LIST_OPERATORS,
    number: NUMBER_OPERATORS,
    boolean: ["is"],
    date: DATE_OPERATORS,
    dateTime: DATE_OPERATORS,
    time: TIME_OPERATORS,
    string: TEXT_OPERATORS,
  };
  const values = operatorsByType[column?.type ?? "string"] ?? TEXT_OPERATORS;
  return values.map((value) => ({ value, label: labels.operators[value] ?? value }));
}

const needsValue = (operator: string): boolean => operator !== "isEmpty" && operator !== "isNotEmpty";

function hasValue(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "number" || typeof value === "boolean") return true;
  if (value instanceof Date) return !Number.isNaN(value.getTime());
  return Array.isArray(value) && value.length > 0;
}

function safeFilterText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(safeFilterText).join("; ");
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}

function localTimeValue(date: Date): string {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

function emptyValueForType(type?: PolyFormFilterDataType): unknown {
  return type === "time" ? null : "";
}

function dateTimeToDraft(value: unknown): string {
  if (!(value instanceof Date || typeof value === "string" || typeof value === "number")) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return localDate.toISOString().slice(0, 16);
}

function timeToDraft(value: unknown): Date | null {
  if (value instanceof Date) return value;
  if (typeof value !== "string") return null;
  const [hours, minutes, seconds = "0"] = value.split(":");
  const date = new Date(1970, 0, 1, Number(hours), Number(minutes), Number(seconds));
  return Number.isNaN(date.getTime()) ? null : date;
}

function valueToDraft(value: unknown, type?: PolyFormFilterDataType): unknown {
  if (type === "dateTime") return dateTimeToDraft(value);
  if (type === "time") return timeToDraft(value);
  if (type === "date" && value instanceof Date) {
    const month = String(value.getUTCMonth() + 1).padStart(2, "0");
    const day = String(value.getUTCDate()).padStart(2, "0");
    return `${value.getUTCFullYear()}-${month}-${day}`;
  }
  if (Array.isArray(value)) return value.join(";");
  return safeFilterText(value);
}

const makeEmptyCondition = (): FilterCondition => ({ id: createId("filter"), field: "", operator: "", value: "" });
const makeEmptyGroup = (): FilterGroupNode => ({ id: createId("filter-group"), combinator: "and", rules: [] });

const isQueryGroup = (rule: PolyFormFilterRule | PolyFormFilterGroup): rule is PolyFormFilterGroup =>
  "rules" in rule && Array.isArray(rule.rules);

function modelToDefaults(
  model: PolyFormFilterModel,
  columns: readonly PolyFormFilterField[],
  startWithBlankCondition: boolean,
): FilterFormDefaults {
  const conditions: FilterCondition[] = [];
  const root = makeEmptyGroup();

  const addRule = (group: FilterGroupNode, rule: PolyFormFilterRule | PolyFormFilterGroup): void => {
    if (isQueryGroup(rule)) {
      const nested: FilterGroupNode = {
        id: rule.id ?? createId("filter-group"),
        combinator: rule.combinator === "or" ? "or" : "and",
        rules: [],
      };
      rule.rules.forEach((child) => addRule(nested, child));
      group.rules.push({ kind: "group", group: nested });
      return;
    }

    const condition: FilterCondition = {
      id: String(rule.id ?? createId("filter")),
      field: rule.field ?? "",
      operator: rule.operator ?? "",
      value: valueToDraft(rule.value, columns.find((column) => column.field === rule.field)?.type),
    };
    conditions.push(condition);
    group.rules.push({ kind: "condition", conditionId: condition.id });
  };

  if (model.filterQuery) {
    root.id = model.filterQuery.id ?? root.id;
    root.combinator = model.filterQuery.combinator === "or" ? "or" : "and";
    model.filterQuery.rules.forEach((rule) => addRule(root, rule));
  } else {
    root.combinator = model.logicOperator === "or" ? "or" : "and";
    model.items.forEach((item, index) => {
      const condition: FilterCondition = {
        id: String(item.id ?? `filter-${index}`),
        field: item.field,
        operator: item.operator,
        value: valueToDraft(item.value, columns.find((column) => column.field === item.field)?.type),
      };
      conditions.push(condition);
      root.rules.push({ kind: "condition", conditionId: condition.id });
    });
  }

  if (conditions.length === 0 && startWithBlankCondition) {
    const condition = makeEmptyCondition();
    conditions.push(condition);
    root.rules.push({ kind: "condition", conditionId: condition.id });
  }

  return { values: { conditions }, root };
}

function getPath(index: number, key: keyof FilterCondition): Path<FilterFormValues> {
  return `conditions.${index}.${key}` as Path<FilterFormValues>;
}

function valueForRule(condition: FilterCondition, column: PolyFormFilterField | undefined): unknown {
  const { operator, value } = condition;
  if (MULTI_VALUE_OPERATORS.has(operator)) {
    return typeof value === "string" ? value.split(";").map((entry) => entry.trim()).filter(Boolean) : value;
  }
  if (!needsValue(operator)) return value;
  if (column?.type === "number") return Number(value);
  if (column?.type === "boolean") return value === true || value === "true";
  if (column?.type === "dateTime") {
    const parsed = new Date(String(value));
    return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString();
  }
  if (column?.type === "time") return value instanceof Date ? localTimeValue(value) : value;
  return value;
}

function conditionToRule(condition: FilterCondition, columns: readonly PolyFormFilterField[]): PolyFormFilterRule | undefined {
  if (!condition.field || !condition.operator || (needsValue(condition.operator) && !hasValue(condition.value))) return undefined;
  const column = columns.find((item) => item.field === condition.field);
  return { id: condition.id, field: condition.field, operator: condition.operator, value: valueForRule(condition, column) };
}

function compileGroup(
  group: FilterGroupNode,
  conditionsById: ReadonlyMap<string, FilterCondition>,
  columns: readonly PolyFormFilterField[],
): PolyFormFilterGroup {
  const rules: Array<PolyFormFilterRule | PolyFormFilterGroup> = [];
  for (const rule of group.rules) {
    if (rule.kind === "group") {
      const nested = compileGroup(rule.group, conditionsById, columns);
      if (nested.rules.length > 0) rules.push(nested);
      continue;
    }
    const condition = conditionsById.get(rule.conditionId);
    if (condition) {
      const compiled = conditionToRule(condition, columns);
      if (compiled) rules.push(compiled);
    }
  }
  return { id: group.id, combinator: group.combinator, rules };
}

function flattenQuery(group: PolyFormFilterGroup): PolyFormFilterRule[] {
  return group.rules.flatMap((rule) => isQueryGroup(rule) ? flattenQuery(rule) : [rule]);
}

function updateGroup(
  group: FilterGroupNode,
  groupId: string,
  update: (target: FilterGroupNode) => FilterGroupNode,
): FilterGroupNode {
  if (group.id === groupId) return update(group);
  return {
    ...group,
    rules: group.rules.map((rule) => rule.kind === "group"
      ? { kind: "group", group: updateGroup(rule.group, groupId, update) }
      : rule),
  };
}

function removeGroup(group: FilterGroupNode, groupId: string): FilterGroupNode {
  return {
    ...group,
    rules: group.rules.flatMap<FilterGroupRule>((rule) => {
      if (rule.kind !== "group") return [rule];
      if (rule.group.id === groupId) return [];
      return [{ kind: "group" as const, group: removeGroup(rule.group, groupId) }];
    }),
  };
}

function removeConditionReference(group: FilterGroupNode, conditionId: string): FilterGroupNode {
  return {
    ...group,
    rules: group.rules.flatMap<FilterGroupRule>((rule) => {
      if (rule.kind === "condition") return rule.conditionId === conditionId ? [] : [rule];
      return [{ kind: "group" as const, group: removeConditionReference(rule.group, conditionId) }];
    }),
  };
}

function collectConditionIds(group: FilterGroupNode): string[] {
  return group.rules.flatMap((rule) => rule.kind === "condition"
    ? [rule.conditionId]
    : collectConditionIds(rule.group));
}

function findNestedGroup(group: FilterGroupNode, groupId: string): FilterGroupNode | undefined {
  for (const rule of group.rules) {
    if (rule.kind !== "group") continue;
    if (rule.group.id === groupId) return rule.group;
    const found = findNestedGroup(rule.group, groupId);
    if (found) return found;
  }
  return undefined;
}

function conditionCount(group: FilterGroupNode): number {
  return collectConditionIds(group).length;
}

function compiledConditionCount(group: PolyFormFilterGroup): number {
  return group.rules.reduce(
    (count, rule) => count + (isQueryGroup(rule) ? compiledConditionCount(rule) : 1),
    0,
  );
}

function filterInputType(type: PolyFormFilterDataType | undefined): string {
  if (type === "dateTime") return "datetime-local";
  if (type === "date" || type === "time") return type;
  return type === "number" ? "number" : "text";
}

function formatConditionValue(value: unknown, type?: PolyFormFilterDataType): string {
  if (Array.isArray(value)) return value.join(";");
  if (type === "time" && value instanceof Date) return localTimeValue(value);
  return safeFilterText(value);
}

function formatPreviewValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "True" : "False";
  if (value == null || value === "") return "—";
  return safeFilterText(value);
}

interface FilterConditionCardProps {
  conditionId: string;
  condition: FilterCondition;
  index: number;
  column?: PolyFormFilterField;
  filterableColumns: readonly PolyFormFilterField[];
  labels: AndOrFilterBuilderLabels;
  control: Control<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;
  onRemove: (conditionId: string) => void;
}

function FilterConditionCard({
  conditionId,
  condition,
  index,
  column,
  filterableColumns,
  labels,
  control,
  setValue,
  onRemove,
}: Readonly<FilterConditionCardProps>): JSX.Element {
  const fieldPath = getPath(index, "field");
  const operatorPath = getPath(index, "operator");
  const valuePath = getPath(index, "value");
  const showValue = needsValue(condition.operator);
  const valueType = filterInputType(column?.type);
  const displayValue = formatConditionValue(condition.value, column?.type);

  const renderValueInput = (): ReactNode => {
    if (!showValue) return <div className={styles.noValue}>{labels.noValueRequired}</div>;
    if (column?.type === "boolean") {
      return (
        <Controller
          control={control}
          name={valuePath}
          render={({ field }) => (
            <SelectInput
              {...field}
              size="small"
              label={labels.value}
              options={[
                { value: "true", label: labels.booleanValues.true },
                { value: "false", label: labels.booleanValues.false },
              ]}
              placeholder={labels.chooseValue}
              disabled={!condition.field || !condition.operator}
              value={field.value ?? ""}
            />
          )}
        />
      );
    }
    return (
      <Controller
        control={control}
        name={valuePath}
        render={({ field }) => (
          <TextFieldInput
            {...field}
            fullWidth
            size="small"
            label={labels.value}
            type={valueType}
            formatNumber={false}
            placeholder={MULTI_VALUE_OPERATORS.has(condition.operator) ? labels.separateValuesPlaceholder : labels.enterValue}
            disabled={!condition.field || !condition.operator}
            value={displayValue}
            inputProps={column?.type === "number" ? { step: "any" } : undefined}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (column?.type !== "time") {
                field.onChange(nextValue);
                return;
              }
              const [hours, minutes, seconds = "0"] = nextValue.split(":");
              const date = nextValue ? new Date(1970, 0, 1, Number(hours), Number(minutes), Number(seconds)) : null;
              field.onChange(date && !Number.isNaN(date.getTime()) ? date : null);
            }}
          />
        )}
      />
    );
  };

  return (
    <div className={styles.conditionCard}>
      <div className={styles.conditionHeader}>
        <PolyFormText className={styles.conditionTitle}>{labels.condition} {index + 1}</PolyFormText>
        <IconButton
          aria-label={labels.removeConditionTemplate.replace("{conditionNumber}", String(index + 1))}
          className={styles.removeButton}
          size="small"
          onClick={() => onRemove(conditionId)}
        >
          <DeleteOutlineOutlinedIcon fontSize="small" />
        </IconButton>
      </div>
      <div className={styles.conditionFields}>
        <Controller
          control={control}
          name={fieldPath}
          render={({ field }) => (
            <SelectInput
              {...field}
              size="small"
              label={labels.column}
              options={filterableColumns.map((item) => ({ value: item.field, label: item.headerName }))}
              placeholder={labels.chooseColumn}
              value={field.value ?? ""}
              onChange={(event) => {
                field.onChange(event);
                setValue(operatorPath, "");
                const nextType = filterableColumns.find((item) => item.field === event.target.value)?.type;
                setValue(valuePath, emptyValueForType(nextType));
              }}
            />
          )}
        />
        <Controller
          control={control}
          name={operatorPath}
          render={({ field }) => (
            <SelectInput
              {...field}
              size="small"
              label={labels.operator}
              options={getOperators(column, labels)}
              placeholder={labels.chooseOperator}
              disabled={!condition.field}
              value={field.value ?? ""}
              onChange={(event) => {
                field.onChange(event);
                setValue(valuePath, emptyValueForType(column?.type));
              }}
            />
          )}
        />
        {renderValueInput()}
      </div>
    </div>
  );
}

interface FilterGroupEditorProps {
  group: FilterGroupNode;
  depth: number;
  conditionById: ReadonlyMap<string, FilterCondition>;
  conditionIndexById: ReadonlyMap<string, number>;
  filterableColumns: readonly PolyFormFilterField[];
  labels: AndOrFilterBuilderLabels;
  addConditionLabel: string;
  control: Control<FilterFormValues>;
  setValue: UseFormSetValue<FilterFormValues>;
  onAddCondition: (groupId: string) => void;
  onAddGroup: (groupId: string) => void;
  onRemoveCondition: (conditionId: string) => void;
  onRemoveGroup: (groupId: string) => void;
  onCombinatorChange: (groupId: string, value: PolyFormFilterCombinator) => void;
}

function FilterGroupEditor({
  group,
  depth,
  conditionById,
  conditionIndexById,
  filterableColumns,
  labels,
  addConditionLabel,
  control,
  setValue,
  onAddCondition,
  onAddGroup,
  onRemoveCondition,
  onRemoveGroup,
  onCombinatorChange,
}: Readonly<FilterGroupEditorProps>): JSX.Element {
  const directConditionIds = group.rules.flatMap((rule) =>
    rule.kind === "condition" ? [rule.conditionId] : [],
  );
  const nestedGroups = group.rules.flatMap((rule) =>
    rule.kind === "group" ? [rule.group] : [],
  );

  return (
    <div
      className={`${styles.filterGroup} ${depth > 0 ? styles.nestedGroup : ""}`.trim()}
      data-group-depth={depth}
    >
      <div className={styles.groupHeader}>
        <div className={styles.groupLogic}>
          <span className={styles.groupLabel}>{depth === 0 ? labels.matchConditions : labels.matchWithinGroup}</span>
          <AppToggleButtonGroup
            value={group.combinator}
            exclusive
            size="small"
            aria-label={labels.groupCombinatorAriaTemplate.replace("{groupNumber}", String(depth + 1))}
            onChange={(_, value: PolyFormFilterCombinator | null) => {
              if (value) onCombinatorChange(group.id, value);
            }}
          >
            <AppToggleButton value="and">{labels.combinators.and}</AppToggleButton>
            <AppToggleButton value="or">{labels.combinators.or}</AppToggleButton>
          </AppToggleButtonGroup>
        </div>
        <div className={styles.groupActions}>
          <AppButton className={styles.actionButton} size="small" startIcon={<AddOutlinedIcon />} onClick={() => onAddCondition(group.id)}>
            {addConditionLabel}
          </AppButton>
          <AppButton className={styles.actionButton} size="small" startIcon={<AddOutlinedIcon />} onClick={() => onAddGroup(group.id)}>
            {labels.addGroup}
          </AppButton>
          {depth > 0 && (
            <IconButton
              aria-label={labels.removeGroupTemplate.replace("{groupNumber}", String(depth + 1))}
              className={styles.removeButton}
              size="small"
              onClick={() => onRemoveGroup(group.id)}
            >
              <DeleteOutlineOutlinedIcon fontSize="small" />
            </IconButton>
          )}
        </div>
      </div>

      {directConditionIds.length > 0 && (
        <div className={styles.conditionList}>
          {directConditionIds.map((conditionId) => {
            const condition = conditionById.get(conditionId);
            const index = conditionIndexById.get(conditionId);
            if (!condition || index === undefined) return null;
            const column = filterableColumns.find((item) => item.field === condition.field);
            return (
              <FilterConditionCard
                key={conditionId}
                conditionId={conditionId}
                condition={condition}
                index={index}
                column={column}
                filterableColumns={filterableColumns}
                labels={labels}
                control={control}
                setValue={setValue}
                onRemove={onRemoveCondition}
              />
            );
          })}
        </div>
      )}
      {nestedGroups.map((nested) => (
        <FilterGroupEditor
          key={nested.id}
          group={nested}
          depth={depth + 1}
          conditionById={conditionById}
          conditionIndexById={conditionIndexById}
          filterableColumns={filterableColumns}
          labels={labels}
          addConditionLabel={addConditionLabel}
          control={control}
          setValue={setValue}
          onAddCondition={onAddCondition}
          onAddGroup={onAddGroup}
          onRemoveCondition={onRemoveCondition}
          onRemoveGroup={onRemoveGroup}
          onCombinatorChange={onCombinatorChange}
        />
      ))}
    </div>
  );
}

interface FilterPreviewGroupProps {
  group: PolyFormFilterGroup;
  depth: number;
  columns: readonly PolyFormFilterField[];
  labels: AndOrFilterBuilderLabels;
}

function FilterPreviewGroup({ group, depth, columns, labels }: Readonly<FilterPreviewGroupProps>): JSX.Element {
  return (
    <div className={[styles.previewGroup, depth > 0 ? styles.previewGroupNested : undefined].filter(Boolean).join(" ")}>
      <header className={styles.previewGroupHeader}>
        <div>
          <span className={styles.previewEyebrow}>{depth === 0 ? "Top-level group" : "Nested group"}</span>
          <strong>{group.combinator === "and" ? "Match all conditions" : "Match any condition"}</strong>
        </div>
        <span className={[styles.previewLogic, group.combinator === "or" ? styles.previewLogicOr : undefined].filter(Boolean).join(" ")}>
          {group.combinator.toUpperCase()}
        </span>
      </header>
      {group.rules.length === 0 ? (
        <div className={styles.previewEmpty}>Complete a condition to see it in this preview.</div>
      ) : (
        <div className={styles.previewRules}>
          {group.rules.map((rule, index) => {
            const key = String(rule.id ?? `${depth}-${index}`);
            if (isQueryGroup(rule)) {
              return <FilterPreviewGroup key={key} group={rule} depth={depth + 1} columns={columns} labels={labels} />;
            }
            const column = columns.find((item) => item.field === rule.field);
            return (
              <div className={styles.previewCondition} key={key}>
                <strong>{column?.headerName ?? rule.field}</strong>
                <span>{labels.operators[rule.operator] ?? rule.operator}</span>
                <b>{needsValue(rule.operator) ? formatPreviewValue(rule.value) : labels.noValueRequired}</b>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const AndOrFilterBuilderInner = (
  {
    columns,
    value,
    initialModel,
    onChange,
    resetKey,
    title,
    addConditionLabel = "Add condition",
    emptyMessage,
    startWithBlankCondition = false,
    showLivePreview = false,
    livePreviewTitle = "Live filter preview",
    labels: labelOverrides,
    className,
  }: AndOrFilterBuilderProps,
  ref: ForwardedRef<AndOrFilterBuilderHandle>,
): JSX.Element => {
  const labels = useMemo<AndOrFilterBuilderLabels>(() => ({
    ...DEFAULT_LABELS,
    ...labelOverrides,
    combinators: { ...DEFAULT_LABELS.combinators, ...labelOverrides?.combinators },
    booleanValues: { ...DEFAULT_LABELS.booleanValues, ...labelOverrides?.booleanValues },
    operators: { ...DEFAULT_LABELS.operators, ...labelOverrides?.operators },
  }), [labelOverrides]);
  const columnsKey = JSON.stringify(columns);
  const filterableColumns = useMemo(() => columns.filter((column) => column.filterable !== false), [columnsKey]);
  const sourceModel = value ?? initialModel ?? DEFAULT_MODEL;
  const sourceModelKey = JSON.stringify(sourceModel);
  const initialDefaults = useMemo(
    () => modelToDefaults(sourceModel, filterableColumns, startWithBlankCondition),
    [columnsKey, sourceModelKey, startWithBlankCondition],
  );
  const { control, getValues, reset, setValue } = useForm<FilterFormValues>({ defaultValues: initialDefaults.values });
  const { append, fields, remove } = useFieldArray({ control, name: "conditions", keyName: "rowKey" });
  const currentConditions = useWatch({ control, name: "conditions" }) ?? [];
  const [rootGroup, setRootGroup] = useState<FilterGroupNode>(initialDefaults.root);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const defaults = modelToDefaults(sourceModel, filterableColumns, startWithBlankCondition);
    reset(defaults.values);
    setRootGroup(defaults.root);
  }, [columnsKey, sourceModelKey, reset, resetKey, startWithBlankCondition]);

  const conditionsById = useMemo(
    () => new Map(currentConditions.map((condition) => [condition.id, condition])),
    [currentConditions],
  );

  const getCurrentModel = useCallback((): PolyFormFilterModel => {
    const current = new Map(getValues("conditions").map((condition) => [condition.id, condition]));
    const filterQuery = compileGroup(rootGroup, current, filterableColumns);
    return {
      items: flattenQuery(filterQuery),
      logicOperator: rootGroup.combinator,
      ...(filterQuery.rules.length > 0 ? { filterQuery } : {}),
    };
  }, [filterableColumns, getValues, rootGroup]);

  useImperativeHandle(ref, () => ({ getModel: getCurrentModel }), [getCurrentModel]);

  useEffect(() => {
    const filterQuery = compileGroup(rootGroup, conditionsById, filterableColumns);
    const items = filterQuery.rules.length > 0 ? flattenQuery(filterQuery) : [];
    onChangeRef.current({
      items,
      logicOperator: rootGroup.combinator,
      ...(filterQuery.rules.length > 0 ? { filterQuery } : {}),
    });
  }, [conditionsById, filterableColumns, rootGroup]);

  const addCondition = useCallback((groupId: string) => {
    const condition = makeEmptyCondition();
    append(condition);
    setRootGroup((current) => updateGroup(current, groupId, (group) => ({
      ...group,
      rules: [...group.rules, { kind: "condition", conditionId: condition.id }],
    })));
  }, [append]);

  const addGroup = useCallback((groupId: string) => {
    const condition = makeEmptyCondition();
    const nested = makeEmptyGroup();
    nested.rules.push({ kind: "condition", conditionId: condition.id });
    append(condition);
    setRootGroup((current) => updateGroup(current, groupId, (group) => ({
      ...group,
      rules: [...group.rules, { kind: "group", group: nested }],
    })));
  }, [append]);

  const removeCondition = useCallback((conditionId: string) => {
    const index = fields.findIndex((field) => field.id === conditionId);
    if (index < 0) return;
    remove(index);
    setRootGroup((current) => removeConditionReference(current, conditionId));
  }, [fields, remove]);

  const removeNestedGroup = useCallback((groupId: string) => {
    const group = findNestedGroup(rootGroup, groupId);
    if (!group) return;
    const ids = new Set(collectConditionIds(group));
    const indexes = fields.flatMap((field, index) => ids.has(field.id) ? [index] : []);
    if (indexes.length > 0) remove(indexes);
    setRootGroup((current) => removeGroup(current, groupId));
  }, [fields, remove, rootGroup]);

  const hasConditions = conditionCount(rootGroup) > 0;
  const liveFilterGroup = compileGroup(rootGroup, conditionsById, filterableColumns);
  const liveConditionCount = compiledConditionCount(liveFilterGroup);
  const conditionIndexById = useMemo(
    () => new Map(fields.map((field, index) => [field.id, index])),
    [fields],
  );
  const conditionById = useMemo(
    () => new Map(fields.map((field, index) => [field.id, currentConditions[index] ?? field])),
    [currentConditions, fields],
  );
  const changeGroupCombinator = useCallback((groupId: string, combinator: PolyFormFilterCombinator) => {
    setRootGroup((current) => updateGroup(current, groupId, (target) => ({ ...target, combinator })));
  }, []);

  return (
    <section className={[styles.builder, className].filter(Boolean).join(" ")} aria-label={labels.conditionsAccessibleName}>
      {title && <PolyFormText className={styles.builderTitle}>{title}</PolyFormText>}
      {!hasConditions && emptyMessage && <PolyFormText className={styles.emptyState}>{emptyMessage}</PolyFormText>}
      <FilterGroupEditor
        group={rootGroup}
        depth={0}
        conditionById={conditionById}
        conditionIndexById={conditionIndexById}
        filterableColumns={filterableColumns}
        labels={labels}
        addConditionLabel={addConditionLabel}
        control={control}
        setValue={setValue}
        onAddCondition={addCondition}
        onAddGroup={addGroup}
        onRemoveCondition={removeCondition}
        onRemoveGroup={removeNestedGroup}
        onCombinatorChange={changeGroupCombinator}
      />
      {showLivePreview && (
        <section className={styles.livePreview} aria-live="polite" aria-label={livePreviewTitle}>
          <header className={styles.livePreviewHeader}>
            <div>
              <span className={styles.previewEyebrow}>Current query</span>
              <PolyFormText component="h3" className={styles.livePreviewTitle}>{livePreviewTitle}</PolyFormText>
              <p className={styles.livePreviewDescription}>Complete conditions and nested logic update as you edit.</p>
            </div>
            <span className={styles.previewCount}>
              {liveConditionCount} {liveConditionCount === 1 ? "condition" : "conditions"}
            </span>
          </header>
          <FilterPreviewGroup group={liveFilterGroup} depth={0} columns={filterableColumns} labels={labels} />
        </section>
      )}
    </section>
  );
};

const AndOrFilterBuilder = forwardRef<AndOrFilterBuilderHandle, AndOrFilterBuilderProps>(AndOrFilterBuilderInner);
AndOrFilterBuilder.displayName = "AndOrFilterBuilder";

export { AndOrFilterBuilder };
export default AndOrFilterBuilder;
