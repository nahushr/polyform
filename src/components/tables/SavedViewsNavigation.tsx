import { useEffect, useMemo, useState, type FormEvent } from "react";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { AppButton, AppIconButton } from "../admin-ui/mui";
import { OpsModal } from "../modal/OpsModal";
import TextFieldInput from "../form-input/TextFieldInput";
import type { AndOrFilterBuilderLabels, PolyFormFilterField, PolyFormFilterModel } from "./AndOrFilterBuilder";
import AndOrFilterBuilder from "./AndOrFilterBuilder";
import styles from "./SavedViewsNavigation.module.scss";

export interface PolyFormSavedView {
  id: string;
  name: string;
  description?: string;
  notes?: string;
  filterModel: PolyFormFilterModel;
}

export interface SavedViewsNavigationLabels {
  accessibleName: string;
  workspaceLabel: string;
  title: string;
  addView: string;
  allData: string;
  allRows: string;
  emptyMessage: string;
  editTemplate: string;
  deleteTemplate: string;
  closePanel: string;
  addTitle: string;
  editTitle: string;
  subtitle: string;
  closeDialog: string;
  cancel: string;
  save: string;
  saveChanges: string;
  nameLabel: string;
  namePlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  filterTitle: string;
  addCondition: string;
  emptyConditions: string;
}

export interface SavedViewDraft {
  name: string;
  description: string;
  notes: string;
  filterModel: PolyFormFilterModel;
}

export interface SavedViewsNavigationProps<View extends PolyFormSavedView = PolyFormSavedView> {
  views: readonly View[];
  columns: readonly PolyFormFilterField[];
  selectedViewId: string | null;
  labels?: Partial<SavedViewsNavigationLabels>;
  filterLabels?: AndOrFilterBuilderLabels;
  initialView?: View | null;
  dialogOpen?: boolean;
  showAllView?: boolean;
  canAdd?: boolean;
  canEdit?: boolean;
  canDelete?: boolean;
  onDialogOpenChange?: (open: boolean) => void;
  onAdd?: () => void;
  onEdit?: (view: View) => void;
  onSelect: (view: View | null) => void;
  onSave: (draft: SavedViewDraft, initialView: View | null) => void | Promise<void>;
  onDelete: (view: View) => void | Promise<void>;
}

const DEFAULT_LABELS: SavedViewsNavigationLabels = {
  accessibleName: "Saved views",
  workspaceLabel: "WORKSPACE",
  title: "Saved views",
  addView: "Add view",
  allData: "All data",
  allRows: "All rows",
  emptyMessage: "Add a view to save its own filters and notes.",
  editTemplate: "Edit {viewName}",
  deleteTemplate: "Delete {viewName}",
  closePanel: "Close saved views panel",
  addTitle: "Add view",
  editTitle: "Edit view",
  subtitle: "Give this view a name and add optional filters.",
  closeDialog: "Close view dialog",
  cancel: "Cancel",
  save: "Save view",
  saveChanges: "Save changes",
  nameLabel: "View name",
  namePlaceholder: "e.g. Active users",
  descriptionLabel: "Description (optional)",
  descriptionPlaceholder: "Describe what this view shows",
  notesLabel: "Notes (optional)",
  notesPlaceholder: "Add a short note about this view",
  filterTitle: "View filters",
  addCondition: "Add condition",
  emptyConditions: "No conditions yet. Add a filter to this view.",
};

const EMPTY_FILTER_MODEL: PolyFormFilterModel = { items: [], logicOperator: "and" };

const template = (value: string, name: string): string => value.replace("{viewName}", name);

/** Saved view navigation and its complete add/edit filter dialog. */
export default function SavedViewsNavigation<View extends PolyFormSavedView = PolyFormSavedView>({
  views,
  columns,
  selectedViewId,
  labels: labelOverrides,
  filterLabels,
  initialView: initialViewProp,
  dialogOpen: dialogOpenProp,
  showAllView = true,
  canAdd = true,
  canEdit = true,
  canDelete = true,
  onDialogOpenChange,
  onAdd,
  onEdit,
  onSelect,
  onSave,
  onDelete,
}: Readonly<SavedViewsNavigationProps<View>>) {
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const [internalDialogOpen, setInternalDialogOpen] = useState(false);
  const [internalInitialView, setInternalInitialView] = useState<View | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [filterModel, setFilterModel] = useState<PolyFormFilterModel>(EMPTY_FILTER_MODEL);
  const [saving, setSaving] = useState(false);
  const dialogOpen = dialogOpenProp ?? internalDialogOpen;
  const initialView = initialViewProp === undefined ? internalInitialView : initialViewProp;
  const isEditing = initialView != null;

  const dialogFilterModel = useMemo(() => initialView?.filterModel ?? EMPTY_FILTER_MODEL, [initialView]);

  useEffect(() => {
    if (!dialogOpen) return;
    setName(initialView?.name ?? "");
    setDescription(initialView?.description ?? "");
    setNotes(initialView?.notes ?? "");
    setFilterModel(dialogFilterModel);
  }, [dialogFilterModel, dialogOpen, initialView]);

  const openAdd = (): void => {
    setInternalInitialView(null);
    if (onAdd) onAdd();
    else {
      setName("");
      setDescription("");
      setNotes("");
      setFilterModel(EMPTY_FILTER_MODEL);
    }
    setInternalDialogOpen(true);
    onDialogOpenChange?.(true);
  };

  const openEdit = (view: View): void => {
    setInternalInitialView(view);
    onEdit?.(view);
    setInternalDialogOpen(true);
    onDialogOpenChange?.(true);
  };

  const closeDialog = (): void => {
    if (saving) return;
    setInternalDialogOpen(false);
    onDialogOpenChange?.(false);
  };

  const submit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || saving) return;
    setSaving(true);
    try {
      await onSave({ name: trimmedName, description: description.trim(), notes: notes.trim(), filterModel }, initialView);
      setInternalDialogOpen(false);
      onDialogOpenChange?.(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <aside className={styles.layout} aria-label={labels.accessibleName}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>{labels.workspaceLabel}</span>
            <h2 className={styles.title}>{labels.title}</h2>
          </div>
          {canAdd && (
            <AppIconButton className={styles.addButton} size="small" aria-label={labels.addView} onClick={openAdd}>
              <AddOutlinedIcon fontSize="small" />
            </AppIconButton>
          )}
        </div>

        <div className={styles.list}>
          {showAllView && (
            <div className={`${styles.viewCard} ${selectedViewId === null ? styles.selectedView : ""}`}>
              <button className={styles.selectButton} type="button" aria-pressed={selectedViewId === null} onClick={() => onSelect(null)}>
                <span className={styles.viewName}>{labels.allData}</span>
              </button>
              <span aria-hidden="true" className={styles.allBadge}>{labels.allRows}</span>
            </div>
          )}

          {views.map((view) => (
            <div key={view.id} className={`${styles.viewCard} ${selectedViewId === view.id ? styles.selectedView : ""}`}>
              <button className={styles.selectButton} type="button" aria-pressed={selectedViewId === view.id} onClick={() => onSelect(view)}>
                <span className={styles.viewName}>{view.name}</span>
              </button>
              <div className={styles.viewActions}>
                {canEdit && (
                  <AppIconButton className={styles.actionButton} size="small" aria-label={template(labels.editTemplate, view.name)} onClick={() => openEdit(view)}>
                    <EditOutlinedIcon fontSize="small" />
                  </AppIconButton>
                )}
                {canDelete && (
                  <AppIconButton className={`${styles.actionButton} ${styles.deleteButton}`} size="small" aria-label={template(labels.deleteTemplate, view.name)} onClick={() => void onDelete(view)}>
                    <DeleteOutlineOutlinedIcon fontSize="small" />
                  </AppIconButton>
                )}
              </div>
            </div>
          ))}
          {views.length === 0 && <p className={styles.empty}>{labels.emptyMessage}</p>}
        </div>
      </aside>

      <OpsModal
        open={dialogOpen}
        onClose={closeDialog}
        maxWidth="lg"
        fullWidth
        title={isEditing ? labels.editTitle : labels.addTitle}
        subtitle={labels.subtitle}
        closeButtonLabel={labels.closeDialog}
        classNames={{ content: styles.dialogContent, actions: styles.dialogActions }}
        actions={(
          <AppButton
            type="submit"
            form="polyform-saved-view-form"
            variant="contained"
            className={styles.saveButton}
            disabled={!name.trim() || saving}
          >
            {isEditing ? labels.saveChanges : labels.save}
          </AppButton>
        )}
      >
        <form id="polyform-saved-view-form" className={styles.dialogForm} onSubmit={(event) => void submit(event)}>
          <div className={styles.dialogFields}>
            <TextFieldInput
              required
              label={labels.nameLabel}
              placeholder={labels.namePlaceholder}
              value={name}
              onChange={(event) => setName(event.target.value)}
              inputProps={{ maxLength: 150 }}
              data-testid="saved-view-name"
            />
            <TextFieldInput
              label={labels.descriptionLabel}
              placeholder={labels.descriptionPlaceholder}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              multiline
              minRows={2}
              inputProps={{ maxLength: 500 }}
              data-testid="saved-view-description"
            />
          </div>
          {dialogOpen && (
            <AndOrFilterBuilder
              columns={columns}
              labels={filterLabels}
              title={labels.filterTitle}
              addConditionLabel={labels.addCondition}
              emptyMessage={labels.emptyConditions}
              value={filterModel}
              resetKey={`${initialView?.id ?? "new"}:${dialogOpen}`}
              onChange={setFilterModel}
            />
          )}
          <TextFieldInput
            label={labels.notesLabel}
            placeholder={labels.notesPlaceholder}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            multiline
            minRows={2}
            inputProps={{ maxLength: 1000 }}
            data-testid="saved-view-notes"
          />
        </form>
      </OpsModal>
    </>
  );
}
