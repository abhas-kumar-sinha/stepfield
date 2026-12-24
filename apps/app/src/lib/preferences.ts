import { useEffect, useState } from "react";

export type ThemeMode = "dark" | "light" | "system";

const THEME_KEY = "sf-theme";
const MOTION_KEY = "sf-reduce-motion";

export function resolveTheme(mode: ThemeMode): "dark" | "light" {
  if (mode === "light") return "light";
  if (mode === "dark") return "dark";
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function applyTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const resolved = resolveTheme(mode);
  document.documentElement.dataset.theme = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", resolved === "light" ? "#f3f3f1" : "#0a0a09");
}

export function applyReduceMotion(enabled: boolean) {
  if (typeof document === "undefined") return;
  if (enabled) document.documentElement.dataset.reduceMotion = "true";
  else delete document.documentElement.dataset.reduceMotion;
}

export function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const raw = window.localStorage.getItem(THEME_KEY);
  if (raw === "light" || raw === "dark" || raw === "system") return raw;
  return "dark";
}

export function useThemePreference(): [ThemeMode, (next: ThemeMode) => void] {
  const [mode, setMode] = useState<ThemeMode>("dark");

  useEffect(() => {
    const initial = readStoredTheme();
    setMode(initial);
    applyTheme(initial);
  }, []);

  useEffect(() => {
    if (mode !== "system" || typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () => applyTheme("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const update = (next: ThemeMode) => {
    setMode(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_KEY, next);
    }
    applyTheme(next);
  };

  return [mode, update];
}

export function useReduceMotionPreference(): [boolean, (next: boolean) => void] {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const initial = window.localStorage.getItem(MOTION_KEY) === "true";
    setEnabled(initial);
    applyReduceMotion(initial);
  }, []);

  const update = (next: boolean) => {
    setEnabled(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(MOTION_KEY, next ? "true" : "false");
    }
    applyReduceMotion(next);
  };

  return [enabled, update];
}
