import { Locale } from "@/i18n/config";

export type NewsCategory = "qa" | "ux" | "tech";

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  category: NewsCategory;
  originalLanguage: Locale;
  publishedAt: string; // ISO string
}

interface FeedConfig {
  source: string;
  url: string;
  category: NewsCategory;
  originalLanguage: Locale;
}

export const NEWS_FEEDS: FeedConfig[] = [
  {
    source: "Google Testing Blog",
    url: "https://testing.googleblog.com/feeds/posts/default",
    category: "qa",
    originalLanguage: "en",
  },
  {
    source: "InfoQ",
    url: "https://www.infoq.com/rss/rss.action",
    category: "qa",
    originalLanguage: "en",
  },
  {
    source: "TestGuild",
    url: "https://testguild.com/feed",
    category: "qa",
    originalLanguage: "en",
  },
  {
    source: "Automation Panda",
    url: "https://automationpanda.com/feed",
    category: "qa",
    originalLanguage: "en",
  },
  {
    source: "Smashing Magazine",
    url: "https://www.smashingmagazine.com/feed/",
    category: "ux",
    originalLanguage: "en",
  },
  {
    source: "Ars Technica",
    url: "https://feeds.arstechnica.com/arstechnica/index",
    category: "tech",
    originalLanguage: "en",
  },
  {
    source: "TechCrunch",
    url: "https://techcrunch.com/feed/",
    category: "tech",
    originalLanguage: "en",
  },
  {
    source: "The Verge",
    url: "https://www.theverge.com/rss/index.xml",
    category: "tech",
    originalLanguage: "en",
  },
];

const FALLBACK_NEWS: NewsItem[] = [
  {
    id: "fallback-gtb",
    title: "Testing on the Toilet: Practical Software Quality at Scale",
    summary:
      "Engineering practices, testability insights, and maintainable test automation patterns from Google's testing community.",
    url: "https://testing.googleblog.com/",
    source: "Google Testing Blog",
    category: "qa",
    originalLanguage: "en",
    publishedAt: "2026-12-15T12:00:00.000Z",
  },
  {
    id: "fallback-infoq",
    title: "InfoQ: Software Engineering, QA, Architecture & AI Trends",
    summary:
      "News and technical deep dives on quality engineering, continuous delivery, and modern development practices.",
    url: "https://www.infoq.com/",
    source: "InfoQ",
    category: "qa",
    originalLanguage: "en",
    publishedAt: "2026-12-15T11:00:00.000Z",
  },
  {
    id: "fallback-smashing",
    title: "Smashing Magazine: Accessibility, UX & Inclusive Web Design",
    summary:
      "Practical guides on WCAG accessibility, cognitive comfort, front-end performance, and human-centered interfaces.",
    url: "https://www.smashingmagazine.com/",
    source: "Smashing Magazine",
    category: "ux",
    originalLanguage: "en",
    publishedAt: "2026-12-15T10:00:00.000Z",
  },
  {
    id: "fallback-ars",
    title: "Ars Technica: Technology, AI & Digital Policy Reporting",
    summary:
      "In-depth reporting on artificial intelligence, software ecosystems, cybersecurity, and tech regulation.",
    url: "https://arstechnica.com/",
    source: "Ars Technica",
    category: "tech",
    originalLanguage: "en",
    publishedAt: "2026-12-15T09:00:00.000Z",
  },
];

// Simple in-memory cache per locale (2 hours TTL) to keep responses instant
const CACHE_TTL_MS = 2 * 60 * 60 * 1000;
const localeCache = new Map<
  Locale,
  {
    expiresAt: number;
    data: { items: NewsItem[]; updatedAt: string; liveSources: number };
  }
>();

function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) ? String.fromCharCode(code) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCharCode(code) : "";
    });
}

function stripHtml(input: string): string {
  return decodeEntities(input)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tagName: string): string {
  const rx = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    "i"
  );
  const match = block.match(rx);
  return match ? match[1].trim() : "";
}

function extractAtomLink(block: string): string {
  const altMatch = block.match(
    /<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["'][^>]*\/?>/i
  );
  if (altMatch) return altMatch[1];
  const anyMatch = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  return anyMatch ? anyMatch[1] : "";
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function parseFeedXml(xml: string, feed: FeedConfig): NewsItem[] {
  const items: NewsItem[] = [];

  // RSS <item> blocks
  const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  for (const block of rssMatches.slice(0, 5)) {
    const title = stripHtml(extractTag(block, "title"));
    const rawLink = decodeEntities(extractTag(block, "link")).trim();
    const rawDesc =
      extractTag(block, "description") || extractTag(block, "content:encoded");
    const summary = stripHtml(rawDesc).slice(0, 180);
    const rawDate =
      extractTag(block, "pubDate") ||
      extractTag(block, "dc:date") ||
      extractTag(block, "published");
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    if (title && isSafeHttpUrl(rawLink)) {
      items.push({
        id: `${feed.source}-${rawLink}`,
        title,
        summary: summary ? (summary.length >= 178 ? `${summary}…` : summary) : "",
        url: rawLink,
        source: feed.source,
        category: feed.category,
        originalLanguage: feed.originalLanguage,
        publishedAt,
      });
    }
  }

  // Atom <entry> blocks (Google Testing Blog, The Verge, etc.)
  if (items.length === 0) {
    const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [];
    for (const block of atomMatches.slice(0, 5)) {
      const title = stripHtml(extractTag(block, "title"));
      const rawLink = decodeEntities(extractAtomLink(block)).trim();
      const rawDesc =
        extractTag(block, "summary") || extractTag(block, "content");
      const summary = stripHtml(rawDesc).slice(0, 180);
      const rawDate =
        extractTag(block, "published") || extractTag(block, "updated");
      const parsedDate = rawDate ? new Date(rawDate) : new Date();
      const publishedAt = Number.isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      if (title && isSafeHttpUrl(rawLink)) {
        items.push({
          id: `${feed.source}-${rawLink}`,
          title,
          summary: summary ? (summary.length >= 178 ? `${summary}…` : summary) : "",
          url: rawLink,
          source: feed.source,
          category: feed.category,
          originalLanguage: feed.originalLanguage,
          publishedAt,
        });
      }
    }
  }

  return items;
}

async function translateSnippet(
  text: string,
  sourceLang: Locale,
  targetLang: Locale
): Promise<string> {
  if (!text || sourceLang === targetLang) return text;
  const tl = targetLang === "pt" ? "pt-BR" : targetLang;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${tl}&dt=t&q=${encodeURIComponent(
      text
    )}`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return text;
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const joined = data[0]
        .map((seg: unknown) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
        .join("")
        .trim();
      return joined || text;
    }
    return text;
  } catch {
    return text;
  }
}

async function translateItems(
  items: NewsItem[],
  targetLocale: Locale
): Promise<NewsItem[]> {
  const translated = await Promise.all(
    items.map(async (item) => {
      if (item.originalLanguage === targetLocale) return item;
      const [title, summary] = await Promise.all([
        translateSnippet(item.title, item.originalLanguage, targetLocale),
        item.summary
          ? translateSnippet(item.summary, item.originalLanguage, targetLocale)
          : Promise.resolve(""),
      ]);
      return {
        ...item,
        title,
        summary,
      };
    })
  );
  return translated;
}

export async function fetchGlobalTechNews(
  targetLocale: Locale = "en"
): Promise<{
  items: NewsItem[];
  updatedAt: string;
  liveSources: number;
}> {
  const cached = localeCache.get(targetLocale);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const results = await Promise.allSettled(
    NEWS_FEEDS.map(async (feed) => {
      const response = await fetch(feed.url, {
        next: { revalidate: 7200 },
        headers: {
          "User-Agent": "QAlemDoCodigo-NewsReader/1.0 (+https://qalemdocodigo.dev)",
          Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml",
        },
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const xml = await response.text();
      return parseFeedXml(xml, feed);
    })
  );

  const collected: NewsItem[] = [];
  let liveSources = 0;

  for (const res of results) {
    if (res.status === "fulfilled" && res.value.length > 0) {
      liveSources += 1;
      collected.push(...res.value);
    }
  }

  let baseItems: NewsItem[];
  if (collected.length === 0) {
    baseItems = FALLBACK_NEWS;
  } else {
    const seen = new Set<string>();
    baseItems = collected
      .filter((item) => {
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        return true;
      })
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, 18);
  }

  const localizedItems = await translateItems(baseItems, targetLocale);

  const payload = {
    items: localizedItems,
    updatedAt: new Date().toISOString(),
    liveSources,
  };

  localeCache.set(targetLocale, {
    expiresAt: Date.now() + CACHE_TTL_MS,
    data: payload,
  });

  return payload;
}
