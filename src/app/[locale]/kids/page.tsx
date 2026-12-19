"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Gamepad2,
  Trophy,
  Users,
  User,
  Sparkles,
  Shuffle,
  RotateCcw,
  Award,
  Music,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
} from "lucide-react";
import {
  AVATARS,
  KidsGameId,
  RANDOM_NAMES,
  ScoreEntry,
  loadLeaderboard,
  saveScore,
} from "@/components/kids/leaderboard";
import {
  AmigoPegadinhaGame,
  CacaBugsGame,
  GameResult,
  MissaoEmpatiaGame,
  QuebraRoboGame,
} from "@/components/kids/KidsGames";
import {
  PublicDomainTrack,
  soundEngine,
} from "@/lib/soundEngine";
import { ConfettiBurst } from "@/components/kids/ConfettiBurst";
import { useLocale } from "@/context/LocaleContext";
import { Locale } from "@/i18n/config";

interface GameMeta {
  id: KidsGameId;
  title: string;
  emoji: string;
  concept: string;
  shortDesc: string;
  track: PublicDomainTrack;
}

interface KidsPageCopy {
  games: GameMeta[];
  randomNames: string[];
  defaultP1: string;
  defaultP2: string;
  fallback1p: string;
  fallbackP1: string;
  fallbackP2: string;
  badge: string;
  heading: string;
  subtitle: string;
  musicOn: string;
  musicOff: string;
  sfxOn: string;
  sfxOff: string;
  onePlayer: string;
  twoPlayers: string;
  randomizeNames: string;
  p1Label2p: string;
  p1Label1p: string;
  p2Label: string;
  changeAvatarTitle: string;
  turnOf: (player: string) => string;
  playingAs: (player: string) => string;
  exitFullscreen: string;
  fullscreen: string;
  restart: string;
  p1ScoredPrefix: (player: string) => string;
  p1ScoredPoints: (pts: number) => string;
  passDevicePrefix: string;
  passDeviceSuffix: string;
  startP2Turn: (player: string) => string;
  wellDone1p: (avatar: string, player: string) => string;
  pointsLabel: (pts: number) => string;
  badgeEarned: (badge: string) => string;
  playerWon: (avatar: string, player: string) => string;
  tieTitle: string;
  qaLessonHeading: string;
  playAgainBtn: string;
  playingNow: string;
  tapToPlay: string;
  leaderboardAria: string;
  leaderboardTitle: string;
  localTop10: string;
  filterAria: string;
  allGamesOption: string;
  emptyLeaderboard: string;
}

const KIDS_PAGE_COPY: Record<Locale, KidsPageCopy> = {
  pt: {
    games: [
      {
        id: "caca-bugs",
        title: "Esmaga-Bug!",
        emoji: "🐞",
        concept: "Teste Exploratório",
        shortDesc: "Ache os 5 erros da sorveteria antes do tempo acabar.",
        track: "entertainer",
      },
      {
        id: "quebra-robo",
        title: "Pista do Robô!",
        emoji: "🤖",
        concept: "Valores-Limite",
        shortDesc: "Escolha comandos malucos que fazem o robô falhar.",
        track: "weasel",
      },
      {
        id: "amigo-pegadinha",
        title: "Swipe do Escudo!",
        emoji: "🛡️",
        concept: "Dark Patterns",
        shortDesc: "Arraste a carta: é Design Amigo ou Pegadinha?",
        track: "cancan",
      },
      {
        id: "missao-empatia",
        title: "Ajude a Vovó!",
        emoji: "👵",
        concept: "Acessibilidade",
        shortDesc: "Use 4 poderes para deixar o celular fácil de usar.",
        track: "twinkle",
      },
    ],
    randomNames: RANDOM_NAMES,
    defaultP1: "Detetive Lupa",
    defaultP2: "Ninja do Bug",
    fallback1p: "Mini Detetive",
    fallbackP1: "Jogador 1",
    fallbackP2: "Jogador 2",
    badge: "QAlém Kids • Jogos Mobile & Web de QA",
    heading: "Jogos de QA — quem faz mais pontos? 🏆",
    subtitle: "Escolha um jogo, toque ou arraste na tela e tente bater o recorde!",
    musicOn: "Música: LIGADA",
    musicOff: "Música: MUDA",
    sfxOn: "Efeitos: LIGADOS",
    sfxOff: "Efeitos: MUDOS",
    onePlayer: "1 Jogador",
    twoPlayers: "2 Jogadores (1v1!)",
    randomizeNames: "Sortear apelidos",
    p1Label2p: "Jogador 1",
    p1Label1p: "Seu Apelido de Detetive",
    p2Label: "Jogador 2 (Desafiante)",
    changeAvatarTitle: "Trocar avatar",
    turnOf: (player) => `Vez de: ${player}`,
    playingAs: (player) => `Jogando: ${player}`,
    exitFullscreen: "Sair da tela cheia",
    fullscreen: "Tela cheia",
    restart: "Reiniciar",
    p1ScoredPrefix: (player) => `${player} fez`,
    p1ScoredPoints: (pts) => `${pts} pontos!`,
    passDevicePrefix: "Passe o celular ou mouse para ",
    passDeviceSuffix: " tentar bater essa pontuação!",
    startP2Turn: (player) => `Começar vez de ${player}! →`,
    wellDone1p: (avatar, player) => `Mandou bem, ${avatar} ${player}!`,
    pointsLabel: (pts) => `${pts} pontos`,
    badgeEarned: (badge) => `Medalha conquistada: ${badge}`,
    playerWon: (avatar, player) => `🎉 ${avatar} ${player} venceu!`,
    tieTitle: "🤝 Empate técnico de campeões!",
    qaLessonHeading: "O que você aprendeu de QA hoje?",
    playAgainBtn: "Jogar novamente para bater o recorde!",
    playingNow: "Jogando agora →",
    tapToPlay: "Tocar para jogar →",
    leaderboardAria: "Placar de Pontos Top 10",
    leaderboardTitle: "Placar de Pontos",
    localTop10: "Top 10 Local",
    filterAria: "Filtrar placar por jogo",
    allGamesOption: "Todos os Jogos (Geral)",
    emptyLeaderboard: "Ninguém jogou ainda. Seja o primeiro! 🏁",
  },
  en: {
    games: [
      {
        id: "caca-bugs",
        title: "Bug Smash!",
        emoji: "🐞",
        concept: "Exploratory Testing",
        shortDesc: "Find all 5 ice-cream shop bugs before time runs out.",
        track: "entertainer",
      },
      {
        id: "quebra-robo",
        title: "Robot Track!",
        emoji: "🤖",
        concept: "Boundary Values",
        shortDesc: "Pick wacky commands that make the robot glitch out.",
        track: "weasel",
      },
      {
        id: "amigo-pegadinha",
        title: "Shield Swipe!",
        emoji: "🛡️",
        concept: "Dark Patterns",
        shortDesc: "Swipe the card: is it Friendly Design or a Sneaky Trap?",
        track: "cancan",
      },
      {
        id: "missao-empatia",
        title: "Help Grandma!",
        emoji: "👵",
        concept: "Accessibility",
        shortDesc: "Use 4 superpowers to make the phone easy to use.",
        track: "twinkle",
      },
    ],
    randomNames: [
      "Detective Lupa",
      "Test Master",
      "Bug Ninja",
      "QA Owl",
      "Captain Empathy",
      "Code Guardian",
      "Super Explorer",
      "Digital Eagle",
    ],
    defaultP1: "Detective Lupa",
    defaultP2: "Bug Ninja",
    fallback1p: "Mini Detective",
    fallbackP1: "Player 1",
    fallbackP2: "Player 2",
    badge: "QAlém Kids • Mobile & Web QA Games",
    heading: "QA Games — who can score the highest? 🏆",
    subtitle: "Pick a game, tap or swipe the screen, and try to beat the high score!",
    musicOn: "Music: ON",
    musicOff: "Music: OFF",
    sfxOn: "SFX: ON",
    sfxOff: "SFX: OFF",
    onePlayer: "1 Player",
    twoPlayers: "2 Players (1v1!)",
    randomizeNames: "Random names",
    p1Label2p: "Player 1",
    p1Label1p: "Your Detective Nickname",
    p2Label: "Player 2 (Challenger)",
    changeAvatarTitle: "Change avatar",
    turnOf: (player) => `Turn: ${player}`,
    playingAs: (player) => `Playing: ${player}`,
    exitFullscreen: "Exit fullscreen",
    fullscreen: "Fullscreen",
    restart: "Restart",
    p1ScoredPrefix: (player) => `${player} scored`,
    p1ScoredPoints: (pts) => `${pts} points!`,
    passDevicePrefix: "Pass the phone or mouse to ",
    passDeviceSuffix: " to try to beat that score!",
    startP2Turn: (player) => `Start ${player}'s turn! →`,
    wellDone1p: (avatar, player) => `Awesome job, ${avatar} ${player}!`,
    pointsLabel: (pts) => `${pts} points`,
    badgeEarned: (badge) => `Badge unlocked: ${badge}`,
    playerWon: (avatar, player) => `🎉 ${avatar} ${player} wins!`,
    tieTitle: "🤝 Champion tie!",
    qaLessonHeading: "What QA superpower did you learn today?",
    playAgainBtn: "Play again to beat the record!",
    playingNow: "Playing now →",
    tapToPlay: "Tap to play →",
    leaderboardAria: "Top 10 Leaderboard",
    leaderboardTitle: "Leaderboard",
    localTop10: "Local Top 10",
    filterAria: "Filter leaderboard by game",
    allGamesOption: "All Games (Overall)",
    emptyLeaderboard: "No scores yet. Be the first! 🏁",
  },
  es: {
    games: [
      {
        id: "caca-bugs",
        title: "¡Aplasta-Bugs!",
        emoji: "🐞",
        concept: "Pruebas Exploratorias",
        shortDesc: "Encuentra los 5 errores de la heladería antes de que se acabe el tiempo.",
        track: "entertainer",
      },
      {
        id: "quebra-robo",
        title: "¡Pista del Robot!",
        emoji: "🤖",
        concept: "Valores Límite",
        shortDesc: "Elige comandos locos que hagan fallar al robot.",
        track: "weasel",
      },
      {
        id: "amigo-pegadinha",
        title: "¡Escudo Swipe!",
        emoji: "🛡️",
        concept: "Dark Patterns",
        shortDesc: "Desliza la carta: ¿es Diseño Amigo o Trampa?",
        track: "cancan",
      },
      {
        id: "missao-empatia",
        title: "¡Ayuda a la Abuela!",
        emoji: "👵",
        concept: "Accesibilidad",
        shortDesc: "Usa 4 poderes para que el celular sea fácil de usar.",
        track: "twinkle",
      },
    ],
    randomNames: [
      "Detective Lupa",
      "Maestro de Pruebas",
      "Ninja del Bug",
      "Búho QA",
      "Capitán Empatía",
      "Guardián del Código",
      "Súper Explorador",
      "Águila Digital",
    ],
    defaultP1: "Detective Lupa",
    defaultP2: "Ninja del Bug",
    fallback1p: "Mini Detective",
    fallbackP1: "Jugador 1",
    fallbackP2: "Jugador 2",
    badge: "QAlém Kids • Juegos Móvil y Web de QA",
    heading: "Juegos de QA — ¿quién hace más puntos? 🏆",
    subtitle: "¡Elige un juego, toca o desliza en la pantalla e intenta romper el récord!",
    musicOn: "Música: SÍ",
    musicOff: "Música: NO",
    sfxOn: "Efectos: SÍ",
    sfxOff: "Efectos: NO",
    onePlayer: "1 Jugador",
    twoPlayers: "2 Jugadores (¡1v1!)",
    randomizeNames: "Apodos al azar",
    p1Label2p: "Jugador 1",
    p1Label1p: "Tu Apodo de Detective",
    p2Label: "Jugador 2 (Retador)",
    changeAvatarTitle: "Cambiar avatar",
    turnOf: (player) => `Turno de: ${player}`,
    playingAs: (player) => `Jugando: ${player}`,
    exitFullscreen: "Salir",
    fullscreen: "Pantalla completa",
    restart: "Reiniciar",
    p1ScoredPrefix: (player) => `¡${player} hizo`,
    p1ScoredPoints: (pts) => `${pts} puntos!`,
    passDevicePrefix: "¡Pasa el celular o el mouse a ",
    passDeviceSuffix: " para intentar superar ese puntaje!",
    startP2Turn: (player) => `¡Turno de ${player}! →`,
    wellDone1p: (avatar, player) => `¡Genial, ${avatar} ${player}!`,
    pointsLabel: (pts) => `${pts} puntos`,
    badgeEarned: (badge) => `Medalla ganada: ${badge}`,
    playerWon: (avatar, player) => `🎉 ¡Ganó ${avatar} ${player}!`,
    tieTitle: "🤝 ¡Empate de campeones!",
    qaLessonHeading: "¿Qué aprendiste de QA hoy?",
    playAgainBtn: "¡Jugar otra vez para romper el récord!",
    playingNow: "Jugando ahora →",
    tapToPlay: "Tocar para jugar →",
    leaderboardAria: "Tabla de Puntos Top 10",
    leaderboardTitle: "Tabla de Puntos",
    localTop10: "Top 10 Local",
    filterAria: "Filtrar tabla por juego",
    allGamesOption: "Todos los Juegos (General)",
    emptyLeaderboard: "Nadie ha jugado aún. ¡Sé el primero! 🏁",
  },
};

export default function KidsPage() {
  const locale = useLocale();
  const t = KIDS_PAGE_COPY[locale];

  const [mode, setMode] = useState<"1p" | "2p">("1p");
  const [player1, setPlayer1] = useState(t.defaultP1);
  const [player2, setPlayer2] = useState(t.defaultP2);
  const [avatar1, setAvatar1] = useState("🕵️");
  const [avatar2, setAvatar2] = useState("🤖");

  const [musicOn, setMusicOn] = useState(() => soundEngine.musicEnabled);
  const [sfxOn, setSfxOn] = useState(() => soundEngine.sfxEnabled);
  const [gameFullscreen, setGameFullscreen] = useState(false);

  // Sincroniza com Esc / saída nativa da tela cheia e trava o scroll do fundo
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setGameFullscreen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGameFullscreen(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = gameFullscreen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gameFullscreen]);

  const toggleGameFullscreen = async () => {
    const next = !gameFullscreen;
    setGameFullscreen(next);
    try {
      if (next && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else if (!next && document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback CSS fixed fullscreen works on iOS Safari too
    }
  };

  const [activeGame, setActiveGame] = useState<KidsGameId | null>(null);
  const [runKey, setRunKey] = useState(0);
  const [turn, setTurn] = useState<1 | 2>(1);
  const [p1Result, setP1Result] = useState<GameResult | null>(null);
  const [p2Result, setP2Result] = useState<GameResult | null>(null);

  const [leaderboard, setLeaderboard] = useState<ScoreEntry[]>([]);
  const [filterGame, setFilterGame] = useState<KidsGameId | "all">("all");

  useEffect(() => {
    setLeaderboard(loadLeaderboard());
    return () => {
      soundEngine.clearTrack();
    };
  }, []);

  const currentMeta = t.games.find((g) => g.id === activeGame);
  const showPodium =
    (mode === "1p" && !!p1Result) || (mode === "2p" && !!p1Result && !!p2Result);

  // Stop music when leaving arena or showing podium
  useEffect(() => {
    if (!currentMeta || showPodium || (mode === "2p" && p1Result && turn === 1)) {
      soundEngine.clearTrack();
    }
  }, [currentMeta, showPodium, mode, p1Result, turn]);

  const toggleMusic = () => {
    const next = !musicOn;
    setMusicOn(next);
    soundEngine.setMusicEnabled(next);
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundEngine.setSfxEnabled(next);
  };

  const randomizeNames = () => {
    soundEngine.playPop();
    const shuffled = [...t.randomNames].sort(() => Math.random() - 0.5);
    setPlayer1(shuffled[0]);
    setPlayer2(shuffled[1]);
  };

  const startGame = (id: KidsGameId) => {
    const meta = t.games.find((g) => g.id === id);
    setActiveGame(id);
    setTurn(1);
    setP1Result(null);
    setP2Result(null);
    setRunKey((k) => k + 1);
    soundEngine.playPop();
    if (meta) {
      soundEngine.startMusic(meta.track); // a engine respeita o botão Música
    }
  };

  // Ignora finalizações de rodadas antigas (ex.: depois de Reiniciar)
  const runKeyRef = useRef(0);
  useEffect(() => {
    runKeyRef.current = runKey;
  }, [runKey]);
  const makeFinish = (key: number) => (res: GameResult) => {
    if (key !== runKeyRef.current) return;
    handleFinish(res);
  };

  const handleFinish = (res: GameResult) => {
    soundEngine.stopMusic();
    if (!currentMeta) return;
    if (mode === "1p") {
      setP1Result(res);
      const updated = saveScore({
        player: player1.trim() || t.fallback1p,
        avatar: avatar1,
        gameId: currentMeta.id,
        gameTitle: currentMeta.title,
        points: res.points,
      });
      setLeaderboard(updated);
    } else {
      if (turn === 1) {
        setP1Result(res);
        const updated = saveScore({
          player: player1.trim() || t.fallbackP1,
          avatar: avatar1,
          gameId: currentMeta.id,
          gameTitle: currentMeta.title,
          points: res.points,
        });
        setLeaderboard(updated);
      } else {
        setP2Result(res);
        const updated = saveScore({
          player: player2.trim() || t.fallbackP2,
          avatar: avatar2,
          gameId: currentMeta.id,
          gameTitle: currentMeta.title,
          points: res.points,
        });
        setLeaderboard(updated);
      }
    }
  };

  const startPlayer2Turn = () => {
    setTurn(2);
    setRunKey((k) => k + 1);
    soundEngine.playPop();
    if (currentMeta) {
      soundEngine.startMusic(currentMeta.track);
    }
  };

  const filteredLeaderboard =
    filterGame === "all"
      ? leaderboard.slice(0, 10)
      : leaderboard.filter((e) => e.gameId === filterGame).slice(0, 10);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <ConfettiBurst active={showPodium} />

      {/* Header + Audio Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-qa-note="QAlem Kids Mobile-First: Toque + Som Dominio Publico + LGPD">
        <div className="space-y-2.5">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono font-bold"
            style={{
              backgroundColor: "color-mix(in oklch, var(--accent-amber) 18%, transparent)",
              color: "var(--accent-amber)",
            }}
          >
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            {t.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {t.heading}
          </h1>
          <p className="text-sm sm:text-base max-w-xl" style={{ color: "var(--text-secondary)" }}>
            {t.subtitle}
          </p>
        </div>

        {/* Music & SFX Toggles */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMusic}
            aria-pressed={musicOn}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-extrabold cursor-pointer"
            style={{
              backgroundColor: musicOn
                ? "color-mix(in oklch, var(--accent-emerald) 20%, transparent)"
                : "var(--bg-surface)",
              color: musicOn ? "var(--accent-emerald)" : "var(--text-muted)",
              border: `1.5px solid ${musicOn ? "var(--accent-emerald)" : "var(--border-subtle)"}`,
            }}
          >
            <Music className="h-4 w-4" />
            {musicOn ? t.musicOn : t.musicOff}
          </button>

          <button
            type="button"
            onClick={toggleSfx}
            aria-pressed={sfxOn}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-extrabold cursor-pointer"
            style={{
              backgroundColor: sfxOn
                ? "color-mix(in oklch, var(--accent-cyan) 20%, transparent)"
                : "var(--bg-surface)",
              color: sfxOn ? "var(--accent-cyan)" : "var(--text-muted)",
              border: `1.5px solid ${sfxOn ? "var(--accent-cyan)" : "var(--border-subtle)"}`,
            }}
          >
            {sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {sfxOn ? t.sfxOn : t.sfxOff}
          </button>
        </div>
      </div>

      {/* Mode & Players Setup Bar */}
      <div
        className="rounded-3xl p-5 space-y-4"
        style={{
          backgroundColor: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-2xl p-1" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
            <button
              type="button"
              onClick={() => {
                setMode("1p");
                setP1Result(null);
                setP2Result(null);
                setActiveGame(null);
                setTurn(1);
              }}
              aria-pressed={mode === "1p"}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: mode === "1p" ? "var(--accent-emerald)" : "transparent",
                color: mode === "1p" ? "#042016" : "var(--text-secondary)",
              }}
            >
              <User className="h-4 w-4" />
              {t.onePlayer}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("2p");
                setP1Result(null);
                setP2Result(null);
                setActiveGame(null);
                setTurn(1);
              }}
              aria-pressed={mode === "2p"}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: mode === "2p" ? "var(--accent-amber)" : "transparent",
                color: mode === "2p" ? "#111827" : "var(--text-secondary)",
              }}
            >
              <Users className="h-4 w-4" />
              {t.twoPlayers}
            </button>
          </div>

          <button
            type="button"
            onClick={randomizeNames}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <Shuffle className="h-3.5 w-3.5" />
            {t.randomizeNames}
          </button>
        </div>

        <div className={`grid gap-3 ${mode === "2p" ? "sm:grid-cols-2" : "max-w-md"}`}>
          <div className="rounded-2xl p-3.5 space-y-2" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
            <label htmlFor="p1-name" className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-emerald)" }}>
              {mode === "2p" ? t.p1Label2p : t.p1Label1p}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  setAvatar1(AVATARS[(AVATARS.indexOf(avatar1) + 1) % AVATARS.length]);
                }}
                title={t.changeAvatarTitle}
                className="h-12 w-12 rounded-xl text-2xl flex items-center justify-center cursor-pointer shrink-0 active:scale-90 transition-transform"
                style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
              >
                {avatar1}
              </button>
              <input
                id="p1-name"
                type="text"
                maxLength={22}
                value={player1}
                onChange={(e) => setPlayer1(e.target.value)}
                className="w-full min-h-[48px] rounded-xl px-3.5 text-sm font-bold"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
            </div>
          </div>

          {mode === "2p" && (
            <div className="rounded-2xl p-3.5 space-y-2" style={{ backgroundColor: "var(--bg-primary)", border: "1px solid var(--border-subtle)" }}>
              <label htmlFor="p2-name" className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-amber)" }}>
                {t.p2Label}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playPop();
                    setAvatar2(AVATARS[(AVATARS.indexOf(avatar2) + 1) % AVATARS.length]);
                  }}
                  title={t.changeAvatarTitle}
                  className="h-12 w-12 rounded-xl text-2xl flex items-center justify-center cursor-pointer shrink-0 active:scale-90 transition-transform"
                  style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}
                >
                  {avatar2}
                </button>
                <input
                  id="p2-name"
                  type="text"
                  maxLength={22}
                  value={player2}
                  onChange={(e) => setPlayer2(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl px-3.5 text-sm font-bold"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content: Game Selector + Active Arena + Leaderboard */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Active Game Arena (supports Fullscreen mode on Mobile & Desktop!) */}
          {activeGame && currentMeta && (
            <div
              className={
                gameFullscreen
                  ? "fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8 flex flex-col justify-start"
                  : "rounded-3xl p-5 sm:p-7 space-y-5 animate-pop-in"
              }
              style={{
                backgroundColor: gameFullscreen ? "var(--bg-primary)" : "var(--bg-surface)",
                border: gameFullscreen
                  ? "none"
                  : "2.5px solid color-mix(in oklch, var(--accent-emerald) 55%, transparent)",
              }}
            >
              <div className={gameFullscreen ? "mx-auto w-full max-w-2xl space-y-5" : "space-y-5"}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3.5" style={{ borderColor: "var(--border-subtle)" }}>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-amber)" }}>
                      {mode === "2p"
                        ? t.turnOf(turn === 1 ? `${avatar1} ${player1}` : `${avatar2} ${player2}`)
                        : t.playingAs(`${avatar1} ${player1}`)}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">
                      {currentMeta.emoji} {currentMeta.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleGameFullscreen}
                      aria-pressed={gameFullscreen}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
                      style={{
                        backgroundColor: gameFullscreen ? "var(--accent-amber)" : "var(--bg-primary)",
                        color: gameFullscreen ? "#111827" : "var(--text-primary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      {gameFullscreen ? (
                        <>
                          <Minimize2 className="h-3.5 w-3.5" />
                          {t.exitFullscreen}
                        </>
                      ) : (
                        <>
                          <Maximize2 className="h-3.5 w-3.5" />
                          {t.fullscreen}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startGame(activeGame)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--text-secondary)",
                        border: "1px solid var(--border-subtle)",
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {t.restart}
                    </button>
                  </div>
                </div>

                {mode === "2p" && p1Result && !p2Result && turn === 1 ? (
                  <div className="rounded-2xl p-7 text-center space-y-4 animate-pop-in" style={{ backgroundColor: "var(--bg-primary)" }}>
                    <p className="text-5xl animate-bounce">{avatar1}</p>
                    <h3 className="text-xl font-extrabold">
                      {t.p1ScoredPrefix(player1)}{" "}
                      <span style={{ color: "var(--accent-amber)" }}>{t.p1ScoredPoints(p1Result.points)}</span>
                    </h3>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {t.passDevicePrefix}<strong>{avatar2} {player2}</strong>{t.passDeviceSuffix}
                    </p>
                    <button
                      type="button"
                      onClick={startPlayer2Turn}
                      className="min-h-[56px] rounded-2xl px-7 py-3.5 text-base font-extrabold cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: "var(--accent-amber)", color: "#111827" }}
                    >
                      {t.startP2Turn(player2)}
                    </button>
                  </div>
                ) : showPodium ? (
                  <div className="rounded-2xl p-6 sm:p-8 text-center space-y-5 animate-pop-in" style={{ backgroundColor: "var(--bg-primary)" }}>
                    <div className="text-6xl animate-bounce">🏆</div>

                    {mode === "1p" && p1Result ? (
                      <>
                        <h3 className="text-2xl font-extrabold">
                          {t.wellDone1p(avatar1, player1)}
                        </h3>
                        <p className="text-4xl font-mono font-extrabold" style={{ color: "var(--accent-amber)" }}>
                          {t.pointsLabel(p1Result.points)}
                        </p>
                        <div
                          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold"
                          style={{
                            backgroundColor: "color-mix(in oklch, var(--accent-emerald) 18%, transparent)",
                            color: "var(--accent-emerald)",
                          }}
                        >
                          <Award className="h-4 w-4" />
                          {t.badgeEarned(p1Result.badge)}
                        </div>
                      </>
                    ) : (
                      p1Result &&
                      p2Result && (
                        <>
                          <h3 className="text-2xl font-extrabold">
                            {p1Result.points > p2Result.points
                              ? t.playerWon(avatar1, player1)
                              : p2Result.points > p1Result.points
                              ? t.playerWon(avatar2, player2)
                              : t.tieTitle}
                          </h3>
                          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                            <div className="rounded-2xl p-4" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                              <p className="text-3xl">{avatar1}</p>
                              <p className="text-sm font-bold mt-1">{player1}</p>
                              <p className="text-2xl font-mono font-extrabold mt-1" style={{ color: "var(--accent-emerald)" }}>
                                {p1Result.points} pts
                              </p>
                            </div>
                            <div className="rounded-2xl p-4" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                              <p className="text-3xl">{avatar2}</p>
                              <p className="text-sm font-bold mt-1">{player2}</p>
                              <p className="text-2xl font-mono font-extrabold mt-1" style={{ color: "var(--accent-amber)" }}>
                                {p2Result.points} pts
                              </p>
                            </div>
                          </div>
                        </>
                      )
                    )}

                    <div
                      className="rounded-2xl p-4 text-left text-sm max-w-lg mx-auto"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        border: "1px solid var(--accent-emerald)",
                      }}
                    >
                      <p className="text-xs font-mono font-bold uppercase mb-1" style={{ color: "var(--accent-emerald)" }}>
                        <Sparkles className="inline h-3.5 w-3.5 mr-1" />
                        {t.qaLessonHeading}
                      </p>
                      <p style={{ color: "var(--text-secondary)" }}>
                        {(p2Result ?? p1Result)?.lesson}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => startGame(activeGame)}
                      className="min-h-[54px] rounded-2xl px-6 py-3 text-sm font-extrabold cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: "var(--accent-emerald)", color: "#042016" }}
                    >
                      {t.playAgainBtn}
                    </button>
                  </div>
                ) : (
                  <div key={runKey}>
                    {activeGame === "caca-bugs" && <CacaBugsGame onFinish={makeFinish(runKey)} />}
                    {activeGame === "quebra-robo" && <QuebraRoboGame onFinish={makeFinish(runKey)} />}
                    {activeGame === "amigo-pegadinha" && <AmigoPegadinhaGame onFinish={makeFinish(runKey)} />}
                    {activeGame === "missao-empatia" && <MissaoEmpatiaGame onFinish={makeFinish(runKey)} />}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 4 Game Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {t.games.map((g) => {
              const selected = activeGame === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => startGame(g.id)}
                  className="rounded-3xl p-5 text-left transition-all cursor-pointer hover:-translate-y-0.5 active:scale-[0.98] flex flex-col justify-between gap-3"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    border: selected
                      ? "2.5px solid var(--accent-amber)"
                      : "1.5px solid var(--border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{g.emoji}</span>
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-mono font-bold"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      {g.concept}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold">{g.title}</h2>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {g.shortDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span style={{ color: "var(--accent-amber)" }}>
                      {selected ? t.playingNow : t.tapToPlay}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Top 10 Leaderboard */}
        <aside
          className="lg:col-span-4 rounded-3xl p-5 sm:p-6 space-y-4 lg:sticky lg:top-24"
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
          }}
          aria-label={t.leaderboardAria}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Trophy className="h-5 w-5" style={{ color: "var(--accent-amber)" }} />
              {t.leaderboardTitle}
            </h2>
            <span className="text-[11px] font-mono" style={{ color: "var(--text-muted)" }}>
              {t.localTop10}
            </span>
          </div>

          <select
            aria-label={t.filterAria}
            value={filterGame}
            onChange={(e) => setFilterGame(e.target.value as KidsGameId | "all")}
            className="w-full min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--bg-primary)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            <option value="all">{t.allGamesOption}</option>
            {t.games.map((g) => (
              <option key={g.id} value={g.id}>
                {g.emoji} {g.title}
              </option>
            ))}
          </select>

          {filteredLeaderboard.length === 0 && (
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {t.emptyLeaderboard}
            </p>
          )}
          <ol className="space-y-2.5">
            {filteredLeaderboard.map((entry, idx) => (
              <li
                key={entry.id}
                className="rounded-xl p-3 flex items-center justify-between gap-2"
                style={{
                  backgroundColor: "var(--bg-primary)",
                  border:
                    idx === 0
                      ? "1.5px solid var(--accent-amber)"
                      : "1px solid var(--border-subtle)",
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-6 text-center font-mono text-xs font-extrabold"
                    style={{
                      color:
                        idx === 0
                          ? "var(--accent-amber)"
                          : idx === 1
                          ? "var(--accent-cyan)"
                          : "var(--text-muted)",
                    }}
                  >
                    #{idx + 1}
                  </span>
                  <span className="text-xl">{entry.avatar}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold truncate">{entry.player}</p>
                    <p className="text-[10px] truncate" style={{ color: "var(--text-muted)" }}>
                      {t.games.find((g) => g.id === entry.gameId)?.title ?? entry.gameTitle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-extrabold shrink-0" style={{ color: "var(--accent-emerald)" }}>
                  {entry.points} pts
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
