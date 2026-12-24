import type { CSSProperties } from "react";

export type LoaderSpeed = "fast" | "default" | "calm";

const SPEED_MAP: Record<LoaderSpeed, string> = {
  fast: "0.8s",
  default: "1.15s",
  calm: "1.6s",
};

interface StepfieldMarkPulseProps {
  /** Icon size in px (recommended: 56 workspace, 32 panel, 18 inline). */
  size?: number;
  /** Signal loop speed. Defaults to "default" (1.15s). */
  speed?: LoaderSpeed;
  className?: string;
}

/**
 * 02 / Console Page Loader mark — exact 3-step ascending signal along
 * M 0 61 H 33 V 50 H 67 V 39 H 100 (length 122, thicker stroke 16).
 * Reusable across full-screen session checks, workspace panels, onboarding,
 * and inline button spinners.
 */
export function StepfieldMarkPulse({
  size = 56,
  speed = "default",
  className = "",
}: StepfieldMarkPulseProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ "--console-speed": SPEED_MAP[speed] } as CSSProperties}
      className={className}
    >
      <path
        className="sf-console-track"
        d="M 0 61 H 33 V 50 H 67 V 39 H 100"
        stroke="currentColor"
        strokeWidth="16"
        fill="none"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <path
        className="sf-console-signal"
        d="M 0 61 H 33 V 50 H 67 V 39 H 100"
        stroke="currentColor"
        strokeWidth="16"
        fill="none"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export interface StepfieldLoaderProps {
  /** Short status line shown below the animated mark (e.g. "Loading workspace…"). */
  label?: string;
  /** Optional secondary hint line (e.g. during onboarding workspace setup). */
  description?: string;
  /** Render centered across the full viewport height (use for auth/session/onboarding gates). */
  fullScreen?: boolean;
  /** Mark dimension in px. Defaults to 56 for fullScreen, 32 inline. */
  size?: number;
  /** Signal loop speed. Defaults to "default" (1.15s). */
  speed?: LoaderSpeed;
  className?: string;
}

export function StepfieldLoader({
  label = "Loading workspace…",
  description,
  fullScreen = false,
  size,
  speed = "default",
  className = "",
}: StepfieldLoaderProps) {
  const resolvedSize = size ?? (fullScreen ? 56 : 32);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center bg-background text-foreground ${
        fullScreen ? "min-h-dvh w-full px-6" : "min-h-72 w-full px-6 py-12"
      } ${className}`}
    >
      <StepfieldMarkPulse
        size={resolvedSize}
        speed={speed}
        className="text-foreground"
      />
      {label ? (
        <p className="mt-4 text-sm font-medium tracking-[-0.01em] text-foreground/90">
          {label}
        </p>
      ) : null}
      {description ? (
        <p className="mt-1.5 max-w-xs text-center text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
