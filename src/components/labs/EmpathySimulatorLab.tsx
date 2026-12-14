"use client";

import React, { useEffect, useState } from "react";
import { Accessibility, Timer, EyeOff, Hand, BrainCircuit, CheckCircle2, AlertTriangle } from "lucide-react";

export function EmpathySimulatorLab() {
  const [cruelTimeout, setCruelTimeout] = useState(false);
  const [lowVision, setLowVision] = useState(false);
  const [motorTremor, setMotorTremor] = useState(false);
  const [decisionFatigue, setDecisionFatigue] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(20);
  const [expired, setExpired] = useState(false);
  const [pixKey, setPixKey] = useState("");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!cruelTimeout || submitted || expired) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setExpired(true);
          setPixKey("");
          setAmount("");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [cruelTimeout, submitted, expired]);

  const resetForm = () => {
    setSecondsLeft(20);
    setExpired(false);
    setSubmitted(false);
    setPixKey("");
    setAmount("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pixKey.trim() || !amount.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="simulador-empatia"
      className="rounded-3xl p-6 sm:p-8 space-y-6"
      style={{
        backgroundColor: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
      }}
      data-qa-note="Lab 3: Simulacao real de barreiras humanas"
    >
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider" style={{ color: "var(--accent-emerald)" }}>
          <Accessibility className="h-4 w-4" aria-hidden="true" />
          Lab #3 • Baseado em &ldquo;O timeout da exclusão&rdquo; &amp; &ldquo;O Cansaço Invisível&rdquo;
        </div>
        <h2 className="text-2xl font-extrabold">
          Simulador de Empatia Digital
        </h2>
        <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
          Ligue os obstáculos abaixo e tente fazer o PIX. Veja como um fluxo pode excluir usuários reais.
        </p>
      </div>

      {/* Friction Toggles */}
      <div className="flex flex-wrap gap-2.5">
        {[
          {
            label: "Timeout Cruel (20s)",
            active: cruelTimeout,
            toggle: () => {
              setCruelTimeout((v) => !v);
              setSecondsLeft(20);
              setExpired(false);
            },
            icon: Timer,
          },
          {
            label: "Baixa Visão / Baixo Contraste",
            active: lowVision,
            toggle: () => setLowVision((v) => !v),
            icon: EyeOff,
          },
          {
            label: "Dificuldade Motora (Alvo Tremido)",
            active: motorTremor,
            toggle: () => setMotorTremor((v) => !v),
            icon: Hand,
          },
          {
            label: "Fadiga de Decisão (Ruído)",
            active: decisionFatigue,
            toggle: () => setDecisionFatigue((v) => !v),
            icon: BrainCircuit,
          },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <button
              key={f.label}
              type="button"
              onClick={f.toggle}
              aria-pressed={f.active}
              className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-all"
              style={{
                backgroundColor: f.active
                  ? "var(--accent-coral)"
                  : "var(--bg-primary)",
                color: f.active ? "#ffffff" : "var(--text-secondary)",
                border: `1px solid ${
                  f.active ? "var(--accent-coral)" : "var(--border-subtle)"
                }`,
              }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Simulated Banking Mini-App */}
      <div
        className="rounded-2xl p-6 max-w-xl transition-all"
        style={{
          backgroundColor: "var(--bg-primary)",
          border: "1px solid var(--border-subtle)",
          filter: lowVision ? "blur(1.4px) contrast(0.65)" : "none",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-base">Transferência Rápida • Banco Exemplo</h3>
          {cruelTimeout && !submitted && (
            <span
              className="rounded-lg px-2.5 py-1 text-xs font-mono font-extrabold"
              style={{
                backgroundColor:
                  secondsLeft <= 7 ? "var(--accent-coral)" : "var(--bg-elevated)",
                color: secondsLeft <= 7 ? "#ffffff" : "var(--accent-amber)",
              }}
            >
              Sessão expira em {secondsLeft}s
            </span>
          )}
        </div>

        {decisionFatigue && !submitted && !expired && (
          <div
            className="mb-4 rounded-xl p-3 text-xs space-y-1"
            style={{
              backgroundColor: "color-mix(in oklch, var(--accent-amber) 14%, transparent)",
              border: "1px solid var(--accent-amber)",
              color: "var(--accent-amber)",
            }}
          >
            <p className="font-bold">
              ⚡ OFERTA RELÂMPAGO! Escolha entre 6 planos de seguro PIX, cashback turbo ou empréstimo pré-aprovado antes de continuar!
            </p>
          </div>
        )}

        {expired ? (
          <div className="rounded-xl p-5 text-center space-y-3" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--accent-coral)" }}>
            <AlertTriangle className="h-8 w-8 mx-auto" style={{ color: "var(--accent-coral)" }} />
            <p className="font-extrabold text-sm">
              Sessão expirada! Todos os dados digitados foram apagados.
            </p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              É exatamente assim que um timeout curto sem aviso rouba a autonomia de idosos e pessoas que precisam conferir um número com calma.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              Tentar novamente
            </button>
          </div>
        ) : submitted ? (
          <div className="rounded-xl p-5 text-center space-y-3" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--accent-emerald)" }}>
            <CheckCircle2 className="h-8 w-8 mx-auto" style={{ color: "var(--accent-emerald)" }} />
            <p className="font-extrabold text-sm">Transferência concluída!</p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              Agora compare como foi preencher com e sem os filtros de barreira ativados.
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              Testar outro cenário
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="sim-pix" className="block text-xs font-bold mb-1">
                Chave PIX da pessoa
              </label>
              <input
                id="sim-pix"
                type="text"
                required
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder="ex: vovo@email.com"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div>
              <label htmlFor="sim-amount" className="block text-xs font-bold mb-1">
                Valor (R$)
              </label>
              <input
                id="sim-amount"
                type="text"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="ex: 150,00"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <button
              type="submit"
              className={`rounded-xl font-bold cursor-pointer transition-transform ${
                motorTremor ? "px-2.5 py-1 text-[11px] animate-float-slow" : "px-5 py-3 text-sm w-full"
              }`}
              style={{
                backgroundColor: "var(--accent-emerald)",
                color: "#042016",
              }}
            >
              Confirmar transferência
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
