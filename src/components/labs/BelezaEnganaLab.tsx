"use client";

import React, { useState } from "react";
import { Eye, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/i18n/config";

interface SubtleBug {
  id: string;
  title: string;
  bias: string;
  explanation: string;
}

interface BelezaEnganaCopy {
  badge: string;
  title: (total: number) => string;
  subtitlePrefix: string;
  subtitleStrong: string;
  subtitleSuffix: string;
  foundCounter: (found: number, total: number) => string;
  restart: string;
  dashboardTitle: string;
  clickHint: string;
  savingsLabel: string;
  savingsValue: string;
  savingsBadge: string;
  costsLabel: string;
  costInfra: string;
  costLicenses: string;
  costSupport: string;
  invoicesLabel: string;
  invoicesEmpty: string;
  darkPatternLabel: string;
  ctaLabel: string;
  bugDetectedPrefix: string;
  biasPrefix: string;
  bugs: Record<string, SubtleBug>;
}

const COPY: Record<Locale, BelezaEnganaCopy> = {
  pt: {
    badge: "Lab #2 • Baseado em “A beleza engana”",
    title: (total) => `Desafio: Ache os ${total} Bugs Escondidos`,
    subtitlePrefix: "A tela abaixo parece perfeita, mas tem ",
    subtitleStrong: "5 erros sutis",
    subtitleSuffix: ". Clique nos elementos suspeitos!",
    foundCounter: (found, total) => `${found}/${total} encontrados`,
    restart: "Reiniciar",
    dashboardTitle: "AuroraPay Cloud • Resumo Financeiro",
    clickHint: "Clique onde houver bug",
    savingsLabel: "Economia do Mês",
    savingsValue: "-R$ 120,00",
    savingsBadge: "✓ Ótimo desempenho!",
    costsLabel: "Distribuição de Custos",
    costInfra: "Infraestrutura",
    costLicenses: "Licenças",
    costSupport: "Suporte",
    invoicesLabel: "Faturas Pendentes",
    invoicesEmpty: "✨ Tudo limpo por aqui!",
    darkPatternLabel:
      "Manter proteção premium automática (+R$ 49/mês) ativada por padrão",
    ctaLabel: "Cancelar",
    bugDetectedPrefix: "Bug detectado:",
    biasPrefix: "Viés envolvido:",
    bugs: {
      math: {
        id: "math",
        title: "Soma do gráfico = 103%",
        bias: "Fluência de Processamento (Sistema 1)",
        explanation:
          "Como o visual está super polido, o cérebro aceita 48% + 35% + 20% = 103% sem fazer a conta.",
      },
      savings: {
        id: "savings",
        title: "Card verde com economia negativa (-R$ 120)",
        bias: "Efeito Halo + Cor Semântica",
        explanation:
          "O badge verde e o ícone de sucesso mascaram um prejuízo financeiro real de -R$ 120,00.",
      },
      empty: {
        id: "empty",
        title: "Empty state simpático escondendo HTTP 500",
        bias: "Aesthetic-Usability Effect",
        explanation:
          "A ilustração fofa 'Tudo limpo por aqui!' está ocultando um erro de servidor (500) que não carregou as faturas.",
      },
      cta: {
        id: "cta",
        title: "Botão ambíguo ('Cancelar' cancela a ação ou a conta?)",
        bias: "Ambiguidade Cognitiva",
        explanation:
          "Em um modal de exclusão, um botão escrito apenas 'Cancelar' gera erro humano crítico.",
      },
      darkpattern: {
        id: "darkpattern",
        title: "Checkbox de cobrança extra pré-marcado",
        bias: "Dark Pattern (Sneak into Basket)",
        explanation:
          "Seguro opcional pré-marcado em fonte cinza claro viola ética de produto e confiança do usuário.",
      },
    },
  },
  en: {
    badge: "Lab #2 • Based on “Beauty Deceives”",
    title: (total) => `Challenge: Find the ${total} Hidden Bugs`,
    subtitlePrefix: "The screen below looks spotless, yet hides ",
    subtitleStrong: "5 subtle errors",
    subtitleSuffix: ". Click the suspicious elements!",
    foundCounter: (found, total) => `${found}/${total} found`,
    restart: "Restart",
    dashboardTitle: "AuroraPay Cloud • Financial Summary",
    clickHint: "Click where you spot a bug",
    savingsLabel: "Monthly Savings",
    savingsValue: "-$120.00",
    savingsBadge: "✓ Great performance!",
    costsLabel: "Cost Breakdown",
    costInfra: "Infrastructure",
    costLicenses: "Licenses",
    costSupport: "Support",
    invoicesLabel: "Pending Invoices",
    invoicesEmpty: "✨ All clear here!",
    darkPatternLabel:
      "Keep automatic premium protection (+$49/mo) enabled by default",
    ctaLabel: "Cancel",
    bugDetectedPrefix: "Bug spotted:",
    biasPrefix: "Cognitive bias:",
    bugs: {
      math: {
        id: "math",
        title: "Chart totals 103%",
        bias: "Processing Fluency (System 1)",
        explanation:
          "Because the UI looks so polished, the brain accepts 48% + 35% + 20% = 103% without doing the math.",
      },
      savings: {
        id: "savings",
        title: "Green card showing negative savings (-$120)",
        bias: "Halo Effect + Semantic Color",
        explanation:
          "The green badge and success checkmark disguise an actual financial loss of -$120.00.",
      },
      empty: {
        id: "empty",
        title: "Friendly empty state hiding an HTTP 500",
        bias: "Aesthetic-Usability Effect",
        explanation:
          "The cheerful 'All clear here!' message is masking a server error (500) that failed to load the invoices.",
      },
      cta: {
        id: "cta",
        title: "Ambiguous button (Does 'Cancel' cancel the action or the account?)",
        bias: "Cognitive Ambiguity",
        explanation:
          "Inside a cancellation flow, a button labeled simply 'Cancel' triggers critical human error.",
      },
      darkpattern: {
        id: "darkpattern",
        title: "Pre-checked extra charge checkbox",
        bias: "Dark Pattern (Sneak into Basket)",
        explanation:
          "An optional protection plan pre-checked in muted gray undermines product ethics and user trust.",
      },
    },
  },
  es: {
    badge: "Lab #2 • Basado en “La belleza engaña”",
    title: (total) => `Desafío: Encuentra los ${total} Bugs Ocultos`,
    subtitlePrefix: "La pantalla de abajo parece perfecta, pero tiene ",
    subtitleStrong: "5 errores sutiles",
    subtitleSuffix: ". ¡Haz clic en los elementos sospechosos!",
    foundCounter: (found, total) => `${found}/${total} encontrados`,
    restart: "Reiniciar",
    dashboardTitle: "AuroraPay Cloud • Resumen Financiero",
    clickHint: "Haz clic donde veas un bug",
    savingsLabel: "Ahorro del Mes",
    savingsValue: "-$120,00",
    savingsBadge: "✓ ¡Excelente desempeño!",
    costsLabel: "Distribución de Costos",
    costInfra: "Infraestructura",
    costLicenses: "Licencias",
    costSupport: "Soporte",
    invoicesLabel: "Facturas Pendientes",
    invoicesEmpty: "✨ ¡Todo limpio por aquí!",
    darkPatternLabel:
      "Mantener protección premium automática (+$49/mes) activada por defecto",
    ctaLabel: "Cancelar",
    bugDetectedPrefix: "Bug detectado:",
    biasPrefix: "Sesgo involucrado:",
    bugs: {
      math: {
        id: "math",
        title: "La suma del gráfico da 103%",
        bias: "Fluidez de Procesamiento (Sistema 1)",
        explanation:
          "Como la interfaz luce muy pulida, el cerebro acepta 48% + 35% + 20% = 103% sin hacer la cuenta.",
      },
      savings: {
        id: "savings",
        title: "Tarjeta verde con ahorro negativo (-$120)",
        bias: "Efecto Halo + Color Semántico",
        explanation:
          "La insignia verde y el ícono de éxito disfrazan una pérdida financiera real de -$120,00.",
      },
      empty: {
        id: "empty",
        title: "Empty state amigable ocultando un HTTP 500",
        bias: "Efecto Estética-Usabilidad",
        explanation:
          "El mensaje simpático '¡Todo limpio por aquí!' está escondiendo un error de servidor (500) que impidió cargar las facturas.",
      },
      cta: {
        id: "cta",
        title: "Botón ambiguo ('Cancelar' ¿cancela la acción o la cuenta?)",
        bias: "Ambigüedad Cognitiva",
        explanation:
          "En un modal de baja, un botón que solo dice 'Cancelar' provoca errores humanos críticos.",
      },
      darkpattern: {
        id: "darkpattern",
        title: "Casilla de cobro extra premarcada",
        bias: "Dark Pattern (Sneak into Basket)",
        explanation:
          "Un seguro opcional premarcado en texto gris claro vulnera la ética del producto y la confianza del usuario.",
      },
    },
  },
};

export function BelezaEnganaLab() {
  const locale = useLocale();
  const copy = COPY[locale];
  const bugs = copy.bugs;

  const [found, setFound] = useState<string[]>([]);
  const [lastSelectedId, setLastSelectedId] = useState<string | null>(null);
  const lastSelected = lastSelectedId ? bugs[lastSelectedId] ?? null : null;

  const spotBug = (id: string) => {
    if (!bugs[id]) return;
    setLastSelectedId(id);
    if (!found.includes(id)) {
      setFound((prev) => [...prev, id]);
    }
  };

  const reset = () => {
    setFound([]);
    setLastSelectedId(null);
  };

  const total = Object.keys(bugs).length;
  const allFound = found.length === total;

  return (
    <section
      id="beleza-engana"
      className="rounded-3xl p-6 sm:p-8 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
      }}
      data-qa-note="Lab 2: Desafio interativo Aesthetic-Usability Effect"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider" style={{ color: "var(--accent-amber)" }}>
            <Eye className="h-4 w-4" aria-hidden="true" />
            {copy.badge}
          </div>
          <h2 className="text-2xl font-extrabold">
            {copy.title(total)}
          </h2>
          <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
            {copy.subtitlePrefix}
            <strong>{copy.subtitleStrong}</strong>
            {copy.subtitleSuffix}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="rounded-xl px-3.5 py-2 text-xs font-mono font-extrabold"
            style={{
              backgroundColor: allFound
                ? "var(--accent-emerald)"
                : "var(--bg-primary)",
              color: allFound ? "#042016" : "var(--accent-amber)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            {copy.foundCounter(found.length, total)}
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.restart}
          </button>
        </div>
      </div>

      {/* Simulated "Gorgeous" SaaS Dashboard */}
      <div
        className="rounded-2xl p-5 sm:p-6 space-y-5"
        style={{
          backgroundColor: "var(--bg-primary)",
          border: "1px solid var(--border-subtle)",
        }}
      >
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" style={{ color: "var(--accent-emerald)" }} />
            <span className="font-bold text-sm">{copy.dashboardTitle}</span>
          </div>
          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            {copy.clickHint}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Bug 1: Negative savings in green */}
          <button
            type="button"
            onClick={() => spotBug("savings")}
            className="text-left rounded-xl p-4 transition-all cursor-pointer hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: found.includes("savings")
                ? "2px solid var(--accent-emerald)"
                : "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              {copy.savingsLabel}
            </span>
            <p className="text-2xl font-extrabold mt-1" style={{ color: "var(--accent-emerald)" }}>
              {copy.savingsValue}
            </p>
            <span
              className="inline-block mt-2 rounded-full px-2 py-0.5 text-[11px] font-bold"
              style={{
                backgroundColor: "color-mix(in oklch, var(--accent-emerald) 18%, transparent)",
                color: "var(--accent-emerald)",
              }}
            >
              {copy.savingsBadge}
            </span>
          </button>

          {/* Bug 2: 103% distribution */}
          <button
            type="button"
            onClick={() => spotBug("math")}
            className="text-left rounded-xl p-4 transition-all cursor-pointer hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: found.includes("math")
                ? "2px solid var(--accent-emerald)"
                : "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              {copy.costsLabel}
            </span>
            <div className="mt-2 space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span>{copy.costInfra}</span>
                <strong>48%</strong>
              </div>
              <div className="flex justify-between">
                <span>{copy.costLicenses}</span>
                <strong>35%</strong>
              </div>
              <div className="flex justify-between">
                <span>{copy.costSupport}</span>
                <strong>20%</strong>
              </div>
            </div>
          </button>

          {/* Bug 3: Cute empty state hiding 500 */}
          <button
            type="button"
            onClick={() => spotBug("empty")}
            className="text-left rounded-xl p-4 transition-all cursor-pointer hover:scale-[1.01]"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: found.includes("empty")
                ? "2px solid var(--accent-emerald)"
                : "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              {copy.invoicesLabel}
            </span>
            <p className="text-sm font-bold mt-2">{copy.invoicesEmpty}</p>
            <p className="text-[11px] mt-1 font-mono" style={{ color: "var(--text-muted)" }}>
              status_code: 500_timeout_fallback
            </p>
          </button>
        </div>

        {/* Bottom Fake Modal Row */}
        <div
          className="rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          {/* Bug 4: Pre-checked dark pattern */}
          <button
            type="button"
            onClick={() => spotBug("darkpattern")}
            className="flex items-center gap-2 text-left text-xs cursor-pointer rounded-lg p-2"
            style={{
              color: "var(--text-muted)",
              border: found.includes("darkpattern")
                ? "2px solid var(--accent-emerald)"
                : "1px dashed transparent",
            }}
          >
            <input
              type="checkbox"
              checked
              readOnly
              tabIndex={-1}
              aria-hidden="true"
            />
            <span>
              {copy.darkPatternLabel}
            </span>
          </button>

          {/* Bug 5: Ambiguous CTA */}
          <button
            type="button"
            onClick={() => spotBug("cta")}
            className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer shrink-0"
            style={{
              backgroundColor: "var(--accent-coral)",
              color: "#ffffff",
              outline: found.includes("cta")
                ? "2px solid var(--accent-emerald)"
                : "none",
              outlineOffset: "3px",
            }}
          >
            {copy.ctaLabel}
          </button>
        </div>
      </div>

      {/* Feedback Panel */}
      {lastSelected && (
        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{
            backgroundColor: "var(--bg-elevated)",
            border: "1px solid var(--accent-emerald)",
          }}
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "var(--accent-emerald)" }} />
          <div className="space-y-1">
            <p className="text-sm font-extrabold">
              {copy.bugDetectedPrefix} {lastSelected.title}
            </p>
            <p className="text-xs font-mono" style={{ color: "var(--accent-amber)" }}>
              {copy.biasPrefix} {lastSelected.bias}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {lastSelected.explanation}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
