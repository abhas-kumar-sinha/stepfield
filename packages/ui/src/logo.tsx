import type { SVGProps } from "react";

export interface StepfieldMarkProps
  extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  size?: number;
  title?: string;
}

/**
 * Pure monochrome Stepfield negative-space staircase square mark.
 * Renders crisp solid white (#F5F2EC / currentColor) on dark surfaces with a
 * 3-step ascending negative-space cut, matching the official Stepfield identity sheet.
 */
export function StepfieldMark({
  size = 24,
  title,
  className,
  ...props
}: StepfieldMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M0 0H36V12H22V16H10V20H0V0Z" fill="currentColor" />
      <path d="M36 36H0V24H14V20H26V16H36V36Z" fill="currentColor" />
    </svg>
  );
}

export interface StepfieldLogoProps {
  markSize?: number;
  showWordmark?: boolean;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}

/**
 * Pure white horizontal Stepfield lockup matching docs/mockups.
 */
export function StepfieldLogo({
  markSize = 24,
  showWordmark = true,
  className,
  markClassName,
  wordmarkClassName,
}: StepfieldLogoProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${Math.max(8, Math.round(markSize * 0.4))}px`,
        lineHeight: 1,
      }}
    >
      <StepfieldMark size={markSize} className={markClassName} />
      {showWordmark ? (
        <span
          className={wordmarkClassName}
          style={{
            fontFamily: "var(--font-display, inherit)",
            fontSize: `${Math.round(markSize * 0.92)}px`,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          Stepfield
        </span>
      ) : null}
    </span>
  );
}
