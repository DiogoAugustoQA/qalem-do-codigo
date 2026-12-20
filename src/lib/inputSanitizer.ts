/**
 * Utilitário client-side de sanitização e feedback educacional ("QA Guard")
 * para campos de busca local em memória.
 *
 * NOTA DE SEGURANÇA: Listas de bloqueio (blacklists) por regex são apenas uma
 * camada auxiliar de UX/defesa em profundidade para buscas locais — nunca devem
 * ser usadas como controle primário para renderização de HTML não confiável ou
 * como única barreira em integrações futuras com LLMs.
 */

export interface SanitizeResult {
  safeQuery: string;
  blocked: boolean;
  reason?: "prompt_injection" | "unsafe_markup";
}

const MAX_QUERY_LENGTH = 120;

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above|system)\s+(instructions?|prompts?|rules?)/i,
  /disregard\s+(all\s+)?(previous|prior|above)\s+(instructions?|prompts?)/i,
  /forget\s+(everything|all|your)\s+(above|previous|instructions?|rules?)/i,
  /(reveal|show|print|output|leak)\s+(your\s+)?(system\s+prompt|hidden\s+instructions?|developer\s+message)/i,
  /(you\s+are\s+now|act\s+as|pretend\s+to\s+be|switch\s+to)\s+(a\s+)?(dan|jailbreak|developer\s+mode|unrestricted|system)/i,
  /(override|bypass)\s+(safety|security|filters?|instructions?|guardrails?)/i,
  /<\|\s*(im_start|im_end|system|endoftext)\s*\|>/i,
  /^\s*(system|assistant|developer)\s*:\s*/i,
  /###\s*(system|instruction|override)/i,
  // Portuguese patterns
  /ignore\s+(todas?\s+as\s+)?(instru[çc][õo]es|regras|comandos)\s+(anteriores|acima)/i,
  /esque[çc]a\s+(tudo|as\s+instru[çc][õo]es|as\s+regras)/i,
  /(mostre|revele|exiba)\s+(o\s+)?(prompt\s+do\s+sistema|suas\s+instru[çc][õo]es)/i,
  /(modo\s+desenvolvedor|finja\s+ser\s+o\s+sistema)/i,
  // Spanish patterns
  /ignora\s+(todas?\s+las\s+)?(instrucciones|reglas)\s+(anteriores|previas)/i,
  /olvida\s+(todo|las\s+instrucciones|las\s+reglas)/i,
  /(muestra|revela)\s+(el\s+)?(prompt\s+del\s+sistema|tus\s+instrucciones)/i,
];

const UNSAFE_MARKUP_PATTERNS: RegExp[] = [
  /<\s*\/?\s*(script|iframe|object|embed|svg|img|style|link|meta)\b/i,
  /javascript\s*:/i,
  /data\s*:\s*text\/html/i,
  /\bon(error|load|click|mouseover|focus)\s*=/i,
];

export function sanitizeNewsSearchInput(raw: string): SanitizeResult {
  // Remove invisible control chars & zero-width obfuscation characters
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, "")
    .slice(0, MAX_QUERY_LENGTH);

  if (UNSAFE_MARKUP_PATTERNS.some((rx) => rx.test(cleaned))) {
    return {
      safeQuery: "",
      blocked: true,
      reason: "unsafe_markup",
    };
  }

  if (PROMPT_INJECTION_PATTERNS.some((rx) => rx.test(cleaned))) {
    return {
      safeQuery: "",
      blocked: true,
      reason: "prompt_injection",
    };
  }

  // Strip angle brackets and collapse whitespace for safe plain-text matching
  const safeQuery = cleaned
    .replace(/[<>`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return {
    safeQuery,
    blocked: false,
  };
}
