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
import { ABOUT } from "@/data/about";
import { EDITIONS, NEWSLETTER_URL, PILLARS } from "@/data/editions";

export const metadata: Metadata = {
  title: "Sobre Diogo Augusto | QAlém do Código",
  description: `${ABOUT.name} — ${ABOUT.headline}. Conheça a trajetória profissional, formação e a proposta do QAlém do Código.`,
};

export default function SobrePage() {
  const profileHref = ABOUT.profileUrl || NEWSLETTER_URL;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-12">
      {/* Cabeçalho / Identidade */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div
          aria-hidden="true"
          className="h-24 w-24 shrink-0 rounded-3xl flex items-center justify-center text-3xl font-extrabold"
          style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
        >
          {ABOUT.initials}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-emerald)" }}>
            Sobre o autor
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{ABOUT.name}</h1>
          <p className="text-base font-semibold" style={{ color: "var(--text-secondary)" }}>
            {ABOUT.headline}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: "var(--text-muted)" }}>
            {ABOUT.role && (
              <li className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                {ABOUT.role}
                {ABOUT.company ? ` · ${ABOUT.company}` : ""}
              </li>
            )}
            {ABOUT.location && (
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {ABOUT.location}
              </li>
            )}
            {ABOUT.experience && (
              <li className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {ABOUT.experience}
              </li>
            )}
          </ul>
        </div>
      </header>

      {/* Bio / História */}
      <section className="space-y-4 max-w-3xl" aria-labelledby="historia">
        <h2 id="historia" className="text-xl font-extrabold">
          Quem sou e por que o QAlém do Código existe
        </h2>
        {ABOUT.bio.map((p) => (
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
            Conectar no LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={NEWSLETTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold"
            style={{ border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
          >
            Assinar a newsletter
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/edicoes"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold"
            style={{ border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
          >
            Ler as {EDITIONS.length} edições
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Trajetória Profissional */}
      <section className="space-y-4" aria-labelledby="trajetoria">
        <h2 id="trajetoria" className="text-xl font-extrabold flex items-center gap-2">
          <Briefcase className="h-5 w-5" style={{ color: "var(--accent-emerald)" }} aria-hidden="true" />
          Trajetória profissional
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {ABOUT.career.map((item) => (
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

      {/* Formação e Certificações */}
      <section className="grid gap-6 md:grid-cols-2" aria-labelledby="formacao">
        <div
          className="rounded-2xl p-6 space-y-4"
          style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
        >
          <h2 id="formacao" className="text-lg font-extrabold flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: "var(--accent-cyan)" }} aria-hidden="true" />
            Formação acadêmica
          </h2>
          <ul className="space-y-3.5">
            {ABOUT.education.map((ed) => (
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
            Certificações e formação complementar
          </h2>
          <ul className="space-y-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
            {ABOUT.certifications.map((cert) => (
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

      {/* Crenças */}
      <section className="space-y-4" aria-labelledby="crencas">
        <h2 id="crencas" className="text-xl font-extrabold">
          No que eu acredito
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ABOUT.beliefs.map((b) => (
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

      {/* Temas */}
      <section className="space-y-4" aria-labelledby="temas">
        <h2 id="temas" className="text-xl font-extrabold">
          Sobre o que eu escrevo
        </h2>
        <ul className="flex flex-wrap gap-2">
          {ABOUT.topics.map((t) => (
            <li
              key={t}
              className="rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
              style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-cyan)" }}
            >
              {t}
            </li>
          ))}
        </ul>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm" style={{ color: "var(--text-secondary)" }}>
          {PILLARS.map((p) => (
            <li key={p.id}>
              <strong style={{ color: "var(--text-primary)" }}>{p.label}:</strong> {p.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
