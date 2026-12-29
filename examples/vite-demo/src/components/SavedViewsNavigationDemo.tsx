import { type PolyFormFilterField, type PolyFormSavedView, SavedViewsNavigation } from "@simplishelf/polyform";
import { useState } from "react";
import savedViewsDemoStyles from "../styles/SavedViewsDemo.module.scss";

export function SavedViewsNavigationDemo() {
  const columns: PolyFormFilterField[] = [
    { field: "status", headerName: "Status", type: "string" },
    { field: "total", headerName: "Order total", type: "number" },
    { field: "customer.verified", headerName: "Customer verified", type: "boolean" },
  ];
  const [views, setViews] = useState<PolyFormSavedView[]>([
    {
      id: "priority-orders",
      name: "Priority orders",
      notes: "Orders that need a quick follow up.",
      filterModel: {
        items: [{ field: "status", operator: "equals", value: "Processing" }],
        logicOperator: "and",
      },
    },
    {
      id: "large-orders",
      name: "Large orders",
      filterModel: {
        items: [{ field: "total", operator: ">=", value: 250 }],
        logicOperator: "and",
      },
    },
  ]);
  const [selectedViewId, setSelectedViewId] = useState<string | null>("priority-orders");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingView, setEditingView] = useState<PolyFormSavedView | null>(null);

  return (
    <div className={savedViewsDemoStyles.container}>
      <SavedViewsNavigation
        columns={columns}
        views={views}
        selectedViewId={selectedViewId}
        dialogOpen={dialogOpen}
        initialView={editingView}
        onDialogOpenChange={setDialogOpen}
        onAdd={() => { setEditingView(null); setDialogOpen(true); }}
        onEdit={(view) => { setEditingView(view); setDialogOpen(true); }}
        onSelect={(view) => setSelectedViewId(view?.id ?? null)}
        onSave={(draft, original) => {
          if (original) {
            setViews((current) => current.map((view) => view.id === original.id ? { ...original, ...draft } : view));
            setEditingView(null);
            return;
          }
          const created = { id: `view-${Date.now()}`, ...draft };
          setViews((current) => [...current, created]);
          setSelectedViewId(created.id);
          setEditingView(null);
        }}
        onDelete={(view) => {
          setViews((current) => current.filter((item) => item.id !== view.id));
          if (selectedViewId === view.id) setSelectedViewId(null);
        }}
      />
    </div>
  );
}
