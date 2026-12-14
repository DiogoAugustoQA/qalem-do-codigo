"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Accessibility,
  ShieldAlert,
  Sparkles,
  FlaskConical,
  Gamepad2,
  ScanEye,
  ExternalLink,
  Trophy,
  Quote,
} from "lucide-react";
import { EDITIONS, NEWSLETTER_URL, PILLARS, getPillarInfo } from "@/data/editions";
import { useCognitive } from "@/context/CognitiveContext";

const PILLAR_ICONS = {
  cognitiva: Brain,
  acessibilidade: Accessibility,
  etica: ShieldAlert,
  ia: Sparkles,
};

export default function HomePage() {
  const { xrayMode, toggleXrayMode } = useCognitive();
  const featuredEditions = EDITIONS.filter((e) => e.featured);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--border-subtle)" }}>
        <div className="decorative-ambient pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
        <div
          className="decorative-ambient pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, var(--accent-emerald), transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6" data-qa-note="Hierarquia H1 unica + Leitura <= 65ch">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
                style={{
                  backgroundColor: "color-mix(in oklch, var(--accent-emerald) 14%, transparent)",
                  color: "var(--accent-emerald)",
                  border: "1px solid color-mix(in oklch, var(--accent-emerald) 35%, transparent)",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Newsletter + Laboratório Vivo • 680+ leitores no LinkedIn
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
                Qualidade de software{" "}
                <span style={{ color: "var(--accent-emerald)" }}>além do código</span>.
              </h1>

              <p className="text-lg max-w-xl leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                O código passa nos testes — mas funciona para pessoas reais? Explore artigos, laboratórios de QA e jogos educativos para crianças.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/labs"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                  style={{
                    backgroundColor: "var(--accent-emerald)",
                    color: "#042016",
                  }}
                >
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  Explorar Labs de QA
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/kids"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                  style={{
                    backgroundColor: "color-mix(in oklch, var(--accent-amber) 18%, transparent)",
                    color: "var(--accent-amber)",
                    border: "1px solid color-mix(in oklch, var(--accent-amber) 45%, transparent)",
                  }}
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                  Jogar QAlém Kids
                </Link>

                <button
                  type="button"
                  onClick={toggleXrayMode}
                  aria-pressed={xrayMode}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-mono font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: xrayMode ? "var(--accent-amber)" : "var(--bg-surface)",
                    color: xrayMode ? "#111827" : "var(--text-primary)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <ScanEye className="h-4 w-4" aria-hidden="true" />
                  {xrayMode ? "Desligar Raio-X QA" : "Ligar Raio-X QA"}
                </button>
              </div>
            </div>

            {/* Right Interactive Live QA Telemetry Card */}
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 shadow-xl space-y-5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
                data-qa-note="Dogfooding: metricas de empatia visiveis"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-emerald)" }}>
                    Lupa Q&lt;/&gt; • Diagnóstico Humano
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-bold"
                    style={{
                      backgroundColor: "color-mix(in oklch, var(--accent-emerald) 16%, transparent)",
                      color: "var(--accent-emerald)",
                    }}
                  >
                    WCAG 2.2 Ready
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: "Automação de Testes",
                      status: "100% PASS",
                      note: "Verifica se o botão existe",
                      color: "var(--accent-emerald)",
                    },
                    {
                      label: "Carga Cognitiva (NASA-TLX)",
                      status: "Medir no Lab",
                      note: "Verifica se o humano não desistiu",
                      color: "var(--accent-cyan)",
                    },
                    {
                      label: "Empatia & Inclusão",
                      status: "Sem Timeout Cruel",
                      note: "Autonomia para todas as idades",
                      color: "var(--accent-amber)",
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="rounded-xl p-3.5 flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <div>
                        <p className="text-sm font-bold">{row.label}</p>
                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                          {row.note}
                        </p>
                      </div>
                      <span
                        className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-mono font-bold"
                        style={{
                          color: row.color,
                          backgroundColor: "color-mix(in oklch, currentColor 12%, transparent)",
                        }}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <blockquote
                  className="rounded-xl p-4 text-sm italic border-l-4"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--accent-emerald)",
                    color: "var(--text-secondary)",
                  }}
                >
                  &ldquo;Parecer certo é o maior inimigo de estar certo.&rdquo;
                  <footer className="mt-1 text-xs not-italic font-mono" style={{ color: "var(--text-muted)" }}>
                    — Diogo Augusto, QAlém do Código
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" data-qa-note="4 Pilares da Newsletter">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-emerald)" }}>
              Arquitetura Editorial
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Os 4 pilares do QAlém do Código
            </h2>
          </div>
          <Link
            href="/edicoes"
            className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: "var(--accent-emerald)" }}
          >
            Ver todas as {EDITIONS.length} edições
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const count = EDITIONS.filter((e) => e.pillar === pillar.id).length;
            return (
              <Link
                key={pillar.id}
                href={`/edicoes?pilar=${pillar.id}`}
                className="group rounded-2xl p-5 transition-all hover:-translate-y-1 flex flex-col justify-between"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div>
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      color: pillar.accent,
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold group-hover:underline">
                    {pillar.label}
                  </h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {pillar.description}
                  </p>
                </div>
                <p className="mt-4 text-xs font-mono font-bold" style={{ color: pillar.accent }}>
                  {count} edições publicadas →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Kids Arcade Spotlight Banner */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div
          className="rounded-3xl p-8 sm:p-10 relative overflow-hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "2px solid color-mix(in oklch, var(--accent-amber) 45%, transparent)",
          }}
          data-qa-note="Area Kids: alvos >= 48px + zero coleta de dados"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-4">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono font-bold"
                style={{
                  backgroundColor: "color-mix(in oklch, var(--accent-amber) 18%, transparent)",
                  color: "var(--accent-amber)",
                }}
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                NOVO • QAlém Kids Arcade
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                QAlém Kids: aprenda QA jogando 🏆
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                4 jogos rápidos para celular e computador, com placar Top 10 e modo 2 jogadores para ver quem faz mais pontos!
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/kids"
                className="inline-flex items-center gap-2.5 rounded-2xl px-6 py-4 text-base font-extrabold transition-transform hover:scale-[1.03]"
                style={{
                  backgroundColor: "var(--accent-amber)",
                  color: "#111827",
                }}
              >
                <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                Entrar no Arcade Kids
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Editions */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--accent-cyan)" }}>
              Leituras Essenciais de 2026
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Edições em destaque
            </h2>
          </div>
          <Link
            href="/edicoes"
            className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: "var(--accent-emerald)" }}
          >
            Abrir acervo completo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredEditions.map((ed) => {
            const pillar = getPillarInfo(ed.pillar);
            return (
              <article
                key={ed.slug}
                className="rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span
                      className="rounded-full px-2.5 py-0.5 font-bold"
                      style={{
                        color: pillar.accent,
                        backgroundColor: "var(--bg-primary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {pillar.shortLabel}
                    </span>
                    <span style={{ color: "var(--text-muted)" }}>
                      {ed.date} • {ed.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold leading-snug">
                    <Link href={`/edicoes/${ed.slug}`} className="hover:underline">
                      {ed.title}
                    </Link>
                  </h3>

                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {ed.summary}
                  </p>

                  <div
                    className="flex items-start gap-2 rounded-xl p-3 text-xs italic"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Quote className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--accent-emerald)" }} aria-hidden="true" />
                    <span>&ldquo;{ed.quote}&rdquo;</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/edicoes/${ed.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: "var(--accent-emerald)",
                        color: "#042016",
                      }}
                    >
                      Ler artigo
                    </Link>
                    <a
                      href={ed.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      LinkedIn
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  {ed.relatedLab && (
                    <Link
                      href={ed.relatedLab.href}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
                      style={{
                        backgroundColor: "color-mix(in oklch, var(--accent-cyan) 15%, transparent)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                      {ed.relatedLab.label}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sobre o autor */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" aria-labelledby="home-sobre">
        <div
          className="rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
        >
          <div
            aria-hidden="true"
            className="h-16 w-16 shrink-0 rounded-2xl flex items-center justify-center text-xl font-extrabold"
            style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
          >
            DA
          </div>
          <div className="flex-1 space-y-1.5">
            <p className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-emerald)" }}>
              Analista de Qualidade de Software Sênior · Pós em Engenharia de QA · 16+ anos em tecnologia
            </p>
            <h2 id="home-sobre" className="text-xl font-extrabold">
              Quem escreve: Diogo Augusto
            </h2>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              QA Sênior na Datamace e criador do QAlém do Código. Escrevo sobre o que os testes automatizados não enxergam: usabilidade, psicologia cognitiva, acessibilidade, ética e IA.
            </p>
          </div>
          <Link
            href="/sobre"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold shrink-0"
            style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
          >
            Conheça a história
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Final LinkedIn Newsletter CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div
          className="rounded-3xl p-8 sm:p-12 text-center space-y-5"
          style={{
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold max-w-2xl mx-auto">
            Acompanhe a newsletter no LinkedIn
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
            Novas edições todo mês sobre QA, psicologia cognitiva, acessibilidade e IA.
          </p>
          <div className="pt-2">
            <a
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold transition-transform hover:scale-[1.03]"
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
            >
              Assinar gratuitamente no LinkedIn (680+ leitores)
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
