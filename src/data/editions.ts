export type PillarId =
  | "cognitiva"
  | "acessibilidade"
  | "etica"
  | "ia";

export interface PillarInfo {
  id: PillarId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
}

export interface Edition {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  pillar: PillarId;
  reactions: number;
  featured?: boolean;
  linkedinUrl: string;
  quote: string;
  summary: string;
  keyTakeaways: string[];
  playbook: string[];
  references: string[];
  relatedLab?: {
    label: string;
    href: string;
  };
}

export const NEWSLETTER_URL =
  "https://www.linkedin.com/newsletters/qal%C3%A9m-do-c%C3%B3digo-7340090398654042113/";

export const PILLARS: PillarInfo[] = [
  {
    id: "cognitiva",
    label: "Psicologia Cognitiva & UX Quality",
    shortLabel: "Cognitiva & UX",
    description:
      "Como vieses cognitivos, fadiga de decisão e carga mental escondem bugs invisíveis para testes automatizados.",
    accent: "var(--accent-cyan)",
  },
  {
    id: "acessibilidade",
    label: "Acessibilidade, Inclusão & Empatia",
    shortLabel: "Acessibilidade",
    description:
      "Software que respeita autonomia humana: idosos, pessoas neurodivergentes e diferentes capacidades motoras.",
    accent: "var(--accent-emerald)",
  },
  {
    id: "etica",
    label: "Ética em Software & Dark Patterns",
    shortLabel: "Ética & Design",
    description:
      "Quando o design manipulativo vira defeito crítico e o QA assume o papel de guardião da confiança.",
    accent: "var(--accent-coral)",
  },
  {
    id: "ia",
    label: "O Novo QA na Era da IA",
    shortLabel: "QA & IA",
    description:
      "Code churn gerado por IA, PRs inflados e a evolução de caçador de bugs para Arquiteto da Confiança.",
    accent: "var(--accent-amber)",
  },
];

export const EDITIONS: Edition[] = [
  {
    slug: "a-beleza-engana",
    title: "A beleza engana: como o bom design faz bugs passarem despercebidos",
    date: "30 nov 2026",
    readTime: "6 min",
    pillar: "cognitiva",
    reactions: 1,
    featured: true,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/beleza-engana-como-o-bom-design-faz-bugs-passarem-diogo-augusto-2tlbf",
    quote: "Parecer certo é o maior inimigo de estar certo.",
    summary:
      "Por que interfaces visualmente impecáveis ativam o Sistema 1 e o Aesthetic-Usability Effect, fazendo até QAs experientes deixarem passar falhas de lógica, arredondamento e estados vazios.",
    keyTakeaways: [
      "O Aesthetic-Usability Effect faz o cérebro perdoar falhas graves quando a UI é bonita.",
      "Empty states elegantes frequentemente mascaram erros HTTP 500 silenciosos.",
      "É preciso induzir esforço cognitivo (Sistema 2) propositalmente durante a homologação.",
    ],
    playbook: [
      "Desconfie de telas com visual impecável: valide cada cálculo e soma manualmente.",
      "Inspecione a aba Network mesmo quando a UI mostra um estado vazio simpático.",
      "Leia os textos de botões em modais destrutivos buscando ambiguidade.",
      "Teste com dados reais extremos (valores negativos, nomes longos, 0 itens).",
    ],
    references: [
      "Daniel Kahneman — Thinking, Fast and Slow",
      "Kurosu & Kashimura — Aesthetic-Usability Effect",
      "Nielsen Norman Group — Processing Fluency",
    ],
    relatedLab: {
      label: "Jogar Desafio 'A Beleza Engana'",
      href: "/labs#beleza-engana",
    },
  },
  {
    slug: "o-cansaco-invisivel",
    title: "O Cansaço Invisível: Como a Fadiga de Decisão Destrói a Experiência do Usuário",
    date: "17 ago 2026",
    readTime: "7 min",
    pillar: "cognitiva",
    reactions: 2,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/o-cansa%C3%A7o-invis%C3%ADvel-como-fadiga-de-decis%C3%A3o-destr%C3%B3i-do-diogo-augusto-ovj9f",
    quote: "O usuário não desiste porque o botão quebrou, mas porque cansou.",
    summary:
      "Seu usuário não chega ao software com a mente descansada. Excesso de opções, micro-decisões desnecessárias e violação da Lei de Hick drenam a energia mental antes da conversão.",
    keyTakeaways: [
      "Cada escolha desnecessária na tela cobra um imposto cognitivo acumulativo.",
      "A Lei de Hick mostra que mais opções aumentam exponencialmente o tempo de decisão.",
      "Testar apenas descansado no ambiente de QA mascara o abandono real.",
    ],
    playbook: [
      "Execute o 'Teste da Ação Única': o usuário sabe o próximo passo em 3 segundos?",
      "Aplique o 'Teste do Usuário Fatigado' ao fim do dia, com ruído e pressa.",
      "Conte quantas decisões obrigatórias existem antes de entregar valor.",
    ],
    references: [
      "Laws of UX — Hick's Law",
      "Roy Baumeister — Decision Fatigue",
    ],
    relatedLab: {
      label: "Testar no Simulador de Empatia",
      href: "/labs#simulador-empatia",
    },
  },
  {
    slug: "o-paradoxo-da-produtividade",
    title: "O Paradoxo da Produtividade: Como o code churn gerado por IA cega a qualidade do produto",
    date: "13 jul 2026",
    readTime: "7 min",
    pillar: "ia",
    reactions: 8,
    featured: true,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/o-paradoxo-da-produtividade-como-code-churn-gerado-por-diogo-augusto-9qbvf",
    quote:
      "A IA resolveu o problema da página em branco, mas criou uma enxurrada de código que ninguém revisa com profundidade.",
    summary:
      "Volume de linhas geradas não significa qualidade entregue. Como o aumento de code churn, PRs gigantes e testes flaky exigem um QA focado em análise de risco e Shift-Left.",
    keyTakeaways: [
      "Code churn acelerado eleva o risco de regressões silenciosas em produção.",
      "PRs inflados gerados por IA cansam revisores humanos e aprovam bugs sutis.",
      "Qualidade na era da IA exige testes exploratórios baseados em risco, não só mais scripts.",
    ],
    playbook: [
      "Limite o tamanho de PRs e exija critérios de aceite claros antes do código.",
      "Monitore taxa de retrabalho (code churn) e testes flaky como métricas de saúde.",
      "Use análise estática Shift-Left combinada com revisão exploratória focada em negócio.",
    ],
    references: [
      "GitClear — AI Copilot Code Quality Research",
      "Uplevel — Engineering Productivity & Burnout",
    ],
  },
  {
    slug: "medir-carga-cognitiva-nasa-tlx",
    title: "O código funciona, mas o usuário desiste: Como medir a carga cognitiva usando o NASA-TLX",
    date: "1 jun 2026",
    readTime: "8 min",
    pillar: "cognitiva",
    reactions: 18,
    featured: true,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/o-c%C3%B3digo-funciona-mas-usu%C3%A1rio-desiste-como-medir-carga-diogo-augusto-o90vf",
    quote: "Você roda a automação. O relatório aponta 100% de sucesso. Mas o usuário abandonou o carrinho.",
    summary:
      "A edição mais engajada da newsletter: como trazer o framework NASA-TLX (criado para pilotos e astronautas) para medir objetivamente o esforço mental, temporal e frustração em fluxos de software.",
    keyTakeaways: [
      "100% verde no CI não mede se o fluxo é mentalmente exaustivo.",
      "O NASA-TLX avalia 6 dimensões: Mental, Física, Temporal, Performance, Esforço e Frustração.",
      "Transformar percepção subjetiva de UX em pontuação concreta dá voz técnica ao QA.",
    ],
    playbook: [
      "Escolha um fluxo crítico (checkout, cadastro, PIX) e peça a 3-5 pessoas para completá-lo.",
      "Aplique as 6 escalas do NASA-TLX imediatamente após a tarefa.",
      "Anexe o índice e o Radar Chart como evidência no card de melhoria ou PR.",
    ],
    references: [
      "NASA Human Systems Integration Division — NASA-TLX",
    ],
    relatedLab: {
      label: "Abrir Calculadora NASA-TLX",
      href: "/labs#nasa-tlx",
    },
  },
  {
    slug: "o-timeout-da-exclusao",
    title: "O timeout da exclusão: Como o seu app bancário roubou a autonomia da sua avó",
    date: "4 mai 2026",
    readTime: "6 min",
    pillar: "acessibilidade",
    reactions: 3,
    featured: true,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/o-timeout-da-exclus%C3%A3o-como-seu-app-banc%C3%A1rio-roubou-sua-diogo-augusto-qk8af",
    quote: "Se o seu fluxo quebrar, o bug não está no usuário. Está na nossa falta de empatia no código.",
    summary:
      "Timeouts de 60 segundos, biometria facial rígida e fontes pequenas não protegem idosos — eles confiscam sua autonomia digital. Como testar inclusão de verdade.",
    keyTakeaways: [
      "Segurança sem empatia cria barreiras excludentes para milhões de pessoas.",
      "Pausas de 30 segundos para ler ou procurar um documento não podem resetar toda a sessão.",
      "Testar acessibilidade precisa incluir fonte aumentada, alto contraste e rede instável.",
    ],
    playbook: [
      "Teste o fluxo inteiro com fonte do sistema em 200% e alto contraste ativado.",
      "Simule uma pausa de 30–60 segundos no meio do formulário: o app preserva os dados?",
      "Valide alternativas acessíveis quando biometria ou câmera falharem.",
    ],
    references: [
      "W3C WCAG 2.2 — Enough Time (2.2.1)",
    ],
    relatedLab: {
      label: "Experimentar no Simulador de Empatia",
      href: "/labs#simulador-empatia",
    },
  },
  {
    slug: "quando-o-corpo-para-a-mente-voa",
    title: "Quando o corpo para, a mente voa (se o software deixar): A lição de quem controla o mundo sem as mãos",
    date: "5 abr 2026",
    readTime: "5 min",
    pillar: "acessibilidade",
    reactions: 2,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/quando-o-corpo-para-mente-voa-se-software-deixar-li%C3%A7%C3%A3o-diogo-augusto-ltakf",
    quote: "Acessibilidade motora não é recurso extra — é a ponte entre dependência e liberdade.",
    summary:
      "A história de quem cria e edita sem usar as mãos e o que isso ensina sobre navegação por teclado, acionadores assistivos e ordem lógica de foco.",
    keyTakeaways: [
      "Todo fluxo interativo precisa ser 100% operável sem mouse.",
      "Indicadores visíveis de foco são essenciais para navegação assistiva.",
    ],
    playbook: [
      "Desplugue o mouse e percorra toda a jornada principal usando apenas Tab, Enter e Esc.",
      "Verifique se modais prendem o foco corretamente e devolvem o foco ao fechar.",
    ],
    references: ["W3C WCAG 2.2 — Keyboard Accessible (2.1)"],
  },
  {
    slug: "autismo-feminino-bug-do-masking",
    title: 'Autismo Feminino e o "Bug" do Masking: Por que interfaces sociais exaurem mulheres neurodivergentes',
    date: "8 mar 2026",
    readTime: "6 min",
    pillar: "acessibilidade",
    reactions: 4,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/autismo-feminino-e-o-bug-do-masking-por-que-sociais-exaurem-augusto-ps6sf",
    quote: "Interfaces ruidosas e imprevisíveis multiplicam o custo invisível da sobrecarga sensorial.",
    summary:
      "Como previsibilidade, redução de estímulos excessivos e comunicação clara tornam produtos digitais mais humanos para pessoas neurodivergentes.",
    keyTakeaways: [
      "Animações constantes, pop-ups inesperados e linguagem ambígua geram exaustão sensorial.",
      "Respeitar `prefers-reduced-motion` e oferecer modo foco beneficia todos os usuários.",
    ],
    playbook: [
      "Teste a aplicação com 'Reduzir Movimento' ativado no sistema operacional.",
      "Elimine textos ambíguos, ironias em mensagens de erro e notificações intrusivas.",
    ],
    references: ["W3C COGA — Cognitive Accessibility Guidance"],
  },
  {
    slug: "dark-patterns-bug-etico",
    title: "Dark Patterns: Quando o Design vira um Bug Ético (E por que o QA deve intervir)",
    date: "22 fev 2026",
    readTime: "6 min",
    pillar: "etica",
    reactions: 6,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/dark-patterns-quando-o-design-vira-um-bug-%C3%A9tico-e-por-diogo-augusto-la3lf",
    quote: "Enganar o usuário para bater meta no trimestre destrói a confiança que sustenta o produto.",
    summary:
      "Botões de cancelar escondidos, confirmações culpabilizantes e assinaturas fáceis de entrar mas impossíveis de sair: por que QA deve reportar dark patterns como bugs críticos.",
    keyTakeaways: [
      "Dark patterns são defeitos de integridade do produto, não 'truques de conversão'.",
      "A simetria de esforço (cancelar tão fácil quanto assinar) é um indicador de ética.",
    ],
    playbook: [
      "Compare o número de cliques para assinar vs. cancelar — sinalize assimetrias.",
      "Questione checkboxes pré-marcados e textos manipulativos ('confirmshaming').",
    ],
    references: ["Harry Brignull — Deceptive Design"],
    relatedLab: {
      label: "Jogar 'Amigo ou Pegadinha?' (Kids)",
      href: "/kids",
    },
  },
  {
    slug: "novo-qa-era-da-ia",
    title: "O novo QA na Era da IA",
    date: "13 fev 2026",
    readTime: "5 min",
    pillar: "ia",
    reactions: 11,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/o-novo-qa-na-era-da-ia-diogo-augusto-6ytxf",
    quote: "A IA automatiza tarefas repetitivas — o que sobra e valoriza é o julgamento crítico humano.",
    summary:
      "Como redefinir o papel da engenharia de qualidade quando sistemas não-determinísticos entram em produção.",
    keyTakeaways: [
      "Testar IA envolve consistência, alucinações, viés e honestidade na resposta.",
      "Pensamento crítico e empatia se tornam as skills mais raras do time.",
    ],
    playbook: [
      "Crie conjuntos de prompts adversariais e casos de borda para recursos de IA.",
      "Avalie transparência quando o modelo não sabe responder.",
    ],
    references: ["Stanford HAI — Human-Centered AI"],
  },
  {
    slug: "carga-cognitiva-bug-invisivel",
    title: "Carga Cognitiva: O bug invisível que seus testes automatizados não pegam",
    date: "8 fev 2026",
    readTime: "6 min",
    pillar: "cognitiva",
    reactions: 10,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/carga-cognitiva-o-bug-invis%C3%ADvel-que-seus-testes-n%C3%A3o-pegam-augusto-p6bvf",
    quote: "Testes automatizados verificam se o sistema responde; só humanos sentem se ele esgota.",
    summary:
      "Uma introdução prática à Teoria da Carga Cognitiva aplicada à engenharia de software e qualidade de produto.",
    keyTakeaways: [
      "Diferencie carga intrínseca (do problema) da carga extrínseca (causada por UI confusa).",
      "Reduzir carga extrínseca é responsabilidade compartilhada entre Design, Dev e QA.",
    ],
    playbook: [
      "Mapeie telas com mais de 1 objetivo principal e proponha divisão progressiva.",
      "Valide mensagens de erro: elas ajudam a resolver ou apenas assustam?",
    ],
    references: ["John Sweller — Cognitive Load Theory"],
  },
  {
    slug: "arquiteto-da-confianca",
    title: "De Caçador de Bugs a Arquiteto da Confiança: O novo QA na Era da IA",
    date: "25 jan 2026",
    readTime: "6 min",
    pillar: "ia",
    reactions: 7,
    linkedinUrl:
      "https://pt.linkedin.com/pulse/de-ca%C3%A7ador-bugs-arquiteto-da-confian%C3%A7a-o-novo-qa-na-era-diogo-augusto-qd3je",
    quote: "Não testamos apenas se o código compila — protegemos a confiança entre pessoas e tecnologia.",
    summary:
      "O manifesto de abertura de 2026 sobre a maturidade da carreira de QA: sair do papel reativo no fim da esteira para liderar qualidade estratégica.",
    keyTakeaways: [
      "Confiança é o verdadeiro KPI de qualidade de qualquer produto digital.",
      "QA estratégico atua na concepção, ética, acessibilidade e observabilidade.",
    ],
    playbook: [
      "Participe de refinamentos levantando riscos humanos, éticos e de borda.",
      "Traduza achados de QA em impacto de negócio e confiança do usuário.",
    ],
    references: ["Manifesto QAlém do Código"],
  },
];

export function getPillarInfo(id: PillarId): PillarInfo {
  return PILLARS.find((p) => p.id === id) ?? PILLARS[0];
}
