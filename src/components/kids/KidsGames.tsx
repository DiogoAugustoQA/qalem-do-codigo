"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Bug,
  Bot,
  ShieldCheck,
  HeartHandshake,
  Clock,
  Zap,
  CheckCircle2,
  XCircle,
  Flame,
  Sparkles,
} from "lucide-react";
import { soundEngine } from "@/lib/soundEngine";
import { useLocale } from "@/context/LocaleContext";
import { Locale } from "@/i18n/config";
import { MascoteLupaBot, MascotMood } from "./MascoteLupaBot";

export interface GameResult {
  points: number;
  lesson: string;
  badge: string;
}

/** setTimeout que é cancelado automaticamente quando o jogo é desmontado (ex.: Reiniciar). */
function useSafeTimeouts() {
  const ids = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const list = ids.current;
    return () => list.forEach(clearTimeout);
  }, []);
  return useCallback((fn: () => void, ms: number) => {
    ids.current.push(setTimeout(fn, ms));
  }, []);
}

/* ============================================================================
   JOGO 1: ESMAGA-BUG NA SORVETERIA! (Toque Rápido + Combo + Animações)
============================================================================ */
interface BugTile {
  id: string;
  emoji: string;
  label: string;
  detail: string;
  isBug: boolean;
  reason: string;
}

interface CacaBugsCopy {
  tiles: BugTile[];
  initialSpeech: string;
  hitSpeech: (gained: number, reason: string) => string;
  missSpeech: (label: string) => string;
  poofBadge: string;
  squashedLabel: string;
  badge: string;
  lesson: string;
}

const CACA_BUGS_COPY: Record<Locale, CacaBugsCopy> = {
  pt: {
    tiles: [
      { id: "b1", emoji: "🎨", label: "Botão AZUL", detail: "Pintado de vermelho!", isBug: true, reason: "Cor trocada confunde o usuário!" },
      { id: "ok1", emoji: "🍓", label: "Morango", detail: "R$ 5,00", isBug: false, reason: "Tudo certo!" },
      { id: "b2", emoji: "🧮", label: "Total", detail: "R$ 5 + R$ 5 = R$ 13", isBug: true, reason: "Erro de conta! 5 + 5 é 10." },
      { id: "ok2", emoji: "🕘", label: "Horário", detail: "Abre às 09:00", isBug: false, reason: "Tudo certo!" },
      { id: "b3", emoji: "❓", label: "Botão [ ??? ]", detail: "Sem nome", isBug: true, reason: "Botão sem texto!" },
      { id: "b4", emoji: "🏷️", label: "Desconto", detail: "De R$ 10 por R$ 25", isBug: true, reason: "Ficou mais caro!" },
      { id: "ok3", emoji: "🛵", label: "Entrega", detail: "15 minutos", isBug: false, reason: "Tudo certo!" },
      { id: "b5", emoji: "🎂", label: "Idade", detail: "Aceita -8 anos", isBug: true, reason: "Idade negativa não existe!" },
      { id: "ok4", emoji: "⭐", label: "Nota", detail: "5 de 5 estrelas", isBug: false, reason: "Tudo certo!" },
    ],
    initialSpeech: "Toque nos 5 erros da sorveteria!",
    hitSpeech: (gained, reason) => `POOF! +${gained} pts! ${reason}`,
    missSpeech: (label) => `Ops! "${label}" estava certinho (-20 pts). Continue!`,
    poofBadge: "POOF!",
    squashedLabel: "Bug Esmagado!",
    badge: "Olho de Águia",
    lesson: "Teste Exploratório é observar os detalhes para achar erros que parecem normais.",
  },
  en: {
    tiles: [
      { id: "b1", emoji: "🎨", label: "BLUE Button", detail: "Painted red!", isBug: true, reason: "Wrong color confuses the user!" },
      { id: "ok1", emoji: "🍓", label: "Strawberry", detail: "$5.00", isBug: false, reason: "All good!" },
      { id: "b2", emoji: "🧮", label: "Total", detail: "$5 + $5 = $13", isBug: true, reason: "Math bug! 5 + 5 is 10." },
      { id: "ok2", emoji: "🕘", label: "Hours", detail: "Opens at 9:00 AM", isBug: false, reason: "All good!" },
      { id: "b3", emoji: "❓", label: "Button [ ??? ]", detail: "No label", isBug: true, reason: "Button has no text!" },
      { id: "b4", emoji: "🏷️", label: "Discount", detail: "Was $10, now $25", isBug: true, reason: "It got more expensive!" },
      { id: "ok3", emoji: "🛵", label: "Delivery", detail: "15 minutes", isBug: false, reason: "All good!" },
      { id: "b5", emoji: "🎂", label: "Age", detail: "Allows -8 years", isBug: true, reason: "Negative age doesn't exist!" },
      { id: "ok4", emoji: "⭐", label: "Rating", detail: "5 out of 5 stars", isBug: false, reason: "All good!" },
    ],
    initialSpeech: "Tap the 5 bugs in the ice-cream shop!",
    hitSpeech: (gained, reason) => `POOF! +${gained} pts! ${reason}`,
    missSpeech: (label) => `Oops! "${label}" was totally fine (-20 pts). Keep going!`,
    poofBadge: "POOF!",
    squashedLabel: "Bug Smashed!",
    badge: "Eagle Eye",
    lesson: "Exploratory Testing means inspecting the details to spot bugs hiding in plain sight.",
  },
  es: {
    tiles: [
      { id: "b1", emoji: "🎨", label: "Botón AZUL", detail: "¡Pintado de rojo!", isBug: true, reason: "¡El color equivocado confunde!" },
      { id: "ok1", emoji: "🍓", label: "Fresa", detail: "$5.00", isBug: false, reason: "¡Todo bien!" },
      { id: "b2", emoji: "🧮", label: "Total", detail: "$5 + $5 = $13", isBug: true, reason: "¡Error de suma! 5 + 5 es 10." },
      { id: "ok2", emoji: "🕘", label: "Horario", detail: "Abre a las 09:00", isBug: false, reason: "¡Todo bien!" },
      { id: "b3", emoji: "❓", label: "Botón [ ??? ]", detail: "Sin nombre", isBug: true, reason: "¡Botón sin texto!" },
      { id: "b4", emoji: "🏷️", label: "Descuento", detail: "De $10 a $25", isBug: true, reason: "¡Quedó más caro!" },
      { id: "ok3", emoji: "🛵", label: "Entrega", detail: "15 minutos", isBug: false, reason: "¡Todo bien!" },
      { id: "b5", emoji: "🎂", label: "Edad", detail: "Acepta -8 años", isBug: true, reason: "¡No existe edad negativa!" },
      { id: "ok4", emoji: "⭐", label: "Nota", detail: "5 de 5 estrellas", isBug: false, reason: "¡Todo bien!" },
    ],
    initialSpeech: "¡Toca los 5 errores de la heladería!",
    hitSpeech: (gained, reason) => `¡PUF! +${gained} pts! ${reason}`,
    missSpeech: (label) => `¡Ups! "${label}" estaba bien (-20 pts). ¡Sigue!`,
    poofBadge: "¡PUF!",
    squashedLabel: "¡Bug Aplastado!",
    badge: "Ojo de Águila",
    lesson: "Las Pruebas Exploratorias consisten en observar los detalles para hallar errores que parecen normales.",
  },
};

export function CacaBugsGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const locale = useLocale();
  const copy = CACA_BUGS_COPY[locale];
  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  const [timeLeft, setTimeLeft] = useState(30);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState(copy.initialSpeech);
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  const [floatPop, setFloatPop] = useState<{ id: string; text: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const later = useSafeTimeouts();
  const pointsRef = useRef(0);
  const onFinishRef = useRef(onFinish);

  const totalBugs = copy.tiles.filter((t) => t.isBug).length;

  useEffect(() => {
    onFinishRef.current = onFinish;
  });
  useEffect(() => {
    pointsRef.current = points;
  }, [points]);

  // Relógio independente dos toques (não reinicia a cada pontuação)
  useEffect(() => {
    if (finished) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [finished]);

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 5 && timeLeft > 0) soundEngine.playTick();
    if (timeLeft <= 0) {
      setFinished(true);
      soundEngine.playVictory();
      onFinishRef.current({
        points: pointsRef.current,
        badge: copyRef.current.badge,
        lesson: copyRef.current.lesson,
      });
    }
  }, [timeLeft, finished]);

  const handleTap = (tile: BugTile) => {
    if (finished || foundIds.includes(tile.id)) return;
    if (tile.isBug) {
      const nextCombo = combo + 1;
      const gained = 100 + nextCombo * 25;
      const nextPoints = points + gained;
      const nextFound = [...foundIds, tile.id];

      soundEngine.playHit(nextCombo);
      setFoundIds(nextFound);
      setCombo(nextCombo);
      setPoints(nextPoints);
      setMood("celebrate");
      setSpeech(copy.hitSpeech(gained, tile.reason));
      setFloatPop({ id: tile.id, text: `+${gained}!` });
      later(() => setFloatPop(null), 850);

      if (nextFound.length === totalBugs) {
        const speedBonus = timeLeft * 12;
        const finalPoints = nextPoints + speedBonus;
        setPoints(finalPoints);
        setFinished(true);
        later(() => {
          soundEngine.playVictory();
          onFinishRef.current({
            points: finalPoints,
            badge: copyRef.current.badge,
            lesson: copyRef.current.lesson,
          });
        }, 550);
      }
    } else {
      soundEngine.playMiss();
      setCombo(0);
      setPoints((p) => Math.max(0, p - 20));
      setMood("oops");
      setWiggleId(tile.id);
      setSpeech(copy.missSpeech(tile.label));
      later(() => setWiggleId(null), 450);
    }
  };

  return (
    <div className="space-y-4 select-none">
      {/* Mobile-First Game HUD */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl p-3.5"
        style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}
      >
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <Bug className="h-5 w-5" style={{ color: "var(--accent-coral)" }} />
          <span>{foundIds.length}/{totalBugs}</span>
          {combo >= 2 && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-mono font-extrabold animate-pop-in"
              style={{ backgroundColor: "var(--accent-amber)", color: "#111827" }}
            >
              <Flame className="h-3.5 w-3.5" /> x{combo}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono text-sm font-extrabold">
          <span className="rounded-xl px-2.5 py-1" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-amber)" }}>
            <Zap className="inline h-4 w-4 mr-1" />{points} pts
          </span>
          <span
            className="rounded-xl px-2.5 py-1"
            style={{
              backgroundColor: timeLeft <= 8 ? "var(--accent-coral)" : "var(--bg-elevated)",
              color: timeLeft <= 8 ? "#ffffff" : "var(--accent-cyan)",
            }}
          >
            <Clock className="inline h-4 w-4 mr-1" />{timeLeft}s
          </span>
        </div>
      </div>

      <MascoteLupaBot mood={mood} speech={speech} />

      {/* Interactive App Stage */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {copy.tiles.map((tile) => {
          const found = foundIds.includes(tile.id);
          const isFakeRedBlue = tile.id === "b1";
          const isWiggling = wiggleId === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTap(tile)}
              disabled={found || finished}
              className={`relative min-h-[104px] rounded-2xl p-3.5 text-left transition-transform active:scale-95 cursor-pointer flex flex-col justify-between ${
                isWiggling ? "animate-wiggle" : ""
              }`}
              style={{
                backgroundColor: found
                  ? "color-mix(in oklch, var(--accent-emerald) 22%, transparent)"
                  : isFakeRedBlue
                  ? "#dc2626"
                  : "var(--bg-primary)",
                border: found
                  ? "2.5px solid var(--accent-emerald)"
                  : "2px solid var(--border-subtle)",
                color: isFakeRedBlue && !found ? "#ffffff" : "var(--text-primary)",
              }}
            >
              {floatPop?.id === tile.id && (
                <span
                  className="pointer-events-none absolute -top-2 right-2 z-20 font-mono text-base font-extrabold animate-score-float"
                  style={{ color: "var(--accent-amber)" }}
                >
                  {floatPop.text}
                </span>
              )}

              <div className="flex items-center justify-between">
                <span className="text-2xl">{found ? "💥" : tile.emoji}</span>
                {found && (
                  <span className="text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-full" style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}>
                    {copy.poofBadge}
                  </span>
                )}
              </div>

              <div className="mt-1">
                <p className="font-extrabold text-sm leading-tight">
                  {found ? copy.squashedLabel : tile.label}
                </p>
                <p className="text-xs mt-0.5 opacity-90 leading-snug">{tile.detail}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   JOGO 2: PISTA MALUCA DO ROBÔ LUPA! (Simulação Visual Animada de Edge Cases)
============================================================================ */
type RobotAnim = "idle" | "happy" | "dizzy" | "splash" | "smoke" | "slip";

interface RobotInput {
  id: string;
  emoji: string;
  label: string;
  breaksRobot: boolean;
  anim: RobotAnim;
  reaction: string;
}

interface QuebraRoboCopy {
  inputs: RobotInput[];
  initialSpeech: string;
  edgeCasesLabel: string;
  poolLabel: string;
  rainLabel: string;
  trackLabel: string;
  goalLabel: string;
  badge: string;
  lesson: string;
}

const QUEBRA_ROBO_COPY: Record<Locale, QuebraRoboCopy> = {
  pt: {
    inputs: [
      { id: "r1", emoji: "👣", label: "Andar 3 passos", breaksRobot: false, anim: "happy", reaction: "Funcionou certinho! (+25 pts)" },
      { id: "r2", emoji: "0️⃣", label: "Andar 0 passos", breaksRobot: true, anim: "dizzy", reaction: "💥 Travou girando no zero! (+175 pts)" },
      { id: "r3", emoji: "➖", label: "Andar -5 passos", breaksRobot: true, anim: "splash", reaction: "💥 Andou de ré e caiu na água! (+175 pts)" },
      { id: "r4", emoji: "🚀", label: "Andar 9999 passos", breaksRobot: true, anim: "smoke", reaction: "💥 Bateria esquentou e soltou fumaça! (+175 pts)" },
      { id: "r5", emoji: "🌧️", label: "Andar na chuva (piso molhado)", breaksRobot: true, anim: "slip", reaction: "💥 Escorregou na chuva! (+175 pts)" },
      { id: "r6", emoji: "🎂", label: "Entregar 1 bolo", breaksRobot: false, anim: "happy", reaction: "Bolo entregue! (+25 pts)" },
    ],
    initialSpeech: "Ache os 4 comandos que quebram o Robô!",
    edgeCasesLabel: "Casos-limite:",
    poolLabel: "🌊 Piscina",
    rainLabel: "🌧️🌧️ CHUVA!",
    trackLabel: "☀️ Pista de Testes",
    goalLabel: "🎂 Meta",
    badge: "Guardião do Robô",
    lesson: "Valores-Limite (Edge Cases): testar 0, negativos e extremos evita que apps travem.",
  },
  en: {
    inputs: [
      { id: "r1", emoji: "👣", label: "Walk 3 steps", breaksRobot: false, anim: "happy", reaction: "Worked smoothly! (+25 pts)" },
      { id: "r2", emoji: "0️⃣", label: "Walk 0 steps", breaksRobot: true, anim: "dizzy", reaction: "💥 Stuck spinning at zero! (+175 pts)" },
      { id: "r3", emoji: "➖", label: "Walk -5 steps", breaksRobot: true, anim: "splash", reaction: "💥 Walked backward into the pool! (+175 pts)" },
      { id: "r4", emoji: "🚀", label: "Walk 9999 steps", breaksRobot: true, anim: "smoke", reaction: "💥 Battery overheated and smoked! (+175 pts)" },
      { id: "r5", emoji: "🌧️", label: "Walk in the rain (wet floor)", breaksRobot: true, anim: "slip", reaction: "💥 Slipped in the rain! (+175 pts)" },
      { id: "r6", emoji: "🎂", label: "Deliver 1 cake", breaksRobot: false, anim: "happy", reaction: "Cake delivered! (+25 pts)" },
    ],
    initialSpeech: "Find the 4 commands that break the Robot!",
    edgeCasesLabel: "Edge cases:",
    poolLabel: "🌊 Pool",
    rainLabel: "🌧️🌧️ RAIN!",
    trackLabel: "☀️ Test Track",
    goalLabel: "🎂 Goal",
    badge: "Robot Guardian",
    lesson: "Boundary Values (Edge Cases): testing 0, negatives, and extremes stops apps from crashing.",
  },
  es: {
    inputs: [
      { id: "r1", emoji: "👣", label: "Caminar 3 pasos", breaksRobot: false, anim: "happy", reaction: "¡Funcionó perfecto! (+25 pts)" },
      { id: "r2", emoji: "0️⃣", label: "Caminar 0 pasos", breaksRobot: true, anim: "dizzy", reaction: "💥 ¡Se trabó girando en cero! (+175 pts)" },
      { id: "r3", emoji: "➖", label: "Caminar -5 pasos", breaksRobot: true, anim: "splash", reaction: "💥 ¡Caminó en reversa y cayó al agua! (+175 pts)" },
      { id: "r4", emoji: "🚀", label: "Caminar 9999 pasos", breaksRobot: true, anim: "smoke", reaction: "💥 ¡Se calentó la batería y echó humo! (+175 pts)" },
      { id: "r5", emoji: "🌧️", label: "Caminar bajo la lluvia (piso mojado)", breaksRobot: true, anim: "slip", reaction: "💥 ¡Resbaló en la lluvia! (+175 pts)" },
      { id: "r6", emoji: "🎂", label: "Entregar 1 pastel", breaksRobot: false, anim: "happy", reaction: "¡Pastel entregado! (+25 pts)" },
    ],
    initialSpeech: "¡Encuentra los 4 comandos que rompen al Robot!",
    edgeCasesLabel: "Casos límite:",
    poolLabel: "🌊 Piscina",
    rainLabel: "🌧️🌧️ ¡LLUVIA!",
    trackLabel: "☀️ Pista de Pruebas",
    goalLabel: "🎂 Meta",
    badge: "Guardián del Robot",
    lesson: "Valores Límite (Edge Cases): probar 0, negativos y extremos evita que las apps fallen.",
  },
};

export function QuebraRoboGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const locale = useLocale();
  const copy = QUEBRA_ROBO_COPY[locale];

  const [tested, setTested] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [robotAnim, setRobotAnim] = useState<RobotAnim>("idle");
  const [mood, setMood] = useState<MascotMood>("thinking");
  const [speech, setSpeech] = useState(copy.initialSpeech);
  const [finished, setFinished] = useState(false);
  const later = useSafeTimeouts();

  const totalEdgeCases = copy.inputs.filter((r) => r.breaksRobot).length;
  const foundEdgeCases = tested.filter((id) => copy.inputs.find((r) => r.id === id)?.breaksRobot).length;

  const testInput = (item: RobotInput) => {
    if (finished || tested.includes(item.id)) return;
    const nextTested = [...tested, item.id];
    setTested(nextTested);
    setRobotAnim(item.anim);

    const gained = item.breaksRobot ? 175 : 25;
    const nextPoints = points + gained;
    setPoints(nextPoints);
    setSpeech(item.reaction);

    if (item.breaksRobot) {
      soundEngine.playHit(foundEdgeCases + 1);
      setMood("celebrate");
    } else {
      soundEngine.playPop();
      setMood("happy");
    }

    const newFoundCount = nextTested.filter(
      (id) => copy.inputs.find((r) => r.id === id)?.breaksRobot
    ).length;

    if (newFoundCount === totalEdgeCases) {
      const bonus = nextTested.length === totalEdgeCases ? 150 : 50;
      const finalPts = nextPoints + bonus;
      setPoints(finalPts);
      setFinished(true);
      later(() => {
        soundEngine.playVictory();
        onFinish({
          points: finalPts,
          badge: copy.badge,
          lesson: copy.lesson,
        });
      }, 900);
    }
  };

  return (
    <div className="space-y-4 select-none">
      <div className="flex items-center justify-between rounded-2xl p-3.5" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <Bot className="h-5 w-5" style={{ color: "var(--accent-cyan)" }} />
          {copy.edgeCasesLabel} <span className="font-mono" style={{ color: "var(--accent-emerald)" }}>{foundEdgeCases}/{totalEdgeCases}</span>
        </div>
        <span className="font-mono text-sm font-extrabold rounded-xl px-2.5 py-1" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-amber)" }}>
          <Zap className="inline h-4 w-4 mr-1" />{points} pts
        </span>
      </div>

      {/* Animated Robot Track Stage */}
      <div
        className="relative overflow-hidden rounded-3xl p-5 min-h-[155px] flex flex-col items-center justify-between"
        style={{
          background: "linear-gradient(180deg, oklch(0.24 0.06 245) 0%, oklch(0.20 0.04 250) 70%, oklch(0.32 0.11 155) 70%)",
          border: "2px solid var(--border-subtle)",
        }}
      >
        <div className="w-full flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono font-bold text-white/80">
          <span>{copy.poolLabel}</span>
          <span className="px-2 text-center">{robotAnim === "slip" ? copy.rainLabel : copy.trackLabel}</span>
          <span>{copy.goalLabel}</span>
        </div>

        {/* Animated Robot Sprite */}
        <div
          className={`my-2 flex items-center gap-2 transition-all duration-500 ${
            robotAnim === "dizzy"
              ? "animate-spin-dizzy"
              : robotAnim === "splash"
              ? "-translate-x-20 translate-y-2 animate-wiggle"
              : robotAnim === "happy"
              ? "translate-x-16 -translate-y-1"
              : robotAnim === "slip"
              ? "rotate-12 translate-x-4 animate-wiggle"
              : robotAnim === "smoke"
              ? "scale-110 animate-wiggle"
              : "animate-float-slow"
          }`}
        >
          <span className="text-5xl">🤖</span>
          {robotAnim === "dizzy" && <span className="text-3xl">💫</span>}
          {robotAnim === "splash" && <span className="text-3xl">💦</span>}
          {robotAnim === "smoke" && <span className="text-3xl">💨🔥</span>}
          {robotAnim === "slip" && <span className="text-3xl">🌧️⚡</span>}
          {robotAnim === "happy" && <span className="text-3xl">🎂✨</span>}
        </div>
      </div>

      <MascoteLupaBot mood={mood} speech={speech} />

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
        {copy.inputs.map((item) => {
          const isTested = tested.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => testInput(item)}
              disabled={isTested || finished}
              className="min-h-[64px] rounded-2xl p-4 text-left font-extrabold text-sm transition-transform active:scale-95 cursor-pointer flex items-center justify-between gap-2"
              style={{
                backgroundColor: isTested
                  ? item.breaksRobot
                    ? "color-mix(in oklch, var(--accent-emerald) 20%, transparent)"
                    : "var(--bg-elevated)"
                  : "var(--bg-primary)",
                border: isTested
                  ? `2px solid ${item.breaksRobot ? "var(--accent-emerald)" : "var(--border-subtle)"}`
                  : "2px solid var(--border-subtle)",
              }}
            >
              <span className="flex items-center gap-2.5">
                <span className="text-2xl">{item.emoji}</span>
                <span>{item.label}</span>
              </span>
              {isTested && (
                <span className="text-xs font-mono shrink-0" style={{ color: item.breaksRobot ? "var(--accent-emerald)" : "var(--text-muted)" }}>
                  {item.breaksRobot ? "💥 +175" : "✓ +25"}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   JOGO 3: SWIPE DO ESCUDO! (Arrastar no Dedo Esquerda/Direita + Botões Grandes)
============================================================================ */
interface CardPrompt {
  emoji: string;
  text: string;
  isTrap: boolean;
  tip: string;
}

interface AmigoPegadinhaCopy {
  cards: CardPrompt[];
  initialSpeech: string;
  correctSpeech: (gained: number, streak: number, tip: string) => string;
  wrongSpeech: (tip: string) => string;
  cardCounter: (current: number, total: number) => string;
  cardAriaLabel: string;
  trapStamp: string;
  friendlyStamp: string;
  swipeHint: string;
  trapBtn: string;
  friendlyBtn: string;
  badge: string;
  lesson: string;
}

const AMIGO_PEGADINHA_COPY: Record<Locale, AmigoPegadinhaCopy> = {
  pt: {
    cards: [
      { emoji: "🚨", text: "CLIQUE AGORA E GANHE 10.000 MOEDAS GRÁTIS!", isTrap: true, tip: "Pegadinha! Promessa exagerada para enganar o clique." },
      { emoji: "💾", text: "Botão claro: 'Salvar e sair do jogo'", isTrap: false, tip: "Amigo! Diz exatamente o que faz." },
      { emoji: "🔍", text: "Botão 'X' minúsculo escondido no anúncio", isTrap: true, tip: "Pegadinha! Esconder o 'X' é um Dark Pattern." },
      { emoji: "🔔", text: "'Quer receber avisos? [Sim] [Não]'", isTrap: false, tip: "Amigo! Escolha justa e clara." },
      { emoji: "😢", text: "'Não, prefiro continuar perdendo sem amigos'", isTrap: true, tip: "Pegadinha! Tenta fazer você sentir culpa." },
      { emoji: "⏰", text: "Relógio falso: 'ACABA EM 3 SEGUNDOS!'", isTrap: true, tip: "Pegadinha! Pressa falsa para clicar sem pensar." },
    ],
    initialSpeech: "Arraste: ← Pegadinha | Amigo →",
    correctSpeech: (gained, streak, tip) => `Acertou! +${gained} pts (x${streak}) — ${tip}`,
    wrongSpeech: (tip) => `Quase! ${tip}`,
    cardCounter: (current, total) => `Carta ${current}/${total}`,
    cardAriaLabel: "Carta: use as setas esquerda (pegadinha) e direita (design amigo)",
    trapStamp: "🛡️ PEGADINHA!",
    friendlyStamp: "💚 AMIGO!",
    swipeHint: "← Arraste para esquerda ou direita →",
    trapBtn: "← É Pegadinha!",
    friendlyBtn: "Design Amigo! →",
    badge: "Escudo Anti-Pegadinha",
    lesson: "Dark Patterns são armadilhas de tela. Bons apps nunca enganam quem usa.",
  },
  en: {
    cards: [
      { emoji: "🚨", text: "CLICK NOW TO WIN 10,000 FREE COINS!", isTrap: true, tip: "Trap! Too-good-to-be-true promise to trick your click." },
      { emoji: "💾", text: "Clear button: 'Save and exit game'", isTrap: false, tip: "Friendly! It says exactly what it does." },
      { emoji: "🔍", text: "Tiny 'X' button hidden inside the ad", isTrap: true, tip: "Trap! Hiding the close 'X' is a Dark Pattern." },
      { emoji: "🔔", text: "'Want notifications? [Yes] [No]'", isTrap: false, tip: "Friendly! A fair and clear choice." },
      { emoji: "😢", text: "'No, I prefer to keep losing with no friends'", isTrap: true, tip: "Trap! It tries to guilt-trip you." },
      { emoji: "⏰", text: "Fake timer: 'ENDS IN 3 SECONDS!'", isTrap: true, tip: "Trap! Fake urgency to make you click without thinking." },
    ],
    initialSpeech: "Swipe: ← Trap | Friendly →",
    correctSpeech: (gained, streak, tip) => `Nailed it! +${gained} pts (x${streak}) — ${tip}`,
    wrongSpeech: (tip) => `Almost! ${tip}`,
    cardCounter: (current, total) => `Card ${current}/${total}`,
    cardAriaLabel: "Card: use left arrow (trap) and right arrow (friendly design)",
    trapStamp: "🛡️ TRAP!",
    friendlyStamp: "💚 FRIENDLY!",
    swipeHint: "← Swipe left or right →",
    trapBtn: "← Sneaky Trap!",
    friendlyBtn: "Friendly! →",
    badge: "Anti-Trap Shield",
    lesson: "Dark Patterns are tricky screen traps. Great apps never trick their users.",
  },
  es: {
    cards: [
      { emoji: "🚨", text: "¡HAZ CLIC AHORA Y GANA 10.000 MONEDAS GRATIS!", isTrap: true, tip: "¡Trampa! Promesa exagerada para engañar tu clic." },
      { emoji: "💾", text: "Botón claro: 'Guardar y salir del juego'", isTrap: false, tip: "¡Amigo! Dice exactamente lo que hace." },
      { emoji: "🔍", text: "Botón 'X' diminuto escondido en el anuncio", isTrap: true, tip: "¡Trampa! Esconder la 'X' es un Dark Pattern." },
      { emoji: "🔔", text: "'¿Quieres recibir avisos? [Sí] [No]'", isTrap: false, tip: "¡Amigo! Elección justa y clara." },
      { emoji: "😢", text: "'No, prefiero seguir perdiendo sin amigos'", isTrap: true, tip: "¡Trampa! Intenta hacerte sentir culpa." },
      { emoji: "⏰", text: "Reloj falso: '¡TERMINA EN 3 SEGUNDOS!'", isTrap: true, tip: "¡Trampa! Prisa falsa para hacer clic sin pensar." },
    ],
    initialSpeech: "Desliza: ← Trampa | Amigo →",
    correctSpeech: (gained, streak, tip) => `¡Acertaste! +${gained} pts (x${streak}) — ${tip}`,
    wrongSpeech: (tip) => `¡Casi! ${tip}`,
    cardCounter: (current, total) => `Carta ${current}/${total}`,
    cardAriaLabel: "Carta: usa flecha izquierda (trampa) y derecha (diseño amigo)",
    trapStamp: "🛡️ ¡TRAMPA!",
    friendlyStamp: "💚 ¡AMIGO!",
    swipeHint: "← Desliza a la izquierda o derecha →",
    trapBtn: "← ¡Es Trampa!",
    friendlyBtn: "¡Amigo! →",
    badge: "Escudo Antitrampas",
    lesson: "Los Dark Patterns son trampas en pantalla. Las buenas apps nunca engañan.",
  },
};

export function AmigoPegadinhaGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const locale = useLocale();
  const copy = AMIGO_PEGADINHA_COPY[locale];

  const [index, setIndex] = useState(0);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState(copy.initialSpeech);
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(false);
  const later = useSafeTimeouts();

  // Pointer swipe state
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  const current = copy.cards[index];

  const resolveAnswer = (choseTrap: boolean) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setLocked(true);
    setDragX(choseTrap ? -260 : 260);

    const correct = choseTrap === current.isTrap;
    const nextStreak = correct ? streak + 1 : 0;
    const gained = correct ? 100 + nextStreak * 30 : 0;
    const nextPoints = points + gained;

    setPoints(nextPoints);
    setStreak(nextStreak);

    if (correct) {
      soundEngine.playHit(nextStreak);
      setMood("celebrate");
      setSpeech(copy.correctSpeech(gained, nextStreak, current.tip));
    } else {
      soundEngine.playMiss();
      setMood("oops");
      setSpeech(copy.wrongSpeech(current.tip));
    }

    later(() => {
      if (index + 1 >= copy.cards.length) {
        soundEngine.playVictory();
        onFinish({
          points: nextPoints,
          badge: copy.badge,
          lesson: copy.lesson,
        });
      } else {
        setIndex((i) => i + 1);
        setDragX(0);
        lockRef.current = false;
        setLocked(false);
        setMood("happy");
      }
    }, 950);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (locked) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || locked) return;
    setDragX(e.clientX - startXRef.current);
  };

  const onPointerUp = () => {
    if (!dragging || locked) return;
    setDragging(false);
    if (dragX < -75) {
      resolveAnswer(true); // Swiped LEFT = Pegadinha
    } else if (dragX > 75) {
      resolveAnswer(false); // Swiped RIGHT = Amigo
    } else {
      setDragX(0);
    }
  };

  return (
    <div className="space-y-4 select-none">
      <div className="flex items-center justify-between rounded-2xl p-3.5" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
        <span className="text-sm font-extrabold">
          <ShieldCheck className="inline h-5 w-5 mr-1.5" style={{ color: "var(--accent-emerald)" }} />
          {copy.cardCounter(index + 1, copy.cards.length)}
        </span>
        <span className="font-mono text-sm font-extrabold rounded-xl px-2.5 py-1" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-amber)" }}>
          <Zap className="inline h-4 w-4 mr-1" />{points} pts {streak > 1 ? `🔥x${streak}` : ""}
        </span>
      </div>

      {/* Swipeable Card Stage */}
      <div className="relative flex justify-center py-2 overflow-hidden">
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          tabIndex={0}
          role="group"
          aria-label={copy.cardAriaLabel}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); resolveAnswer(true); }
            if (e.key === "ArrowRight") { e.preventDefault(); resolveAnswer(false); }
          }}
          style={{
            touchAction: "none",
            transform: `translateX(${dragX}px) rotate(${dragX * 0.055}deg)`,
            transition: dragging ? "none" : "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
            backgroundColor: "var(--bg-primary)",
            border:
              dragX < -40
                ? "3px solid var(--accent-coral)"
                : dragX > 40
                ? "3px solid var(--accent-emerald)"
                : "2px solid var(--border-subtle)",
          }}
          className="relative w-full max-w-md min-h-[210px] rounded-3xl p-6 text-center flex flex-col items-center justify-center gap-3 cursor-grab active:cursor-grabbing shadow-xl"
        >
          {/* Live Swipe Stamps */}
          {dragX < -35 && (
            <span
              className="absolute top-4 left-4 rounded-xl px-3 py-1 text-xs font-mono font-extrabold -rotate-12"
              style={{ backgroundColor: "var(--accent-coral)", color: "#ffffff" }}
            >
              {copy.trapStamp}
            </span>
          )}
          {dragX > 35 && (
            <span
              className="absolute top-4 right-4 rounded-xl px-3 py-1 text-xs font-mono font-extrabold rotate-12"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              {copy.friendlyStamp}
            </span>
          )}

          <span className="text-4xl">{current.emoji}</span>
          <p className="text-base sm:text-lg font-extrabold leading-snug">
            &ldquo;{current.text}&rdquo;
          </p>
          <span className="text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
            {copy.swipeHint}
          </span>
        </div>
      </div>

      <MascoteLupaBot mood={mood} speech={speech} />

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={locked}
          onClick={() => resolveAnswer(true)}
          className="min-h-[60px] rounded-2xl px-4 py-3.5 font-extrabold text-sm sm:text-base cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
          style={{ backgroundColor: "var(--accent-coral)", color: "#ffffff" }}
        >
          <XCircle className="h-5 w-5" />
          {copy.trapBtn}
        </button>
        <button
          type="button"
          disabled={locked}
          onClick={() => resolveAnswer(false)}
          className="min-h-[60px] rounded-2xl px-4 py-3.5 font-extrabold text-sm sm:text-base cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
          style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
        >
          <CheckCircle2 className="h-5 w-5" />
          {copy.friendlyBtn}
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   JOGO 4: OFICINA MÁGICA DA VOVÓ! (Poderes de Acessibilidade Animados)
============================================================================ */
interface PowerUp {
  id: string;
  label: string;
  icon: string;
  description: string;
}

interface MissaoEmpatiaCopy {
  powerups: PowerUp[];
  initialSpeech: string;
  allFixedSpeech: string;
  powerSpeech: (label: string) => string;
  powersLabel: string;
  phoneFixedText: string;
  phoneBrokenText: string;
  timerFixedText: string;
  timerBrokenText: string;
  callFixedBtn: string;
  callBrokenBtn: string;
  badge: string;
  lesson: string;
}

const MISSAO_EMPATIA_COPY: Record<Locale, MissaoEmpatiaCopy> = {
  pt: {
    powerups: [
      { id: "font", label: "Poder da Lupa", icon: "🔍", description: "Aumentar a letra minúscula" },
      { id: "contrast", label: "Sol do Contraste", icon: "🌗", description: "Deixar tudo bem visível" },
      { id: "time", label: "Relógio Calmo", icon: "⏳", description: "Desligar a pressa do timer" },
      { id: "button", label: "Botão Gigante", icon: "👆", description: "Facilitar o toque no botão" },
    ],
    initialSpeech: "Toque nos 4 poderes para ajudar a Vovó Maria!",
    allFixedSpeech: "Uhuul! O celular da Vovó está perfeito! Agora toque no botão gigante para ligar!",
    powerSpeech: (label) => `✨ ${label} ativado! +200 pts! Veja o celular mudando!`,
    powersLabel: "Poderes:",
    phoneFixedText: "Agora sim! Consigo ler tudo com calma e ligar para o meu neto!",
    phoneBrokenText: "Vovó Maria quer fazer uma chamada, mas o celular está difícil de usar...",
    timerFixedText: "✅ Sem pressa — tempo livre!",
    timerBrokenText: "⏰ Correndo! Fecha em 4 segundos!",
    callFixedBtn: "📞 Ligar para o Neto (+150 pts!)",
    callBrokenBtn: "Ligar",
    badge: "Herói da Acessibilidade",
    lesson: "Acessibilidade garante letras legíveis, bom contraste e tempo justo para todos.",
  },
  en: {
    powerups: [
      { id: "font", label: "Zoom Power", icon: "🔍", description: "Make tiny text bigger" },
      { id: "contrast", label: "Contrast Sun", icon: "🌗", description: "Make everything clear" },
      { id: "time", label: "Calm Clock", icon: "⏳", description: "Turn off the rushing timer" },
      { id: "button", label: "Giant Button", icon: "👆", description: "Make tapping super easy" },
    ],
    initialSpeech: "Tap the 4 superpowers to help Grandma Maria!",
    allFixedSpeech: "Woohoo! Grandma's phone is awesome now! Tap the giant button to call!",
    powerSpeech: (label) => `✨ ${label} activated! +200 pts! Watch the phone transform!`,
    powersLabel: "Powers:",
    phoneFixedText: "Much better! Now I can read everything easily and call my grandson!",
    phoneBrokenText: "Grandma Maria wants to make a call, but the phone is hard to use...",
    timerFixedText: "✅ No rush — take your time!",
    timerBrokenText: "⏰ Hurry! Closes in 4 seconds!",
    callFixedBtn: "📞 Call Grandson (+150 pts!)",
    callBrokenBtn: "Call",
    badge: "Accessibility Hero",
    lesson: "Accessibility means readable text, strong contrast, and fair timing for everyone.",
  },
  es: {
    powerups: [
      { id: "font", label: "Poder Lupa", icon: "🔍", description: "Agrandar la letra diminuta" },
      { id: "contrast", label: "Sol Contraste", icon: "🌗", description: "Hacer todo bien visible" },
      { id: "time", label: "Reloj Calmo", icon: "⏳", description: "Apagar la prisa del timer" },
      { id: "button", label: "Botón Gigante", icon: "👆", description: "Facilitar el toque" },
    ],
    initialSpeech: "¡Toca los 4 poderes para ayudar a la Abuela María!",
    allFixedSpeech: "¡Yuju! ¡El celular de la Abuela está genial! ¡Ahora toca el botón gigante para llamar!",
    powerSpeech: (label) => `✨ ¡${label} activado! +200 pts! ¡Mira cómo cambia el celular!`,
    powersLabel: "Poderes:",
    phoneFixedText: "¡Ahora sí! ¡Puedo leer todo con calma y llamar a mi nieto!",
    phoneBrokenText: "La Abuela María quiere hacer una llamada, pero el celular es difícil de usar...",
    timerFixedText: "✅ ¡Sin prisa — tiempo libre!",
    timerBrokenText: "⏰ ¡Rápido! ¡Se cierra en 4 segundos!",
    callFixedBtn: "📞 Llamar al Nieto (+150 pts!)",
    callBrokenBtn: "Llamar",
    badge: "Héroe de Accesibilidad",
    lesson: "La accesibilidad garantiza letras legibles, buen contraste y tiempo justo para todos.",
  },
};

export function MissaoEmpatiaGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const locale = useLocale();
  const copy = MISSAO_EMPATIA_COPY[locale];

  const [applied, setApplied] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [sparkle, setSparkle] = useState(false);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState(copy.initialSpeech);
  const later = useSafeTimeouts();
  const doneRef = useRef(false);

  const hasFont = applied.includes("font");
  const hasContrast = applied.includes("contrast");
  const hasTime = applied.includes("time");
  const hasButton = applied.includes("button");
  const allFixed = applied.length === copy.powerups.length;

  const applyPower = (p: PowerUp) => {
    if (applied.includes(p.id)) return;
    const next = [...applied, p.id];
    const nextPts = points + 200;
    soundEngine.playHit(next.length);
    setApplied(next);
    setPoints(nextPts);
    setSparkle(true);
    setMood("celebrate");
    setSpeech(
      next.length === copy.powerups.length
        ? copy.allFixedSpeech
        : copy.powerSpeech(p.label)
    );
    later(() => setSparkle(false), 600);
  };

  const completeMission = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    soundEngine.playVictory();
    onFinish({
      points: points + 150,
      badge: copy.badge,
      lesson: copy.lesson,
    });
  };

  return (
    <div className="space-y-4 select-none">
      <div className="flex items-center justify-between rounded-2xl p-3.5" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
        <span className="text-sm font-extrabold">
          <HeartHandshake className="inline h-5 w-5 mr-1.5" style={{ color: "var(--accent-emerald)" }} />
          {copy.powersLabel} {applied.length}/{copy.powerups.length}
        </span>
        <span className="font-mono text-sm font-extrabold rounded-xl px-2.5 py-1" style={{ backgroundColor: "var(--bg-elevated)", color: "var(--accent-amber)" }}>
          <Zap className="inline h-4 w-4 mr-1" />{points} pts
        </span>
      </div>

      {/* Giant Animated Grandma Smartphone */}
      <div className="flex justify-center">
        <div
          className={`relative w-full max-w-sm rounded-[2rem] p-6 text-center space-y-4 transition-all duration-500 shadow-2xl ${
            sparkle ? "scale-[1.03]" : ""
          }`}
          style={{
            backgroundColor: hasContrast ? "#0b1320" : "#64748b",
            color: hasContrast ? "#ffffff" : "#94a3b8",
            border: allFixed ? "4px solid var(--accent-emerald)" : "4px solid #334155",
          }}
        >
          {/* Phone notch */}
          <div className="mx-auto h-1.5 w-16 rounded-full bg-white/25" />

          {sparkle && (
            <Sparkles
              className="absolute top-4 right-5 h-7 w-7 animate-ping"
              style={{ color: "var(--accent-amber)" }}
            />
          )}

          <div className={`text-5xl transition-transform duration-300 ${allFixed ? "animate-bounce" : ""}`}>
            {allFixed ? "👵💚" : applied.length >= 2 ? "👵🙂" : "👵😕"}
          </div>

          <p className={`transition-all duration-300 ${hasFont ? "text-lg font-extrabold leading-snug" : "text-[10px] leading-tight"}`}>
            {allFixed ? copy.phoneFixedText : copy.phoneBrokenText}
          </p>

          <p className="text-xs font-mono font-bold">
            {hasTime ? copy.timerFixedText : copy.timerBrokenText}
          </p>

          <div className="pt-1">
            <button
              type="button"
              disabled={!allFixed}
              onClick={completeMission}
              className={`rounded-2xl font-extrabold transition-all duration-300 ${
                hasButton
                  ? "w-full px-6 py-4 text-base cursor-pointer active:scale-95"
                  : "px-2 py-0.5 text-[9px] opacity-60"
              }`}
              style={{
                backgroundColor: allFixed ? "var(--accent-emerald)" : "#94a3b8",
                color: "#042016",
              }}
            >
              {allFixed ? copy.callFixedBtn : copy.callBrokenBtn}
            </button>
          </div>
        </div>
      </div>

      <MascoteLupaBot mood={mood} speech={speech} />

      <div className="grid gap-3 grid-cols-2">
        {copy.powerups.map((p) => {
          const done = applied.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPower(p)}
              disabled={done}
              className="min-h-[76px] rounded-2xl p-3.5 text-left flex items-center gap-3 cursor-pointer transition-transform active:scale-95"
              style={{
                backgroundColor: done
                  ? "color-mix(in oklch, var(--accent-emerald) 20%, transparent)"
                  : "var(--bg-primary)",
                border: done
                  ? "2.5px solid var(--accent-emerald)"
                  : "2px solid var(--border-subtle)",
              }}
            >
              <span className="text-2xl sm:text-3xl">{p.icon}</span>
              <div>
                <p className="font-extrabold text-xs sm:text-sm leading-tight">
                  {done ? `✅ ${p.label}` : p.label}
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: "var(--text-secondary)" }}>
                  {p.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
