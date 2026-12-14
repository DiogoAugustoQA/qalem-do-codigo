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

const BUG_TILES: BugTile[] = [
  { id: "b1", emoji: "🎨", label: "Botão AZUL", detail: "Pintado de vermelho!", isBug: true, reason: "Cor trocada confunde o usuário!" },
  { id: "ok1", emoji: "🍓", label: "Morango", detail: "R$ 5,00", isBug: false, reason: "Tudo certo!" },
  { id: "b2", emoji: "🧮", label: "Total", detail: "R$ 5 + R$ 5 = R$ 13", isBug: true, reason: "Erro de conta! 5 + 5 é 10." },
  { id: "ok2", emoji: "🕘", label: "Horário", detail: "Abre às 09:00", isBug: false, reason: "Tudo certo!" },
  { id: "b3", emoji: "❓", label: "Botão [ ??? ]", detail: "Sem nome", isBug: true, reason: "Botão sem texto!" },
  { id: "b4", emoji: "🏷️", label: "Desconto", detail: "De R$ 10 por R$ 25", isBug: true, reason: "Ficou mais caro!" },
  { id: "ok3", emoji: "🛵", label: "Entrega", detail: "15 minutos", isBug: false, reason: "Tudo certo!" },
  { id: "b5", emoji: "🎂", label: "Idade", detail: "Aceita -8 anos", isBug: true, reason: "Idade negativa não existe!" },
  { id: "ok4", emoji: "⭐", label: "Nota", detail: "5 de 5 estrelas", isBug: false, reason: "Tudo certo!" },
];

export function CacaBugsGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState("Toque nos 5 erros da sorveteria!");
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  const [floatPop, setFloatPop] = useState<{ id: string; text: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const later = useSafeTimeouts();
  const pointsRef = useRef(0);
  const onFinishRef = useRef(onFinish);

  const totalBugs = BUG_TILES.filter((t) => t.isBug).length;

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
        badge: "Olho de Águia",
        lesson: "Teste Exploratório é observar os detalhes para achar erros que parecem normais.",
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
      setSpeech(`POOF! +${gained} pts! ${tile.reason}`);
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
            badge: "Olho de Águia",
            lesson: "Teste Exploratório é observar os detalhes para achar erros que parecem normais.",
          });
        }, 550);
      }
    } else {
      soundEngine.playMiss();
      setCombo(0);
      setPoints((p) => Math.max(0, p - 20));
      setMood("oops");
      setWiggleId(tile.id);
      setSpeech(`Ops! "${tile.label}" estava certinho (-20 pts). Continue!`);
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
        {BUG_TILES.map((tile) => {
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
                    POOF!
                  </span>
                )}
              </div>

              <div className="mt-1">
                <p className="font-extrabold text-sm leading-tight">
                  {found ? "Bug Esmagado!" : tile.label}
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

const ROBOT_INPUTS: RobotInput[] = [
  { id: "r1", emoji: "👣", label: "Andar 3 passos", breaksRobot: false, anim: "happy", reaction: "Funcionou certinho! (+25 pts)" },
  { id: "r2", emoji: "0️⃣", label: "Andar 0 passos", breaksRobot: true, anim: "dizzy", reaction: "💥 Travou girando no zero! (+175 pts)" },
  { id: "r3", emoji: "➖", label: "Andar -5 passos", breaksRobot: true, anim: "splash", reaction: "💥 Andou de ré e caiu na água! (+175 pts)" },
  { id: "r4", emoji: "🚀", label: "Andar 9999 passos", breaksRobot: true, anim: "smoke", reaction: "💥 Bateria esquentou e soltou fumaça! (+175 pts)" },
  { id: "r5", emoji: "🌧️", label: "Andar na chuva (piso molhado)", breaksRobot: true, anim: "slip", reaction: "💥 Escorregou na chuva! (+175 pts)" },
  { id: "r6", emoji: "🎂", label: "Entregar 1 bolo", breaksRobot: false, anim: "happy", reaction: "Bolo entregue! (+25 pts)" },
];

export function QuebraRoboGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const [tested, setTested] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [robotAnim, setRobotAnim] = useState<RobotAnim>("idle");
  const [mood, setMood] = useState<MascotMood>("thinking");
  const [speech, setSpeech] = useState("Ache os 4 comandos que quebram o Robô!");
  const [finished, setFinished] = useState(false);
  const later = useSafeTimeouts();

  const totalEdgeCases = ROBOT_INPUTS.filter((r) => r.breaksRobot).length;
  const foundEdgeCases = tested.filter((id) => ROBOT_INPUTS.find((r) => r.id === id)?.breaksRobot).length;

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
      (id) => ROBOT_INPUTS.find((r) => r.id === id)?.breaksRobot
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
          badge: "Guardião do Robô",
          lesson: "Valores-Limite (Edge Cases): testar 0, negativos e extremos evita que apps travem.",
        });
      }, 900);
    }
  };

  return (
    <div className="space-y-4 select-none">
      <div className="flex items-center justify-between rounded-2xl p-3.5" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <Bot className="h-5 w-5" style={{ color: "var(--accent-cyan)" }} />
          Casos-limite: <span className="font-mono" style={{ color: "var(--accent-emerald)" }}>{foundEdgeCases}/{totalEdgeCases}</span>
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
          <span>🌊 Piscina</span>
          <span className="px-2 text-center">{robotAnim === "slip" ? "🌧️🌧️ CHUVA!" : "☀️ Pista de Testes"}</span>
          <span>🎂 Meta</span>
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
        {ROBOT_INPUTS.map((item) => {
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

const CARDS: CardPrompt[] = [
  { emoji: "🚨", text: "CLIQUE AGORA E GANHE 10.000 MOEDAS GRÁTIS!", isTrap: true, tip: "Pegadinha! Promessa exagerada para enganar o clique." },
  { emoji: "💾", text: "Botão claro: 'Salvar e sair do jogo'", isTrap: false, tip: "Amigo! Diz exatamente o que faz." },
  { emoji: "🔍", text: "Botão 'X' minúsculo escondido no anúncio", isTrap: true, tip: "Pegadinha! Esconder o 'X' é um Dark Pattern." },
  { emoji: "🔔", text: "'Quer receber avisos? [Sim] [Não]'", isTrap: false, tip: "Amigo! Escolha justa e clara." },
  { emoji: "😢", text: "'Não, prefiro continuar perdendo sem amigos'", isTrap: true, tip: "Pegadinha! Tenta fazer você sentir culpa." },
  { emoji: "⏰", text: "Relógio falso: 'ACABA EM 3 SEGUNDOS!'", isTrap: true, tip: "Pegadinha! Pressa falsa para clicar sem pensar." },
];

export function AmigoPegadinhaGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const [index, setIndex] = useState(0);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState("Arraste: ← Pegadinha | Amigo →");
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(false);
  const later = useSafeTimeouts();

  // Pointer swipe state
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  const current = CARDS[index];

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
      setSpeech(`Acertou! +${gained} pts (x${nextStreak}) — ${current.tip}`);
    } else {
      soundEngine.playMiss();
      setMood("oops");
      setSpeech(`Quase! ${current.tip}`);
    }

    later(() => {
      if (index + 1 >= CARDS.length) {
        soundEngine.playVictory();
        onFinish({
          points: nextPoints,
          badge: "Escudo Anti-Pegadinha",
          lesson: "Dark Patterns são armadilhas de tela. Bons apps nunca enganam quem usa.",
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
          Carta {index + 1}/{CARDS.length}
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
          aria-label="Carta: use as setas esquerda (pegadinha) e direita (design amigo)"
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
              🛡️ PEGADINHA!
            </span>
          )}
          {dragX > 35 && (
            <span
              className="absolute top-4 right-4 rounded-xl px-3 py-1 text-xs font-mono font-extrabold rotate-12"
              style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
            >
              💚 AMIGO!
            </span>
          )}

          <span className="text-4xl">{current.emoji}</span>
          <p className="text-base sm:text-lg font-extrabold leading-snug">
            &ldquo;{current.text}&rdquo;
          </p>
          <span className="text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
            ← Arraste para esquerda ou direita →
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
          ← É Pegadinha!
        </button>
        <button
          type="button"
          disabled={locked}
          onClick={() => resolveAnswer(false)}
          className="min-h-[60px] rounded-2xl px-4 py-3.5 font-extrabold text-sm sm:text-base cursor-pointer transition-transform active:scale-95 flex items-center justify-center gap-2"
          style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
        >
          <CheckCircle2 className="h-5 w-5" />
          Design Amigo! →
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

const POWERUPS: PowerUp[] = [
  { id: "font", label: "Poder da Lupa", icon: "🔍", description: "Aumentar a letra minúscula" },
  { id: "contrast", label: "Sol do Contraste", icon: "🌗", description: "Deixar tudo bem visível" },
  { id: "time", label: "Relógio Calmo", icon: "⏳", description: "Desligar a pressa do timer" },
  { id: "button", label: "Botão Gigante", icon: "👆", description: "Facilitar o toque no botão" },
];

export function MissaoEmpatiaGame({ onFinish }: { onFinish: (res: GameResult) => void }) {
  const [applied, setApplied] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [sparkle, setSparkle] = useState(false);
  const [mood, setMood] = useState<MascotMood>("happy");
  const [speech, setSpeech] = useState("Toque nos 4 poderes para ajudar a Vovó Maria!");
  const later = useSafeTimeouts();
  const doneRef = useRef(false);

  const hasFont = applied.includes("font");
  const hasContrast = applied.includes("contrast");
  const hasTime = applied.includes("time");
  const hasButton = applied.includes("button");
  const allFixed = applied.length === POWERUPS.length;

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
      next.length === POWERUPS.length
        ? "Uhuul! O celular da Vovó está perfeito! Agora toque no botão gigante para ligar!"
        : `✨ ${p.label} ativado! +200 pts! Veja o celular mudando!`
    );
    later(() => setSparkle(false), 600);
  };

  const completeMission = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    soundEngine.playVictory();
    onFinish({
      points: points + 150,
      badge: "Herói da Acessibilidade",
      lesson: "Acessibilidade garante letras legíveis, bom contraste e tempo justo para todos.",
    });
  };

  return (
    <div className="space-y-4 select-none">
      <div className="flex items-center justify-between rounded-2xl p-3.5" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
        <span className="text-sm font-extrabold">
          <HeartHandshake className="inline h-5 w-5 mr-1.5" style={{ color: "var(--accent-emerald)" }} />
          Poderes: {applied.length}/{POWERUPS.length}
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
            {allFixed
              ? "Agora sim! Consigo ler tudo com calma e ligar para o meu neto!"
              : "Vovó Maria quer fazer uma chamada, mas o celular está difícil de usar..."}
          </p>

          <p className="text-xs font-mono font-bold">
            {hasTime ? "✅ Sem pressa — tempo livre!" : "⏰ Correndo! Fecha em 4 segundos!"}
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
              {allFixed ? "📞 Ligar para o Neto (+150 pts!)" : "Ligar"}
            </button>
          </div>
        </div>
      </div>

      <MascoteLupaBot mood={mood} speech={speech} />

      <div className="grid gap-3 grid-cols-2">
        {POWERUPS.map((p) => {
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
