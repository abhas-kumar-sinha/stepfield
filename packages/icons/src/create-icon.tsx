import { forwardRef, type SVGProps } from "react";

export type StepfieldIconWeight = "Outline" | "Filled";

export interface StepfieldIconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  color?: string;
  weight?: StepfieldIconWeight;
  strokeWidth?: number | string;
}

/**
 * Matches `reicon-react` component API (`size`, `weight: "Outline" | "Filled"`,
 * `strokeWidth`, `color`, `forwardRef`) on a 24x24 rounded optical grid so custom
 * Stepfield icons sit seamlessly beside Reicon glyphs.
 */
export function createStepfieldIcon(
  displayName: string,
  paths: {
    Outline: (strokeWidth: number | string) => React.ReactNode;
    Filled: () => React.ReactNode;
  },
) {
  const Icon = forwardRef<SVGSVGElement, StepfieldIconProps>(
    (
      {
        size = 24,
        color,
        weight = "Outline",
        strokeWidth = 1.5,
        className,
        style,
        ...rest
      },
      ref,
    ) => (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className ? `reicon sf-icon ${className}` : "reicon sf-icon"}
        style={color != null ? { color, ...style } : style}
        {...rest}
      >
        {weight === "Filled" ? paths.Filled() : paths.Outline(strokeWidth)}
      </svg>
    ),
  );
  Icon.displayName = displayName;
  return Icon;
}
