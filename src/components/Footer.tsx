"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NEWSLETTER_URL } from "@/data/editions";
import { useLocale } from "@/context/LocaleContext";
import { localePath, stripLocaleFromPathname } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export function Footer() {
  const pathname = usePathname();
  const locale = useLocale();
  const dict = getDict(locale);
  const t = dict.footer;

  if (stripLocaleFromPathname(pathname).startsWith("/news")) {
    return null;
  }

  return (
    <footer
      className="mt-20 border-t"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <BrandLogo size={34} />
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {t.descriptionPrefix}
              <strong>Diogo Augusto</strong>
              {t.descriptionSuffix}
            </p>
            <div
              className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-mono"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: "var(--accent-emerald)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {t.badge}
            </div>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>
              {t.exploreTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href={localePath(locale, "/edicoes")}
                  className="hover:underline"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.linkEditions}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/labs")}
                  className="hover:underline"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.linkLabs}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/kids")}
                  className="hover:underline"
                  style={{ color: "var(--accent-amber)" }}
                >
                  {t.linkKids}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/#novidades")}
                  className="hover:underline"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.linkUpdates}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/sobre")}
                  className="hover:underline"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t.linkAbout}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-muted)" }}>
              {t.communityTitle}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {t.communityPrefix}
              <strong>{t.communityHighlight}</strong>
              {t.communitySuffix}
            </p>
            <a
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
            >
              {t.followLinkedIn}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="mt-10 border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
        >
          <p>
            © {new Date().getFullYear()} {t.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
