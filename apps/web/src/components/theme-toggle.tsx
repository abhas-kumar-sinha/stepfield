"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const listeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("stepfield-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in private contexts
    }
    listeners.forEach((fn) => fn());
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        aria-pressed={dark}
        className="flex size-11 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-[0_8px_24px_-12px_rgb(12_12_13/0.25)] transition-[background-color,transform] duration-200 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 dark:shadow-none"
      >
        {dark ? (
          <Sun className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Moon className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
