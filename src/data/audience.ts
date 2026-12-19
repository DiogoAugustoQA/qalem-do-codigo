import { Locale } from "@/i18n/config";

/**
 * Dados agregados da audiência da newsletter QAlém do Código (LinkedIn Analytics).
 *
 * COMO ATUALIZAR (mensalmente):
 * 1. Abra o painel de Analytics da newsletter no LinkedIn.
 * 2. Atualize `totalSubscribers`, `countriesCount`, `lastUpdated`, `countries` e `roles` abaixo.
 * 3. Nenhuma informação pessoal é armazenada — apenas percentuais agregados.
 */

export interface LocalizedText {
  pt: string;
  en: string;
  es: string;
}

export interface AudienceCountry {
  id: string;
  flag: string;
  name: LocalizedText;
  share: number; // percentual (0-100)
  /** Coordenadas aproximadas (x: 0..800, y: 0..380) no mapa SVG */
  x: number;
  y: number;
  accent: string;
  highlights: LocalizedText;
}

export interface AudienceRole {
  id: string;
  label: LocalizedText;
  share: number;
}

export const AUDIENCE_DATA = {
  totalSubscribers: "680+",
  countriesCount: 5,
  lastUpdated: {
    pt: "Dezembro de 2026",
    en: "December 2026",
    es: "Diciembre de 2026",
  } as LocalizedText,

  countries: [
    {
      id: "br",
      flag: "🇧🇷",
      name: { pt: "Brasil", en: "Brazil", es: "Brasil" },
      share: 84,
      x: 278,
      y: 258,
      accent: "var(--accent-emerald)",
      highlights: {
        pt: "São Paulo (Grande SP e ABC), Rio de Janeiro, Belo Horizonte, Curitiba, Florianópolis, Porto Alegre e Recife",
        en: "São Paulo (Greater SP & ABC), Rio de Janeiro, Belo Horizonte, Curitiba, Florianópolis, Porto Alegre, and Recife",
        es: "São Paulo (Gran SP y ABC), Río de Janeiro, Belo Horizonte, Curitiba, Florianópolis, Porto Alegre y Recife",
      },
    },
    {
      id: "pt",
      flag: "🇵🇹",
      name: { pt: "Portugal", en: "Portugal", es: "Portugal" },
      share: 7,
      x: 386,
      y: 138,
      accent: "var(--accent-cyan)",
      highlights: {
        pt: "Lisboa, Porto e Braga",
        en: "Lisbon, Porto, and Braga",
        es: "Lisboa, Oporto y Braga",
      },
    },
    {
      id: "us",
      flag: "🇺🇸",
      name: { pt: "Estados Unidos", en: "United States", es: "Estados Unidos" },
      share: 4,
      x: 175,
      y: 142,
      accent: "var(--accent-amber)",
      highlights: {
        pt: "Nova York, Califórnia, Texas e Flórida",
        en: "New York, California, Texas, and Florida",
        es: "Nueva York, California, Texas y Florida",
      },
    },
    {
      id: "es",
      flag: "🇪🇸",
      name: { pt: "Espanha", en: "Spain", es: "España" },
      share: 2.5,
      x: 398,
      y: 136,
      accent: "var(--accent-coral)",
      highlights: {
        pt: "Madrid, Barcelona e Valência",
        en: "Madrid, Barcelona, and Valencia",
        es: "Madrid, Barcelona y Valencia",
      },
    },
    {
      id: "latam",
      flag: "🌎",
      name: {
        pt: "América Latina (AR · CO · MX · UY)",
        en: "Latin America (AR · CO · MX · UY)",
        es: "América Latina (AR · CO · MX · UY)",
      },
      share: 2.5,
      x: 232,
      y: 285,
      accent: "var(--accent-cyan)",
      highlights: {
        pt: "Buenos Aires, Bogotá, Cidade do México e Montevidéu",
        en: "Buenos Aires, Bogotá, Mexico City, and Montevideo",
        es: "Buenos Aires, Bogotá, Ciudad de México y Montevideo",
      },
    },
  ] as AudienceCountry[],

  roles: [
    {
      id: "qa",
      label: {
        pt: "QA / Qualidade de Software",
        en: "QA / Software Quality",
        es: "QA / Calidad de Software",
      },
      share: 46,
    },
    {
      id: "eng",
      label: {
        pt: "Engenharia & Desenvolvimento",
        en: "Engineering & Development",
        es: "Ingeniería y Desarrollo",
      },
      share: 22,
    },
    {
      id: "ux-pm",
      label: {
        pt: "Produto, UX & Design",
        en: "Product, UX & Design",
        es: "Producto, UX y Diseño",
      },
      share: 18,
    },
    {
      id: "lead",
      label: {
        pt: "Liderança, Agilidade & Educação",
        en: "Leadership, Agile & Education",
        es: "Liderazgo, Agilidad y Educación",
      },
      share: 14,
    },
  ] as AudienceRole[],
};

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text.pt;
}
