import { forwardRef, useState } from "react";
import SelectInput, { type SelectInputProps } from "./SelectInput";

export type CompactSelectInputProps = SelectInputProps;

/** Compact select that keeps its popup aligned to the trigger width. */
const CompactSelectInput = forwardRef<HTMLDivElement, CompactSelectInputProps>(
  function CompactSelectInput(props, ref): JSX.Element {
    const [menuWidth, setMenuWidth] = useState<number | undefined>(undefined);
    const existingSelectProps = props.SelectProps;
    const existingMenuProps = existingSelectProps?.MenuProps;
    const existingPaperSlotProps = existingMenuProps?.slotProps?.paper;
    const resolvedPaperSlotProps = typeof existingPaperSlotProps === "function"
      ? existingPaperSlotProps({})
      : existingPaperSlotProps;

    return (
      <SelectInput
        ref={ref}
        size="small"
        variant="outlined"
        {...props}
        SelectProps={{
          ...existingSelectProps,
          onOpen: (event) => {
            const target = event.currentTarget as HTMLElement | null;
            const rect = target?.getBoundingClientRect();
            if (rect && rect.width > 0) setMenuWidth(Math.round(rect.width));
            existingSelectProps?.onOpen?.(event);
          },
          MenuProps: {
            anchorOrigin: { vertical: "bottom", horizontal: "left" },
            transformOrigin: { vertical: "top", horizontal: "left" },
            ...existingMenuProps,
            slotProps: {
              ...existingMenuProps?.slotProps,
              paper: {
                ...resolvedPaperSlotProps,
                style: {
                ...(menuWidth
                  ? {
                      width: menuWidth,
                      minWidth: menuWidth,
                      maxWidth: menuWidth,
                    }
                  : {}),
                  ...resolvedPaperSlotProps?.style,
                },
              },
            },
          },
        }}
      />
    );
  },
);

CompactSelectInput.displayName = "CompactSelectInput";

export default CompactSelectInput;
