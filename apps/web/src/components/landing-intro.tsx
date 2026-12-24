"use client";

import { useEffect } from "react";

const INTRO_KEY = "sf_intro_seen";
const MIN_HOLD_MS = 1720;
const MAX_HOLD_MS = 2100;
const EXIT_MS = 650;

/**
 * 01 / Landing Page Preloader — exact 3-step staircase line animation
 * (path M 0 61 H 33 V 50 H 67 V 39 H 100, length 122, thicker stroke 16):
 *   Stage 1:  14% architectural guide fade-in (0.35s)
 *   Stage 2:  Crisp solid stroke draw (0.95s, delay 0.22s)
 *   Stage 2b: Luminous sheen sweep across completed mark (0.65s, delay 1.05s)
 *   Stage 3:  Smooth upward curtain fade revealing hero at 60fps
 *
 * Visibility is gated synchronously pre-paint via `<html data-intro="active">`
 * so repeat visits, crawlers, no-JS, and prefers-reduced-motion users open instantly.
 */
export function LandingIntro() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "active") return;

    let released = false;
    let minTimer = 0;
    let exitTimer = 0;
    const start = performance.now();

    const release = () => {
      if (released) return;
      released = true;

      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // Ignore private-mode storage restrictions.
      }

      if (root.dataset.intro === "active") {
        root.dataset.intro = "exiting";
      }

      exitTimer = window.setTimeout(() => {
        delete root.dataset.intro;
      }, EXIT_MS);
    };

    const maxTimer = window.setTimeout(release, MAX_HOLD_MS);

    const rafWait = () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });

    const fontsReady =
      typeof document.fonts?.ready?.then === "function"
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    void Promise.all([fontsReady, rafWait()]).then(() => {
      if (released) return;
      const elapsed = performance.now() - start;
      const wait = Math.max(0, MIN_HOLD_MS - elapsed);
      minTimer = window.setTimeout(release, wait);
    });

    return () => {
      released = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div id="sf-intro" aria-hidden="true">
      <div className="sf-intro-mark">
        <svg
          width="96"
          height="96"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="sf-landing-svg"
        >
          {/* Stage 1: 14% architectural guide */}
          <path
            className="sf-landing-guide"
            d="M 0 61 H 33 V 50 H 67 V 39 H 100"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          {/* Stage 2: Crisp solid draw */}
          <path
            className="sf-landing-stroke"
            d="M 0 61 H 33 V 50 H 67 V 39 H 100"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
          {/* Stage 2b: Luminous sheen sweep */}
          <path
            className="sf-landing-sheen"
            d="M 0 61 H 33 V 50 H 67 V 39 H 100"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    </div>
  );
}
