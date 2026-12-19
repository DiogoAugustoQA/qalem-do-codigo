import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink,
  Heart,
  MapPin,
  Briefcase,
  ArrowRight,
  GraduationCap,
  Award,
  Sparkles,
} from "lucide-react";
import { EDITIONS, NEWSLETTER_URL } from "@/data/editions";
import { getPillars } from "@/data/editionsI18n";
import { getAbout } from "@/data/aboutI18n";
import { DEFAULT_LOCALE, Locale, isLocale, localePath } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDict(locale);
  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
  };
}

export default async function SobrePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = getDict(locale);
  const t = dict.about;
  const about = getAbout(locale);
  const pillars = getPillars(locale);
  const profileHref = about.profileUrl || NEWSLETTER_URL;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-12">
      {/* Header / Identity */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div
          aria-hidden="true"
          className="h-24 w-24 shrink-0 rounded-3xl flex items-center justify-center text-3xl font-extrabold"
          style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
        >
          {about.initials}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-emerald)" }}>
            {t.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{about.name}</h1>
          <p className="text-base font-semibold" style={{ color: "var(--text-secondary)" }}>
            {about.headline}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: "var(--text-muted)" }}>
            {about.role && (
              <li className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                {about.role}
                {about.company ? ` · ${about.company}` : ""}
              </li>
            )}
            {about.location && (
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {about.location}
              </li>
            )}
            {about.experience && (
              <li className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {about.experience}
              </li>
            )}
          </ul>
        </div>
      </header>

      {/* Bio / Story */}
      <section className="space-y-4 max-w-3xl" aria-labelledby="historia">
        <h2 id="historia" className="text-xl font-extrabold">
          {t.storyTitle}
        </h2>
        {about.bio.map((p) => (
          <p key={p} className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {p}
          </p>
        ))}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={profileHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold"
            style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
          >
            {t.connectLinkedIn}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold"
            style={{ border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
          >
            {t.subscribeNewsletter}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href={localePath(locale, "/edicoes")}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold"
            style={{ border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
          >
            {t.readEditions(EDITIONS.length)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Professional Journey */}
      <section className="space-y-4" aria-labelledby="trajetoria">
        <h2 id="trajetoria" className="text-xl font-extrabold flex items-center gap-2">
          <Briefcase className="h-5 w-5" style={{ color: "var(--accent-emerald)" }} aria-hidden="true" />
          {t.careerTitle}
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {about.career.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="rounded-2xl p-5 space-y-1.5"
              style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
            >
              <p className="text-xs font-mono font-bold" style={{ color: "var(--accent-emerald)" }}>
                {item.period} · {item.organization}
              </p>
              <h3 className="font-extrabold">{item.role}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {item.summary}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Education & Certifications */}
      <section className="grid gap-6 md:grid-cols-2" aria-labelledby="formacao">
        <div
          className="rounded-2xl p-6 space-y-4"
          style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
        >
          <h2 id="formacao" className="text-lg font-extrabold flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: "var(--accent-cyan)" }} aria-hidden="true" />
            {t.educationTitle}
          </h2>
          <ul className="space-y-3.5">
            {about.education.map((ed) => (
              <li key={ed.degree} className="space-y-0.5">
                <p className="text-xs font-mono font-bold" style={{ color: "var(--accent-cyan)" }}>
                  {ed.period} · {ed.institution}
                </p>
                <p className="text-sm font-extrabold">{ed.degree}</p>
                {ed.note && (
                  <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                    {ed.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl p-6 space-y-4"
          style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
        >
          <h2 className="text-lg font-extrabold flex items-center gap-2">
            <Award className="h-5 w-5" style={{ color: "var(--accent-amber)" }} aria-hidden="true" />
            {t.certificationsTitle}
          </h2>
          <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
            {about.certifications.map((cert) => (
              <li key={cert} className="flex items-start gap-2">
                <span style={{ color: "var(--accent-amber)" }} aria-hidden="true">
                  •
                </span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Beliefs */}
      <section className="space-y-4" aria-labelledby="crencas">
        <h2 id="crencas" className="text-xl font-extrabold">
          {t.beliefsTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {about.beliefs.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl p-5 space-y-1.5"
              style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
            >
              <h3 className="font-extrabold flex items-center gap-2">
                <Heart className="h-4 w-4" style={{ color: "var(--accent-coral)" }} aria-hidden="true" />
                {b.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Topics */}
      <section className="space-y-4" aria-labelledby="temas">
        <h2 id="temas" className="text-xl font-extrabold">
          {t.topicsTitle}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {about.topics.map((topic) => (
            <li
              key={topic}
              className="rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
              style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-cyan)" }}
            >
              {topic}
            </li>
          ))}
        </ul>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm" style={{ color: "var(--text-secondary)" }}>
          {pillars.map((p) => (
            <li key={p.id}>
              <strong style={{ color: "var(--text-primary)" }}>{p.label}:</strong> {p.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
