import { forwardRef } from "react";

import IconButton, { type IconButtonProps } from "@mui/material/IconButton";

export type IconButtonComponentProps = IconButtonProps;

/** Shared MUI icon button with a stable Polyform export. */
const PolyFormIconButton = forwardRef<HTMLButtonElement, IconButtonComponentProps>(
  ({ className, ...props }, ref) => (
    <IconButton ref={ref} className={className} {...props} />
  ),
);

PolyFormIconButton.displayName = "IconButton";

export default PolyFormIconButton;
