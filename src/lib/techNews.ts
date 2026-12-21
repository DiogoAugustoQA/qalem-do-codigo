import type { Locale } from "@/i18n/config";

export type NewsCategory = "qa" | "ux" | "tech";

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  /** Richer multi-paragraph excerpt extracted from the RSS/Atom feed */
  excerpt: string;
  url: string;
  source: string;
  category: NewsCategory;
  originalLanguage: Locale;
  /** Empty string when feed does not provide a valid date */
  publishedAt: string;
  /** True when the item was translated from originalLanguage into the requested locale */
  translated?: boolean;
}

export interface FeedConfig {
  source: string;
  url: string;
  category: NewsCategory;
  originalLanguage: Locale;
  /** Generalist portals require matching tech/QA/UX relevance keywords */
  requireRelevance?: boolean;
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
    source: "Martin Fowler",
    url: "https://martinfowler.com/feed.atom",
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
    source: "web.dev",
    url: "https://web.dev/static/blog/feed.xml",
    category: "ux",
    originalLanguage: "en",
  },
  {
    source: "A List Apart",
    url: "https://alistapart.com/main/feed/",
    category: "ux",
    originalLanguage: "en",
  },
  {
    source: "Ars Technica IT",
    url: "https://feeds.arstechnica.com/arstechnica/technology-lab",
    category: "tech",
    originalLanguage: "en",
    requireRelevance: true,
  },
  {
    source: "TechCrunch",
    url: "https://techcrunch.com/feed/",
    category: "tech",
    originalLanguage: "en",
    requireRelevance: true,
  },
  {
    source: "The Verge AI",
    url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml",
    category: "tech",
    originalLanguage: "en",
    requireRelevance: true,
  },
  {
    source: "Canaltech",
    url: "https://canaltech.com.br/rss/",
    category: "tech",
    originalLanguage: "pt",
    requireRelevance: true,
  },
  {
    source: "Tecnoblog",
    url: "https://tecnoblog.net/feed/",
    category: "tech",
    originalLanguage: "pt",
    requireRelevance: true,
  },
  {
    source: "Olhar Digital",
    url: "https://olhardigital.com.br/feed/",
    category: "tech",
    originalLanguage: "pt",
    requireRelevance: true,
  },
];

const FALLBACK_NEWS: NewsItem[] = [
  {
    id: "fallback-gtb",
    title: "Testing on the Toilet: Practical Software Quality at Scale",
    summary:
      "Engineering practices, testability insights, and maintainable test automation patterns from Google's testing community.",
    excerpt:
      "Engineering practices, testability insights, and maintainable test automation patterns from Google's testing community.\n\nTopics include reducing test flakiness, writing clear assertions, designing modular test doubles, and building a culture where quality is shared across the entire engineering team.",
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
    excerpt:
      "News and technical deep dives on quality engineering, continuous delivery, and modern development practices.\n\nExplore practitioner-written articles covering observability, shift-left testing, AI-assisted development, and resilient distributed systems.",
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
    excerpt:
      "Practical guides on WCAG accessibility, cognitive comfort, front-end performance, and human-centered interfaces.\n\nLearn actionable techniques for semantic HTML, keyboard navigation, color contrast, and reducing cognitive load in real-world web applications.",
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
    excerpt:
      "In-depth reporting on artificial intelligence, software ecosystems, cybersecurity, and tech regulation.\n\nCoverage focused on enterprise IT, developer tooling, open-source infrastructure, and the real-world impact of emerging technologies.",
    url: "https://arstechnica.com/information-technology/",
    source: "Ars Technica IT",
    category: "tech",
    originalLanguage: "en",
    publishedAt: "2026-12-15T09:00:00.000Z",
  },
];

// Simple in-memory cache per locale (2 hours TTL) + 60s cooldown for forced refreshes
const CACHE_TTL_MS = 2 * 60 * 60 * 1000;
const REFRESH_COOLDOWN_MS = 60 * 1000;
const SUMMARY_MAX_LEN = 220;
const EXCERPT_MAX_LEN = 1200;
const MAX_ITEMS_PER_CATEGORY = 6;
const MAX_TOTAL_ITEMS = 18;
const MAX_FEED_BYTES = 1_500_000; // 1.5 MB cap per RSS/Atom feed
const MAX_TRANSLATE_RESPONSE_BYTES = 64_000;
const MAX_TRANSLATE_ENCODED_LEN = 1800;

interface NewsPayload {
  items: NewsItem[];
  updatedAt: string;
  liveSources: number;
}

const localeCache = new Map<
  Locale,
  {
    fetchedAt: number;
    expiresAt: number;
    data: NewsPayload;
  }
>();

// Coalesces concurrent requests for the same locale to prevent cache stampedes
const inFlightFetches = new Map<Locale, Promise<NewsPayload>>();

// Anti-shopping, deals, affiliate, and sponsored-content filters
const SHOPPING_URL_PATTERNS: RegExp[] = [
  /\/(good-)?deals?\b/i,
  /\/buying-guides?\b/i,
  /\/gift-guides?\b/i,
  /\/gifts?\b/i,
  /\/shopping\b/i,
  /\/commerce\b/i,
  /\/coupons?\b/i,
  /\/promos?\b/i,
  /dealmaster/i,
  /\/sponsored\b/i,
  /\/affiliate\b/i,
  /\/entertainment\b/i,
  /\/ofertas?\b/i,
  /\/achados?\b/i,
  /\/promo[cç][oõ]es\b/i,
  /\/cupons?\b/i,
  /\/compras?\b/i,
  /\/entretenimento\b/i,
  /\/cinema\b/i,
  /\/series\b/i,
  /\/esportes?\b/i,
];

const SHOPPING_CATEGORY_PATTERNS: RegExp[] = [
  /^(good\s+)?deals?$/i,
  /^buying\s+guides?$/i,
  /^gift\s+guides?$/i,
  /^shopping$/i,
  /^commerce$/i,
  /^sponsored$/i,
  /^affiliate$/i,
  /^dealmaster$/i,
  /^verge\s+deals$/i,
  /^ofertas?$/i,
  /^achados?$/i,
  /^promo[çc][õo]es?$/i,
  /^cupons?$/i,
  /^compras?$/i,
  /^entretenimento$/i,
  /^cinema$/i,
  /^s[ée]ries$/i,
  /^esportes?$/i,
];

const SHOPPING_TEXT_PATTERNS: RegExp[] = [
  /\b(deals?|dealmaster|verge\s+deals)\b/i,
  /\b(on\s+sale|lowest\s+price|best\s+price|record[- ]low|all[- ]time\s+low|price\s+drop|price\s+cut)\b/i,
  /\b(save\s*(up\s+to\s+)?\$?\d+|\d+%\s*off|\$\d+\s*off|discount(?:ed|s)?|coupon(?:s)?|promo\s+code|clearance)\b/i,
  /\b(black\s+friday|cyber\s+monday|prime\s+day|prime\s+big\s+deal|labor\s+day\s+sale|memorial\s+day\s+sale)\b/i,
  /\b(gift\s+guide|gift\s+ideas?|holiday\s+gifts?|best\s+gifts?|buying\s+guide|where\s+to\s+buy|best\s+(?:[\w-]+\s+){1,5}to\s+buy|favorite\s+(?:[\w-]+\s+){1,4}things|shop\s+now|limited[- ]time\s+offer)\b/i,
  /\b(amazon|walmart|best\s+buy|target|costco)\s+(is\s+selling|has|deal|sale|discount|offers?)\b/i,
  /\b(promo[çc][ãa]o|promo[çc][õo]es|desconto|descontos|cupom|cupons|oferta(?:s)?|achados|melhor\s+pre[çc]o|menor\s+pre[çc]o|pre[çc]o\s+baixo|onde\s+comprar|vale\s+a\s+pena\s+comprar|em\s+promo[çc][ãa]o|custa\s+menos|cashback|frete\s+gr[áa]tis|guia\s+de\s+(compras|presentes))\b/i,
  /\b(netflix|disney\+|prime\s+video|globoplay|hbo\s+max|paramount\+|filme|filmes|s[ée]rie|s[ée]ries|novela|trailer|temporada|epis[óo]dio|bilheteria|cinema|bbb|big\s+brother|futebol|campeonato|hor[óo]scopo|fofoca|celebridade|famosos|reality\s+show|oscar|grammy)\b/i,
];

// Relevance allowlist for generalist tech feeds (EN + PT)
const TECH_RELEVANCE_PATTERN =
  /\b(software|qa|quality|qualidade|test(?:ing|s|er|e|es)?|automation|automa[çc][ãa]o|playwright|cypress|selenium|bug(?:s)?|ai|ia|artificial\s+intelligence|intelig[êe]ncia\s+artificial|llm|gpt|chatgpt|claude|gemini|copilot|model(?:s|os?)?|agent(?:s|ic|es?)?|machine\s+learning|code|c[óo]digo|coding|developer(?:s)?|desenvolvimento|programa[çc][ãa]o|engineering|engenharia|engineer(?:s)?|architecture|arquitetura|devops|ci\/cd|cloud|nuvem|api(?:s)?|open[- ]source|github|git|linux|security|seguran[çc]a|cybersecurity|ciberseguran[çc]a|vulnerability|vulnerabilidade|privacy|privacidade|lgpd|gdpr|golpe|fraude|phishing|accessibility|acessibilidade|a11y|wcag|ux|ui|usability|usabilidade|design\s+system|frontend|backend|browser|navegador|chrome|firefox|safari|web|css|html|javascript|typescript|python|rust|database|performance|observability|data|dados|startup|regulation|regula[çc][ãa]o|ethics|[ée]tica|copyright|copyrighted|antitrust|google|microsoft|apple|meta|openai|anthropic|nvidia|amazon\s+web\s+services|aws|vercel|cloudflare|android|ios|windows|aplicativo|sistema|sistemas|tecnologia|algoritmo|chip|processador|servidor|whatsapp|pix)\b/i;

export function isShoppingOrPromoItem(input: {
  title: string;
  summary: string;
  url: string;
  categories?: string[];
}): boolean {
  if (SHOPPING_URL_PATTERNS.some((rx) => rx.test(input.url))) {
    return true;
  }

  if (
    input.categories?.some((cat) =>
      SHOPPING_CATEGORY_PATTERNS.some((rx) => rx.test(cat.trim()))
    )
  ) {
    return true;
  }

  const combined = `${input.title} ${input.summary}`;
  return SHOPPING_TEXT_PATTERNS.some((rx) => rx.test(combined));
}

export function isRelevantTechNews(input: {
  title: string;
  summary: string;
  categories?: string[];
}): boolean {
  const combined = `${input.title} ${input.summary} ${(input.categories ?? []).join(" ")}`;
  return TECH_RELEVANCE_PATTERN.test(combined);
}

function safeFromCodePoint(code: number): string {
  if (
    !Number.isInteger(code) ||
    code < 0x20 ||
    code > 0x10ffff ||
    (code >= 0xd800 && code <= 0xdfff)
  ) {
    return "";
  }
  return String.fromCodePoint(code);
}

function decodeEntities(input: string): string {
  // Decode &amp; LAST to prevent double-unescaping (CWE-116)
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&nbsp;/gi, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d{1,7});/g, (_, num) => safeFromCodePoint(Number(num)))
    .replace(/&#x([0-9a-fA-F]{1,6});/g, (_, hex) =>
      safeFromCodePoint(parseInt(hex, 16))
    )
    .replace(/&amp;/g, "&");
}

function stripHtml(input: string): string {
  return decodeEntities(input)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extracts readable multi-paragraph plain text from HTML content.
 */
function htmlToParagraphs(input: string): string {
  const decoded = decodeEntities(input)
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<figure\b[\s\S]*?<\/figure>/gi, "\n\n")
    .replace(/<\/(p|div|h[1-6]|li|blockquote|section|article)>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, " ");

  const paragraphs = decoded
    .split(/\n{2,}/)
    .map((p) => p.replace(/[ \t\r\n]+/g, " ").trim())
    .filter((p) => p.length > 0);

  return paragraphs.join("\n\n");
}

export function truncateAtWordBoundary(text: string, maxLen: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;

  const sliced = trimmed.slice(0, maxLen);
  const lastSpace = Math.max(
    sliced.lastIndexOf(" "),
    sliced.lastIndexOf("\n")
  );
  const cleanCut = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.replace(/[,;:\-–—\s]+$/, "")}…`;
}

function extractTag(block: string, tagName: string): string {
  const rx = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    "i"
  );
  const match = block.match(rx);
  return match ? match[1].trim() : "";
}

function extractCategories(block: string): string[] {
  const categories: string[] = [];

  // RSS <category>...</category>
  const rssCats = block.match(/<category(?:\s[^>]*)?>[\s\S]*?<\/category>/gi) ?? [];
  for (const tag of rssCats) {
    const text = stripHtml(tag);
    if (text) categories.push(text);
  }

  // Atom <category term="..." label="..." />
  const atomCats = block.match(/<category\b[^>]*>/gi) ?? [];
  for (const tag of atomCats) {
    const term = tag.match(/\bterm=["']([^"']+)["']/i)?.[1];
    const label = tag.match(/\blabel=["']([^"']+)["']/i)?.[1];
    if (term) categories.push(decodeEntities(term).trim());
    if (label) categories.push(decodeEntities(label).trim());
  }

  return categories;
}

function extractAtomLink(block: string): string {
  const linkTags = block.match(/<link\b[^>]{1,1000}>/gi) ?? [];
  let fallbackHref = "";

  for (const tag of linkTags) {
    const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];
    if (!fallbackHref) fallbackHref = href;
    if (/\brel=["']alternate["']/i.test(tag)) {
      return href;
    }
  }

  return fallbackHref;
}

function isPrivateOrReservedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    return true;
  }

  // IPv4 literal check (loopback, private, link-local, CGNAT, 0.0.0.0/8)
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  // IPv6 loopback, unspecified, ULA (fc00::/7), link-local (fe80::/10), IPv4-mapped
  if (host.includes(":")) {
    if (
      host === "::" ||
      host === "::1" ||
      host.startsWith("fc") ||
      host.startsWith("fd") ||
      host.startsWith("fe8") ||
      host.startsWith("fe9") ||
      host.startsWith("fea") ||
      host.startsWith("feb") ||
      host.startsWith("::ffff:")
    ) {
      return true;
    }
  }

  return false;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (isPrivateOrReservedHost(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

const MAX_REDIRECTS = 3;

async function fetchFeedSafely(
  initialUrl: string,
  options?: { forceRefresh?: boolean }
): Promise<Response> {
  let currentUrl = initialUrl;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (!isSafeHttpUrl(currentUrl)) {
      throw new Error("Blocked unsafe feed URL");
    }

    const response = await fetch(currentUrl, {
      ...(options?.forceRefresh
        ? { cache: "no-store" as const }
        : { next: { revalidate: 7200 } }),
      redirect: "manual",
      headers: {
        "User-Agent": "QAlemDoCodigo-NewsReader/1.0 (+https://qalemdocodigo.dev)",
        Accept:
          "application/rss+xml, application/atom+xml, application/xml, text/xml",
      },
      signal: AbortSignal.timeout(6000),
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location || hop === MAX_REDIRECTS) {
        throw new Error("Invalid or excessive redirects");
      }
      currentUrl = new URL(location, currentUrl).toString();
      continue;
    }

    return response;
  }

  throw new Error("Too many redirects");
}

async function readResponseTextWithLimit(
  response: Response,
  maxBytes: number
): Promise<string> {
  const contentLength = response.headers.get("content-length");
  if (contentLength && Number(contentLength) > maxBytes) {
    throw new Error("Response exceeds maximum allowed size");
  }

  if (!response.body) {
    const text = await response.text();
    if (Buffer.byteLength(text, "utf8") > maxBytes) {
      throw new Error("Response exceeds maximum allowed size");
    }
    return text;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        throw new Error("Response exceeds maximum allowed size");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8").decode(merged);
}

function parseSafeIsoDate(rawDate: string): string {
  if (!rawDate) return "";
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString();
}

function buildTextFields(rawShort: string, rawFull: string): {
  summary: string;
  excerpt: string;
} {
  const fullParagraphs = htmlToParagraphs(rawFull || rawShort);
  const shortPlain = stripHtml(rawShort || rawFull);

  const excerptSource =
    fullParagraphs.length >= shortPlain.length ? fullParagraphs : shortPlain;
  const excerpt = truncateAtWordBoundary(excerptSource, EXCERPT_MAX_LEN);

  const summarySource = shortPlain || excerpt.replace(/\n+/g, " ");
  const summary = truncateAtWordBoundary(summarySource, SUMMARY_MAX_LEN);

  return { summary, excerpt };
}

export function parseFeedXml(xml: string, feed: FeedConfig): NewsItem[] {
  const items: NewsItem[] = [];
  const maxPerFeed = 6;

  // RSS <item> blocks
  const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  for (const block of rssMatches.slice(0, 15)) {
    if (items.length >= maxPerFeed) break;

    const title = stripHtml(extractTag(block, "title"));
    const rawLink = decodeEntities(extractTag(block, "link")).trim();
    const rawDesc = extractTag(block, "description");
    const rawContent = extractTag(block, "content:encoded");
    const categories = extractCategories(block);
    const { summary, excerpt } = buildTextFields(rawDesc, rawContent || rawDesc);

    const rawDate =
      extractTag(block, "pubDate") ||
      extractTag(block, "dc:date") ||
      extractTag(block, "published");
    const publishedAt = parseSafeIsoDate(rawDate);

    if (!title || !isSafeHttpUrl(rawLink)) continue;
    if (isShoppingOrPromoItem({ title, summary, url: rawLink, categories })) continue;
    if (
      feed.requireRelevance &&
      !isRelevantTechNews({ title, summary, categories })
    ) {
      continue;
    }

    items.push({
      id: `${feed.source}-${rawLink}`,
      title,
      summary,
      excerpt,
      url: rawLink,
      source: feed.source,
      category: feed.category,
      originalLanguage: feed.originalLanguage,
      publishedAt,
    });
  }

  // Atom <entry> blocks (Google Testing Blog, Martin Fowler, The Verge AI, etc.)
  if (items.length === 0) {
    const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [];
    for (const block of atomMatches.slice(0, 15)) {
      if (items.length >= maxPerFeed) break;

      const title = stripHtml(extractTag(block, "title"));
      const rawLink = decodeEntities(extractAtomLink(block)).trim();
      const rawSummary = extractTag(block, "summary");
      const rawContent = extractTag(block, "content");
      const categories = extractCategories(block);
      const { summary, excerpt } = buildTextFields(
        rawSummary,
        rawContent || rawSummary
      );

      const rawDate =
        extractTag(block, "published") || extractTag(block, "updated");
      const publishedAt = parseSafeIsoDate(rawDate);

      if (!title || !isSafeHttpUrl(rawLink)) continue;
      if (isShoppingOrPromoItem({ title, summary, url: rawLink, categories })) continue;
      if (
        feed.requireRelevance &&
        !isRelevantTechNews({ title, summary, categories })
      ) {
        continue;
      }

      items.push({
        id: `${feed.source}-${rawLink}`,
        title,
        summary,
        excerpt,
        url: rawLink,
        source: feed.source,
        category: feed.category,
        originalLanguage: feed.originalLanguage,
        publishedAt,
      });
    }
  }

  return items;
}

function sortByDateDesc(a: NewsItem, b: NewsItem): number {
  const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
  const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
  return timeB - timeA;
}

/**
 * Deduplicates and balances items across QA, UX, and Tech so high-volume
 * generalist portals never crowd out QA & UX feeds.
 */
export function selectBalancedNews(collected: NewsItem[]): NewsItem[] {
  const seen = new Set<string>();
  const unique = collected.filter((item) => {
    const normalizedUrl = item.url.replace(/\/$/, "").toLowerCase();
    if (seen.has(normalizedUrl)) return false;
    seen.add(normalizedUrl);
    return true;
  });

  const byCategory: Record<NewsCategory, NewsItem[]> = {
    qa: [],
    ux: [],
    tech: [],
  };

  for (const item of unique) {
    byCategory[item.category].push(item);
  }

  for (const cat of ["qa", "ux", "tech"] as const) {
    byCategory[cat].sort(sortByDateDesc);
  }

  const selected: NewsItem[] = [];
  const leftovers: NewsItem[] = [];

  for (const cat of ["qa", "ux", "tech"] as const) {
    selected.push(...byCategory[cat].slice(0, MAX_ITEMS_PER_CATEGORY));
    leftovers.push(...byCategory[cat].slice(MAX_ITEMS_PER_CATEGORY));
  }

  if (selected.length < MAX_TOTAL_ITEMS && leftovers.length > 0) {
    leftovers.sort(sortByDateDesc);
    selected.push(...leftovers.slice(0, MAX_TOTAL_ITEMS - selected.length));
  }

  return selected.sort(sortByDateDesc).slice(0, MAX_TOTAL_ITEMS);
}

async function translateSnippet(
  text: string,
  sourceLang: Locale,
  targetLang: Locale
): Promise<{ text: string; ok: boolean }> {
  if (!text || sourceLang === targetLang) return { text, ok: true };
  const tl = targetLang === "pt" ? "pt-BR" : targetLang;

  // Keep GET query URI safely below server URI limits
  let candidate = text.trim();
  let encoded = encodeURIComponent(candidate);
  if (encoded.length > MAX_TRANSLATE_ENCODED_LEN) {
    candidate = truncateAtWordBoundary(candidate, 900);
    encoded = encodeURIComponent(candidate);
    if (encoded.length > MAX_TRANSLATE_ENCODED_LEN) {
      return { text, ok: false };
    }
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${tl}&dt=t&q=${encoded}`;
    const res = await fetch(url, {
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return { text, ok: false };
    const rawBody = await readResponseTextWithLimit(
      res,
      MAX_TRANSLATE_RESPONSE_BYTES
    );
    const data = JSON.parse(rawBody);
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const joined = data[0]
        .map((seg: unknown) =>
          Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""
        )
        .join("")
        .trim();
      if (joined) return { text: joined, ok: true };
    }
    return { text, ok: false };
  } catch {
    return { text, ok: false };
  }
}

async function translateItems(
  items: NewsItem[],
  targetLocale: Locale
): Promise<NewsItem[]> {
  const results: NewsItem[] = new Array(items.length);
  const concurrency = 4;
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const idx = cursor++;
      const item = items[idx];

      if (item.originalLanguage === targetLocale) {
        results[idx] = { ...item, translated: false };
        continue;
      }

      const bodySource = item.excerpt || item.summary;
      const [titleRes, bodyRes] = await Promise.all([
        translateSnippet(item.title, item.originalLanguage, targetLocale),
        bodySource
          ? translateSnippet(bodySource, item.originalLanguage, targetLocale)
          : Promise.resolve({ text: "", ok: true }),
      ]);

      const translatedExcerpt = bodyRes.text;
      const translatedSummary = translatedExcerpt
        ? truncateAtWordBoundary(
            translatedExcerpt.replace(/\n+/g, " "),
            SUMMARY_MAX_LEN
          )
        : item.summary;

      results[idx] = {
        ...item,
        title: titleRes.text,
        summary: translatedSummary,
        excerpt: translatedExcerpt || item.excerpt,
        translated: titleRes.ok && bodyRes.ok,
      };
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
  );

  return results;
}

export async function fetchGlobalTechNews(
  targetLocale: Locale = "en",
  options?: { forceRefresh?: boolean; bypassCooldown?: boolean }
): Promise<NewsPayload> {
  const now = Date.now();
  const cached = localeCache.get(targetLocale);

  if (cached && !options?.bypassCooldown) {
    const withinTtl = cached.expiresAt > now;
    const withinCooldown = now - cached.fetchedAt < REFRESH_COOLDOWN_MS;
    if (withinTtl && (!options?.forceRefresh || withinCooldown)) {
      return cached.data;
    }
  }

  const existingFlight = inFlightFetches.get(targetLocale);
  if (existingFlight) {
    return existingFlight;
  }

  const fetchPromise = (async (): Promise<NewsPayload> => {
    const results = await Promise.allSettled(
      NEWS_FEEDS.map(async (feed) => {
        const response = await fetchFeedSafely(feed.url, options);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const xml = await readResponseTextWithLimit(response, MAX_FEED_BYTES);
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

    const baseItems =
      collected.length === 0 ? FALLBACK_NEWS : selectBalancedNews(collected);

    const localizedItems = await translateItems(baseItems, targetLocale);

    const payload: NewsPayload = {
      items: localizedItems,
      updatedAt: new Date().toISOString(),
      liveSources,
    };

    const finishedAt = Date.now();
    localeCache.set(targetLocale, {
      fetchedAt: finishedAt,
      expiresAt: finishedAt + CACHE_TTL_MS,
      data: payload,
    });

    return payload;
  })();

  inFlightFetches.set(targetLocale, fetchPromise);
  try {
    return await fetchPromise;
  } finally {
    inFlightFetches.delete(targetLocale);
  }
}
