"use client";

import React, { useEffect, useState } from "react";
import { Download, Check } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { getDict } from "@/i18n/dictionaries";

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-1 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full transition-[width] duration-150"
        style={{
          width: `${progress}%`,
          backgroundColor: "var(--accent-emerald)",
        }}
      />
    </div>
  );
}

export function DownloadBackupButton({
  slug,
  title,
  date,
  linkedinUrl,
  content,
}: {
  slug: string;
  title: string;
  date: string;
  linkedinUrl: string;
  content: string;
}) {
  const locale = useLocale();
  const dict = getDict(locale);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const authorLabel = locale === "en" ? "Author" : "Autor";
    const dateLabel = locale === "en" ? "Date" : locale === "es" ? "Fecha" : "Data";
    const origLabel =
      locale === "en"
        ? "Original on LinkedIn"
        : locale === "es"
        ? "Original en LinkedIn"
        : "Original no LinkedIn";

    const fullMd = `# ${title}\n\n**${authorLabel}:** Diogo Augusto  \n**${dateLabel}:** ${date}  \n**${origLabel}:** ${linkedinUrl}\n\n---\n\n${content}\n`;
    const blob = new Blob([fullMd], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `qalem-do-codigo-${slug}-${locale}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors"
      style={{
        backgroundColor: "var(--bg-surface)",
        color: "var(--text-primary)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      {downloaded ? (
        <>
          <Check className="h-3.5 w-3.5" style={{ color: "var(--accent-emerald)" }} />
          {dict.editions.downloadedMd}
        </>
      ) : (
        <>
          <Download className="h-3.5 w-3.5" />
          {dict.editions.downloadMd}
        </>
      )}
    </button>
  );
}
