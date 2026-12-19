"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, RotateCcw, Activity } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/i18n/config";

interface Dimension {
  id: string;
  label: string;
  short: string;
  question: string;
  low: string;
  high: string;
}

interface NasaTlxCopy {
  badge: string;
  title: string;
  subtitle: string;
  reset: string;
  exportMarkdown: string;
  reportCopied: string;
  flowNameLabel: string;
  defaultFlowName: string;
  radarAriaLabel: (avg: number) => string;
  indexHeading: string;
  diagnosis: {
    healthy: { label: string; advice: string };
    moderate: { label: string; advice: string };
    critical: { label: string; advice: string };
  };
  markdown: {
    titlePrefix: string;
    overallIndex: string;
    recommendationLabel: string;
    footer: string;
  };
  dimensions: Dimension[];
}

const COPY: Record<Locale, NasaTlxCopy> = {
  pt: {
    badge: "Lab #1 • Baseado na edição mais engajada (18 reações)",
    title: "Calculadora NASA-TLX para QA",
    subtitle:
      "Avalie o esforço mental de um fluxo de 0 a 100 e copie o relatório pronto em Markdown.",
    reset: "Resetar",
    exportMarkdown: "Exportar Markdown",
    reportCopied: "Relatório Copiado!",
    flowNameLabel: "Nome do fluxo avaliado",
    defaultFlowName: "Checkout / Fluxo de Pagamento PIX",
    radarAriaLabel: (avg) =>
      `Gráfico Radar NASA-TLX com média ${avg} de 100`,
    indexHeading: "Índice de Carga Cognitiva",
    diagnosis: {
      healthy: {
        label: "Carga Cognitiva Saudável",
        advice:
          "Fluxo fluido e de baixo atrito. Mantenha monitoramento contínuo ao adicionar novas features.",
      },
      moderate: {
        label: "Atenção: Atrito Moderado",
        advice:
          "Usuários descansados passam, mas usuários fatigados ou com pressa podem abandonar. Simplifique micro-decisões.",
      },
      critical: {
        label: "Alerta Crítico: Alta Carga Cognitiva",
        advice:
          "Mesmo com automação 100% verde, há risco alto de abandono e exclusão. Priorize reduzir pressão temporal, etapas e ambiguidades.",
      },
    },
    markdown: {
      titlePrefix: "Relatório NASA-TLX para QA",
      overallIndex: "Índice Geral de Carga Cognitiva",
      recommendationLabel: "Recomendação QA",
      footer: "Gerado no Laboratório QAlém do Código",
    },
    dimensions: [
      {
        id: "mental",
        label: "Demanda Mental",
        short: "Mental",
        question:
          "Quanto esforço de pensamento, decisão e cálculo o fluxo exigiu?",
        low: "Trivial",
        high: "Exaustivo",
      },
      {
        id: "fisica",
        label: "Demanda Física",
        short: "Física",
        question:
          "Quantos cliques, digitações, rolagens ou precisão motora foram necessários?",
        low: "Mínimo",
        high: "Intenso",
      },
      {
        id: "temporal",
        label: "Pressão Temporal",
        short: "Temporal",
        question:
          "O usuário sentiu pressa por timers, sessões expirando ou contagem regressiva?",
        low: "Tranquilo",
        high: "Frenético",
      },
      {
        id: "performance",
        label: "Insegurança na Performance",
        short: "Insegurança",
        question:
          "Quão inseguro o usuário ficou sobre ter completado a tarefa corretamente?",
        low: "Total certeza",
        high: "Total dúvida",
      },
      {
        id: "esforco",
        label: "Esforço Geral",
        short: "Esforço",
        question:
          "Quão difícil foi manter o foco até chegar ao resultado final?",
        low: "Sem esforço",
        high: "Muito difícil",
      },
      {
        id: "frustracao",
        label: "Frustração",
        short: "Frustração",
        question: "Quanto estresse, irritação ou desânimo o fluxo provocou?",
        low: "Sereno",
        high: "Muito frustrado",
      },
    ],
  },
  en: {
    badge: "Lab #1 • Based on the most engaged edition (18 reactions)",
    title: "NASA-TLX Calculator for QA",
    subtitle:
      "Rate a flow's mental effort from 0 to 100 and copy a ready-to-use Markdown report.",
    reset: "Reset",
    exportMarkdown: "Export Markdown",
    reportCopied: "Report Copied!",
    flowNameLabel: "Evaluated flow name",
    defaultFlowName: "Checkout / Instant Payment Flow",
    radarAriaLabel: (avg) =>
      `NASA-TLX Radar Chart with an average of ${avg} out of 100`,
    indexHeading: "Cognitive Load Index",
    diagnosis: {
      healthy: {
        label: "Healthy Cognitive Load",
        advice:
          "Smooth, low-friction flow. Keep monitoring continuously as new features are added.",
      },
      moderate: {
        label: "Watch Out: Moderate Friction",
        advice:
          "Well-rested users get through, but tired or rushed users may drop off. Simplify micro-decisions.",
      },
      critical: {
        label: "Critical Alert: High Cognitive Load",
        advice:
          "Even with 100% green automation, abandonment and exclusion risks are high. Prioritize reducing time pressure, steps, and ambiguity.",
      },
    },
    markdown: {
      titlePrefix: "NASA-TLX Report for QA",
      overallIndex: "Overall Cognitive Load Index",
      recommendationLabel: "QA Recommendation",
      footer: "Generated in the QAlém do Código Lab",
    },
    dimensions: [
      {
        id: "mental",
        label: "Mental Demand",
        short: "Mental",
        question:
          "How much thinking, deciding, and calculating did the flow require?",
        low: "Trivial",
        high: "Exhausting",
      },
      {
        id: "fisica",
        label: "Physical Demand",
        short: "Physical",
        question:
          "How many clicks, keystrokes, scrolls, or fine motor actions were needed?",
        low: "Minimal",
        high: "Intense",
      },
      {
        id: "temporal",
        label: "Temporal Demand",
        short: "Temporal",
        question:
          "Did the user feel rushed by timers, expiring sessions, or countdowns?",
        low: "Relaxed",
        high: "Frantic",
      },
      {
        id: "performance",
        label: "Performance Uncertainty",
        short: "Uncertainty",
        question:
          "How unsure did the user feel about having completed the task correctly?",
        low: "Fully confident",
        high: "Totally unsure",
      },
      {
        id: "esforco",
        label: "Overall Effort",
        short: "Effort",
        question:
          "How hard was it to stay focused all the way to the final outcome?",
        low: "Effortless",
        high: "Very hard",
      },
      {
        id: "frustracao",
        label: "Frustration",
        short: "Frustration",
        question:
          "How much stress, irritation, or discouragement did the flow cause?",
        low: "Calm",
        high: "Very frustrated",
      },
    ],
  },
  es: {
    badge: "Lab #1 • Basado en la edición con más interacción (18 reacciones)",
    title: "Calculadora NASA-TLX para QA",
    subtitle:
      "Evalúa el esfuerzo mental de un flujo de 0 a 100 y copia el informe listo en Markdown.",
    reset: "Restablecer",
    exportMarkdown: "Exportar Markdown",
    reportCopied: "¡Informe copiado!",
    flowNameLabel: "Nombre del flujo evaluado",
    defaultFlowName: "Checkout / Flujo de Pago Instantáneo",
    radarAriaLabel: (avg) =>
      `Gráfico de radar NASA-TLX con un promedio de ${avg} de 100`,
    indexHeading: "Índice de Carga Cognitiva",
    diagnosis: {
      healthy: {
        label: "Carga Cognitiva Saludable",
        advice:
          "Flujo fluido y de baja fricción. Mantén un monitoreo continuo al incorporar nuevas funcionalidades.",
      },
      moderate: {
        label: "Atención: Fricción Moderada",
        advice:
          "Los usuarios descansados avanzan, pero quienes están cansados o apurados pueden abandonar. Simplifica microdecisiones.",
      },
      critical: {
        label: "Alerta Crítica: Alta Carga Cognitiva",
        advice:
          "Incluso con automatización 100% en verde, el riesgo de abandono y exclusión es alto. Prioriza reducir la presión temporal, los pasos y las ambigüedades.",
      },
    },
    markdown: {
      titlePrefix: "Informe NASA-TLX para QA",
      overallIndex: "Índice General de Carga Cognitiva",
      recommendationLabel: "Recomendación QA",
      footer: "Generado en el Laboratorio QAlém do Código",
    },
    dimensions: [
      {
        id: "mental",
        label: "Demanda Mental",
        short: "Mental",
        question:
          "¿Cuánto esfuerzo de pensamiento, decisión y cálculo exigió el flujo?",
        low: "Trivial",
        high: "Agotador",
      },
      {
        id: "fisica",
        label: "Demanda Física",
        short: "Física",
        question:
          "¿Cuántos clics, pulsaciones, desplazamientos o precisión motora fueron necesarios?",
        low: "Mínimo",
        high: "Intenso",
      },
      {
        id: "temporal",
        label: "Presión Temporal",
        short: "Temporal",
        question:
          "¿El usuario sintió prisa por temporizadores, sesiones por expirar o cuentas regresivas?",
        low: "Tranquilo",
        high: "Frenético",
      },
      {
        id: "performance",
        label: "Inseguridad en el Desempeño",
        short: "Inseguridad",
        question:
          "¿Qué tan inseguro se sintió el usuario sobre haber completado bien la tarea?",
        low: "Total certeza",
        high: "Total duda",
      },
      {
        id: "esforco",
        label: "Esfuerzo General",
        short: "Esfuerzo",
        question:
          "¿Qué tan difícil fue mantener el foco hasta llegar al resultado final?",
        low: "Sin esfuerzo",
        high: "Muy difícil",
      },
      {
        id: "frustracao",
        label: "Frustración",
        short: "Frustración",
        question:
          "¿Cuánto estrés, irritación o desánimo provocó el flujo?",
        low: "Sereno",
        high: "Muy frustrado",
      },
    ],
  },
};

export function NasaTlxLab() {
  const locale = useLocale();
  const copy = COPY[locale];
  const dimensions = copy.dimensions;

  const [customFlowName, setCustomFlowName] = useState<string | null>(null);
  const flowName = customFlowName ?? copy.defaultFlowName;

  const [scores, setScores] = useState<Record<string, number>>({
    mental: 65,
    fisica: 35,
    temporal: 75,
    performance: 50,
    esforco: 60,
    frustracao: 70,
  });
  const [copied, setCopied] = useState(false);

  const average = useMemo(() => {
    const vals = Object.values(scores);
    return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  }, [scores]);

  const diagnosis = useMemo(() => {
    if (average <= 35) {
      return {
        label: copy.diagnosis.healthy.label,
        color: "var(--accent-emerald)",
        advice: copy.diagnosis.healthy.advice,
      };
    }
    if (average <= 60) {
      return {
        label: copy.diagnosis.moderate.label,
        color: "var(--accent-amber)",
        advice: copy.diagnosis.moderate.advice,
      };
    }
    return {
      label: copy.diagnosis.critical.label,
      color: "var(--accent-coral)",
      advice: copy.diagnosis.critical.advice,
    };
  }, [average, copy]);

  // SVG Radar Chart Geometry
  const center = 140;
  const maxR = 98;
  const polygonPoints = dimensions
    .map((d, i) => {
      const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
      const val = (scores[d.id] ?? 0) / 100;
      const x = center + Math.cos(angle) * maxR * val;
      const y = center + Math.sin(angle) * maxR * val;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const copyMarkdown = async () => {
    const md = `### ${copy.markdown.titlePrefix} — ${flowName}
- **${copy.markdown.overallIndex}:** **${average}/100** (${diagnosis.label})
${dimensions.map((d) => `- **${d.label}:** ${scores[d.id]}/100`).join("\n")}

> **${copy.markdown.recommendationLabel}:** ${diagnosis.advice}

_${copy.markdown.footer}_`;
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const reset = () => {
    setScores({
      mental: 40,
      fisica: 25,
      temporal: 30,
      performance: 25,
      esforco: 35,
      frustracao: 25,
    });
  };

  return (
    <section
      id="nasa-tlx"
      className="rounded-3xl p-6 sm:p-8 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
      }}
      data-qa-note="Lab 1: Sliders acessiveis + Radar SVG + Export Markdown"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider" style={{ color: "var(--accent-cyan)" }}>
            <Activity className="h-4 w-4" aria-hidden="true" />
            {copy.badge}
          </div>
          <h2 className="text-2xl font-extrabold">
            {copy.title}
          </h2>
          <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
            {copy.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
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
            {copy.reset}
          </button>
          <button
            type="button"
            onClick={copyMarkdown}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: "var(--accent-emerald)",
              color: "#042016",
            }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? copy.reportCopied : copy.exportMarkdown}
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="nasa-flow-name" className="block text-xs font-mono font-bold mb-1.5" style={{ color: "var(--text-muted)" }}>
          {copy.flowNameLabel}
        </label>
        <input
          id="nasa-flow-name"
          type="text"
          value={flowName}
          onChange={(e) => setCustomFlowName(e.target.value)}
          className="w-full max-w-md rounded-xl px-3.5 py-2 text-sm font-semibold"
          style={{
            backgroundColor: "var(--bg-primary)",
            border: "1px solid var(--border-subtle)",
            color: "var(--text-primary)",
          }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-center">
        {/* Sliders */}
        <div className="lg:col-span-7 space-y-4">
          {dimensions.map((d) => {
            const val = scores[d.id] ?? 0;
            return (
              <div
                key={d.id}
                className="rounded-xl p-3.5 space-y-2"
                style={{
                  backgroundColor: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={`slider-${d.id}`} className="text-sm font-bold">
                    {d.label}
                  </label>
                  <span
                    className="font-mono text-xs font-extrabold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: "var(--bg-elevated)",
                      color:
                        val > 65
                          ? "var(--accent-coral)"
                          : val > 40
                          ? "var(--accent-amber)"
                          : "var(--accent-emerald)",
                    }}
                  >
                    {val}/100
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {d.question}
                </p>
                <input
                  id={`slider-${d.id}`}
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={val}
                  onChange={(e) =>
                    setScores((prev) => ({
                      ...prev,
                      [d.id]: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono" style={{ color: "var(--text-muted)" }}>
                  <span>0 • {d.low}</span>
                  <span>100 • {d.high}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Radar Chart + Score Summary */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-5">
          <svg
            viewBox="0 0 280 280"
            className="w-full max-w-[290px]"
            role="img"
            aria-label={copy.radarAriaLabel(average)}
          >
            {[0.25, 0.5, 0.75, 1].map((r) => (
              <polygon
                key={r}
                points={dimensions
                  .map((_, i) => {
                    const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
                    return `${(center + Math.cos(angle) * maxR * r).toFixed(1)},${(
                      center +
                      Math.sin(angle) * maxR * r
                    ).toFixed(1)}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
            ))}
            {dimensions.map((d, i) => {
              const angle = (Math.PI * 2 * i) / dimensions.length - Math.PI / 2;
              const x2 = center + Math.cos(angle) * maxR;
              const y2 = center + Math.sin(angle) * maxR;
              const lx = center + Math.cos(angle) * (maxR + 22);
              const ly = center + Math.sin(angle) * (maxR + 18);
              return (
                <g key={d.id}>
                  <line
                    x1={center}
                    y1={center}
                    x2={x2}
                    y2={y2}
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {d.short}
                  </text>
                </g>
              );
            })}
            <polygon
              points={polygonPoints}
              fill="color-mix(in oklch, var(--accent-cyan) 28%, transparent)"
              stroke="var(--accent-cyan)"
              strokeWidth="2.5"
            />
          </svg>

          <div
            className="w-full rounded-2xl p-5 text-center space-y-2"
            style={{
              backgroundColor: "var(--bg-primary)",
              border: `1.5px solid ${diagnosis.color}`,
            }}
          >
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              {copy.indexHeading}
            </p>
            <p className="text-4xl font-extrabold font-mono" style={{ color: diagnosis.color }}>
              {average}
              <span className="text-base font-normal" style={{ color: "var(--text-muted)" }}>
                /100
              </span>
            </p>
            <p className="text-sm font-bold" style={{ color: diagnosis.color }}>
              {diagnosis.label}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {diagnosis.advice}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
