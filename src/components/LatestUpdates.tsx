"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Newspaper,
  Search,
  ShieldAlert,
  Calendar,
  RefreshCw,
  Smartphone,
  Download,
  AlertCircle,
} from "lucide-react";
import { NewsCategory, NewsItem } from "@/lib/techNews";
import { sanitizeNewsSearchInput } from "@/lib/inputSanitizer";
import { useLocale } from "@/context/LocaleContext";
import { LOCALE_META, Locale, localePath } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const ORIGINAL_LANG_NAMES: Record<Locale, Record<Locale, string>> = {
  pt: { pt: "Português", en: "Inglês", es: "Espanhol" },
  en: { pt: "Portuguese", en: "English", es: "Spanish" },
  es: { pt: "Portugués", en: "Inglés", es: "Español" },
};

const ORIGINAL_LANG_PREFIX: Record<Locale, string> = {
  pt: "Original",
  en: "Original",
  es: "Original",
};

const CATEGORY_COLORS: Record<NewsCategory, string> = {
  qa: "var(--accent-emerald)",
  ux: "var(--accent-cyan)",
  tech: "var(--accent-amber)",
};

export function LatestUpdates() {
  const locale = useLocale();
  const dict = getDict(locale);
  const t = dict.updates;

  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [liveSources, setLiveSources] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | "all">("all");
  const [rawQuery, setRawQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const loadNews = async (targetLocale: Locale = locale, force = false) => {
    setLoading(true);
    setHasError(false);
    try {
      const url = `/api/tech-news?lang=${targetLocale}${force ? "&refresh=1" : ""}`;
      const res = await fetch(url, { cache: force ? "no-store" : "default" });
      if (!res.ok) {
        setHasError(true);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setItems(data.items);
        setUpdatedAt(typeof data.updatedAt === "string" ? data.updatedAt : "");
        setLiveSources(typeof data.liveSources === "number" ? data.liveSources : 0);
      }
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews(locale, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const sanitized = useMemo(() => sanitizeNewsSearchInput(rawQuery), [rawQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { all: items.length, qa: 0, ux: 0, tech: 0 };
    for (const item of items) {
      counts[item.category] += 1;
    }
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    if (sanitized.blocked) return [];
    const q = sanitized.safeQuery.toLowerCase();
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.excerpt || "").toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [items, selectedCategory, sanitized]);

  const visibleItems = showAll ? filtered : filtered.slice(0, 6);

  const formatDate = (iso: string) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(LOCALE_META[locale].htmlLang, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  const formatTime = (iso: string) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(LOCALE_META[locale].htmlLang, {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  };

  const categoryTabs: { id: NewsCategory | "all"; label: string }[] = [
    { id: "all", label: t.filterAll },
    { id: "qa", label: t.filterQa },
    { id: "ux", label: t.filterUx },
    { id: "tech", label: t.filterTech },
  ];

  return (
    <section
      id="novidades"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
      aria-labelledby="updates-heading"
      data-qa-note="Fique por dentro: RSS oficial + busca protegida contra prompt injection"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div className="space-y-2 max-w-2xl">
          <p
            className="text-xs font-mono uppercase tracking-wider font-bold inline-flex items-center gap-1.5"
            style={{ color: "var(--accent-emerald)" }}
          >
            <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h2 id="updates-heading" className="text-2xl sm:text-3xl font-extrabold">
            {t.title}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          {updatedAt && (
            <span
              className="text-[11px] font-mono"
              style={{ color: "var(--text-muted)" }}
            >
              {t.updatedStatus(formatTime(updatedAt), liveSources)}
            </span>
          )}
          <button
            type="button"
            onClick={() => loadNews(locale, true)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-mono font-bold cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {t.refreshLabel}
          </button>
        </div>
      </div>

      {/* Mobile-only App Download Banner: QAlém News */}
      <div
        className="md:hidden mb-5 rounded-2xl p-4 flex items-center justify-between gap-3"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--accent-emerald) 12%, var(--bg-surface))",
          border:
            "1px solid color-mix(in oklch, var(--accent-emerald) 40%, transparent)",
        }}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div
            className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
            aria-hidden="true"
          >
            <Smartphone className="h-5 w-5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-sm font-extrabold leading-tight">
              {locale === "en"
                ? "QAlém News App"
                : locale === "es"
                ? "App QAlém News"
                : "App QAlém News"}
            </p>
            <p
              className="text-xs leading-snug"
              style={{ color: "var(--text-secondary)" }}
            >
              {locale === "en"
                ? "Only QA & Tech news + our articles, with easy-reading mode."
                : locale === "es"
                ? "Solo noticias de QA y Tech + nuestros artículos, con lectura facilitada."
                : "Só notícias de QA & Tech + artigos publicados, com leitura facilitada."}
            </p>
          </div>
        </div>
        <Link
          href={localePath(locale, "/news")}
          className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold shrink-0"
          style={{
            backgroundColor: "var(--accent-emerald)",
            color: "#042016",
          }}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          {locale === "en"
            ? "Get App"
            : locale === "es"
            ? "Instalar"
            : "Baixar app"}
        </Link>
      </div>

      {/* Search Bar + Quick Category Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between mb-5">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
            maxLength={120}
            autoComplete="off"
            spellCheck={false}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
            aria-invalid={sanitized.blocked}
            className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: `1px solid ${
                sanitized.blocked ? "var(--accent-coral)" : "var(--border-subtle)"
              }`,
              color: "var(--text-primary)",
            }}
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t.filterGroupAria}>
          {categoryTabs.map((tab) => {
            const active = selectedCategory === tab.id;
            const count = categoryCounts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setShowAll(false);
                }}
                aria-pressed={active}
                className="rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: active
                    ? "var(--accent-emerald)"
                    : "var(--bg-surface)",
                  color: active ? "#042016" : "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <span>{tab.label}</span>
                {items.length > 0 && (
                  <span
                    className="text-[10px] font-mono opacity-80"
                    aria-hidden="true"
                  >
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {!loading && !sanitized.blocked && !hasError
          ? t.resultsAnnounce(filtered.length)
          : ""}
      </p>

      {/* Prompt Injection / Unsafe Input Security Banner */}
      {sanitized.blocked && (
        <div
          role="alert"
          className="mb-5 rounded-2xl p-4 flex items-start gap-3 text-sm"
          style={{
            backgroundColor: "color-mix(in oklch, var(--accent-coral) 14%, transparent)",
            border: "1px solid color-mix(in oklch, var(--accent-coral) 45%, transparent)",
            color: "var(--text-primary)",
          }}
        >
          <ShieldAlert
            className="h-5 w-5 shrink-0 mt-0.5"
            style={{ color: "var(--accent-coral)" }}
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-extrabold text-xs font-mono uppercase" style={{ color: "var(--accent-coral)" }}>
              {t.securityBlockedTitle}
            </p>
            <p className="text-xs sm:text-sm" style={{ color: "var(--text-secondary)" }}>
              {sanitized.reason === "unsafe_markup"
                ? t.securityBlockedMarkup
                : t.securityBlockedPrompt}
            </p>
            <button
              type="button"
              onClick={() => setRawQuery("")}
              className="text-xs font-bold underline cursor-pointer pt-1"
              style={{ color: "var(--accent-emerald)" }}
            >
              {t.clearSearch}
            </button>
          </div>
        </div>
      )}

      {/* News Grid */}
      {loading && items.length === 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-2xl p-5 h-44 animate-pulse"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            />
          ))}
        </div>
      ) : hasError && items.length === 0 ? (
        <div
          role="alert"
          className="rounded-2xl p-8 text-center space-y-3"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <AlertCircle
            className="h-6 w-6 mx-auto"
            style={{ color: "var(--accent-coral)" }}
            aria-hidden="true"
          />
          <p className="font-bold text-sm">{t.errorState}</p>
          <button
            type="button"
            onClick={() => loadNews(locale, true)}
            className="rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
          >
            {t.retry}
          </button>
        </div>
      ) : !sanitized.blocked && visibleItems.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center space-y-2"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <p className="font-bold text-sm">{t.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setRawQuery("");
              setSelectedCategory("all");
            }}
            className="text-xs font-bold underline cursor-pointer"
            style={{ color: "var(--accent-emerald)" }}
          >
            {t.clearSearch}
          </button>
        </div>
      ) : (
        <>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const accent = CATEGORY_COLORS[item.category];
              const dateLabel = formatDate(item.publishedAt);
              const showOriginalWarning =
                item.originalLanguage !== locale && item.translated === false;
              return (
                <li
                  key={item.id}
                  className="rounded-2xl p-5 flex flex-col justify-between gap-4"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span
                        className="rounded-full px-2.5 py-0.5 font-bold"
                        style={{
                          backgroundColor: `color-mix(in oklch, ${accent} 16%, transparent)`,
                          color: accent,
                        }}
                      >
                        {item.source}
                      </span>
                      {dateLabel && (
                        <span
                          className="inline-flex items-center gap-1"
                          style={{ color: "var(--text-muted)" }}
                        >
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {dateLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold leading-snug">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {item.title}
                        <span className="sr-only"> {t.opensNewTab}</span>
                      </a>
                    </h3>

                    {item.summary && (
                      <p
                        className="text-xs sm:text-sm leading-relaxed line-clamp-3"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {item.summary}
                      </p>
                    )}
                  </div>

                  <div
                    className="pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="font-mono font-bold uppercase text-[11px]"
                        style={{ color: accent }}
                      >
                        {item.category === "qa"
                          ? t.filterQa
                          : item.category === "ux"
                          ? t.filterUx
                          : t.filterTech}
                      </span>
                      <span
                        className="rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {ORIGINAL_LANG_PREFIX[locale]}:{" "}
                        {ORIGINAL_LANG_NAMES[locale][item.originalLanguage ?? "en"]}
                      </span>
                      {showOriginalWarning && (
                        <span
                          className="rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold"
                          style={{
                            backgroundColor:
                              "color-mix(in oklch, var(--accent-amber) 14%, transparent)",
                            color: "var(--accent-amber)",
                          }}
                        >
                          {t.originalOnlyBadge}
                        </span>
                      )}
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold hover:underline"
                      style={{ color: "var(--accent-emerald)" }}
                    >
                      {t.openLink}
                      <span className="sr-only"> {t.opensNewTab}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>

          {filtered.length > 6 && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--accent-emerald)",
                }}
              >
                {showAll
                  ? t.showLess
                  : t.showMore(filtered.length - 6)}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
