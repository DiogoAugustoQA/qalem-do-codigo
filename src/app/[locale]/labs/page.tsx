import React from "react";
import { FlaskConical } from "lucide-react";
import { NasaTlxLab } from "@/components/labs/NasaTlxLab";
import { BelezaEnganaLab } from "@/components/labs/BelezaEnganaLab";
import { EmpathySimulatorLab } from "@/components/labs/EmpathySimulatorLab";
import { DEFAULT_LOCALE, Locale, isLocale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export default async function LabsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDict(locale);
  const t = dict.labs;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
      <div className="space-y-3">
        <div
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
          style={{
            backgroundColor: "color-mix(in oklch, var(--accent-cyan) 15%, transparent)",
            color: "var(--accent-cyan)",
          }}
        >
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          {t.badge}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">{t.title}</h1>
        <p className="text-base max-w-xl" style={{ color: "var(--text-secondary)" }}>
          {t.subtitle}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href="#nasa-tlx"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-cyan)",
            }}
          >
            {t.nav1}
          </a>
          <a
            href="#beleza-engana"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-amber)",
            }}
          >
            {t.nav2}
          </a>
          <a
            href="#simulador-empatia"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-emerald)",
            }}
          >
            {t.nav3}
          </a>
        </div>
      </div>

      <NasaTlxLab />
      <BelezaEnganaLab />
      <EmpathySimulatorLab />
    </div>
  );
}
