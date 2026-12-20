export type KidsGameId = "caca-bugs" | "quebra-robo" | "amigo-pegadinha" | "missao-empatia";

export interface ScoreEntry {
  id: string;
  player: string;
  avatar: string;
  gameId: KidsGameId;
  gameTitle: string;
  points: number;
  date: string;
}

export const AVATARS = ["🕵️", "🤖", "🦉", "🦸", "🚀", "🔍", "🦊", "⭐"];

export const RANDOM_NAMES = [
  "Detetive Lupa",
  "Mestre dos Testes",
  "Ninja do Bug",
  "Coruja QA",
  "Capitão Empatia",
  "Guardião do Código",
  "Super Explorador",
  "Águia Digital",
];

const STORAGE_KEY = "qalem_kids_leaderboard_v1";

const SEED_SCORES: ScoreEntry[] = [
  {
    id: "seed-1",
    player: "Detetive Lupa",
    avatar: "🕵️",
    gameId: "caca-bugs",
    gameTitle: "Esmaga-Bug!",
    points: 520,
    date: "Recorde Inicial",
  },
  {
    id: "seed-2",
    player: "Coruja QA",
    avatar: "🦉",
    gameId: "amigo-pegadinha",
    gameTitle: "Swipe do Escudo!",
    points: 680,
    date: "Recorde Inicial",
  },
  {
    id: "seed-3",
    player: "Capitão Empatia",
    avatar: "🦸",
    gameId: "missao-empatia",
    gameTitle: "Ajude a Vovó!",
    points: 850,
    date: "Recorde Inicial",
  },
  {
    id: "seed-4",
    player: "Ninja do Bug",
    avatar: "🤖",
    gameId: "quebra-robo",
    gameTitle: "Pista do Robô!",
    points: 700,
    date: "Recorde Inicial",
  },
];

const VALID_GAME_IDS: readonly KidsGameId[] = [
  "caca-bugs",
  "quebra-robo",
  "amigo-pegadinha",
  "missao-empatia",
];

function isValidScoreEntry(entry: unknown): entry is ScoreEntry {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return false;
  const e = entry as Record<string, unknown>;
  return (
    typeof e.id === "string" &&
    e.id.length > 0 &&
    e.id.length <= 64 &&
    typeof e.player === "string" &&
    e.player.trim().length > 0 &&
    e.player.length <= 40 &&
    typeof e.avatar === "string" &&
    e.avatar.length > 0 &&
    e.avatar.length <= 16 &&
    typeof e.gameId === "string" &&
    (VALID_GAME_IDS as readonly string[]).includes(e.gameId) &&
    typeof e.gameTitle === "string" &&
    e.gameTitle.length <= 60 &&
    typeof e.points === "number" &&
    Number.isFinite(e.points) &&
    e.points >= 0 &&
    e.points <= 1_000_000 &&
    typeof e.date === "string" &&
    e.date.length <= 32
  );
}

const sortDesc = (list: ScoreEntry[]) => [...list].sort((a, b) => b.points - a.points);

export function loadLeaderboard(): ScoreEntry[] {
  if (typeof window === "undefined") return sortDesc(SEED_SCORES);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return sortDesc(SEED_SCORES);
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return sortDesc(SEED_SCORES);
    const valid = parsed.filter(isValidScoreEntry).slice(0, 40);
    return valid.length > 0 ? sortDesc(valid) : sortDesc(SEED_SCORES);
  } catch {
    return sortDesc(SEED_SCORES);
  }
}

export function saveScore(entry: Omit<ScoreEntry, "id" | "date">): ScoreEntry[] {
  const current = loadLeaderboard();
  const next: ScoreEntry[] = [
    ...current,
    {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toLocaleDateString("pt-BR"),
    },
  ]
    .sort((a, b) => b.points - a.points);

  // Mantém no máximo 10 por jogo, para um jogo popular não expulsar os outros
  const counts: Record<string, number> = {};
  const trimmed = next.filter((e) => {
    counts[e.gameId] = (counts[e.gameId] ?? 0) + 1;
    return counts[e.gameId] <= 10;
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore
  }
  return trimmed;
}
