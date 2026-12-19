import { NextRequest, NextResponse } from "next/server";
import { fetchGlobalTechNews } from "@/lib/techNews";
import { DEFAULT_LOCALE, Locale, isLocale } from "@/i18n/config";

export async function GET(request: NextRequest) {
  const rawLang = request.nextUrl.searchParams.get("lang") ?? DEFAULT_LOCALE;
  const locale: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";

  try {
    const data = await fetchGlobalTechNews(locale, { forceRefresh });
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": forceRefresh
          ? "no-store"
          : "public, s-maxage=7200, stale-while-revalidate=3600",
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
