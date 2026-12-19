import { Locale } from "./config";

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    ogBannerTop: string;
    ogBannerHeadline: string;
    ogBannerSub: string;
    ogBannerAuthor: string;
    ogBannerPillars: string;
    aboutTitle: string;
    aboutDescription: string;
  };
  nav: {
    skipToContent: string;
    brandHomeAria: string;
    mainNavAria: string;
    home: string;
    editions: string;
    labs: string;
    kids: string;
    about: string;
    xrayLabel: string;
    xrayTitle: string;
    comfortLabel: string;
    comfortTitle: string;
    comfortPanelTitle: string;
    comfortPanelClose: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    themeContrast: string;
    fontSizeLabel: string;
    focusModeTitle: string;
    focusModeDesc: string;
    focusOn: string;
    focusOff: string;
    fullscreenEnter: string;
    fullscreenExit: string;
    fullscreenLabel: string;
    fullscreenExitLabel: string;
    subscribeLinkedIn: string;
    openMenu: string;
    languageLabel: string;
    qaNote: string;
  };
  footer: {
    descriptionPrefix: string;
    descriptionSuffix: string;
    badge: string;
    exploreTitle: string;
    linkEditions: string;
    linkLabs: string;
    linkKids: string;
    linkAbout: string;
    linkUpdates: string;
    communityTitle: string;
    communityPrefix: string;
    communityHighlight: string;
    communitySuffix: string;
    followLinkedIn: string;
    copyright: string;
  };
  home: {
    badge: string;
    heroTitlePrefix: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    ctaLabs: string;
    ctaKids: string;
    xrayOn: string;
    xrayOff: string;
    telemetryTitle: string;
    telemetryBadge: string;
    telemetryRows: {
      label: string;
      status: string;
      note: string;
    }[];
    heroQuote: string;
    heroQuoteAuthor: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSeeAll: (count: number) => string;
    pillarsPublishedCount: (count: number) => string;
    kidsBadge: string;
    kidsTitle: string;
    kidsDesc: string;
    kidsCta: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredSeeAll: string;
    readArticle: string;
    linkedin: string;
    authorEyebrow: string;
    authorTitle: string;
    authorDesc: string;
    authorCta: string;
    finalCtaTitle: string;
    finalCtaDesc: string;
    finalCtaBtn: string;
  };
  editions: {
    eyebrow: string;
    title: string;
    subtitle: (count: number) => string;
    searchPlaceholder: string;
    searchAria: string;
    filterAria: string;
    filterAll: (count: number) => string;
    emptyTitle: string;
    clearFilters: string;
    reactionsSuffix: string;
    checklistTitle: string;
    copiedMd: string;
    copyMd: string;
    readFull: string;
    readLinkedIn: string;
    readLinkedInNote: string;
    referencesLabel: string;
    backToAll: string;
    officialBadge: string;
    readTimeSuffix: string;
    readOriginalLinkedIn: string;
    downloadMd: string;
    downloadedMd: string;
    continueConvoEyebrow: string;
    continueConvoText: string;
    commentLinkedIn: string;
    navAria: string;
    newerEdition: string;
    olderEdition: string;
    playbookSource: string;
  };
  labs: {
    badge: string;
    title: string;
    subtitle: string;
    nav1: string;
    nav2: string;
    nav3: string;
  };
  about: {
    eyebrow: string;
    storyTitle: string;
    connectLinkedIn: string;
    subscribeNewsletter: string;
    readEditions: (count: number) => string;
    careerTitle: string;
    educationTitle: string;
    certificationsTitle: string;
    beliefsTitle: string;
    topicsTitle: string;
  };
  audience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sourceLabel: string;
    updatedLabel: string;
    subscribersLabel: string;
    countriesLabel: string;
    regionsLabel: string;
    viewWorld: string;
    viewCities: string;
    mapHint: string;
    shareOfReaders: string;
    topCountriesTitle: string;
    topCitiesTitle: string;
    rolesTitle: string;
    selectedDetails: string;
    highlightsLabel: string;
    privacyNote: string;
  };
  updates: {
    eyebrow: string;
    title: string;
    subtitle: string;
    refreshLabel: string;
    searchPlaceholder: string;
    searchAria: string;
    filterGroupAria: string;
    filterAll: string;
    filterQa: string;
    filterUx: string;
    filterTech: string;
    openLink: string;
    emptyState: string;
    clearSearch: string;
    showMore: (remaining: number) => string;
    showLess: string;
    securityNote: string;
    securityBlockedTitle: string;
    securityBlockedPrompt: string;
    securityBlockedMarkup: string;
    updatedStatus: (time: string, sources: number) => string;
    errorState: string;
    retry: string;
    opensNewTab: string;
    resultsAnnounce: (count: number) => string;
    originalOnlyBadge: string;
  };
}

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  pt: {
    meta: {
      title: "QAlém do Código — Laboratório Vivo de Qualidade Humana & QAlém Kids",
      description:
        "Newsletter e plataforma interativa de Diogo Augusto: unindo tecnologia, pessoas e propósitos. Explore edições, Calculadora NASA-TLX, simuladores de empatia e jogos educativos de QA para crianças.",
      ogTitle: "QAlém do Código — Laboratório Vivo de Qualidade Humana & QAlém Kids",
      ogDescription:
        "Newsletter, laboratórios interativos de QA e jogos educativos por Diogo Augusto: unindo tecnologia, pessoas e propósitos.",
      twitterTitle: "QAlém do Código — Diogo Augusto",
      twitterDescription:
        "Laboratório vivo de Qualidade Humana, psicologia cognitiva, acessibilidade, ética e QAlém Kids.",
      ogBannerTop: "QAlém do Código • Newsletter & Laboratório Vivo",
      ogBannerHeadline: "Qualidade além do código: tecnologia, pessoas e propósitos.",
      ogBannerSub: "Acervo de edições • Labs interativos de QA • QAlém Kids Arcade",
      ogBannerAuthor: "Por Diogo Augusto — QA Sênior",
      ogBannerPillars: "Psicologia Cognitiva • Acessibilidade • Ética • IA",
      aboutTitle: "Sobre Diogo Augusto | QAlém do Código",
      aboutDescription:
        "Diogo Augusto — Analista de Qualidade de Software Sênior | QA & Criador do QAlém do Código. Conheça a trajetória profissional, formação e a proposta do projeto.",
    },
    nav: {
      skipToContent: "Pular para o conteúdo principal",
      brandHomeAria: "QAlém do Código — Página inicial",
      mainNavAria: "Navegação principal",
      home: "Início",
      editions: "Edições",
      labs: "Labs QA",
      kids: "QAlém Kids",
      about: "Sobre",
      xrayLabel: "Raio-X",
      xrayTitle: "Ativar Modo Raio-X QA (mostra notas de acessibilidade e UX)",
      comfortLabel: "Conforto",
      comfortTitle: "Ajustar conforto cognitivo (tema, fonte e foco)",
      comfortPanelTitle: "Conforto Cognitivo",
      comfortPanelClose: "Fechar painel de conforto cognitivo",
      themeLabel: "Tema Visual (OKLCH)",
      themeDark: "Escuro",
      themeLight: "Claro",
      themeContrast: "AAA",
      fontSizeLabel: "Tamanho da Fonte",
      focusModeTitle: "Modo Foco",
      focusModeDesc: "Reduz estímulos visuais",
      focusOn: "ATIVO",
      focusOff: "OFF",
      fullscreenEnter: "Entrar em tela cheia",
      fullscreenExit: "Sair da tela cheia",
      fullscreenLabel: "Tela cheia",
      fullscreenExitLabel: "Sair tela cheia",
      subscribeLinkedIn: "Assinar no LinkedIn",
      openMenu: "Abrir menu de navegação",
      languageLabel: "Idioma",
      qaNote: "Skip-link + Landmark nav + Contraste >= 7:1",
    },
    footer: {
      descriptionPrefix: "Uma newsletter e laboratório vivo de ",
      descriptionSuffix:
        " para ir além dos testes automatizados — unindo tecnologia, pessoas e propósitos.",
      badge: "Zero Dark Patterns • Zero Trackers Invasivos",
      exploreTitle: "Explorar",
      linkEditions: "Acervo de Edições (2026)",
      linkLabs: "Laboratórios Interativos (NASA-TLX, Beleza Engana, Empatia)",
      linkKids: "QAlém Kids — Arcade de Mini-Detetives de QA",
      linkAbout: "Sobre Diogo Augusto",
      linkUpdates: "Fique por dentro (Notícias de QA & Tech)",
      communityTitle: "Comunidade no LinkedIn",
      communityPrefix: "Junte-se a ",
      communityHighlight: "680+ profissionais",
      communitySuffix: " de QA, Produto e Design que debatem qualidade humana todos os meses.",
      followLinkedIn: "Acompanhar no LinkedIn",
      copyright: "QAlém do Código — Diogo Augusto.",
    },
    home: {
      badge: "Newsletter + Laboratório Vivo • 680+ leitores no LinkedIn",
      heroTitlePrefix: "Qualidade de software ",
      heroTitleAccent: "além do código",
      heroSubtitle:
        "O código passa nos testes — mas funciona para pessoas reais? Explore artigos, laboratórios de QA e jogos educativos para crianças.",
      ctaLabs: "Explorar Labs de QA",
      ctaKids: "Jogar QAlém Kids",
      xrayOn: "Desligar Raio-X QA",
      xrayOff: "Ligar Raio-X QA",
      telemetryTitle: "Lupa Q</> • Diagnóstico Humano",
      telemetryBadge: "WCAG 2.2 Ready",
      telemetryRows: [
        {
          label: "Automação de Testes",
          status: "100% PASS",
          note: "Verifica se o botão existe",
        },
        {
          label: "Carga Cognitiva (NASA-TLX)",
          status: "Medir no Lab",
          note: "Verifica se o humano não desistiu",
        },
        {
          label: "Empatia & Inclusão",
          status: "Sem Timeout Cruel",
          note: "Autonomia para todas as idades",
        },
      ],
      heroQuote: "Parecer certo é o maior inimigo de estar certo.",
      heroQuoteAuthor: "— Diogo Augusto, QAlém do Código",
      pillarsEyebrow: "Arquitetura Editorial",
      pillarsTitle: "Os 4 pilares do QAlém do Código",
      pillarsSeeAll: (count) => `Ver todas as ${count} edições`,
      pillarsPublishedCount: (count) => `${count} edições publicadas →`,
      kidsBadge: "NOVO • QAlém Kids Arcade",
      kidsTitle: "QAlém Kids: aprenda QA jogando 🏆",
      kidsDesc:
        "4 jogos rápidos para celular e computador, com placar Top 10 e modo 2 jogadores para ver quem faz mais pontos!",
      kidsCta: "Entrar no Arcade Kids",
      featuredEyebrow: "Leituras Essenciais de 2026",
      featuredTitle: "Edições em destaque",
      featuredSeeAll: "Abrir acervo completo",
      readArticle: "Ler artigo",
      linkedin: "LinkedIn",
      authorEyebrow:
        "Analista de Qualidade de Software Sênior · Pós em Engenharia de QA · 16+ anos em tecnologia",
      authorTitle: "Quem escreve: Diogo Augusto",
      authorDesc:
        "QA Sênior na Datamace e criador do QAlém do Código. Escrevo sobre o que os testes automatizados não enxergam: usabilidade, psicologia cognitiva, acessibilidade, ética e IA.",
      authorCta: "Conheça a história",
      finalCtaTitle: "Acompanhe a newsletter no LinkedIn",
      finalCtaDesc:
        "Novas edições todo mês sobre QA, psicologia cognitiva, acessibilidade e IA.",
      finalCtaBtn: "Assinar gratuitamente no LinkedIn (680+ leitores)",
    },
    editions: {
      eyebrow: "Acervo Editorial • 2026",
      title: "Edições & Checklists de QA",
      subtitle: (count) =>
        `Leia os ${count} artigos completos aqui no site ou no LinkedIn e copie os checklists para o seu time.`,
      searchPlaceholder: "Buscar por tema, viés, NASA-TLX, IA...",
      searchAria: "Buscar edições da newsletter",
      filterAria: "Filtrar por pilar",
      filterAll: (count) => `Todas (${count})`,
      emptyTitle: "Nenhuma edição encontrada com esse filtro.",
      clearFilters: "Limpar filtros",
      reactionsSuffix: "reações no LinkedIn",
      checklistTitle: "Checklist Prático de QA",
      copiedMd: "Copiado em Markdown!",
      copyMd: "Copiar Markdown",
      readFull: "Ler artigo completo",
      readLinkedIn: "Ler no LinkedIn",
      readLinkedInNote: "Original no LinkedIn",
      referencesLabel: "Referências:",
      backToAll: "Voltar para todas as edições",
      officialBadge: "Edição Oficial • QAlém do Código",
      readTimeSuffix: "de leitura",
      readOriginalLinkedIn: "Ler publicação original no LinkedIn",
      downloadMd: "Baixar Backup (.md)",
      downloadedMd: "Backup .md baixado!",
      continueConvoEyebrow: "Vamos continuar essa conversa?",
      continueConvoText:
        "Gostou desta edição ou já viveu algo parecido no seu time? Deixe seu comentário e compartilhe sua visão com a comunidade lá no LinkedIn!",
      commentLinkedIn: "Comentar no LinkedIn",
      navAria: "Navegação entre edições",
      newerEdition: "Edição mais recente",
      olderEdition: "Edição anterior",
      playbookSource: "Fonte: Newsletter QAlém do Código (Diogo Augusto)",
    },
    labs: {
      badge: "Laboratório Vivo de QA",
      title: "Laboratórios de QA",
      subtitle:
        "Experimente na prática como medir carga cognitiva, achar bugs escondidos e testar acessibilidade.",
      nav1: "#1 Calculadora NASA-TLX",
      nav2: '#2 Desafio "A Beleza Engana"',
      nav3: "#3 Simulador de Empatia",
    },
    about: {
      eyebrow: "Sobre o autor",
      storyTitle: "Quem sou e por que o QAlém do Código existe",
      connectLinkedIn: "Conectar no LinkedIn",
      subscribeNewsletter: "Assinar a newsletter",
      readEditions: (count) => `Ler as ${count} edições`,
      careerTitle: "Trajetória profissional",
      educationTitle: "Formação acadêmica",
      certificationsTitle: "Certificações e formação complementar",
      beliefsTitle: "No que eu acredito",
      topicsTitle: "Sobre o que eu escrevo",
    },
    audience: {
      eyebrow: "Comunidade Global da Newsletter",
      title: "De onde vêm os leitores do QAlém do Código",
      subtitle:
        "Distribuição geográfica agregada da audiência da newsletter no LinkedIn — profissionais de QA, Produto, Design e Engenharia debatendo qualidade humana.",
      sourceLabel: "Fonte: LinkedIn Newsletter Analytics",
      updatedLabel: "Atualizado em",
      subscribersLabel: "Assinantes no LinkedIn",
      countriesLabel: "Países alcançados",
      regionsLabel: "Principais polos",
      viewWorld: "Por País",
      viewCities: "Principais Regiões",
      mapHint: "Clique ou selecione um ponto no mapa para ver detalhes.",
      shareOfReaders: "dos leitores",
      topCountriesTitle: "Distribuição por país",
      topCitiesTitle: "Principais regiões e cidades",
      rolesTitle: "Perfis que mais leem a newsletter",
      selectedDetails: "Região selecionada",
      highlightsLabel: "Cidades em destaque",
      privacyNote:
        "Dados 100% agregados e anônimos do painel do LinkedIn — zero rastreamento individual.",
    },
    updates: {
      eyebrow: "Fique por dentro",
      title: "Últimas notícias de QA & Tecnologia",
      subtitle:
        "Curadoria automática via RSS oficial dos principais portais globais de QA, UX/Acessibilidade e Tecnologia.",
      refreshLabel: "Atualizar feed",
      searchPlaceholder: "Pesquisar notícias (ex.: AI, testing, WCAG, Playwright)...",
      searchAria: "Pesquisar notícias de QA e tecnologia",
      filterGroupAria: "Filtrar notícias por categoria",
      filterAll: "Todas",
      filterQa: "QA & Testes",
      filterUx: "UX & Acessibilidade",
      filterTech: "Tecnologia & IA",
      openLink: "Ler na fonte",
      emptyState: "Nenhuma notícia encontrada com esse filtro.",
      clearSearch: "Limpar busca",
      showMore: (remaining) => `Ver mais ${remaining} notícias`,
      showLess: "Mostrar menos",
      securityNote:
        "Busca 100% local com proteção ativa contra Prompt Injection e XSS · Feeds RSS oficiais.",
      securityBlockedTitle: "Entrada bloqueada por segurança (QA Guard)",
      securityBlockedPrompt:
        "Detectamos um padrão típico de Prompt Injection na busca. Digite apenas palavras-chave simples para filtrar as notícias.",
      securityBlockedMarkup:
        "Detectamos código ou marcação HTML/script na busca. Digite apenas texto simples.",
      updatedStatus: (time, sources) =>
        sources > 0
          ? `Atualizado às ${time} · ${sources} fontes ativas`
          : `Atualizado às ${time}`,
      errorState: "Não foi possível carregar as notícias agora.",
      retry: "Tentar novamente",
      opensNewTab: "(abre em nova aba)",
      resultsAnnounce: (count) =>
        count === 1 ? "1 notícia encontrada." : `${count} notícias encontradas.`,
      originalOnlyBadge: "Texto original",
    },
  },

  en: {
    meta: {
      title: "QAlém do Código — Living Lab of Human Quality & QAlém Kids",
      description:
        "Newsletter and interactive platform by Diogo Augusto: connecting technology, people, and purpose. Explore editions, NASA-TLX Calculator, empathy simulators, and QA learning games for kids.",
      ogTitle: "QAlém do Código — Living Lab of Human Quality & QAlém Kids",
      ogDescription:
        "Newsletter, interactive QA labs, and educational games by Diogo Augusto: uniting technology, people, and purpose.",
      twitterTitle: "QAlém do Código — Diogo Augusto",
      twitterDescription:
        "Living lab of Human Quality, cognitive psychology, accessibility, ethics, and QAlém Kids.",
      ogBannerTop: "QAlém do Código • Newsletter & Living Lab",
      ogBannerHeadline: "Quality beyond code: technology, people, and purpose.",
      ogBannerSub: "Full Edition Archive • Interactive QA Labs • QAlém Kids Arcade",
      ogBannerAuthor: "By Diogo Augusto — Senior QA Analyst",
      ogBannerPillars: "Cognitive Psychology • Accessibility • Ethics • AI",
      aboutTitle: "About Diogo Augusto | QAlém do Código",
      aboutDescription:
        "Diogo Augusto — Senior Software Quality Analyst | QA & Creator of QAlém do Código. Learn about his career, education, and mission.",
    },
    nav: {
      skipToContent: "Skip to main content",
      brandHomeAria: "QAlém do Código — Home",
      mainNavAria: "Main navigation",
      home: "Home",
      editions: "Editions",
      labs: "QA Labs",
      kids: "QAlém Kids",
      about: "About",
      xrayLabel: "X-Ray",
      xrayTitle: "Toggle QA X-Ray Mode (reveals accessibility and UX notes)",
      comfortLabel: "Comfort",
      comfortTitle: "Adjust cognitive comfort (theme, font size, and focus)",
      comfortPanelTitle: "Cognitive Comfort",
      comfortPanelClose: "Close cognitive comfort panel",
      themeLabel: "Visual Theme (OKLCH)",
      themeDark: "Dark",
      themeLight: "Light",
      themeContrast: "AAA",
      fontSizeLabel: "Font Size",
      focusModeTitle: "Focus Mode",
      focusModeDesc: "Reduces visual stimuli",
      focusOn: "ON",
      focusOff: "OFF",
      fullscreenEnter: "Enter fullscreen",
      fullscreenExit: "Exit fullscreen",
      fullscreenLabel: "Fullscreen",
      fullscreenExitLabel: "Exit fullscreen",
      subscribeLinkedIn: "Subscribe on LinkedIn",
      openMenu: "Open navigation menu",
      languageLabel: "Language",
      qaNote: "Skip-link + Landmark nav + Contrast >= 7:1",
    },
    footer: {
      descriptionPrefix: "A newsletter and living lab by ",
      descriptionSuffix:
        " to go beyond automated tests — uniting technology, people, and purpose.",
      badge: "Zero Dark Patterns • Zero Invasive Trackers",
      exploreTitle: "Explore",
      linkEditions: "Edition Archive (2026)",
      linkLabs: "Interactive Labs (NASA-TLX, Looks Deceive, Empathy)",
      linkKids: "QAlém Kids — Mini QA Detectives Arcade",
      linkAbout: "About Diogo Augusto",
      linkUpdates: "Stay in the loop (QA & Tech News)",
      communityTitle: "LinkedIn Community",
      communityPrefix: "Join ",
      communityHighlight: "680+ professionals",
      communitySuffix: " in QA, Product, and Design discussing human-centered quality every month.",
      followLinkedIn: "Follow on LinkedIn",
      copyright: "QAlém do Código — Diogo Augusto.",
    },
    home: {
      badge: "Newsletter + Living Lab • 680+ readers on LinkedIn",
      heroTitlePrefix: "Software quality ",
      heroTitleAccent: "beyond the code",
      heroSubtitle:
        "The code passes all tests — but does it work for real people? Explore articles, interactive QA labs, and educational games for kids.",
      ctaLabs: "Explore QA Labs",
      ctaKids: "Play QAlém Kids",
      xrayOn: "Turn Off QA X-Ray",
      xrayOff: "Turn On QA X-Ray",
      telemetryTitle: "Q</> Loupe • Human Diagnostics",
      telemetryBadge: "WCAG 2.2 Ready",
      telemetryRows: [
        {
          label: "Test Automation",
          status: "100% PASS",
          note: "Checks if the button exists",
        },
        {
          label: "Cognitive Load (NASA-TLX)",
          status: "Measure in Lab",
          note: "Checks if the human didn't give up",
        },
        {
          label: "Empathy & Inclusion",
          status: "No Cruel Timeout",
          note: "Autonomy for every age",
        },
      ],
      heroQuote: "Looking right is the greatest enemy of being right.",
      heroQuoteAuthor: "— Diogo Augusto, QAlém do Código",
      pillarsEyebrow: "Editorial Architecture",
      pillarsTitle: "The 4 pillars of QAlém do Código",
      pillarsSeeAll: (count) => `View all ${count} editions`,
      pillarsPublishedCount: (count) => `${count} published editions →`,
      kidsBadge: "NEW • QAlém Kids Arcade",
      kidsTitle: "QAlém Kids: learn QA by playing 🏆",
      kidsDesc:
        "4 fast-paced games for mobile and desktop, with a Top 10 leaderboard and 2-player mode to see who scores highest!",
      kidsCta: "Enter Kids Arcade",
      featuredEyebrow: "Essential 2026 Reads",
      featuredTitle: "Featured editions",
      featuredSeeAll: "Open full archive",
      readArticle: "Read article",
      linkedin: "LinkedIn",
      authorEyebrow:
        "Senior Software Quality Analyst · Postgrad in QA Engineering · 16+ years in tech",
      authorTitle: "Written by Diogo Augusto",
      authorDesc:
        "Senior QA at Datamace and creator of QAlém do Código. I write about what automated tests can't see: usability, cognitive psychology, accessibility, ethics, and AI.",
      authorCta: "Read the story",
      finalCtaTitle: "Follow the newsletter on LinkedIn",
      finalCtaDesc:
        "New editions every month on QA, cognitive psychology, accessibility, and AI.",
      finalCtaBtn: "Subscribe for free on LinkedIn (680+ readers)",
    },
    editions: {
      eyebrow: "Editorial Archive • 2026",
      title: "Editions & QA Checklists",
      subtitle: (count) =>
        `Read all ${count} complete articles right here or on LinkedIn, and copy the practical checklists for your team.`,
      searchPlaceholder: "Search by topic, bias, NASA-TLX, AI...",
      searchAria: "Search newsletter editions",
      filterAria: "Filter by pillar",
      filterAll: (count) => `All (${count})`,
      emptyTitle: "No editions matched your filter.",
      clearFilters: "Clear filters",
      reactionsSuffix: "LinkedIn reactions",
      checklistTitle: "Practical QA Checklist",
      copiedMd: "Copied as Markdown!",
      copyMd: "Copy Markdown",
      readFull: "Read full article",
      readLinkedIn: "Read on LinkedIn (PT-BR)",
      readLinkedInNote: "Original on LinkedIn (PT-BR)",
      referencesLabel: "References:",
      backToAll: "Back to all editions",
      officialBadge: "Official Edition • QAlém do Código",
      readTimeSuffix: "read",
      readOriginalLinkedIn: "Read original post on LinkedIn (PT-BR)",
      downloadMd: "Download Backup (.md)",
      downloadedMd: "Backup .md downloaded!",
      continueConvoEyebrow: "Shall we continue this conversation?",
      continueConvoText:
        "Enjoyed this edition or experienced something similar on your team? Leave a comment and share your perspective with the community on LinkedIn!",
      commentLinkedIn: "Comment on LinkedIn",
      navAria: "Edition navigation",
      newerEdition: "Newer edition",
      olderEdition: "Previous edition",
      playbookSource: "Source: QAlém do Código Newsletter (Diogo Augusto)",
    },
    labs: {
      badge: "Living QA Lab",
      title: "Interactive QA Labs",
      subtitle:
        "Experience hands-on how to measure cognitive load, uncover hidden bugs, and test for accessibility.",
      nav1: "#1 NASA-TLX Calculator",
      nav2: '#2 "Looks Can Deceive" Challenge',
      nav3: "#3 Empathy Simulator",
    },
    about: {
      eyebrow: "About the author",
      storyTitle: "Who I am and why QAlém do Código exists",
      connectLinkedIn: "Connect on LinkedIn",
      subscribeNewsletter: "Subscribe to the newsletter",
      readEditions: (count) => `Read all ${count} editions`,
      careerTitle: "Professional journey",
      educationTitle: "Academic background",
      certificationsTitle: "Certifications & courses",
      beliefsTitle: "What I believe in",
      topicsTitle: "What I write about",
    },
    audience: {
      eyebrow: "Global Newsletter Community",
      title: "Where QAlém do Código readers come from",
      subtitle:
        "Aggregated geographic distribution of our LinkedIn newsletter audience — QA, Product, Design, and Engineering professionals discussing human-centered quality.",
      sourceLabel: "Source: LinkedIn Newsletter Analytics",
      updatedLabel: "Updated",
      subscribersLabel: "LinkedIn subscribers",
      countriesLabel: "Countries reached",
      regionsLabel: "Top hubs",
      viewWorld: "By Country",
      viewCities: "Top Regions",
      mapHint: "Click or select a marker on the map to view details.",
      shareOfReaders: "of readers",
      topCountriesTitle: "Breakdown by country",
      topCitiesTitle: "Top regions & cities",
      rolesTitle: "Most common reader roles",
      selectedDetails: "Selected region",
      highlightsLabel: "Featured cities",
      privacyNote:
        "100% aggregated and anonymous data from LinkedIn Analytics — zero individual tracking.",
    },
    updates: {
      eyebrow: "Stay in the loop",
      title: "Latest QA & Technology News",
      subtitle:
        "Automatic curation via official RSS feeds from leading global QA, UX/Accessibility, and Tech publications.",
      refreshLabel: "Refresh feed",
      searchPlaceholder: "Search news (e.g., AI, testing, WCAG, Playwright)...",
      searchAria: "Search QA and technology news",
      filterGroupAria: "Filter news by category",
      filterAll: "All",
      filterQa: "QA & Testing",
      filterUx: "UX & Accessibility",
      filterTech: "Tech & AI",
      openLink: "Read source",
      emptyState: "No news matched your filter.",
      clearSearch: "Clear search",
      showMore: (remaining) => `Show ${remaining} more stories`,
      showLess: "Show less",
      securityNote:
        "100% client-side search with active Prompt Injection & XSS protection · Official RSS feeds.",
      securityBlockedTitle: "Input blocked by security guard (QA Guard)",
      securityBlockedPrompt:
        "We detected a Prompt Injection pattern in your search. Please enter plain keywords only to filter news.",
      securityBlockedMarkup:
        "We detected HTML or script markup in your search. Please enter plain text only.",
      updatedStatus: (time, sources) =>
        sources > 0
          ? `Updated at ${time} · ${sources} active sources`
          : `Updated at ${time}`,
      errorState: "Could not load news feeds right now.",
      retry: "Try again",
      opensNewTab: "(opens in a new tab)",
      resultsAnnounce: (count) =>
        count === 1 ? "1 story found." : `${count} stories found.`,
      originalOnlyBadge: "Original text",
    },
  },

  es: {
    meta: {
      title: "QAlém do Código — Laboratorio Vivo de Calidad Humana & QAlém Kids",
      description:
        "Newsletter y plataforma interactiva de Diogo Augusto: uniendo tecnología, personas y propósito. Explora ediciones, Calculadora NASA-TLX, simuladores de empatía y juegos educativos de QA para niños.",
      ogTitle: "QAlém do Código — Laboratorio Vivo de Calidad Humana & QAlém Kids",
      ogDescription:
        "Newsletter, laboratorios interactivos de QA y juegos educativos por Diogo Augusto: uniendo tecnología, personas y propósito.",
      twitterTitle: "QAlém do Código — Diogo Augusto",
      twitterDescription:
        "Laboratorio vivo de Calidad Humana, psicología cognitiva, accesibilidad, ética y QAlém Kids.",
      ogBannerTop: "QAlém do Código • Newsletter & Laboratorio Vivo",
      ogBannerHeadline: "Calidad más allá del código: tecnología, personas y propósito.",
      ogBannerSub: "Archivo de ediciones • Labs interactivos de QA • QAlém Kids Arcade",
      ogBannerAuthor: "Por Diogo Augusto — QA Senior",
      ogBannerPillars: "Psicología Cognitiva • Accesibilidad • Ética • IA",
      aboutTitle: "Sobre Diogo Augusto | QAlém do Código",
      aboutDescription:
        "Diogo Augusto — Analista de Calidad de Software Senior | QA y Creador de QAlém do Código. Conoce su trayectoria profesional, formación y misión.",
    },
    nav: {
      skipToContent: "Saltar al contenido principal",
      brandHomeAria: "QAlém do Código — Inicio",
      mainNavAria: "Navegación principal",
      home: "Inicio",
      editions: "Ediciones",
      labs: "Labs QA",
      kids: "QAlém Kids",
      about: "Sobre mí",
      xrayLabel: "Rayos X",
      xrayTitle: "Activar Modo Rayos X QA (muestra notas de accesibilidad y UX)",
      comfortLabel: "Confort",
      comfortTitle: "Ajustar confort cognitivo (tema, tamaño de fuente y foco)",
      comfortPanelTitle: "Confort Cognitivo",
      comfortPanelClose: "Cerrar panel de confort cognitivo",
      themeLabel: "Tema Visual (OKLCH)",
      themeDark: "Oscuro",
      themeLight: "Claro",
      themeContrast: "AAA",
      fontSizeLabel: "Tamaño de Fuente",
      focusModeTitle: "Modo Foco",
      focusModeDesc: "Reduce estímulos visuales",
      focusOn: "ACTIVO",
      focusOff: "OFF",
      fullscreenEnter: "Entrar en pantalla completa",
      fullscreenExit: "Salir de pantalla completa",
      fullscreenLabel: "Pantalla completa",
      fullscreenExitLabel: "Salir",
      subscribeLinkedIn: "Suscribirse en LinkedIn",
      openMenu: "Abrir menú de navegación",
      languageLabel: "Idioma",
      qaNote: "Skip-link + Landmark nav + Contraste >= 7:1",
    },
    footer: {
      descriptionPrefix: "Una newsletter y laboratorio vivo de ",
      descriptionSuffix:
        " para ir más allá de las pruebas automatizadas — uniendo tecnología, personas y propósito.",
      badge: "Cero Dark Patterns • Cero Rastreadores Invasivos",
      exploreTitle: "Explorar",
      linkEditions: "Archivo de Ediciones (2026)",
      linkLabs: "Laboratorios Interactivos (NASA-TLX, La Belleza Engaña, Empatía)",
      linkKids: "QAlém Kids — Arcade de Mini-Detectives de QA",
      linkAbout: "Sobre Diogo Augusto",
      linkUpdates: "Mantente al día (Noticias de QA y Tech)",
      communityTitle: "Comunidad en LinkedIn",
      communityPrefix: "Únete a ",
      communityHighlight: "680+ profesionales",
      communitySuffix:
        " de QA, Producto y Diseño que debaten sobre calidad humana cada mes.",
      followLinkedIn: "Seguir en LinkedIn",
      copyright: "QAlém do Código — Diogo Augusto.",
    },
    home: {
      badge: "Newsletter + Laboratorio Vivo • 680+ lectores en LinkedIn",
      heroTitlePrefix: "Calidad de software ",
      heroTitleAccent: "más allá del código",
      heroSubtitle:
        "El código pasa las pruebas — ¿pero funciona para personas reales? Explora artículos, laboratorios de QA y juegos educativos para niños.",
      ctaLabs: "Explorar Labs de QA",
      ctaKids: "Jugar QAlém Kids",
      xrayOn: "Desactivar Rayos X QA",
      xrayOff: "Activar Rayos X QA",
      telemetryTitle: "Lupa Q</> • Diagnóstico Humano",
      telemetryBadge: "WCAG 2.2 Ready",
      telemetryRows: [
        {
          label: "Automatización de Pruebas",
          status: "100% PASS",
          note: "Verifica si el botón existe",
        },
        {
          label: "Carga Cognitiva (NASA-TLX)",
          status: "Medir en el Lab",
          note: "Verifica si el humano no se rindió",
        },
        {
          label: "Empatía e Inclusión",
          status: "Sin Timeout Cruel",
          note: "Autonomía para todas las edades",
        },
      ],
      heroQuote: "Parecer correcto es el mayor enemigo de estar en lo correcto.",
      heroQuoteAuthor: "— Diogo Augusto, QAlém do Código",
      pillarsEyebrow: "Arquitectura Editorial",
      pillarsTitle: "Los 4 pilares de QAlém do Código",
      pillarsSeeAll: (count) => `Ver todas las ${count} ediciones`,
      pillarsPublishedCount: (count) => `${count} ediciones publicadas →`,
      kidsBadge: "NUEVO • QAlém Kids Arcade",
      kidsTitle: "QAlém Kids: aprende QA jugando 🏆",
      kidsDesc:
        "4 juegos rápidos para móvil y ordenador, con ranking Top 10 y modo 2 jugadores para ver quién consigue más puntos.",
      kidsCta: "Entrar al Arcade Kids",
      featuredEyebrow: "Lecturas Esenciales de 2026",
      featuredTitle: "Ediciones destacadas",
      featuredSeeAll: "Abrir archivo completo",
      readArticle: "Leer artículo",
      linkedin: "LinkedIn",
      authorEyebrow:
        "Analista de Calidad de Software Senior · Posgrado en Ingeniería de QA · 16+ años en tecnología",
      authorTitle: "Quién escribe: Diogo Augusto",
      authorDesc:
        "QA Senior en Datamace y creador de QAlém do Código. Escribo sobre lo que las pruebas automatizadas no ven: usabilidad, psicología cognitiva, accesibilidad, ética e IA.",
      authorCta: "Conoce la historia",
      finalCtaTitle: "Sigue la newsletter en LinkedIn",
      finalCtaDesc:
        "Nuevas ediciones cada mes sobre QA, psicología cognitiva, accesibilidad e IA.",
      finalCtaBtn: "Suscribirse gratis en LinkedIn (680+ lectores)",
    },
    editions: {
      eyebrow: "Archivo Editorial • 2026",
      title: "Ediciones y Checklists de QA",
      subtitle: (count) =>
        `Lee los ${count} artículos completos aquí en el sitio o en LinkedIn y copia los checklists prácticos para tu equipo.`,
      searchPlaceholder: "Buscar por tema, sesgo, NASA-TLX, IA...",
      searchAria: "Buscar ediciones de la newsletter",
      filterAria: "Filtrar por pilar",
      filterAll: (count) => `Todas (${count})`,
      emptyTitle: "Ninguna edición coincide con este filtro.",
      clearFilters: "Limpiar filtros",
      reactionsSuffix: "reacciones en LinkedIn",
      checklistTitle: "Checklist Práctico de QA",
      copiedMd: "¡Copiado en Markdown!",
      copyMd: "Copiar Markdown",
      readFull: "Leer artículo completo",
      readLinkedIn: "Leer en LinkedIn (PT-BR)",
      readLinkedInNote: "Original en LinkedIn (PT-BR)",
      referencesLabel: "Referencias:",
      backToAll: "Volver a todas las ediciones",
      officialBadge: "Edición Oficial • QAlém do Código",
      readTimeSuffix: "de lectura",
      readOriginalLinkedIn: "Leer publicación original en LinkedIn (PT-BR)",
      downloadMd: "Descargar Copia (.md)",
      downloadedMd: "¡Copia .md descargada!",
      continueConvoEyebrow: "¿Continuamos esta conversación?",
      continueConvoText:
        "¿Te gustó esta edición o viviste algo parecido en tu equipo? ¡Deja tu comentario y comparte tu visión con la comunidad en LinkedIn!",
      commentLinkedIn: "Comentar en LinkedIn",
      navAria: "Navegación entre ediciones",
      newerEdition: "Edición más reciente",
      olderEdition: "Edición anterior",
      playbookSource: "Fuente: Newsletter QAlém do Código (Diogo Augusto)",
    },
    labs: {
      badge: "Laboratorio Vivo de QA",
      title: "Laboratorios de QA",
      subtitle:
        "Experimenta en la práctica cómo medir carga cognitiva, encontrar bugs ocultos y probar accesibilidad.",
      nav1: "#1 Calculadora NASA-TLX",
      nav2: '#2 Desafío "La Belleza Engaña"',
      nav3: "#3 Simulador de Empatía",
    },
    about: {
      eyebrow: "Sobre el autor",
      storyTitle: "Quién soy y por qué existe QAlém do Código",
      connectLinkedIn: "Conectar en LinkedIn",
      subscribeNewsletter: "Suscribirse a la newsletter",
      readEditions: (count) => `Leer las ${count} ediciones`,
      careerTitle: "Trayectoria profesional",
      educationTitle: "Formación académica",
      certificationsTitle: "Certificaciones y formación complementaria",
      beliefsTitle: "En qué creo",
      topicsTitle: "Sobre qué escribo",
    },
    audience: {
      eyebrow: "Comunidad Global de la Newsletter",
      title: "De dónde vienen los lectores de QAlém do Código",
      subtitle:
        "Distribución geográfica agregada de la audiencia de nuestra newsletter en LinkedIn — profesionales de QA, Producto, Diseño e Ingeniería debatiendo sobre calidad humana.",
      sourceLabel: "Fuente: LinkedIn Newsletter Analytics",
      updatedLabel: "Actualizado",
      subscribersLabel: "Suscriptores en LinkedIn",
      countriesLabel: "Países alcanzados",
      regionsLabel: "Principales polos",
      viewWorld: "Por País",
      viewCities: "Principales Regiones",
      mapHint: "Haz clic o selecciona un punto en el mapa para ver detalles.",
      shareOfReaders: "de los lectores",
      topCountriesTitle: "Distribución por país",
      topCitiesTitle: "Principales regiones y ciudades",
      rolesTitle: "Perfiles que más leen la newsletter",
      selectedDetails: "Región seleccionada",
      highlightsLabel: "Ciudades destacadas",
      privacyNote:
        "Datos 100% agregados y anónimos del panel de LinkedIn — cero rastreo individual.",
    },
    updates: {
      eyebrow: "Mantente al día",
      title: "Últimas noticias de QA y Tecnología",
      subtitle:
        "Curaduría automática vía RSS oficial de los principales portales globales de QA, UX/Accesibilidad y Tecnología.",
      refreshLabel: "Actualizar feed",
      searchPlaceholder: "Buscar noticias (ej.: AI, testing, WCAG, Playwright)...",
      searchAria: "Buscar noticias de QA y tecnología",
      filterGroupAria: "Filtrar noticias por categoría",
      filterAll: "Todas",
      filterQa: "QA y Pruebas",
      filterUx: "UX y Accesibilidad",
      filterTech: "Tecnología e IA",
      openLink: "Leer fuente",
      emptyState: "Ninguna noticia coincide con este filtro.",
      clearSearch: "Limpiar búsqueda",
      showMore: (remaining) => `Ver ${remaining} noticias más`,
      showLess: "Mostrar menos",
      securityNote:
        "Búsqueda 100% local con protección activa contra Prompt Injection y XSS · Feeds RSS oficiales.",
      securityBlockedTitle: "Entrada bloqueada por seguridad (QA Guard)",
      securityBlockedPrompt:
        "Detectamos un patrón de Prompt Injection en la búsqueda. Escribe solo palabras clave simples para filtrar las noticias.",
      securityBlockedMarkup:
        "Detectamos código o marcado HTML/script en la búsqueda. Escribe solo texto plano.",
      updatedStatus: (time, sources) =>
        sources > 0
          ? `Actualizado a las ${time} · ${sources} fuentes activas`
          : `Actualizado a las ${time}`,
      errorState: "No se pudieron cargar las noticias ahora.",
      retry: "Intentar de nuevo",
      opensNewTab: "(se abre en una pestaña nueva)",
      resultsAnnounce: (count) =>
        count === 1
          ? "1 noticia encontrada."
          : `${count} noticias encontradas.`,
      originalOnlyBadge: "Texto original",
    },
  },
};

export function getDict(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.pt;
}
