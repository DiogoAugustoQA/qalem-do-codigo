"use client";

import React, { useState } from "react";
import { Eye, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";

interface SubtleBug {
  id: string;
  title: string;
  bias: string;
  explanation: string;
}

const BUGS: Record<string, SubtleBug> = {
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
};

export function BelezaEnganaLab() {
  const [found, setFound] = useState<string[]>([]);
  const [lastSelected, setLastSelected] = useState<SubtleBug | null>(null);

  const spotBug = (id: string) => {
    const bug = BUGS[id];
    if (!bug) return;
    setLastSelected(bug);
    if (!found.includes(id)) {
      setFound((prev) => [...prev, id]);
    }
  };

  const reset = () => {
    setFound([]);
    setLastSelected(null);
  };

  const total = Object.keys(BUGS).length;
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
            Lab #2 • Baseado em &ldquo;A beleza engana&rdquo;
          </div>
          <h2 className="text-2xl font-extrabold">
            Desafio: Ache os {total} Bugs Escondidos
          </h2>
          <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
            A tela abaixo parece perfeita, mas tem <strong>5 erros sutis</strong>. Clique nos elementos suspeitos!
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
            {found.length}/{total} encontrados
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
            Reiniciar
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
            <span className="font-bold text-sm">AuroraPay Cloud • Resumo Financeiro</span>
          </div>
          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            Clique onde houver bug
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
              Economia do Mês
            </span>
            <p className="text-2xl font-extrabold mt-1" style={{ color: "var(--accent-emerald)" }}>
              -R$ 120,00
            </p>
            <span
              className="inline-block mt-2 rounded-full px-2 py-0.5 text-[11px] font-bold"
              style={{
                backgroundColor: "color-mix(in oklch, var(--accent-emerald) 18%, transparent)",
                color: "var(--accent-emerald)",
              }}
            >
              ✓ Ótimo desempenho!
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
              Distribuição de Custos
            </span>
            <div className="mt-2 space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span>Infraestrutura</span>
                <strong>48%</strong>
              </div>
              <div className="flex justify-between">
                <span>Licenças</span>
                <strong>35%</strong>
              </div>
              <div className="flex justify-between">
                <span>Suporte</span>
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
              Faturas Pendentes
            </span>
            <p className="text-sm font-bold mt-2">✨ Tudo limpo por aqui!</p>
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
              Manter proteção premium automática (+R$ 49/mês) ativada por padrão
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
            Cancelar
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
              Bug detectado: {lastSelected.title}
            </p>
            <p className="text-xs font-mono" style={{ color: "var(--accent-amber)" }}>
              Viés envolvido: {lastSelected.bias}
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
