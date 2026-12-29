import type {
  PolyFormFilterDataType,
  PolyFormFilterGroup,
  PolyFormFilterModel,
  PolyFormFilterRule,
} from "./AndOrFilterBuilder";

export interface FilterSqlColumn {
  /** Filter model field name, such as `user.email`. */
  field: string;
  /** SQL expression for the field, such as `u.email`. */
  expression: string;
  /** Alias that owns this field. */
  tableAlias: string;
  type?: PolyFormFilterDataType;
}

export interface FilterSqlJoin {
  alias: string;
  table: string;
  on: string;
  type?: "JOIN" | "LEFT JOIN" | "RIGHT JOIN" | "FULL JOIN";
  /** Join aliases that must be present before this join can be emitted. */
  requires?: readonly string[];
}

export interface FilterSqlSource {
  table: string;
  alias: string;
}

export interface FilterSqlOptions {
  from: FilterSqlSource;
  columns: readonly FilterSqlColumn[];
  /** Field names to project. An empty list projects `<base alias>.*`. */
  selectedFields?: readonly string[];
  joins?: readonly FilterSqlJoin[];
  orderBy?: readonly string[];
  distinct?: boolean;
}

const isFilterGroup = (rule: PolyFormFilterRule | PolyFormFilterGroup): rule is PolyFormFilterGroup =>
  "rules" in rule && Array.isArray(rule.rules);

const needsValue = (operator: string): boolean => operator !== "isEmpty" && operator !== "isNotEmpty";

function safeValueText(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") {
    return String(value);
  }
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(safeValueText).join(", ");
  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}

function getQualifiedAlias(expression: string): string | undefined {
  const separator = expression.indexOf(".");
  if (separator <= 0) return undefined;
  const alias = expression.slice(0, separator);
  return /^[A-Za-z_]\w*$/.test(alias) ? alias : undefined;
}

function withoutOrderDirection(expression: string): string {
  let result = expression.trimEnd();
  const upper = result.toUpperCase();
  for (const nullsSuffix of [" NULLS FIRST", " NULLS LAST"]) {
    if (upper.endsWith(nullsSuffix)) {
      result = result.slice(0, -nullsSuffix.length).trimEnd();
      break;
    }
  }
  const direction = result.toUpperCase();
  if (direction.endsWith(" ASC") || direction.endsWith(" DESC")) {
    const separator = result.lastIndexOf(" ");
    result = result.slice(0, separator).trimEnd();
  }
  return result;
}

function toSqlLiteral(value: unknown, type?: PolyFormFilterDataType): string {
  if (value == null) return "NULL";
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";

  if (type === "number") {
    const numericValue = typeof value === "number" ? value : Number(value);
    return Number.isFinite(numericValue) ? String(numericValue) : "NULL";
  }

  const textValue = (() => {
    if (value instanceof Date) {
        if (type === "date") {
            return value.toISOString().slice(0, 10);
        }
        else {
            return value.toISOString();
        }
    }
    else {
        return safeValueText(value);
    }
})();
  const escapedText = `'${textValue.replace(/'/g, "''")}'`;
  if (type === "date") return `DATE ${escapedText}`;
  if (type === "dateTime") return `TIMESTAMP ${escapedText}`;
  if (type === "time") return `TIME ${escapedText}`;
  return escapedText;
}

const COMPARISON_SQL_OPERATORS: Readonly<Record<string, string>> = {
  equals: "=", is: "=", not: "<>", "=": "=", "!=": "<>", ">": ">", ">=": ">=", "<": "<", "<=": "<=",
  after: ">", onOrAfter: ">=", before: "<", onOrBefore: "<=", timeIs: "=", timeBefore: "<", timeAfter: ">",
};

function buildTextMatchSql(operator: string, expression: string, value: unknown): string | undefined {
  const text = safeValueText(value);
  if (operator === "contains") return expression + " ILIKE " + toSqlLiteral("%" + text + "%");
  if (operator === "startsWith") return expression + " ILIKE " + toSqlLiteral(text + "%");
  if (operator === "endsWith") return expression + " ILIKE " + toSqlLiteral("%" + text);
  return undefined;
}

function buildMembershipSql(rule: PolyFormFilterRule, column: FilterSqlColumn): string | undefined {
  if (["isAnyOf", "isOneOf", "isNotOneOf"].includes(rule.operator)) {
    const values = Array.isArray(rule.value) ? rule.value : [rule.value];
    if (values.length === 0) return rule.operator === "isNotOneOf" ? "TRUE" : "FALSE";
    const literals = values.map((entry) => toSqlLiteral(entry, column.type)).join(", ");
    const operator = rule.operator === "isNotOneOf" ? "NOT IN" : "IN";
    return `${column.expression} ${operator} (${literals})`;
  }
  if (rule.operator !== "containsOneOf") return undefined;
  const values = Array.isArray(rule.value) ? rule.value : [rule.value];
  if (values.length === 0) return "FALSE";
  const expressions = values.map((entry) => column.expression + " ILIKE " + toSqlLiteral("%" + safeValueText(entry) + "%"));
  return `(${expressions.join(" OR ")})`;
}

function buildRuleSql(
  rule: PolyFormFilterRule,
  columnsByField: ReadonlyMap<string, FilterSqlColumn>,
): string {
  const column = columnsByField.get(rule.field);
  if (!column || !rule.operator || (needsValue(rule.operator) && rule.value == null)) return "";
  if (rule.operator === "isEmpty") return `( ${column.expression} IS NULL OR NULLIF(TRIM(${column.expression}::text), '') IS NULL )`;
  if (rule.operator === "isNotEmpty") return `( ${column.expression} IS NOT NULL AND NULLIF(TRIM(${column.expression}::text), '') IS NOT NULL )`;
  const textMatch = buildTextMatchSql(rule.operator, column.expression, rule.value);
  if (textMatch) return textMatch;
  const membership = buildMembershipSql(rule, column);
  if (membership) return membership;
  const operator = COMPARISON_SQL_OPERATORS[rule.operator];
  return operator ? `${column.expression} ${operator} ${toSqlLiteral(rule.value, column.type)}` : "";
}

function buildGroupSql(
  group: PolyFormFilterGroup,
  columnsByField: ReadonlyMap<string, FilterSqlColumn>,
  usedAliases: Set<string>,
): string {
  const rules = group.rules.map((rule) => {
    if (isFilterGroup(rule)) return buildGroupSql(rule, columnsByField, usedAliases);
    const expression = buildRuleSql(rule, columnsByField);
    if (expression) {
      const column = columnsByField.get(rule.field);
      if (column) usedAliases.add(column.tableAlias);
    }
    return expression;
  }).filter(Boolean);

  if (rules.length === 0) return "";
  return "(" + rules.join(" " + group.combinator.toUpperCase() + " ") + ")";
}

function getJoinAliases(
  aliases: ReadonlySet<string>,
  fromAlias: string,
  joins: readonly FilterSqlJoin[],
): Set<string> {
  const joinsByAlias = new Map(joins.map((join) => [join.alias, join]));
  const resolved = new Set<string>();
  const resolving = new Set<string>();

  const resolve = (alias: string): boolean => {
    if (alias === fromAlias) return true;
    if (resolved.has(alias)) return true;
    if (resolving.has(alias)) return false;

    const join = joinsByAlias.get(alias);
    if (!join) return false;
    resolving.add(alias);
    const requirementsMet = (join.requires ?? []).every(resolve);
    resolving.delete(alias);
    if (!requirementsMet) return false;
    resolved.add(alias);
    return true;
  };

  aliases.forEach(resolve);
  return resolved;
}

/**
 * Builds a PostgreSQL-style query from a filter model. It emits only joins
 * needed by the selected projection, active filter rules, or ordering, and
 * omits WHERE entirely when no complete rules remain.
 */
export function buildFilterSql(
  model: PolyFormFilterModel | PolyFormFilterGroup,
  options: FilterSqlOptions,
): string {
  const columnsByField = new Map(options.columns.map((column) => [column.field, column]));
  const group: PolyFormFilterGroup = "rules" in model
    ? model
    : model.filterQuery ?? { combinator: model.logicOperator, rules: model.items };
  const usedAliases = new Set<string>([options.from.alias]);
  const where = buildGroupSql(group, columnsByField, usedAliases);
  const requestedFields = options.selectedFields ?? [];
  const selectedColumns = requestedFields
    .map((field) => columnsByField.get(field))
    .filter((column): column is FilterSqlColumn => Boolean(column));
  selectedColumns.forEach((column) => usedAliases.add(column.tableAlias));

  for (const expression of options.orderBy ?? []) {
    const alias = getQualifiedAlias(expression);
    if (alias) usedAliases.add(alias);
  }

  const joinAliases = getJoinAliases(usedAliases, options.from.alias, options.joins ?? []);
  const selectExpressions = selectedColumns.length > 0
    ? selectedColumns.map((column) => column.expression)
    : [`${options.from.alias}.*`];
  const joins = (options.joins ?? []).filter((join) => joinAliases.has(join.alias));
  const orderBy = (options.orderBy ?? []).filter((expression) => {
    const alias = getQualifiedAlias(expression);
    if (alias && alias !== options.from.alias && !joinAliases.has(alias)) return false;
    if (options.distinct === false || selectExpressions.includes(`${options.from.alias}.*`)) return true;
    const orderExpression = withoutOrderDirection(expression);
    return selectExpressions.includes(orderExpression);
  });

  const query = [
    `SELECT${options.distinct === false ? "" : " DISTINCT"}`,
    `  ${selectExpressions.join(", ")}`,
    `FROM ${options.from.table} AS ${options.from.alias}`,
    ...joins.map((join) => `${join.type ?? "JOIN"} ${join.table} AS ${join.alias} ON ${join.on}`),
    ...(where ? [`WHERE ${where}`] : []),
    ...(orderBy.length > 0 ? [`ORDER BY ${orderBy.join(", ")}`] : []),
  ];

  return `${query.join("\n")};`;
}
