import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type HTMLAttributes,
} from "react";

import Autocomplete from "@mui/material/Autocomplete";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { AppTextField as TextField } from "../material-ui-component-wrappers";

import {
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
} from "../material-ui-component-wrappers/icons";

import { PolyFormText } from "../fonts";
import { useLatestRequest } from "../../hooks/useLatestRequest";
import styles from "../../styles/FormInput.module.scss";

export interface HierarchicalAutocompleteInputProps<T> {
  className?: string;
  value: number;
  onChange: (value: number) => void;
  fetchOptions: (parentId: number | null) => Promise<T[]>;
  getOptionId: (option: T) => number;
  getOptionName: (option: T) => string;
  getOptionPath: (option: T) => string;
  isOptionLeaf: (option: T) => boolean;
  initialSelectedLabel?: string;
  initialParentId?: number | null;
  label?: string;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  dataTestIdPrefix?: string;
}

interface HierarchyOptionView {
  id: number;
  name: string;
  fullPath: string;
  isLeaf: boolean;
}

interface NavigationLevel {
  parentId: number | null;
  parentName: string;
}

interface HierarchyListboxState {
  options: HierarchyOptionView[];
  loading: boolean;
  selectedId: number;
  navigationStack: NavigationLevel[];
  currentParentId: number | null;
  onBack: () => void;
  onGoToRoot: () => void;
  onSelect: (option: HierarchyOptionView) => void;
  onDrillDown: (option: HierarchyOptionView) => void;
  dataTestIdPrefix?: string;
}

const HierarchyListboxContext = createContext<HierarchyListboxState | null>(null);

const HierarchyListbox = forwardRef<HTMLDivElement, HTMLAttributes<HTMLElement>>(
  function HierarchyListbox(listboxProps, ref) {
    const state = useContext(HierarchyListboxContext);
    if (!state) return <div {...listboxProps} ref={ref} />;

    const {
      children: _children,
      className,
      ...rootProps
    } = listboxProps;
    const returnTo = state.navigationStack.length > 1
      ? state.navigationStack.at(-2)?.parentName ?? "Root"
      : "Root";

    return (
      <Box
        {...rootProps}
        ref={ref}
        className={`${className ?? ""} ${styles["hierarchical-autocomplete__listbox"]}`}
      >
        {state.navigationStack.length > 0 && (
          <Box className={styles["hierarchical-autocomplete__breadcrumbs"]}>
            <Breadcrumbs separator="›" maxItems={4}>
              {state.navigationStack.map((level, index) => (
                <Chip
                  key={`${level.parentId ?? "root"}-${index}`}
                  label={level.parentName}
                  size="small"
                  className={styles["hierarchical-autocomplete__breadcrumb-chip"]}
                />
              ))}
            </Breadcrumbs>
          </Box>
        )}

        {(state.navigationStack.length > 0 || state.currentParentId !== null) && (
          <ListItemButton
            onClick={state.navigationStack.length > 0 ? state.onBack : state.onGoToRoot}
            className={styles["hierarchical-autocomplete__back-button"]}
          >
            <ListItemIcon><ArrowBackIcon /></ListItemIcon>
            <ListItemText
              primary={state.navigationStack.length > 0 ? "Go Back" : "Back to Root"}
              secondary={`Return to ${returnTo}`}
            />
          </ListItemButton>
        )}

        {state.loading && (
          <Box className={styles["hierarchical-autocomplete__loading"]} aria-busy="true" role="status">
            <CircularProgress size={24} />
            <PolyFormText variant="secondary">Loading options…</PolyFormText>
          </Box>
        )}

        {!state.loading && state.options.length === 0 && (
          <Box className={styles["hierarchical-autocomplete__empty"]}>
            <PolyFormText variant="secondary">No options found</PolyFormText>
          </Box>
        )}

        {!state.loading && state.options.map((option) => {
          const selected = option.id === state.selectedId;
          return (
            <ListItem key={option.id} disablePadding>
              <ListItemButton
                onClick={() => option.isLeaf ? state.onSelect(option) : state.onDrillDown(option)}
                selected={selected}
                data-test-id={state.dataTestIdPrefix ? `${state.dataTestIdPrefix}-option-${option.id}` : undefined}
                className={styles["hierarchical-autocomplete__option"]}
              >
                <ListItemText primary={option.name} />
                <ListItemIcon className={styles["hierarchical-autocomplete__option-icon"]}>
                  {(() => {
    if (selected) {
        return <CheckCircleIcon color="primary"/>;
    }
    else {
        if (!option.isLeaf) {
            return <ArrowForwardIcon color="action"/>;
        }
        else {
            return null;
        }
    }
})()}
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          );
        })}
      </Box>
    );
  },
);

HierarchyListbox.displayName = "HierarchyListbox";

const HierarchicalAutocompleteInput = <T,>({
  className,
  value,
  onChange,
  fetchOptions,
  getOptionId,
  getOptionName,
  getOptionPath,
  isOptionLeaf,
  initialSelectedLabel = "",
  initialParentId = null,
  label = "Category",
  placeholder = "Click to browse",
  error = false,
  helperText,
  disabled = false,
  required = false,
  dataTestIdPrefix,
}: HierarchicalAutocompleteInputProps<T>): JSX.Element => {
  const [options, setOptions] = useState<HierarchyOptionView[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentParentId, setCurrentParentId] = useState<number | null>(null);
  const [navigationStack, setNavigationStack] = useState<NavigationLevel[]>([]);
  const [selectedLabel, setSelectedLabel] = useState(initialSelectedLabel);
  const [open, setOpen] = useState(false);
  const request = useLatestRequest();

  useEffect(() => {
    setSelectedLabel(initialSelectedLabel);
  }, [initialSelectedLabel]);

  const loadOptions = useCallback(async (parentId: number | null): Promise<void> => {
    const requestId = request.begin();
    setLoading(true);
    try {
      const result = await fetchOptions(parentId);
      if (!request.isLatest(requestId)) return;
      setOptions(result.map((option) => ({
        id: getOptionId(option),
        name: getOptionName(option),
        fullPath: getOptionPath(option),
        isLeaf: isOptionLeaf(option),
      })));
    } catch {
      if (request.isLatest(requestId)) setOptions([]);
    } finally {
      if (request.isLatest(requestId)) setLoading(false);
    }
  }, [fetchOptions, getOptionId, getOptionName, getOptionPath, isOptionLeaf, request]);

  useEffect(() => () => request.invalidate(), [request]);

  const handleOpen = useCallback((): void => {
    setOpen(true);
    if (options.length !== 0) return;
    if (initialParentId !== null) {
      setCurrentParentId(initialParentId);
      void loadOptions(initialParentId);
    } else if (navigationStack.length === 0) {
      void loadOptions(null);
    }
  }, [initialParentId, loadOptions, navigationStack.length, options.length]);

  const handleBack = useCallback((): void => {
    const previous = navigationStack.at(-1);
    if (!previous) return;
    setNavigationStack((stack) => stack.slice(0, -1));
    setCurrentParentId(previous.parentId);
    void loadOptions(previous.parentId);
  }, [loadOptions, navigationStack]);

  const handleGoToRoot = useCallback((): void => {
    setCurrentParentId(null);
    setNavigationStack([]);
    void loadOptions(null);
  }, [loadOptions]);

  const handleDrillDown = useCallback((option: HierarchyOptionView): void => {
    setNavigationStack((stack) => [...stack, { parentId: currentParentId, parentName: option.name }]);
    setCurrentParentId(option.id);
    void loadOptions(option.id);
  }, [currentParentId, loadOptions]);

  const handleSelect = useCallback((option: HierarchyOptionView): void => {
    onChange(option.id);
    setSelectedLabel(option.fullPath);
    setOpen(false);
  }, [onChange]);

  const listboxState = useMemo<HierarchyListboxState>(() => ({
    options,
    loading,
    selectedId: value,
    navigationStack,
    currentParentId,
    onBack: handleBack,
    onGoToRoot: handleGoToRoot,
    onSelect: handleSelect,
    onDrillDown: handleDrillDown,
    dataTestIdPrefix,
  }), [options, loading, value, navigationStack, currentParentId, handleBack, handleGoToRoot, handleSelect, handleDrillDown, dataTestIdPrefix]);

  const displayValue = selectedLabel || (value ? `Option ID: ${value}` : "");

  return (
    <HierarchyListboxContext.Provider value={listboxState}>
      <Autocomplete
        className={className}
        open={open}
        onOpen={handleOpen}
        onClose={() => setOpen(false)}
        options={["__hierarchy_options__"]}
        // Keep MUI Autocomplete controlled for the whole component lifetime.
        // The selected label may arrive asynchronously when an edit form loads.
        value={displayValue}
        inputValue={displayValue}
        disabled={disabled}
        fullWidth
        disableClearable
        getOptionLabel={() => displayValue}
        isOptionEqualToValue={() => true}
        filterOptions={(availableOptions) => availableOptions}
        ListboxComponent={HierarchyListbox}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            variant="outlined"
            margin="none"
            required={required}
            error={error}
            helperText={helperText}
            placeholder={placeholder}
            className={`${styles["outlined-input"]} ${className ?? ""}`.trim()}
            InputLabelProps={{ shrink: true }}
            InputProps={params.InputProps}
          />
        )}
      />
    </HierarchyListboxContext.Provider>
  );
};

export default HierarchicalAutocompleteInput;
