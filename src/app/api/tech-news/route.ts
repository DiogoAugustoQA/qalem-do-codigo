import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { fetchGlobalTechNews } from "@/lib/techNews";
import { DEFAULT_LOCALE, Locale, isLocale } from "@/i18n/config";

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 30;
const MAX_TRACKED_IPS = 1000;

const ipWindowMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  // Prefer edge-set headers that cannot be spoofed by end clients
  const edgeIp =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-real-ip")?.trim();
  if (edgeIp) return edgeIp;

  // Fallback to the rightmost x-forwarded-for entry (added by the closest trusted proxy)
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const rightmost = parts[parts.length - 1];
    if (rightmost) return rightmost;
  }

  return "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  if (ipWindowMap.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of ipWindowMap.entries()) {
      if (entry.resetAt <= now) ipWindowMap.delete(key);
    }
    // Evict only the oldest 10% (FIFO) instead of clearing all tracked IPs
    if (ipWindowMap.size > MAX_TRACKED_IPS) {
      const evictCount = Math.ceil(MAX_TRACKED_IPS * 0.1);
      let evicted = 0;
      for (const key of ipWindowMap.keys()) {
        ipWindowMap.delete(key);
        evicted += 1;
        if (evicted >= evictCount) break;
      }
    }
  }

  const entry = ipWindowMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    ipWindowMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

function hasValidRefreshSecret(request: NextRequest): boolean {
  const secret = process.env.NEWS_REFRESH_SECRET;
  if (!secret) return false;
  const authHeader = request.headers.get("authorization") ?? "";
  const expected = `Bearer ${secret}`;
  // Hash both sides to fixed 32-byte digests so secret length is never leaked by timing
  const a = createHash("sha256").update(authHeader).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const now = Date.now();
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp, now)) {
    return NextResponse.json(
      {
        error: "Too many requests. Please try again shortly.",
        items: [],
        updatedAt: new Date(now).toISOString(),
        liveSources: 0,
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": "60",
        },
      }
    );
  }

  const rawLang = request.nextUrl.searchParams.get("lang") ?? DEFAULT_LOCALE;
  const locale: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const wantsRefresh = request.nextUrl.searchParams.get("refresh") === "1";
  const authorizedBypass = wantsRefresh && hasValidRefreshSecret(request);

  try {
    // Only authenticated callers may bypass the 2-hour cache TTL
    const data = await fetchGlobalTechNews(locale, {
      forceRefresh: authorizedBypass,
      bypassCooldown: authorizedBypass,
    });

    const cacheControl = authorizedBypass
      ? "no-store"
      : "public, s-maxage=7200, stale-while-revalidate=3600";

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": cacheControl,
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to load news feeds right now.",
        items: [],
        updatedAt: new Date().toISOString(),
        liveSources: 0,
      },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
