import Typography, { type TypographyProps } from "@mui/material/Typography";

export interface SubheaderProps extends Omit<TypographyProps, "variant"> {
  label: React.ReactNode;
  variant?: "h5" | "h6" | "subtitle1" | "subtitle2";
}

const Subheader = ({
  label,
  variant = "h6",
  color = "textSecondary",
  ...props
}: SubheaderProps): JSX.Element => (
  <Typography component="h3" variant={variant} color={color} {...props}>
    {label}
  </Typography>
);

export default Subheader;
