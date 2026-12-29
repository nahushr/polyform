import { forwardRef } from "react";
import Radio, { type RadioProps } from "@mui/material/Radio";

/** Radio adapter with PolyForm's green default selected state. */
const AppRadio = forwardRef<HTMLButtonElement, RadioProps>(
  function AppRadio({ color = "success", ...props }, ref): JSX.Element {
    return <Radio {...props} ref={ref} color={color} />;
  },
);

AppRadio.displayName = "AppRadio";

export default AppRadio;
