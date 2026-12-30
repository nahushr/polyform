import type { CSSProperties } from "react";
import iconsData from "../../data/icons.json";

interface IconRecord {
  name: string;
  svg: string;
}

const ICONS = new Map((iconsData as IconRecord[]).map((icon) => [icon.name, icon.svg]));

export interface PolyFormIconProps {
  /** Icon name from PolyForm's local icons dataset. */
  name: string;
  size?: CSSProperties["width"];
  color?: CSSProperties["color"];
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/** Render an icon from PolyForm's bundled SVG dataset without an icon package. */
export function PolyFormIcon({
  name,
  size = 20,
  color,
  title,
  className,
  style,
}: Readonly<PolyFormIconProps>): JSX.Element | null {
  const svg = ICONS.get(name);
  if (!svg) return null;

  const sizedSvg = svg.replace(
    "<svg ",
    '<svg width="100%" height="100%" focusable="false" aria-hidden="true" ',
  );

  return (
    <span
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{
        display: "inline-flex",
        flex: "0 0 auto",
        width: size,
        height: size,
        ...(color ? { color } : {}),
        verticalAlign: "middle",
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: sizedSvg }}
    />
  );
}

export default PolyFormIcon;
