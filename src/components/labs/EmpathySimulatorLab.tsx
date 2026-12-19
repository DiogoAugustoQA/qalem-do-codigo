"use client";

import React, { useEffect, useState } from "react";
import { Accessibility, Timer, EyeOff, Hand, BrainCircuit, CheckCircle2, AlertTriangle } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/i18n/config";

interface EmpathySimulatorCopy {
  badge: string;
  title: string;
  subtitle: string;
  toggles: {
    cruelTimeout: string;
    lowVision: string;
    motorTremor: string;
    decisionFatigue: string;
  };
  miniAppTitle: string;
  sessionExpires: (seconds: number) => string;
  flashOffer: string;
  expiredTitle: string;
  expiredBody: string;
  tryAgain: string;
  submittedTitle: string;
  submittedBody: string;
  testAnother: string;
  keyLabel: string;
  keyPlaceholder: string;
  amountLabel: string;
  amountPlaceholder: string;
  confirmTransfer: string;
}

const COPY: Record<Locale, EmpathySimulatorCopy> = {
  pt: {
    badge: "Lab #3 • Baseado em “O timeout da exclusão” & “O Cansaço Invisível”",
    title: "Simulador de Empatia Digital",
    subtitle:
      "Ligue os obstáculos abaixo e tente fazer o PIX. Veja como um fluxo pode excluir usuários reais.",
    toggles: {
      cruelTimeout: "Timeout Cruel (20s)",
      lowVision: "Baixa Visão / Baixo Contraste",
      motorTremor: "Dificuldade Motora (Alvo Tremido)",
      decisionFatigue: "Fadiga de Decisão (Ruído)",
    },
    miniAppTitle: "Transferência Rápida • Banco Exemplo",
    sessionExpires: (seconds) => `Sessão expira em ${seconds}s`,
    flashOffer:
      "⚡ OFERTA RELÂMPAGO! Escolha entre 6 planos de seguro PIX, cashback turbo ou empréstimo pré-aprovado antes de continuar!",
    expiredTitle:
      "Sessão expirada! Todos os dados digitados foram apagados.",
    expiredBody:
      "É exatamente assim que um timeout curto sem aviso rouba a autonomia de idosos e pessoas que precisam conferir um número com calma.",
    tryAgain: "Tentar novamente",
    submittedTitle: "Transferência concluída!",
    submittedBody:
      "Agora compare como foi preencher com e sem os filtros de barreira ativados.",
    testAnother: "Testar outro cenário",
    keyLabel: "Chave PIX da pessoa",
    keyPlaceholder: "ex: vovo@email.com",
    amountLabel: "Valor (R$)",
    amountPlaceholder: "ex: 150,00",
    confirmTransfer: "Confirmar transferência",
  },
  en: {
    badge: "Lab #3 • Based on “The Timeout of Exclusion” & “The Invisible Fatigue”",
    title: "Digital Empathy Simulator",
    subtitle:
      "Turn on the barriers below and try completing the instant transfer. See how a flow can exclude real users.",
    toggles: {
      cruelTimeout: "Cruel Timeout (20s)",
      lowVision: "Low Vision / Low Contrast",
      motorTremor: "Motor Difficulty (Shaky Target)",
      decisionFatigue: "Decision Fatigue (Noise)",
    },
    miniAppTitle: "Quick Transfer • Example Bank",
    sessionExpires: (seconds) => `Session expires in ${seconds}s`,
    flashOffer:
      "⚡ FLASH OFFER! Choose from 6 transfer protection plans, turbo cashback, or a pre-approved loan before continuing!",
    expiredTitle:
      "Session expired! All entered data has been cleared.",
    expiredBody:
      "This is exactly how a short, unannounced timeout strips autonomy from older adults and anyone who needs time to double-check a number.",
    tryAgain: "Try again",
    submittedTitle: "Transfer complete!",
    submittedBody:
      "Now compare how it felt to complete the form with and without the barrier filters enabled.",
    testAnother: "Test another scenario",
    keyLabel: "Recipient transfer key",
    keyPlaceholder: "e.g. grandma@email.com",
    amountLabel: "Amount ($)",
    amountPlaceholder: "e.g. 150.00",
    confirmTransfer: "Confirm transfer",
  },
  es: {
    badge: "Lab #3 • Basado en “El timeout de la exclusión” y “El Cansancio Invisible”",
    title: "Simulador de Empatía Digital",
    subtitle:
      "Activa los obstáculos de abajo e intenta hacer la transferencia. Observa cómo un flujo puede excluir a usuarios reales.",
    toggles: {
      cruelTimeout: "Timeout Cruel (20s)",
      lowVision: "Baja Visión / Bajo Contraste",
      motorTremor: "Dificultad Motora (Objetivo Inestable)",
      decisionFatigue: "Fatiga de Decisión (Ruido)",
    },
    miniAppTitle: "Transferencia Rápida • Banco Ejemplo",
    sessionExpires: (seconds) => `La sesión expira en ${seconds}s`,
    flashOffer:
      "⚡ ¡OFERTA RELÁMPAGO! Elige entre 6 planes de seguro de transferencia, cashback turbo o un préstamo preaprobado antes de continuar.",
    expiredTitle:
      "¡Sesión expirada! Todos los datos ingresados se han borrado.",
    expiredBody:
      "Así es exactamente como un tiempo límite corto sin aviso quita autonomía a personas mayores y a quienes necesitan verificar un número con calma.",
    tryAgain: "Intentar de nuevo",
    submittedTitle: "¡Transferencia completada!",
    submittedBody:
      "Ahora compara cómo fue completar el formulario con y sin los filtros de barrera activados.",
    testAnother: "Probar otro escenario",
    keyLabel: "Clave o alias del destinatario",
    keyPlaceholder: "ej.: abuela@email.com",
    amountLabel: "Monto ($)",
    amountPlaceholder: "ej.: 150,00",
    confirmTransfer: "Confirmar transferencia",
  },
};

export function EmpathySimulatorLab() {
  const locale = useLocale();
  const copy = COPY[locale];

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
          {copy.badge}
        </div>
        <h2 className="text-2xl font-extrabold">
          {copy.title}
        </h2>
        <p className="text-sm max-w-xl" style={{ color: "var(--text-secondary)" }}>
          {copy.subtitle}
        </p>
      </div>

      {/* Friction Toggles */}
      <div className="flex flex-wrap gap-2.5">
        {[
          {
            id: "cruel-timeout",
            label: copy.toggles.cruelTimeout,
            active: cruelTimeout,
            toggle: () => {
              setCruelTimeout((v) => !v);
              setSecondsLeft(20);
              setExpired(false);
            },
            icon: Timer,
          },
          {
            id: "low-vision",
            label: copy.toggles.lowVision,
            active: lowVision,
            toggle: () => setLowVision((v) => !v),
            icon: EyeOff,
          },
          {
            id: "motor-tremor",
            label: copy.toggles.motorTremor,
            active: motorTremor,
            toggle: () => setMotorTremor((v) => !v),
            icon: Hand,
          },
          {
            id: "decision-fatigue",
            label: copy.toggles.decisionFatigue,
            active: decisionFatigue,
            toggle: () => setDecisionFatigue((v) => !v),
            icon: BrainCircuit,
          },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <button
              key={f.id}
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
          <h3 className="font-bold text-base">{copy.miniAppTitle}</h3>
          {cruelTimeout && !submitted && (
            <span
              className="rounded-lg px-2.5 py-1 text-xs font-mono font-extrabold"
              style={{
                backgroundColor:
                  secondsLeft <= 7 ? "var(--accent-coral)" : "var(--bg-elevated)",
                color: secondsLeft <= 7 ? "#ffffff" : "var(--accent-amber)",
              }}
            >
              {copy.sessionExpires(secondsLeft)}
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
              {copy.flashOffer}
            </p>
          </div>
        )}

        {expired ? (
          <div className="rounded-xl p-5 text-center space-y-3" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--accent-coral)" }}>
            <AlertTriangle className="h-8 w-8 mx-auto" style={{ color: "var(--accent-coral)" }} />
            <p className="font-extrabold text-sm">
              {copy.expiredTitle}
            </p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {copy.expiredBody}
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              {copy.tryAgain}
            </button>
          </div>
        ) : submitted ? (
          <div className="rounded-xl p-5 text-center space-y-3" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--accent-emerald)" }}>
            <CheckCircle2 className="h-8 w-8 mx-auto" style={{ color: "var(--accent-emerald)" }} />
            <p className="font-extrabold text-sm">{copy.submittedTitle}</p>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {copy.submittedBody}
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              {copy.testAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="sim-pix" className="block text-xs font-bold mb-1">
                {copy.keyLabel}
              </label>
              <input
                id="sim-pix"
                type="text"
                required
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder={copy.keyPlaceholder}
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
                {copy.amountLabel}
              </label>
              <input
                id="sim-amount"
                type="text"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={copy.amountPlaceholder}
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
              {copy.confirmTransfer}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
