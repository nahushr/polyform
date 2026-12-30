import { useId, useRef } from "react";

import {
  AppBox,
  AppFormHelperText,
  PolyFormText,
} from "../material-ui-component-wrappers";
import { Delete as DeleteIcon } from "../material-ui-component-wrappers/icons";
import PolyFormButton from "../buttons/PolyFormButton";
import PolyFormIconButton from "../buttons/IconButton";

import TextFieldInput from "./TextFieldInput";
import styles from "./KeyValueInput.module.scss";

export interface KeyValueEntry {
  key: string;
  value: string;
}

export interface KeyValueInputProps {
  className?: string;
  label?: string;
  value: KeyValueEntry[] | undefined;
  onChange: (value: KeyValueEntry[]) => void;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
  addButtonLabel?: string;
}

const KeyValueInput = ({
  className,
  label,
  value = [],
  onChange,
  disabled = false,
  required = false,
  error = false,
  helperText,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  addButtonLabel = "Add pair",
}: KeyValueInputProps): JSX.Element => {
  const idPrefix = useId();
  const nextId = useRef(0);
  const rowIds = useRef<string[]>([]);
  while (rowIds.current.length < value.length) {
    rowIds.current.push(`${idPrefix}-row-${nextId.current++}`);
  }
  if (rowIds.current.length > value.length) rowIds.current.length = value.length;

  const updateEntry = (
    index: number,
    property: keyof KeyValueEntry,
    nextValue: string,
  ): void => {
    onChange(
      value.map((entry, entryIndex) =>
        entryIndex === index ? { ...entry, [property]: nextValue } : entry,
      ),
    );
  };

  const removeEntry = (index: number): void => {
    rowIds.current.splice(index, 1);
    onChange(value.filter((_entry, entryIndex) => entryIndex !== index));
  };

  const addEntry = (): void => {
    rowIds.current.push(`${idPrefix}-row-${nextId.current++}`);
    onChange([...value, { key: "", value: "" }]);
  };

  return (
    <AppBox className={`${styles.root} ${className ?? ""}`.trim()}>
      {label && (
        <PolyFormText component="div" variant="fieldLabel" className={styles.label} required={required}>
          {label}
        </PolyFormText>
      )}
      <AppBox role="table" aria-label={label || "Key-value pairs"} className={styles.table}>
        <AppBox role="row" className={styles.header}>
          <PolyFormText role="columnheader" component="div" variant="fieldLabel">
            Key
          </PolyFormText>
          <PolyFormText role="columnheader" component="div" variant="fieldLabel">
            Value
          </PolyFormText>
          <AppBox role="columnheader" aria-label="Actions" />
        </AppBox>
        {value.map((entry, index) => (
          <AppBox role="row" key={rowIds.current[index]} className={styles.row}>
            <TextFieldInput
              fullWidth
              value={entry.key}
              placeholder={keyPlaceholder}
              disabled={disabled}
              error={error}
              inputProps={{ "aria-label": `Key ${index + 1}` }}
              onChange={(event) => updateEntry(index, "key", event.target.value)}
            />
            <TextFieldInput
              fullWidth
              value={entry.value}
              placeholder={valuePlaceholder}
              disabled={disabled}
              error={error}
              inputProps={{ "aria-label": `Value ${index + 1}` }}
              onChange={(event) => updateEntry(index, "value", event.target.value)}
            />
            <PolyFormIconButton
              aria-label={`Remove pair ${index + 1}`}
              disabled={disabled}
              color="error"
              onClick={() => removeEntry(index)}
            >
              <DeleteIcon fontSize="small" />
            </PolyFormIconButton>
          </AppBox>
        ))}
      </AppBox>
      <PolyFormButton
        type="button"
        variant="outlined"
        size="small"
        disabled={disabled}
        onClick={addEntry}
      >
        {addButtonLabel}
      </PolyFormButton>
      {helperText && (
        <AppFormHelperText error={error}>{helperText}</AppFormHelperText>
      )}
    </AppBox>
  );
};

export default KeyValueInput;
