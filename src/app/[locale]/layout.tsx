import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { CognitiveProvider } from "@/context/CognitiveContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  Locale,
  isLocale,
} from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDict(locale);
  const meta = LOCALE_META[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: "/icon-192.png",
      apple: "/icon-192.png",
    },
    alternates: {
      canonical: locale === DEFAULT_LOCALE ? "/" : `/${locale}`,
      languages: {
        "pt-BR": "/",
        en: "/en",
        es: "/es",
      },
    },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      siteName: "QAlém do Código",
      title: dict.meta.ogTitle,
      description: dict.meta.ogDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.twitterTitle,
      description: dict.meta.twitterDescription,
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;
  const htmlLang = LOCALE_META[locale].htmlLang;
  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiScriptUrl =
    process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";

  return (
    <html lang={htmlLang} data-theme="dark" suppressHydrationWarning>
      <head>
        {umamiWebsiteId ? (
          <script
            defer
            src={umamiScriptUrl}
            data-website-id={umamiWebsiteId}
          />
        ) : null}
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <LocaleProvider locale={locale}>
          <CognitiveProvider>
            <Navbar />
            <main id="conteudo-principal" className="flex-1">
              {children}
            </main>
            <Footer />
            <SiteAnalytics />
          </CognitiveProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
