"use client";

import React, { useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  ExternalLink,
  CheckSquare,
  Square,
  Copy,
  Check,
  FlaskConical,
  Quote,
  BookOpen,
} from "lucide-react";
import { PillarId } from "@/data/editions";
import {
  getEditions,
  getPillarInfoForLocale,
  getPillars,
} from "@/data/editionsI18n";
import { useLocale } from "@/context/LocaleContext";
import { localePath } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

function EdicoesContent() {
  const locale = useLocale();
  const dict = getDict(locale);
  const t = dict.editions;

  const editions = getEditions(locale);
  const pillars = getPillars(locale);

  const searchParams = useSearchParams();
  const initialPillar = (searchParams.get("pilar") as PillarId | null) ?? "all";

  const [selectedPillar, setSelectedPillar] = useState<PillarId | "all">(
    pillars.some((p) => p.id === initialPillar) ? initialPillar : "all"
  );
  const [query, setQuery] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return editions.filter((ed) => {
      const matchesPillar =
        selectedPillar === "all" || ed.pillar === selectedPillar;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ed.title.toLowerCase().includes(q) ||
        ed.summary.toLowerCase().includes(q) ||
        ed.quote.toLowerCase().includes(q);
      return matchesPillar && matchesQuery;
    });
  }, [editions, selectedPillar, query]);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyPlaybook = async (slug: string, title: string, items: string[]) => {
    const md = `## Playbook QA — ${title}\n\n${items
      .map((item, idx) => `- [${checkedItems[`${slug}-${idx}`] ? "x" : " "}] ${item}`)
      .join("\n")}\n\n_${t.playbookSource}_`;
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
      <div className="space-y-3" data-qa-note="Busca instantanea + Filtros por pilar">
        <p className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-emerald)" }}>
          {t.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          {t.title}
        </h1>
        <p className="text-base max-w-xl" style={{ color: "var(--text-secondary)" }}>
          {t.subtitle(editions.length)}
        </p>
      </div>

      {/* Search + Pillar Filters */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value.slice(0, 120))}
            maxLength={120}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
            className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t.filterAria}>
          <button
            type="button"
            onClick={() => setSelectedPillar("all")}
            className="rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors"
            style={{
              backgroundColor:
                selectedPillar === "all"
                  ? "var(--accent-emerald)"
                  : "var(--bg-surface)",
              color:
                selectedPillar === "all" ? "#042016" : "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {t.filterAll(editions.length)}
          </button>
          {pillars.map((p) => {
            const active = selectedPillar === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPillar(p.id)}
                className="rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? p.accent : "var(--bg-surface)",
                  color: active ? "#041620" : "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {p.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editions List */}
      <div className="space-y-6">
        {filtered.length === 0 ? (
          <div
            className="rounded-2xl p-10 text-center space-y-2"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <BookOpen className="h-8 w-8 mx-auto" style={{ color: "var(--text-muted)" }} />
            <p className="font-bold">{t.emptyTitle}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedPillar("all");
              }}
              className="text-xs font-bold underline cursor-pointer"
              style={{ color: "var(--accent-emerald)" }}
            >
              {t.clearFilters}
            </button>
          </div>
        ) : (
          filtered.map((ed) => {
            const pillar = getPillarInfoForLocale(ed.pillar, locale);
            return (
              <article
                key={ed.slug}
                className="rounded-2xl p-6 sm:p-7 space-y-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span
                    className="rounded-full px-3 py-1 font-bold"
                    style={{
                      color: pillar.accent,
                      backgroundColor: "var(--bg-primary)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    {pillar.label}
                  </span>
                  <span style={{ color: "var(--text-muted)" }}>
                    {ed.date} • {ed.readTime} • {ed.reactions} {t.reactionsSuffix}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                    <Link
                      href={localePath(locale, `/edicoes/${ed.slug}`)}
                      className="hover:underline"
                    >
                      {ed.title}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {ed.summary}
                  </p>
                </div>

                <blockquote
                  className="flex items-start gap-2.5 rounded-xl p-4 text-sm italic border-l-4"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: pillar.accent,
                    color: "var(--text-secondary)",
                  }}
                >
                  <Quote className="h-4 w-4 shrink-0 mt-0.5" style={{ color: pillar.accent }} aria-hidden="true" />
                  <span>&ldquo;{ed.quote}&rdquo;</span>
                </blockquote>

                {/* Interactive Playbook */}
                <div
                  className="rounded-xl p-4 sm:p-5 space-y-3"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-emerald)" }}>
                      {t.checklistTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={() => copyPlaybook(ed.slug, ed.title, ed.playbook)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-mono font-bold cursor-pointer"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {copiedSlug === ed.slug ? (
                        <>
                          <Check className="h-3.5 w-3.5" style={{ color: "var(--accent-emerald)" }} />
                          {t.copiedMd}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t.copyMd}
                        </>
                      )}
                    </button>
                  </div>

                  <ul className="space-y-2">
                    {ed.playbook.map((step, idx) => {
                      const key = `${ed.slug}-${idx}`;
                      const checked = !!checkedItems[key];
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => toggleCheck(key)}
                            className="flex items-start gap-2.5 text-left text-sm cursor-pointer w-full group"
                            style={{
                              color: checked
                                ? "var(--text-muted)"
                                : "var(--text-primary)",
                              textDecoration: checked ? "line-through" : "none",
                            }}
                          >
                            {checked ? (
                              <CheckSquare
                                className="h-4 w-4 shrink-0 mt-0.5"
                                style={{ color: "var(--accent-emerald)" }}
                              />
                            ) : (
                              <Square
                                className="h-4 w-4 shrink-0 mt-0.5"
                                style={{ color: "var(--text-muted)" }}
                              />
                            )}
                            <span>{step}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Footer links */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
                    <span>{t.referencesLabel}</span>
                    {ed.references.map((ref) => (
                      <span
                        key={ref}
                        className="rounded px-2 py-0.5"
                        style={{ backgroundColor: "var(--bg-primary)" }}
                      >
                        {ref}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {ed.relatedLab && (
                      <Link
                        href={localePath(locale, ed.relatedLab.href)}
                        className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                        style={{
                          backgroundColor: "color-mix(in oklch, var(--accent-cyan) 16%, transparent)",
                          color: "var(--accent-cyan)",
                        }}
                      >
                        <FlaskConical className="h-3.5 w-3.5" />
                        {ed.relatedLab.label}
                      </Link>
                    )}
                    <Link
                      href={localePath(locale, `/edicoes/${ed.slug}`)}
                      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--accent-emerald)",
                        color: "#042016",
                      }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {t.readFull}
                    </Link>
                    <a
                      href={ed.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-primary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {t.readLinkedIn}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function EdicoesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-12 text-sm">Loading...</div>}>
      <EdicoesContent />
    </Suspense>
  );
}
