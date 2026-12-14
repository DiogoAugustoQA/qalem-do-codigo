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
        const parsed = JSON.parse(saved);
        if (parsed.theme) setThemeState(parsed.theme);
        if (parsed.fontScale) setFontScaleState(parsed.fontScale);
        if (typeof parsed.focusMode === "boolean") setFocusMode(parsed.focusMode);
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
