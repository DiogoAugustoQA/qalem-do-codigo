"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light" | "high-contrast";
export type FontScale = 1 | 1.125 | 1.25;

interface CognitiveState {
  theme: ThemeMode;
  fontScale: FontScale;
  focusMode: boolean;
  xrayMode: boolean;
  setTheme: (theme: ThemeMode) => void;
  setFontScale: (scale: FontScale) => void;
  toggleFocusMode: () => void;
  toggleXrayMode: () => void;
}

const CognitiveContext = createContext<CognitiveState | undefined>(undefined);

const STORAGE_KEY = "qalem_cognitive_prefs_v1";
const VALID_THEMES: readonly ThemeMode[] = ["dark", "light", "high-contrast"];
const VALID_FONT_SCALES: readonly FontScale[] = [1, 1.125, 1.25];

function isValidTheme(value: unknown): value is ThemeMode {
  return typeof value === "string" && (VALID_THEMES as readonly string[]).includes(value);
}

function isValidFontScale(value: unknown): value is FontScale {
  return typeof value === "number" && (VALID_FONT_SCALES as readonly number[]).includes(value);
}

export function CognitiveProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [fontScale, setFontScaleState] = useState<FontScale>(1);
  const [focusMode, setFocusMode] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const obj = parsed as Record<string, unknown>;
          if (isValidTheme(obj.theme)) setThemeState(obj.theme);
          if (isValidFontScale(obj.fontScale)) setFontScaleState(obj.fontScale);
          if (typeof obj.focusMode === "boolean") setFocusMode(obj.focusMode);
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.style.setProperty("--font-scale", String(fontScale));
    root.setAttribute("data-focus-mode", String(focusMode));
    root.setAttribute("data-xray", String(xrayMode));

    if (hydrated) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ theme, fontScale, focusMode })
        );
      } catch {
        // ignore
      }
    }
  }, [theme, fontScale, focusMode, xrayMode, hydrated]);

  const setTheme = (t: ThemeMode) => setThemeState(t);
  const setFontScale = (s: FontScale) => setFontScaleState(s);
  const toggleFocusMode = () => setFocusMode((v) => !v);
  const toggleXrayMode = () => setXrayMode((v) => !v);

  return (
    <CognitiveContext.Provider
      value={{
        theme,
        fontScale,
        focusMode,
        xrayMode,
        setTheme,
        setFontScale,
        toggleFocusMode,
        toggleXrayMode,
      }}
    >
      {children}
    </CognitiveContext.Provider>
  );
}

export function useCognitive() {
  const ctx = useContext(CognitiveContext);
  if (!ctx) {
    throw new Error("useCognitive must be used inside CognitiveProvider");
  }
  return ctx;
}
