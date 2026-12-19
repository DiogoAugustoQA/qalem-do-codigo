"use client";

import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { Locale } from "@/i18n/config";

const TAGLINE: Record<Locale, string> = {
  pt: "Tecnologia • Pessoas • Propósito",
  en: "Technology • People • Purpose",
  es: "Tecnología • Personas • Propósito",
};

export function BrandLogo({ size = 36 }: { size?: number }) {
  const locale = useLocale();
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="#0F172A"
          stroke="var(--accent-emerald)"
          strokeWidth="2"
        />
        {/* Magnifying glass forming Q */}
        <circle
          cx="22"
          cy="21"
          r="11.5"
          stroke="var(--accent-emerald)"
          strokeWidth="3"
        />
        <line
          x1="30.5"
          y1="29.5"
          x2="38"
          y2="37"
          stroke="var(--accent-emerald)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Code brackets + human dot inside lens */}
        <path
          d="M17.5 18.5L14.5 21L17.5 23.5"
          stroke="#E2E8F0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 18.5L29.5 21L26.5 23.5"
          stroke="#E2E8F0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="18.5" r="2" fill="var(--accent-emerald)" />
        <path
          d="M19 24.5C19.5 22.8 20.6 22 22 22C23.4 22 24.5 22.8 25 24.5"
          stroke="var(--accent-emerald)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight">
          <span style={{ color: "var(--accent-emerald)" }}>QAlém</span>{" "}
          <span style={{ color: "var(--text-primary)" }}>do código</span>
        </span>
        <span
          className="text-[10px] font-mono uppercase tracking-widest mt-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          {TAGLINE[locale]}
        </span>
      </span>
    </span>
  );
}
