"use client";

import React from "react";

export type MascotMood = "happy" | "celebrate" | "oops" | "thinking";

export function MascoteLupaBot({
  mood = "happy",
  speech,
}: {
  mood?: MascotMood;
  speech?: string;
}) {
  const bounceClass =
    mood === "celebrate"
      ? "animate-bounce"
      : mood === "oops"
      ? "animate-wiggle"
      : "animate-float-slow";

  return (
    <div className="flex items-center gap-3">
      <div className={`shrink-0 ${bounceClass}`} aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          {/* Cabo da lupa */}
          <line
            x1="44"
            y1="44"
            x2="58"
            y2="58"
            stroke="var(--accent-emerald)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Aro da lupa (corpo do Lupa-Bot) */}
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="#0F172A"
            stroke={
              mood === "celebrate"
                ? "var(--accent-amber)"
                : mood === "oops"
                ? "var(--accent-coral)"
                : "var(--accent-emerald)"
            }
            strokeWidth="4.5"
          />
          {/* Anteninha fofa */}
          <line x1="28" y1="6" x2="28" y2="1" stroke="var(--accent-cyan)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="28" cy="2" r="2.5" fill="var(--accent-amber)" />

          {/* Olhos */}
          {mood === "celebrate" ? (
            <>
              <path d="M18 25L21 22L24 25" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M32 25L35 22L38 25" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : mood === "oops" ? (
            <>
              <circle cx="21" cy="24" r="3.5" fill="#FB7185" />
              <circle cx="35" cy="24" r="3.5" fill="#FB7185" />
            </>
          ) : (
            <>
              <circle cx="21" cy="24" r="3.2" fill="#38BDF8" />
              <circle cx="22" cy="23" r="1.1" fill="#FFFFFF" />
              <circle cx="35" cy="24" r="3.2" fill="#38BDF8" />
              <circle cx="36" cy="23" r="1.1" fill="#FFFFFF" />
            </>
          )}

          {/* Boca */}
          {mood === "celebrate" ? (
            <path d="M20 33C22 39 34 39 36 33Z" fill="#FBBF24" />
          ) : mood === "oops" ? (
            <circle cx="28" cy="35" r="3.5" stroke="#FB7185" strokeWidth="2.5" />
          ) : mood === "thinking" ? (
            <line x1="23" y1="35" x2="33" y2="34" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <path d="M21 33C23.5 37 32.5 37 35 33" stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
          )}
        </svg>
      </div>

      {speech && (
        <div
          role="status"
          aria-live="polite"
          className="relative rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-bold leading-snug"
          style={{
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
            color: "var(--text-primary)",
          }}
        >
          {speech}
        </div>
      )}
    </div>
  );
}
