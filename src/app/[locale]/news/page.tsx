import type { Metadata } from "next";
import { QalemNewsApp } from "@/components/news/QalemNewsApp";
import { DEFAULT_LOCALE, Locale, isLocale } from "@/i18n/config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const titles: Record<Locale, string> = {
    pt: "QAlém News — Notícias de QA & Tech + Artigos",
    en: "QAlém News — QA & Tech News + Articles",
    es: "QAlém News — Noticias de QA y Tech + Artículos",
  };

  const descriptions: Record<Locale, string> = {
    pt: "App focado em notícias de QA & Tecnologia e nos artigos publicados da newsletter QAlém do Código, com leitura facilitada.",
    en: "Focused reading app for global QA & Tech news and published QAlém do Código newsletter articles, with easy-reading comfort.",
    es: "App enfocada en noticias de QA y Tecnología y en los artículos publicados de la newsletter QAlém do Código, con lectura facilitada.",
  };

  return {
    title: titles[locale],
    description: descriptions[locale],
    manifest: "/news-manifest.webmanifest",
  };
}

export default function NewsAppPage() {
  return <QalemNewsApp />;
}
