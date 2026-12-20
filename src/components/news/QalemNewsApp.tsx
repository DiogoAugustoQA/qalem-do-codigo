"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Newspaper,
  BookOpen,
  SlidersHorizontal,
  Search,
  ExternalLink,
  ArrowLeft,
  Download,
  RefreshCw,
  ShieldAlert,
  Sun,
  Moon,
  Monitor,
  Contrast,
  Globe,
  Calendar,
  Clock,
  Check,
  Sparkles,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from "lucide-react";
import { NewsCategory, NewsItem } from "@/lib/techNews";
import { sanitizeNewsSearchInput } from "@/lib/inputSanitizer";
import { getEditions, getPillarInfoForLocale } from "@/data/editionsI18n";
import { getArticleBackup } from "@/data/articleBackups";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { useCognitive, FontScale } from "@/context/CognitiveContext";
import { useLocale } from "@/context/LocaleContext";
import { LOCALES, LOCALE_META, Locale, localePath } from "@/i18n/config";

type AppTab = "news" | "articles" | "comfort";
type NewsThemePref = "system" | "light" | "dark" | "high-contrast";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const NEWS_PREFS_KEY = "qalem_news_app_prefs_v1";
const VALID_NEWS_THEMES: readonly NewsThemePref[] = [
  "system",
  "light",
  "dark",
  "high-contrast",
];

function isValidNewsThemePref(value: unknown): value is NewsThemePref {
  return (
    typeof value === "string" &&
    (VALID_NEWS_THEMES as readonly string[]).includes(value)
  );
}

function readStoredPrefs(): Record<string, unknown> {
  try {
    const raw = localStorage.getItem(NEWS_PREFS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

const NEWS_COPY: Record<
  Locale,
  {
    appSubtitle: string;
    tabNews: string;
    tabArticles: string;
    tabComfort: string;
    installBtn: string;
    installedBadge: string;
    iosInstallHint: string;
    backToSite: string;
    searchNewsPlaceholder: string;
    searchArticlesPlaceholder: string;
    filterAll: string;
    filterQa: string;
    filterUx: string;
    filterTech: string;
    readSource: string;
    readMoreNews: string;
    readLessNews: string;
    expandedDefaultTitle: string;
    expandedDefaultDesc: string;
    updatedStatus: (time: string, sources: number) => string;
    errorNews: string;
    retry: string;
    opensNewTab: string;
    searchNewsAria: string;
    searchArticlesAria: string;
    resultsAnnounce: (count: number) => string;
    originalOnlyBadge: string;
    readArticle: string;
    backToArticles: string;
    readOriginalLinkedIn: string;
    refresh: string;
    emptyNews: string;
    emptyArticles: string;
    clearSearch: string;
    guardTitle: string;
    guardPrompt: string;
    guardMarkup: string;
    guardBadge: string;
    comfortTitle: string;
    comfortDesc: string;
    themeLabel: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    themeContrast: string;
    languageLabel: string;
    languageHint: string;
    fontSizeLabel: string;
    easyReadTitle: string;
    easyReadDesc: string;
    easyReadOn: string;
    easyReadOff: string;
    focusTitle: string;
    focusDesc: string;
    on: string;
    off: string;
  }
> = {
  pt: {
    appSubtitle: "Notícias de QA & Tech + Artigos",
    tabNews: "Notícias",
    tabArticles: "Artigos",
    tabComfort: "Conforto",
    installBtn: "Instalar QAlém News",
    installedBadge: "App instalado",
    iosInstallHint:
      "No iPhone/Safari: toque em Compartilhar e depois em \"Adicionar à Tela de Início\". No Android/Chrome: toque no menu (⋮) e em \"Instalar aplicativo\".",
    backToSite: "Site completo",
    searchNewsPlaceholder: "Pesquisar notícias (ex.: AI, testing, WCAG)...",
    searchArticlesPlaceholder: "Pesquisar artigos publicados...",
    filterAll: "Todas",
    filterQa: "QA & Testes",
    filterUx: "UX & A11y",
    filterTech: "Tech & IA",
    readSource: "Ler na fonte",
    readMoreNews: "Ler mais da notícia",
    readLessNews: "Mostrar resumo",
    expandedDefaultTitle: "Notícias mais completas por padrão",
    expandedDefaultDesc:
      "Mostra automaticamente mais parágrafos de cada notícia na lista, sem precisar clicar em \"Ler mais\".",
    updatedStatus: (time, sources) =>
      sources > 0
        ? `Atualizado às ${time} · ${sources} fontes ativas`
        : `Atualizado às ${time}`,
    errorNews: "Não foi possível carregar as notícias agora.",
    retry: "Tentar novamente",
    opensNewTab: "(abre em nova aba)",
    searchNewsAria: "Pesquisar notícias de QA, UX e tecnologia",
    searchArticlesAria: "Pesquisar artigos publicados da newsletter",
    resultsAnnounce: (count) =>
      count === 1 ? "1 notícia encontrada." : `${count} notícias encontradas.`,
    originalOnlyBadge: "Texto no idioma original",
    readArticle: "Ler artigo",
    backToArticles: "Voltar para artigos",
    readOriginalLinkedIn: "Ver no LinkedIn",
    refresh: "Atualizar",
    emptyNews: "Nenhuma notícia encontrada.",
    emptyArticles: "Nenhum artigo encontrado.",
    clearSearch: "Limpar busca",
    guardTitle: "Entrada bloqueada (QA Guard)",
    guardPrompt:
      "Padrão de Prompt Injection detectado. Digite apenas palavras-chave simples.",
    guardMarkup:
      "Código HTML/script detectado. Digite apenas texto simples.",
    guardBadge: "Busca protegida contra Prompt Injection e XSS",
    comfortTitle: "Leitura Facilitada & Conforto",
    comfortDesc:
      "Personalize tema, idioma e espaçamento para ler sem cansaço visual.",
    themeLabel: "Tema visual",
    themeSystem: "Sistema",
    themeLight: "Claro",
    themeDark: "Escuro",
    themeContrast: "AAA",
    languageLabel: "Idioma do app",
    languageHint:
      "Detecta o idioma do celular automaticamente (idiomas fora de PT, EN e ES usam Inglês como padrão).",
    fontSizeLabel: "Tamanho da letra",
    easyReadTitle: "Modo Leitura Facilitada",
    easyReadDesc:
      "Aumenta o espaçamento entre linhas e limita a largura do texto para leitura mais confortável.",
    easyReadOn: "ATIVO",
    easyReadOff: "OFF",
    focusTitle: "Modo Foco",
    focusDesc: "Reduz estímulos visuais e animações.",
    on: "ATIVO",
    off: "OFF",
  },
  en: {
    appSubtitle: "QA & Tech News + Articles",
    tabNews: "News",
    tabArticles: "Articles",
    tabComfort: "Comfort",
    installBtn: "Install QAlém News",
    installedBadge: "App installed",
    iosInstallHint:
      "On iPhone/Safari: tap Share, then \"Add to Home Screen\". On Android/Chrome: tap the menu (⋮) and choose \"Install app\".",
    backToSite: "Full site",
    searchNewsPlaceholder: "Search news (e.g., AI, testing, WCAG)...",
    searchArticlesPlaceholder: "Search published articles...",
    filterAll: "All",
    filterQa: "QA & Testing",
    filterUx: "UX & A11y",
    filterTech: "Tech & AI",
    readSource: "Read source",
    readMoreNews: "Read more of this story",
    readLessNews: "Show summary",
    expandedDefaultTitle: "Longer news excerpts by default",
    expandedDefaultDesc:
      "Automatically displays more paragraphs from each story in the feed without clicking \"Read more\".",
    updatedStatus: (time, sources) =>
      sources > 0
        ? `Updated at ${time} · ${sources} active sources`
        : `Updated at ${time}`,
    errorNews: "Could not load news feeds right now.",
    retry: "Try again",
    opensNewTab: "(opens in a new tab)",
    searchNewsAria: "Search QA, UX, and tech news",
    searchArticlesAria: "Search published newsletter articles",
    resultsAnnounce: (count) =>
      count === 1 ? "1 story found." : `${count} stories found.`,
    originalOnlyBadge: "Original language",
    readArticle: "Read article",
    backToArticles: "Back to articles",
    readOriginalLinkedIn: "View on LinkedIn",
    refresh: "Refresh",
    emptyNews: "No news found.",
    emptyArticles: "No articles found.",
    clearSearch: "Clear search",
    guardTitle: "Input blocked (QA Guard)",
    guardPrompt:
      "Prompt Injection pattern detected. Please type plain keywords only.",
    guardMarkup: "HTML/script markup detected. Please type plain text only.",
    guardBadge: "Search protected against Prompt Injection & XSS",
    comfortTitle: "Easy Reading & Comfort",
    comfortDesc:
      "Customize theme, language, and spacing for effortless reading.",
    themeLabel: "Visual theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    themeContrast: "AAA",
    languageLabel: "App language",
    languageHint:
      "Automatically follows your device language (languages other than PT, EN, and ES default to English).",
    fontSizeLabel: "Font size",
    easyReadTitle: "Easy Reading Mode",
    easyReadDesc:
      "Increases line spacing and keeps a comfortable line length for effortless reading.",
    easyReadOn: "ON",
    easyReadOff: "OFF",
    focusTitle: "Focus Mode",
    focusDesc: "Reduces visual stimuli and animations.",
    on: "ON",
    off: "OFF",
  },
  es: {
    appSubtitle: "Noticias de QA y Tech + Artículos",
    tabNews: "Noticias",
    tabArticles: "Artículos",
    tabComfort: "Confort",
    installBtn: "Instalar QAlém News",
    installedBadge: "App instalada",
    iosInstallHint:
      "En iPhone/Safari: toca Compartir y luego \"Añadir a pantalla de inicio\". En Android/Chrome: toca el menú (⋮) y elige \"Instalar aplicación\".",
    backToSite: "Sitio completo",
    searchNewsPlaceholder: "Buscar noticias (ej.: AI, testing, WCAG)...",
    searchArticlesPlaceholder: "Buscar artículos publicados...",
    filterAll: "Todas",
    filterQa: "QA y Pruebas",
    filterUx: "UX y A11y",
    filterTech: "Tech e IA",
    readSource: "Leer fuente",
    readMoreNews: "Leer más de la noticia",
    readLessNews: "Mostrar resumen",
    expandedDefaultTitle: "Noticias más completas por defecto",
    expandedDefaultDesc:
      "Muestra automáticamente más párrafos de cada noticia en la lista sin tener que pulsar \"Leer más\".",
    updatedStatus: (time, sources) =>
      sources > 0
        ? `Actualizado a las ${time} · ${sources} fuentes activas`
        : `Actualizado a las ${time}`,
    errorNews: "No se pudieron cargar las noticias ahora.",
    retry: "Intentar de nuevo",
    opensNewTab: "(se abre en una pestaña nueva)",
    searchNewsAria: "Buscar noticias de QA, UX y tecnología",
    searchArticlesAria: "Buscar artículos publicados de la newsletter",
    resultsAnnounce: (count) =>
      count === 1
        ? "1 noticia encontrada."
        : `${count} noticias encontradas.`,
    originalOnlyBadge: "Texto en idioma original",
    readArticle: "Leer artículo",
    backToArticles: "Volver a artículos",
    readOriginalLinkedIn: "Ver en LinkedIn",
    refresh: "Actualizar",
    emptyNews: "No se encontraron noticias.",
    emptyArticles: "No se encontraron artículos.",
    clearSearch: "Limpiar búsqueda",
    guardTitle: "Entrada bloqueada (QA Guard)",
    guardPrompt:
      "Se detectó un patrón de Prompt Injection. Escribe solo palabras clave simples.",
    guardMarkup:
      "Se detectó código HTML/script. Escribe solo texto plano.",
    guardBadge: "Búsqueda protegida contra Prompt Injection y XSS",
    comfortTitle: "Lectura Facilitada y Confort",
    comfortDesc:
      "Personaliza tema, idioma y espaciado para leer sin fatiga visual.",
    themeLabel: "Tema visual",
    themeSystem: "Sistema",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themeContrast: "AAA",
    languageLabel: "Idioma de la app",
    languageHint:
      "Detecta automáticamente el idioma del dispositivo (idiomas distintos de PT, EN y ES usan Inglés por defecto).",
    fontSizeLabel: "Tamaño de letra",
    easyReadTitle: "Modo Lectura Facilitada",
    easyReadDesc:
      "Aumenta el interlineado y mantiene un ancho cómodo para leer sin esfuerzo.",
    easyReadOn: "ACTIVO",
    easyReadOff: "OFF",
    focusTitle: "Modo Foco",
    focusDesc: "Reduce estímulos visuales y animaciones.",
    on: "ACTIVO",
    off: "OFF",
  },
};

const ORIGINAL_LANG_NAMES: Record<Locale, Record<Locale, string>> = {
  pt: { pt: "Português", en: "Inglês", es: "Espanhol" },
  en: { pt: "Portuguese", en: "English", es: "Spanish" },
  es: { pt: "Portugués", en: "Inglés", es: "Español" },
};

const CATEGORY_COLORS: Record<NewsCategory, string> = {
  qa: "var(--accent-emerald)",
  ux: "var(--accent-cyan)",
  tech: "var(--accent-amber)",
};

export function QalemNewsApp() {
  const locale = useLocale();
  const router = useRouter();
  const t = NEWS_COPY[locale];

  const { fontScale, focusMode, setTheme, setFontScale, toggleFocusMode } =
    useCognitive();

  const [tab, setTab] = useState<AppTab>("news");
  const [themePref, setThemePref] = useState<NewsThemePref>("system");
  const [easyRead, setEasyRead] = useState<boolean>(true);
  const [expandedByDefault, setExpandedByDefault] = useState<boolean>(false);
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  // News state
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [newsError, setNewsError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [liveSources, setLiveSources] = useState<number>(0);
  const [newsCategory, setNewsCategory] = useState<NewsCategory | "all">("all");
  const [newsRawQuery, setNewsRawQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Articles state
  const [articleRawQuery, setArticleRawQuery] = useState("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  // PWA install prompt
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [showManualInstall, setShowManualInstall] = useState(false);

  // Load saved app preferences without forcing an unexpected locale redirect
  useEffect(() => {
    try {
      const savedRaw = localStorage.getItem(NEWS_PREFS_KEY);
      if (savedRaw) {
        const saved = readStoredPrefs();
        if (isValidNewsThemePref(saved.themePref)) setThemePref(saved.themePref);
        if (typeof saved.easyRead === "boolean") setEasyRead(saved.easyRead);
        if (typeof saved.expandedByDefault === "boolean") {
          setExpandedByDefault(saved.expandedByDefault);
        }
      } else {
        localStorage.setItem(
          NEWS_PREFS_KEY,
          JSON.stringify({
            themePref: "system",
            easyRead: true,
            expandedByDefault: false,
            manualLangChosen: false,
          })
        );
      }
    } catch {
      // ignore storage errors
    }
    setPrefsLoaded(true);
  }, []);

  // Apply System theme (Android/iOS prefers-color-scheme) or chosen theme
  useEffect(() => {
    if (!prefsLoaded) return;

    const applyTheme = () => {
      if (themePref === "system") {
        const prefersLight =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-color-scheme: light)").matches;
        setTheme(prefersLight ? "light" : "dark");
      } else {
        setTheme(themePref);
      }
    };

    applyTheme();

    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const listener = () => {
      if (themePref === "system") applyTheme();
    };
    mq.addEventListener("change", listener);

    try {
      const prev = readStoredPrefs();
      localStorage.setItem(
        NEWS_PREFS_KEY,
        JSON.stringify({ ...prev, themePref, easyRead, expandedByDefault })
      );
    } catch {
      // ignore
    }

    return () => mq.removeEventListener("change", listener);
  }, [themePref, easyRead, expandedByDefault, prefsLoaded, setTheme]);

  // Listen for Android/Chrome PWA install prompt
  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    if (isStandalone) setInstalled(true);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowManualInstall((v) => !v);
    }
  };

  const handleLanguageChange = (targetLocale: Locale) => {
    try {
      const prev = readStoredPrefs();
      localStorage.setItem(
        NEWS_PREFS_KEY,
        JSON.stringify({ ...prev, manualLangChosen: true })
      );
    } catch {
      // ignore
    }
    router.push(localePath(targetLocale, "/news"));
  };

  // Fetch RSS news (translated to active locale)
  const fetchNews = async (targetLocale: Locale = locale, force = false) => {
    setLoadingNews(true);
    setNewsError(false);
    try {
      const url = `/api/tech-news?lang=${targetLocale}${force ? "&refresh=1" : ""}`;
      const res = await fetch(url, { cache: force ? "no-store" : "default" });
      if (!res.ok) {
        setNewsError(true);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setNewsItems(data.items);
        setUpdatedAt(typeof data.updatedAt === "string" ? data.updatedAt : "");
        setLiveSources(typeof data.liveSources === "number" ? data.liveSources : 0);
      }
    } catch {
      setNewsError(true);
    } finally {
      setLoadingNews(false);
    }
  };

  useEffect(() => {
    fetchNews(locale, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const sanitizedNews = useMemo(
    () => sanitizeNewsSearchInput(newsRawQuery),
    [newsRawQuery]
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: newsItems.length, qa: 0, ux: 0, tech: 0 };
    for (const item of newsItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, [newsItems]);

  const filteredNews = useMemo(() => {
    if (sanitizedNews.blocked) return [];
    const q = sanitizedNews.safeQuery.toLowerCase();
    return newsItems.filter((item) => {
      const matchCat =
        newsCategory === "all" || item.category === newsCategory;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        (item.excerpt || "").toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [newsItems, newsCategory, sanitizedNews]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const current = prev[id] ?? expandedByDefault;
      return { ...prev, [id]: !current };
    });
  };

  const editions = useMemo(() => getEditions(locale), [locale]);
  const sanitizedArticles = useMemo(
    () => sanitizeNewsSearchInput(articleRawQuery),
    [articleRawQuery]
  );

  const filteredArticles = useMemo(() => {
    if (sanitizedArticles.blocked) return [];
    const q = sanitizedArticles.safeQuery.toLowerCase();
    return editions.filter(
      (ed) =>
        !q ||
        ed.title.toLowerCase().includes(q) ||
        ed.summary.toLowerCase().includes(q) ||
        ed.quote.toLowerCase().includes(q)
    );
  }, [editions, sanitizedArticles]);

  const activeArticle = useMemo(
    () =>
      selectedSlug
        ? editions.find((ed) => ed.slug === selectedSlug) ?? null
        : null,
    [editions, selectedSlug]
  );

  const formatDate = (iso: string) => {
    if (!iso) return "";
    try {
      return new Intl.DateTimeFormat(LOCALE_META[locale].htmlLang, {
        day: "2-digit",
        month: "short",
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

  return (
    <div
      className="min-h-screen flex flex-col pb-20"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      {/* Compact App Top Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md px-4 py-3"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--bg-primary) 92%, transparent)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto max-w-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="h-9 w-9 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
              aria-hidden="true"
            >
              QN
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-extrabold leading-tight truncate">
                QAlém <span style={{ color: "var(--accent-emerald)" }}>News</span>
              </h1>
              <p
                className="text-[11px] truncate"
                style={{ color: "var(--text-muted)" }}
              >
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!installed ? (
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer"
                style={{
                  backgroundColor: "var(--accent-emerald)",
                  color: "#042016",
                }}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden xs:inline">{t.installBtn}</span>
                <span className="xs:hidden">App</span>
              </button>
            ) : (
              <span
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-mono font-bold"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--accent-emerald) 16%, transparent)",
                  color: "var(--accent-emerald)",
                }}
              >
                <Check className="h-3 w-3" aria-hidden="true" />
                {t.installedBadge}
              </span>
            )}

            <Link
              href={localePath(locale, "/")}
              className="rounded-xl px-2.5 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              {t.backToSite}
            </Link>
          </div>
        </div>

        {showManualInstall && !installed && (
          <div
            className="mx-auto max-w-2xl mt-2.5 rounded-xl p-3 text-xs leading-relaxed"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
            {t.iosInstallHint}
          </div>
        )}
      </header>

      {/* Main App Content */}
      <div
        className={`mx-auto w-full px-4 py-5 flex-1 ${
          easyRead ? "max-w-2xl leading-relaxed" : "max-w-3xl"
        }`}
      >
        {/* TAB 1: NEWS */}
        {tab === "news" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search
                  className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={newsRawQuery}
                  onChange={(e) => setNewsRawQuery(e.target.value)}
                  maxLength={120}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={t.searchNewsPlaceholder}
                  aria-label={t.searchNewsAria}
                  aria-invalid={sanitizedNews.blocked}
                  className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: `1px solid ${
                      sanitizedNews.blocked
                        ? "var(--accent-coral)"
                        : "var(--border-subtle)"
                    }`,
                    color: "var(--text-primary)",
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => fetchNews(locale, true)}
                disabled={loadingNews}
                aria-label={t.refresh}
                className="rounded-xl p-2.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingNews ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: t.filterAll },
                    { id: "qa", label: t.filterQa },
                    { id: "ux", label: t.filterUx },
                    { id: "tech", label: t.filterTech },
                  ] as const
                ).map((cat) => {
                  const active = newsCategory === cat.id;
                  const count = categoryCounts[cat.id];
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setNewsCategory(cat.id)}
                      aria-pressed={active}
                      className="rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-emerald)"
                          : "var(--bg-surface)",
                        color: active ? "#042016" : "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <span>{cat.label}</span>
                      {newsItems.length > 0 && (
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

              {updatedAt && (
                <p
                  className="text-[11px] font-mono"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t.updatedStatus(formatTime(updatedAt), liveSources)}
                </p>
              )}
            </div>

            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {!loadingNews && !sanitizedNews.blocked && !newsError
                ? t.resultsAnnounce(filteredNews.length)
                : ""}
            </p>

            {sanitizedNews.blocked && (
              <div
                role="alert"
                className="rounded-2xl p-4 flex items-start gap-3 text-xs"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--accent-coral) 14%, transparent)",
                  border:
                    "1px solid color-mix(in oklch, var(--accent-coral) 45%, transparent)",
                }}
              >
                <ShieldAlert
                  className="h-5 w-5 shrink-0"
                  style={{ color: "var(--accent-coral)" }}
                />
                <div className="space-y-1">
                  <p
                    className="font-mono font-bold uppercase"
                    style={{ color: "var(--accent-coral)" }}
                  >
                    {t.guardTitle}
                  </p>
                  <p style={{ color: "var(--text-secondary)" }}>
                    {sanitizedNews.reason === "unsafe_markup"
                      ? t.guardMarkup
                      : t.guardPrompt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setNewsRawQuery("")}
                    className="underline font-bold cursor-pointer"
                    style={{ color: "var(--accent-emerald)" }}
                  >
                    {t.clearSearch}
                  </button>
                </div>
              </div>
            )}

            {loadingNews && newsItems.length === 0 ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-28 rounded-2xl animate-pulse"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  />
                ))}
              </div>
            ) : newsError && newsItems.length === 0 ? (
              <div
                role="alert"
                className="rounded-2xl p-8 text-center space-y-3 text-sm"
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
                <p className="font-bold">{t.errorNews}</p>
                <button
                  type="button"
                  onClick={() => fetchNews(locale, true)}
                  className="rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent-emerald)",
                    color: "#042016",
                  }}
                >
                  {t.retry}
                </button>
              </div>
            ) : !sanitizedNews.blocked && filteredNews.length === 0 ? (
              <div
                className="rounded-2xl p-8 text-center space-y-2 text-sm"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <p className="font-bold">{t.emptyNews}</p>
                <button
                  type="button"
                  onClick={() => {
                    setNewsRawQuery("");
                    setNewsCategory("all");
                  }}
                  className="text-xs font-bold underline cursor-pointer"
                  style={{ color: "var(--accent-emerald)" }}
                >
                  {t.clearSearch}
                </button>
              </div>
            ) : (
              <ol className="space-y-3">
                {filteredNews.map((item) => {
                  const accent = CATEGORY_COLORS[item.category];
                  const excerptText = (item.excerpt || item.summary || "").trim();
                  const hasMoreText =
                    excerptText.length > (item.summary || "").trim().length + 25;
                  const isExpanded =
                    hasMoreText && (expandedIds[item.id] ?? expandedByDefault);
                  const paragraphs = isExpanded
                    ? excerptText
                        .split(/\n{2,}/)
                        .map((p) => p.trim())
                        .filter(Boolean)
                    : [];
                  const dateLabel = formatDate(item.publishedAt);
                  const showOriginalWarning =
                    item.originalLanguage !== locale && item.translated === false;

                  return (
                    <li
                      key={item.id}
                      className={`rounded-2xl p-4 space-y-2.5 ${
                        easyRead ? "space-y-3" : ""
                      }`}
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-full px-2.5 py-0.5 font-bold"
                            style={{
                              backgroundColor: `color-mix(in oklch, ${accent} 16%, transparent)`,
                              color: accent,
                            }}
                          >
                            {item.source}
                          </span>
                          <span
                            className="font-bold uppercase text-[10px]"
                            style={{ color: accent }}
                          >
                            {item.category === "qa"
                              ? t.filterQa
                              : item.category === "ux"
                              ? t.filterUx
                              : t.filterTech}
                          </span>
                        </div>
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

                      <h2 className="text-base font-extrabold leading-snug">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {item.title}
                          <span className="sr-only"> {t.opensNewTab}</span>
                        </a>
                      </h2>

                      {isExpanded ? (
                        <div
                          className={`space-y-2.5 text-sm ${
                            easyRead ? "leading-7" : "leading-relaxed"
                          }`}
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {paragraphs.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      ) : (
                        item.summary && (
                          <p
                            className={`text-sm ${
                              easyRead ? "leading-7" : "leading-relaxed"
                            }`}
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {item.summary}
                          </p>
                        )
                      )}

                      {hasMoreText && (
                        <button
                          type="button"
                          onClick={() => toggleExpanded(item.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer"
                          style={{
                            backgroundColor: "var(--bg-primary)",
                            border: "1px solid var(--border-subtle)",
                            color: "var(--accent-emerald)",
                          }}
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.readLessNews}
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.readMoreNews}
                            </>
                          )}
                        </button>
                      )}

                      <div
                        className="pt-2 border-t flex flex-wrap items-center justify-between gap-2"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold"
                            style={{
                              backgroundColor: "var(--bg-primary)",
                              border: "1px solid var(--border-subtle)",
                              color: "var(--text-muted)",
                            }}
                          >
                            Original:{" "}
                            {
                              ORIGINAL_LANG_NAMES[locale][
                                item.originalLanguage ?? "en"
                              ]
                            }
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
                          className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                          style={{ color: "var(--accent-emerald)" }}
                        >
                          {t.readSource}
                          <span className="sr-only"> {t.opensNewTab}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}

          </div>
        )}

        {/* TAB 2: PUBLISHED ARTICLES */}
        {tab === "articles" && (
          <div className="space-y-4">
            {activeArticle ? (
              <article className="space-y-5">
                <button
                  type="button"
                  onClick={() => setSelectedSlug(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer hover:underline"
                  style={{ color: "var(--accent-emerald)" }}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.backToArticles}
                </button>

                <header className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span
                      className="rounded-full px-2.5 py-0.5 font-bold"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        color: getPillarInfoForLocale(
                          activeArticle.pillar,
                          locale
                        ).accent,
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {
                        getPillarInfoForLocale(activeArticle.pillar, locale)
                          .shortLabel
                      }
                    </span>
                    <span style={{ color: "var(--text-muted)" }}>
                      {activeArticle.date} · {activeArticle.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold leading-tight">
                    {activeArticle.title}
                  </h2>
                  <a
                    href={activeArticle.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                    style={{ color: "var(--accent-emerald)" }}
                  >
                    {t.readOriginalLinkedIn}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </header>

                <div
                  className={`rounded-3xl p-5 sm:p-7 ${
                    easyRead ? "leading-8 text-[1.03rem]" : ""
                  }`}
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <ArticleMarkdown
                    content={getArticleBackup(activeArticle.slug, locale)}
                  />
                </div>
              </article>
            ) : (
              <>
                <div className="relative">
                  <Search
                    className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2"
                    style={{ color: "var(--text-muted)" }}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={articleRawQuery}
                    onChange={(e) => setArticleRawQuery(e.target.value)}
                    maxLength={120}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={t.searchArticlesPlaceholder}
                    aria-label={t.searchArticlesAria}
                    aria-invalid={sanitizedArticles.blocked}
                    className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      border: `1px solid ${
                        sanitizedArticles.blocked
                          ? "var(--accent-coral)"
                          : "var(--border-subtle)"
                      }`,
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                {sanitizedArticles.blocked && (
                  <div
                    role="alert"
                    className="rounded-2xl p-4 flex items-start gap-3 text-xs"
                    style={{
                      backgroundColor:
                        "color-mix(in oklch, var(--accent-coral) 14%, transparent)",
                      border:
                        "1px solid color-mix(in oklch, var(--accent-coral) 45%, transparent)",
                    }}
                  >
                    <ShieldAlert
                      className="h-5 w-5 shrink-0"
                      style={{ color: "var(--accent-coral)" }}
                    />
                    <div className="space-y-1">
                      <p
                        className="font-mono font-bold uppercase"
                        style={{ color: "var(--accent-coral)" }}
                      >
                        {t.guardTitle}
                      </p>
                      <p style={{ color: "var(--text-secondary)" }}>
                        {sanitizedArticles.reason === "unsafe_markup"
                          ? t.guardMarkup
                          : t.guardPrompt}
                      </p>
                    </div>
                  </div>
                )}

                {!sanitizedArticles.blocked && filteredArticles.length === 0 ? (
                  <div
                    className="rounded-2xl p-8 text-center text-sm"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    {t.emptyArticles}
                  </div>
                ) : (
                  <ol className="space-y-3">
                    {filteredArticles.map((ed) => {
                      const pillar = getPillarInfoForLocale(ed.pillar, locale);
                      return (
                        <li
                          key={ed.slug}
                          className="rounded-2xl p-4 space-y-2.5"
                          style={{
                            backgroundColor: "var(--bg-surface)",
                            border: "1px solid var(--border-subtle)",
                          }}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                            <span
                              className="rounded-full px-2.5 py-0.5 font-bold"
                              style={{
                                backgroundColor: "var(--bg-primary)",
                                color: pillar.accent,
                                border: "1px solid var(--border-subtle)",
                              }}
                            >
                              {pillar.shortLabel}
                            </span>
                            <span
                              className="inline-flex items-center gap-1"
                              style={{ color: "var(--text-muted)" }}
                            >
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {ed.date} · {ed.readTime}
                            </span>
                          </div>

                          <h2 className="text-base font-extrabold leading-snug">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedSlug(ed.slug);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-left hover:underline cursor-pointer"
                            >
                              {ed.title}
                            </button>
                          </h2>

                          <p
                            className={`text-sm ${
                              easyRead ? "leading-7" : "leading-relaxed"
                            }`}
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {ed.summary}
                          </p>

                          <div className="pt-1 flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedSlug(ed.slug);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold cursor-pointer"
                              style={{
                                backgroundColor: "var(--accent-emerald)",
                                color: "#042016",
                              }}
                            >
                              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.readArticle}
                            </button>
                            <a
                              href={ed.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
                              style={{ color: "var(--text-secondary)" }}
                            >
                              LinkedIn
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: READING COMFORT */}
        {tab === "comfort" && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-extrabold flex items-center gap-2">
                <Sparkles
                  className="h-5 w-5"
                  style={{ color: "var(--accent-emerald)" }}
                  aria-hidden="true"
                />
                {t.comfortTitle}
              </h2>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {t.comfortDesc}
              </p>
            </div>

            {/* Theme Selection (System default) */}
            <div
              className="rounded-2xl p-4 space-y-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--text-muted)" }}>
                {t.themeLabel}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { id: "system", label: t.themeSystem, icon: Monitor },
                    { id: "light", label: t.themeLight, icon: Sun },
                    { id: "dark", label: t.themeDark, icon: Moon },
                    { id: "high-contrast", label: t.themeContrast, icon: Contrast },
                  ] as {
                    id: NewsThemePref;
                    label: string;
                    icon: React.ElementType;
                  }[]
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = themePref === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setThemePref(opt.id)}
                      aria-pressed={active}
                      className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-emerald)"
                          : "var(--bg-primary)",
                        color: active ? "#042016" : "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Language Selection */}
            <div
              className="rounded-2xl p-4 space-y-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <p className="text-xs font-mono font-bold uppercase flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {t.languageLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {LOCALES.map((loc) => {
                  const active = loc === locale;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => handleLanguageChange(loc)}
                      aria-pressed={active}
                      className="rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-emerald)"
                          : "var(--bg-primary)",
                        color: active ? "#042016" : "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {LOCALE_META[loc].label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                {t.languageHint}
              </p>
            </div>

            {/* Font Scale */}
            <div
              className="rounded-2xl p-4 space-y-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--text-muted)" }}>
                {t.fontSizeLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {([1, 1.125, 1.25] as FontScale[]).map((s, idx) => {
                  const labels = ["A", "A+", "A++"];
                  const active = fontScale === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFontScale(s)}
                      aria-pressed={active}
                      className="rounded-xl px-3 py-2.5 text-sm font-extrabold cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? "var(--accent-cyan)"
                          : "var(--bg-primary)",
                        color: active ? "#041624" : "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {labels[idx]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Easy Reading & Focus Mode */}
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setEasyRead((v) => !v)}
                aria-pressed={easyRead}
                className="rounded-2xl p-4 text-left space-y-1.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: `1px solid ${
                    easyRead ? "var(--accent-emerald)" : "var(--border-subtle)"
                  }`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">{t.easyReadTitle}</span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-bold"
                    style={{
                      backgroundColor: easyRead
                        ? "var(--accent-emerald)"
                        : "var(--bg-primary)",
                      color: easyRead ? "#042016" : "var(--text-muted)",
                    }}
                  >
                    {easyRead ? t.easyReadOn : t.easyReadOff}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {t.easyReadDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={focusMode}
                className="rounded-2xl p-4 text-left space-y-1.5 cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: `1px solid ${
                    focusMode ? "var(--accent-emerald)" : "var(--border-subtle)"
                  }`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">{t.focusTitle}</span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-bold"
                    style={{
                      backgroundColor: focusMode
                        ? "var(--accent-emerald)"
                        : "var(--bg-primary)",
                      color: focusMode ? "#042016" : "var(--text-muted)",
                    }}
                  >
                    {focusMode ? t.on : t.off}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {t.focusDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setExpandedByDefault((v) => !v)}
                aria-pressed={expandedByDefault}
                className="rounded-2xl p-4 text-left space-y-1.5 cursor-pointer sm:col-span-2"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: `1px solid ${
                    expandedByDefault
                      ? "var(--accent-emerald)"
                      : "var(--border-subtle)"
                  }`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">
                    {t.expandedDefaultTitle}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-bold"
                    style={{
                      backgroundColor: expandedByDefault
                        ? "var(--accent-emerald)"
                        : "var(--bg-primary)",
                      color: expandedByDefault ? "#042016" : "var(--text-muted)",
                    }}
                  >
                    {expandedByDefault ? t.on : t.off}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {t.expandedDefaultDesc}
                </p>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Mobile App Navigation Bar */}
      <nav
        aria-label="QAlém News"
        className="fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--bg-surface) 95%, transparent)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto max-w-2xl grid grid-cols-3">
          {(
            [
              { id: "news", label: t.tabNews, icon: Newspaper },
              { id: "articles", label: t.tabArticles, icon: BookOpen },
              { id: "comfort", label: t.tabComfort, icon: SlidersHorizontal },
            ] as { id: AppTab; label: string; icon: React.ElementType }[]
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  if (item.id !== "articles") setSelectedSlug(null);
                }}
                aria-current={active ? "page" : undefined}
                className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-bold cursor-pointer"
                style={{
                  color: active
                    ? "var(--accent-emerald)"
                    : "var(--text-muted)",
                }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
