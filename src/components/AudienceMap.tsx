"use client";

import React, { useState } from "react";
import { Globe2, ShieldCheck, Users } from "lucide-react";
import { AUDIENCE_DATA, pickText } from "@/data/audience";
import { useLocale } from "@/context/LocaleContext";
import { getDict } from "@/i18n/dictionaries";

export function AudienceMap() {
  const locale = useLocale();
  const dict = getDict(locale);
  const t = dict.audience;

  const [selectedId, setSelectedId] = useState<string>("br");

  const selectedCountry =
    AUDIENCE_DATA.countries.find((c) => c.id === selectedId) ??
    AUDIENCE_DATA.countries[0];

  return (
    <section
      id="leitores"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
      aria-labelledby="audience-heading"
      data-qa-note="Mapa de Leitores: SVG leve + dados agregados sem rastreamento"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div className="space-y-2 max-w-2xl">
          <p
            className="text-xs font-mono uppercase tracking-wider font-bold inline-flex items-center gap-1.5"
            style={{ color: "var(--accent-cyan)" }}
          >
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h2 id="audience-heading" className="text-2xl sm:text-3xl font-extrabold">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span
            className="rounded-full px-3 py-1.5 font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {t.sourceLabel}
          </span>
          <span
            className="rounded-full px-3 py-1.5 font-bold"
            style={{
              backgroundColor: "color-mix(in oklch, var(--accent-emerald) 14%, transparent)",
              color: "var(--accent-emerald)",
            }}
          >
            {t.updatedLabel}: {pickText(AUDIENCE_DATA.lastUpdated, locale)}
          </span>
        </div>
      </div>

      {/* Top KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 mb-6">
        <div
          className="rounded-2xl p-4 flex items-center gap-3.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div
            className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "color-mix(in oklch, var(--accent-emerald) 15%, transparent)",
              color: "var(--accent-emerald)",
            }}
          >
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-extrabold leading-none">
              {AUDIENCE_DATA.totalSubscribers}
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              {t.subscribersLabel}
            </p>
          </div>
        </div>

        <div
          className="rounded-2xl p-4 flex items-center gap-3.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div
            className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "color-mix(in oklch, var(--accent-cyan) 15%, transparent)",
              color: "var(--accent-cyan)",
            }}
          >
            <Globe2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-2xl font-extrabold leading-none">
              {AUDIENCE_DATA.countriesCount}+
            </p>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              {t.countriesLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map + Breakdown */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Stylized World SVG Map */}
        <div
          className="lg:col-span-7 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              {t.mapHint}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {AUDIENCE_DATA.countries.map((c) => {
                const active = c.id === selectedCountry.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    aria-pressed={active}
                    className="rounded-lg px-2.5 py-1 text-xs font-mono font-bold cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--accent-emerald)"
                        : "var(--bg-primary)",
                      color: active ? "#042016" : "var(--text-secondary)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    {c.flag} {c.share}%
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stylized Accessible World Map */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg-primary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <svg
              viewBox="0 0 800 380"
              role="img"
              aria-label={t.title}
              className="w-full h-auto block"
            >
              {/* Subtle Latitude / Longitude Grid */}
              <g stroke="var(--border-subtle)" strokeWidth="0.7" opacity="0.45">
                <line x1="0" y1="95" x2="800" y2="95" />
                <line x1="0" y1="190" x2="800" y2="190" />
                <line x1="0" y1="285" x2="800" y2="285" />
                <line x1="200" y1="0" x2="200" y2="380" />
                <line x1="400" y1="0" x2="400" y2="380" />
                <line x1="600" y1="0" x2="600" y2="380" />
              </g>

              {/* Simplified Continents Silhouettes */}
              <g
                fill="var(--bg-elevated)"
                stroke="var(--border-subtle)"
                strokeWidth="1.2"
              >
                {/* North America */}
                <path d="M82,78 L168,66 L225,95 L235,132 L198,162 L176,188 L152,182 L134,152 L98,136 Z" />
                {/* South America */}
                <path d="M214,200 L268,204 L308,242 L292,296 L252,348 L228,342 L222,292 L202,248 Z" />
                {/* Europe */}
                <path d="M378,76 L456,66 L488,92 L472,138 L428,144 L384,148 L374,116 Z" />
                {/* Africa */}
                <path d="M384,162 L464,160 L506,204 L488,284 L446,326 L414,296 L396,238 L374,198 Z" />
                {/* Asia */}
                <path d="M484,72 L646,68 L708,118 L684,178 L616,204 L554,192 L506,158 L482,118 Z" />
                {/* Oceania */}
                <path d="M624,254 L708,256 L724,302 L682,324 L628,308 Z" />
              </g>

              {/* Connection Arcs from Brazil Hub */}
              <g
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="1.3"
                strokeDasharray="4 4"
                opacity="0.45"
              >
                {AUDIENCE_DATA.countries
                  .filter((c) => c.id !== "br")
                  .map((c) => {
                    const br = AUDIENCE_DATA.countries[0];
                    const midX = (br.x + c.x) / 2;
                    const midY = Math.min(br.y, c.y) - 34;
                    return (
                      <path
                        key={`arc-${c.id}`}
                        d={`M ${br.x} ${br.y} Q ${midX} ${midY} ${c.x} ${c.y}`}
                      />
                    );
                  })}
              </g>

              {/* Interactive Reader Hubs */}
              {AUDIENCE_DATA.countries.map((c) => {
                const active = c.id === selectedCountry.id;
                const radius = Math.max(7, Math.min(18, 6 + Math.sqrt(c.share) * 1.3));
                return (
                  <g
                    key={c.id}
                    transform={`translate(${c.x}, ${c.y})`}
                    onClick={() => setSelectedId(c.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      r={active ? radius + 9 : radius + 4}
                      fill={c.accent}
                      opacity={active ? 0.28 : 0.14}
                    />
                    <circle
                      r={radius}
                      fill={c.accent}
                      stroke="var(--bg-primary)"
                      strokeWidth={active ? 2.5 : 1.5}
                    />
                    <text
                      y={radius + 14}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--text-primary)"
                      fontFamily="monospace"
                    >
                      {c.id.toUpperCase()} {c.share}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Country Detail Card */}
          <div
            className="rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{
              backgroundColor: "var(--bg-elevated)",
              border: "1px solid var(--border-subtle)",
            }}
            aria-live="polite"
          >
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase font-bold" style={{ color: selectedCountry.accent }}>
                {t.selectedDetails}
              </p>
              <p className="text-base font-extrabold">
                {selectedCountry.flag} {pickText(selectedCountry.name, locale)} — {selectedCountry.share}% {t.shareOfReaders}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                <strong>{t.highlightsLabel}:</strong> {pickText(selectedCountry.highlights, locale)}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Country Bars + Reader Roles */}
        <div
          className="lg:col-span-5 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-6"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold">{t.topCountriesTitle}</h3>

            <ul className="space-y-3">
              {AUDIENCE_DATA.countries.map((c) => {
                const active = c.id === selectedCountry.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(c.id)}
                      className="w-full text-left space-y-1.5 rounded-xl p-2 -mx-2 cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? "var(--bg-elevated)" : "transparent",
                      }}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>
                          {c.flag} {pickText(c.name, locale)}
                        </span>
                        <span className="font-mono font-bold" style={{ color: c.accent }}>
                          {c.share}%
                        </span>
                      </div>
                      <div
                        className="h-2 rounded-full overflow-hidden"
                        style={{ backgroundColor: "var(--bg-primary)" }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.max(4, c.share)}%`,
                            backgroundColor: c.accent,
                          }}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Reader Roles */}
          <div
            className="pt-4 border-t space-y-3"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <h3 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>
              {t.rolesTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {AUDIENCE_DATA.roles.map((role) => (
                <span
                  key={role.id}
                  className="rounded-xl px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {pickText(role.label, locale)}{" "}
                  <strong style={{ color: "var(--accent-emerald)" }}>
                    {role.share}%
                  </strong>
                </span>
              ))}
            </div>
            <p
              className="text-[11px] flex items-center gap-1.5"
              style={{ color: "var(--text-muted)" }}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent-emerald)" }} aria-hidden="true" />
              {t.privacyNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
