"use client";

import React, { useMemo, useState } from "react";
import { Copy, Check, RotateCcw, Activity } from "lucide-react";

interface Dimension {
  id: string;
  label: string;
  short: string;
  question: string;
  low: string;
  high: string;
}

const DIMENSIONS: Dimension[] = [
  {
    id: "mental",
    label: "Demanda Mental",
    short: "Mental",
    question: "Quanto esforço de pensamento, decisão e cálculo o fluxo exigiu?",
    low: "Trivial",
    high: "Exaustivo",
  },
  {
    id: "fisica",
    label: "Demanda Física",
    short: "Física",
    question: "Quantos cliques, digitações, rolagens ou precisão motora foram necessários?",
    low: "Mínimo",
    high: "Intenso",
  },
  {
    id: "temporal",
    label: "Pressão Temporal",
    short: "Temporal",
    question: "O usuário sentiu pressa por timers, sessões expirando ou contagem regressiva?",
    low: "Tranquilo",
    high: "Frenético",
  },
  {
    id: "performance",
    label: "Insegurança na Performance",
    short: "Insegurança",
    question: "Quão inseguro o usuário ficou sobre ter completado a tarefa corretamente?",
    low: "Total certeza",
    high: "Total dúvida",
  },
  {
    id: "esforco",
    label: "Esforço Geral",
    short: "Esforço",
    question: "Quão difícil foi manter o foco até chegar ao resultado final?",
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
];

export function NasaTlxLab() {
  const [flowName, setFlowName] = useState("Checkout / Fluxo de Pagamento PIX");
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
        label: "Carga Cognitiva Saudável",
        color: "var(--accent-emerald)",
        advice:
          "Fluxo fluido e de baixo atrito. Mantenha monitoramento contínuo ao adicionar novas features.",
      };
    }
    if (average <= 60) {
      return {
        label: "Atenção: Atrito Moderado",
        color: "var(--accent-amber)",
        advice:
          "Usuários descansados passam, mas usuários fatigados ou com pressa podem abandonar. Simplifique micro-decisões.",
      };
    }
    return {
      label: "Alerta Crítico: Alta Carga Cognitiva",
      color: "var(--accent-coral)",
      advice:
        "Mesmo com automação 100% verde, há risco alto de abandono e exclusão. Priorize reduzir pressão temporal, etapas e ambiguidades.",
    };
  }, [average]);

  // SVG Radar Chart Geometry
  const center = 140;
  const maxR = 98;
  const polygonPoints = DIMENSIONS.map((d, i) => {
    const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2;
    const val = (scores[d.id] ?? 0) / 100;
    const x = center + Math.cos(angle) * maxR * val;
    const y = center + Math.sin(angle) * maxR * val;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const copyMarkdown = async () => {
    const md = `### Relatório NASA-TLX para QA — ${flowName}
- **Índice Geral de Carga Cognitiva:** **${average}/100** (${diagnosis.label})
${DIMENSIONS.map((d) => `- **${d.label}:** ${scores[d.id]}/100`).join("\n")}

> **Recomendação QA:** ${diagnosis.advice}

_Gerado no Laboratório QAlém do Código_`;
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
            Lab #1 • Baseado na edição mais engajada (18 reações)
          </div>
          <h2 className="text-2xl font-extrabold">
            Calculadora NASA-TLX para QA
          </h2>
          <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
            Avalie o esforço mental de um fluxo de 0 a 100 e copie o relatório pronto em Markdown.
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
            Resetar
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
            {copied ? "Relatório Copiado!" : "Exportar Markdown"}
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="nasa-flow-name" className="block text-xs font-mono font-bold mb-1.5" style={{ color: "var(--text-muted)" }}>
          Nome do fluxo avaliado
        </label>
        <input
          id="nasa-flow-name"
          type="text"
          value={flowName}
          onChange={(e) => setFlowName(e.target.value)}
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
          {DIMENSIONS.map((d) => {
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
            aria-label={`Gráfico Radar NASA-TLX com média ${average} de 100`}
          >
            {[0.25, 0.5, 0.75, 1].map((r) => (
              <polygon
                key={r}
                points={DIMENSIONS.map((_, i) => {
                  const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2;
                  return `${(center + Math.cos(angle) * maxR * r).toFixed(1)},${(
                    center +
                    Math.sin(angle) * maxR * r
                  ).toFixed(1)}`;
                }).join(" ")}
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
            ))}
            {DIMENSIONS.map((d, i) => {
              const angle = (Math.PI * 2 * i) / DIMENSIONS.length - Math.PI / 2;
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
              Índice de Carga Cognitiva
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
