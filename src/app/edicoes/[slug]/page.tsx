import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FlaskConical,
  ShieldCheck,
  Calendar,
  Clock,
  User,
} from "lucide-react";
import { EDITIONS, getPillarInfo } from "@/data/editions";
import { getArticleBackup } from "@/data/articleBackups";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import {
  DownloadBackupButton,
  ReadingProgressBar,
} from "@/components/ArticleBackupActions";

export function generateStaticParams() {
  return EDITIONS.map((ed) => ({ slug: ed.slug }));
}

export default async function EditionBackupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = EDITIONS.findIndex((e) => e.slug === slug);
  if (idx === -1) notFound();

  const edition = EDITIONS[idx];
  const pillar = getPillarInfo(edition.pillar);
  const fullContent = getArticleBackup(edition.slug);
  const prevEdition = idx > 0 ? EDITIONS[idx - 1] : null;
  const nextEdition = idx < EDITIONS.length - 1 ? EDITIONS[idx + 1] : null;

  return (
    <>
      <ReadingProgressBar />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-8">
        {/* Back link */}
        <div>
          <Link
            href="/edicoes"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold hover:underline"
            style={{ color: "var(--accent-emerald)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar para todas as edições
          </Link>
        </div>

        {/* Header */}
        <header
          className="space-y-4 pb-6 border-b"
          style={{ borderColor: "var(--border-subtle)" }}
          data-qa-note="Backup fiel local + Controle de Conforto Cognitivo ativo"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-bold"
              style={{
                backgroundColor: "color-mix(in oklch, var(--accent-emerald) 16%, transparent)",
                color: "var(--accent-emerald)",
                border: "1px solid color-mix(in oklch, var(--accent-emerald) 35%, transparent)",
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Edição Oficial • QAlém do Código
            </span>
            <span
              className="rounded-full px-3 py-1 font-bold"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: pillar.accent,
                border: "1px solid var(--border-subtle)",
              }}
            >
              {pillar.label}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            {edition.title}
          </h1>

          <div
            className="flex flex-wrap items-center gap-4 text-xs font-mono"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              Diogo Augusto
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {edition.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {edition.readTime} de leitura
            </span>
          </div>

          {/* Dual Actions: Read on LinkedIn + Download .md Backup */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={edition.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
            >
              Ler publicação original no LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <DownloadBackupButton
              slug={edition.slug}
              title={edition.title}
              date={edition.date}
              linkedinUrl={edition.linkedinUrl}
              content={fullContent}
            />

            {edition.relatedLab && (
              <Link
                href={edition.relatedLab.href}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                style={{
                  backgroundColor: "color-mix(in oklch, var(--accent-cyan) 16%, transparent)",
                  color: "var(--accent-cyan)",
                }}
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                {edition.relatedLab.label}
              </Link>
            )}
          </div>
        </header>

        {/* Full Verbatim Article Body */}
        <div
          className="rounded-3xl p-6 sm:p-10"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <ArticleMarkdown content={fullContent} />
        </div>

        {/* Footer LinkedIn Discussion CTA */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <div className="space-y-1">
            <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-emerald)" }}>
              Vamos continuar essa conversa?
            </p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Gostou desta edição ou já viveu algo parecido no seu time? Deixe seu comentário e compartilhe sua visão com a comunidade lá no LinkedIn!
            </p>
          </div>
          <a
            href={edition.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold shrink-0 transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
          >
            Comentar no LinkedIn
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Navegação entre edições"
          className="grid gap-4 sm:grid-cols-2 pt-2"
        >
          {prevEdition ? (
            <Link
              href={`/edicoes/${prevEdition.slug}`}
              className="rounded-2xl p-4 space-y-1 transition-colors hover:opacity-90"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <span className="text-[11px] font-mono inline-flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                <ArrowLeft className="h-3 w-3" /> Edição mais recente
              </span>
              <p className="text-sm font-bold line-clamp-2">{prevEdition.title}</p>
            </Link>
          ) : (
            <div />
          )}

          {nextEdition && (
            <Link
              href={`/edicoes/${nextEdition.slug}`}
              className="rounded-2xl p-4 space-y-1 text-right transition-colors hover:opacity-90"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <span className="text-[11px] font-mono inline-flex items-center justify-end gap-1" style={{ color: "var(--text-muted)" }}>
                Edição anterior <ArrowRight className="h-3 w-3" />
              </span>
              <p className="text-sm font-bold line-clamp-2">{nextEdition.title}</p>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
