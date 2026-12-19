import { NextRequest, NextResponse } from "next/server";
import { fetchGlobalTechNews } from "@/lib/techNews";
import { DEFAULT_LOCALE, Locale, isLocale } from "@/i18n/config";

export async function GET(request: NextRequest) {
  const rawLang = request.nextUrl.searchParams.get("lang") ?? DEFAULT_LOCALE;
  const locale: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;

  try {
    const data = await fetchGlobalTechNews(locale);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=7200, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { items: [], updatedAt: new Date().toISOString(), liveSources: 0 },
      { status: 200 }
    );
  }
}
