import { useCallback, useState } from "react";
import {
  AndOrFilterBuilder,
  buildFilterSql,
  CodeEditorInput,
  type FilterSqlColumn,
  type FilterSqlJoin,
  type PolyFormFilterField,
  type PolyFormFilterModel,
} from "@simplishelf/polyform";
import { RawJsonDataViewer } from "./RawJsonDataViewer";

const FILTER_FIELDS: readonly PolyFormFilterField[] = [
  { field: "order.status", headerName: "Order status", type: "string" },
  { field: "order.total", headerName: "Order total", type: "number" },
  { field: "order.createdAt", headerName: "Order date", type: "date" },
  { field: "order.paymentMethod", headerName: "Payment method", type: "list" },
  { field: "user.name", headerName: "Customer name", type: "string" },
  { field: "user.email", headerName: "Customer email", type: "string" },
  { field: "user.country", headerName: "Customer country", type: "string" },
  { field: "user.isVerified", headerName: "Verified customer", type: "boolean" },
  { field: "user.customerSince", headerName: "Customer since", type: "date" },
  { field: "product.title", headerName: "Product title", type: "string" },
  { field: "product.category", headerName: "Product category", type: "list" },
  { field: "product.price", headerName: "Product price", type: "number" },
  { field: "product.stock", headerName: "Available stock", type: "number" },
  { field: "shipping.city", headerName: "Shipping city", type: "string" },
  { field: "shipping.country", headerName: "Shipping country", type: "string" },
  { field: "shipping.carrier", headerName: "Shipping carrier", type: "string" },
  { field: "shipping.status", headerName: "Shipping status", type: "string" },
];

const INITIAL_FILTER_MODEL: PolyFormFilterModel = {
  items: [
    { id: "filter-verified", field: "user.isVerified", operator: "is", value: true },
    { id: "filter-order-status", field: "order.status", operator: "equals", value: "processing" },
    { id: "filter-product-title", field: "product.title", operator: "contains", value: "wireless" },
    { id: "filter-product-category", field: "product.category", operator: "isOneOf", value: ["electronics", "accessories"] },
    { id: "filter-product-price", field: "product.price", operator: ">=", value: 100 },
    { id: "filter-product-stock", field: "product.stock", operator: ">", value: 0 },
    { id: "filter-user-country", field: "user.country", operator: "equals", value: "United States" },
    { id: "filter-shipping-city", field: "shipping.city", operator: "equals", value: "San Francisco" },
    { id: "filter-order-date", field: "order.createdAt", operator: "after", value: "2025-12-01" },
    { id: "filter-user-email", field: "user.email", operator: "endsWith", value: "@northstar.example" },
    { id: "filter-shipping-carrier", field: "shipping.carrier", operator: "equals", value: "FedEx" },
  ],
  logicOperator: "and",
  filterQuery: {
    id: "orders-root",
    combinator: "and",
    rules: [
      { id: "filter-verified", field: "user.isVerified", operator: "is", value: true },
      { id: "filter-order-status", field: "order.status", operator: "equals", value: "processing" },
      {
        id: "product-group",
        combinator: "or",
        rules: [
          { id: "filter-product-title", field: "product.title", operator: "contains", value: "wireless" },
          { id: "filter-product-category", field: "product.category", operator: "isOneOf", value: ["electronics", "accessories"] },
          {
            id: "product-price-stock-group",
            combinator: "and",
            rules: [
              { id: "filter-product-price", field: "product.price", operator: ">=", value: 100 },
              { id: "filter-product-stock", field: "product.stock", operator: ">", value: 0 },
            ],
          },
        ],
      },
      {
        id: "location-group",
        combinator: "or",
        rules: [
          { id: "filter-user-country", field: "user.country", operator: "equals", value: "United States" },
          { id: "filter-shipping-city", field: "shipping.city", operator: "equals", value: "San Francisco" },
        ],
      },
      { id: "filter-order-date", field: "order.createdAt", operator: "after", value: "2025-12-01" },
      { id: "filter-user-email", field: "user.email", operator: "endsWith", value: "@northstar.example" },
      { id: "filter-shipping-carrier", field: "shipping.carrier", operator: "equals", value: "FedEx" },
    ],
  },
};

const FILTER_SQL_COLUMNS: readonly FilterSqlColumn[] = [
  { field: "order.id", expression: "o.id", tableAlias: "o", type: "number" },
  { field: "order.status", expression: "o.status", tableAlias: "o", type: "string" },
  { field: "order.total", expression: "o.total_amount", tableAlias: "o", type: "number" },
  { field: "order.createdAt", expression: "o.created_at", tableAlias: "o", type: "date" },
  { field: "order.paymentMethod", expression: "o.payment_method", tableAlias: "o", type: "list" },
  { field: "user.id", expression: "u.id", tableAlias: "u", type: "number" },
  { field: "user.name", expression: "u.full_name", tableAlias: "u", type: "string" },
  { field: "user.email", expression: "u.email", tableAlias: "u", type: "string" },
  { field: "user.country", expression: "u.country", tableAlias: "u", type: "string" },
  { field: "user.isVerified", expression: "u.is_verified", tableAlias: "u", type: "boolean" },
  { field: "user.customerSince", expression: "u.created_at", tableAlias: "u", type: "date" },
  { field: "product.id", expression: "p.id", tableAlias: "p", type: "number" },
  { field: "product.title", expression: "p.title", tableAlias: "p", type: "string" },
  { field: "product.category", expression: "p.category", tableAlias: "p", type: "list" },
  { field: "product.price", expression: "p.unit_price", tableAlias: "p", type: "number" },
  { field: "product.stock", expression: "p.stock_quantity", tableAlias: "p", type: "number" },
  { field: "shipping.id", expression: "s.id", tableAlias: "s", type: "number" },
  { field: "shipping.city", expression: "s.city", tableAlias: "s", type: "string" },
  { field: "shipping.country", expression: "s.country", tableAlias: "s", type: "string" },
  { field: "shipping.carrier", expression: "s.carrier", tableAlias: "s", type: "string" },
  { field: "shipping.status", expression: "s.status", tableAlias: "s", type: "string" },
];

const DEFAULT_JOINS: readonly FilterSqlJoin[] = [
  { alias: "o", table: "orders", on: "o.user_id = u.id" },
  { alias: "oi", table: "order_items", on: "oi.order_id = o.id", requires: ["o"] },
  { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
  { alias: "s", table: "shipping_addresses", on: "s.id = o.shipping_address_id", type: "LEFT JOIN", requires: ["o"] },
];

export function AndOrFilterBuilderDemo() {
  const [model, setModel] = useState<PolyFormFilterModel>(INITIAL_FILTER_MODEL);
  const sqlPreview = buildFilterSql(model, {
    from: { table: "users", alias: "u" },
    columns: FILTER_SQL_COLUMNS,
    selectedFields: ["user.name", "user.email", "user.country"],
    joins: DEFAULT_JOINS,
    orderBy: ["u.created_at DESC"],
  });
  const filterJson = model.filterQuery ?? model;
  const loadFilterJson = useCallback(() => Promise.resolve(filterJson), [filterJson]);

  return (
    <div className="pf-filter-builder-demo">
      <AndOrFilterBuilder
        title="Match across orders, products, customers, and shipping"
        columns={FILTER_FIELDS}
        value={model}
        onChange={setModel}
        showLivePreview
        livePreviewTitle="Live filter preview"
        addConditionLabel="Add condition"
        emptyMessage="Add a condition to start building this filter."
      />
      <div style={{ display: "grid", gap: 16, width: "100%" }}>
        <CodeEditorInput
          label="SQL"
          language="sql"
          value={sqlPreview}
          onChange={() => undefined}
          showLanguageSelector={false}
          maxHeight="220px"
        />
        <RawJsonDataViewer
          fileName="filter-query.json"
          loadData={loadFilterJson}
          countLabel="filter query"
        />
      </div>
    </div>
  );
}
