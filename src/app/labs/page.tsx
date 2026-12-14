import React from "react";
import { FlaskConical } from "lucide-react";
import { NasaTlxLab } from "@/components/labs/NasaTlxLab";
import { BelezaEnganaLab } from "@/components/labs/BelezaEnganaLab";
import { EmpathySimulatorLab } from "@/components/labs/EmpathySimulatorLab";

export default function LabsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-10">
      <div className="space-y-3">
        <div
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
          style={{
            backgroundColor: "color-mix(in oklch, var(--accent-cyan) 15%, transparent)",
            color: "var(--accent-cyan)",
          }}
        >
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          Laboratório Vivo de QA
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Laboratórios de QA
        </h1>
        <p className="text-base max-w-xl" style={{ color: "var(--text-secondary)" }}>
          Experimente na prática como medir carga cognitiva, achar bugs escondidos e testar acessibilidade.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          <a
            href="#nasa-tlx"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-cyan)",
            }}
          >
            #1 Calculadora NASA-TLX
          </a>
          <a
            href="#beleza-engana"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-amber)",
            }}
          >
            #2 Desafio &ldquo;A Beleza Engana&rdquo;
          </a>
          <a
            href="#simulador-empatia"
            className="rounded-xl px-3.5 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
              color: "var(--accent-emerald)",
            }}
          >
            #3 Simulador de Empatia
          </a>
        </div>
      </div>

      <NasaTlxLab />
      <BelezaEnganaLab />
      <EmpathySimulatorLab />
    </div>
  );
}
