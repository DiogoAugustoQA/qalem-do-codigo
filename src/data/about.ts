// Dados da seção "Sobre", baseados no perfil oficial de Diogo Augusto no LinkedIn.
// Edite aqui para atualizar a página /sobre e o card da Home.

export interface CareerItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  note?: string;
}

export const ABOUT = {
  name: "Diogo Augusto",
  initials: "DA",
  headline: "Analista de Qualidade de Software Sênior | QA & Criador do QAlém do Código",
  role: "Analista de Qualidade de Software Sênior",
  company: "Datamace",
  experience: "16+ anos em tecnologia, consultoria e QA",
  location: "São Bernardo do Campo, SP",
  profileUrl: "https://www.linkedin.com/in/diogo-augusto-54b91976/",

  bio: [
    "Sou Analista de Qualidade de Software Sênior com mais de 16 anos de trajetória na Datamace, focado em garantir estabilidade, usabilidade e conformidade de sistemas em plataformas desktop, web e mobile. Trabalho lado a lado com equipes ágeis e multidisciplinares conectando qualidade técnica, regras de negócio e satisfação de quem usa o software.",
    "Antes de mergulhar em QA, fui instrutor de informática para turmas que iam de crianças a pessoas da terceira idade — e pesquisei na faculdade o uso de jogos eletrônicos na reabilitação física e motora. Essa vivência moldou meu olhar: software bom não é só o que passa na regressão, é o que respeita o ritmo, a autonomia e a mente de cada pessoa.",
    "Dessa inquietação nasceu o QAlém do Código, minha newsletter mensal no LinkedIn que une Qualidade de Software, Psicologia Cognitiva, Acessibilidade, Linguagem Simples, Ética e IA. Este site é o laboratório vivo dessa missão: acervo das edições, laboratórios interativos e o QAlém Kids.",
  ],

  career: [
    {
      period: "2015 – atual",
      role: "Analista de Qualidade de Software Sênior",
      organization: "Datamace",
      summary:
        "Planejamento de testes, regressão, integração, validações de APIs (Postman), análise de usabilidade e UX/UI em sistemas desktop, web e mobile, além de apoio com ferramentas de IA e conformidade legal.",
    },
    {
      period: "2012 – 2015",
      role: "Analista de Qualidade de Software (Júnior e Pleno)",
      organization: "Datamace",
      summary:
        "Evolução em garantia de qualidade, testes funcionais e de integração na suíte de sistemas corporativos de RH e Folha.",
    },
    {
      period: "2010 – 2012",
      role: "Consultor de Sistemas",
      organization: "Datamace",
      summary:
        "Implantação, suporte, visitas técnicas e treinamento de usuários finais — contato direto com a dor real de quem opera o sistema no dia a dia.",
    },
    {
      period: "2008 – 2009",
      role: "Instrutor de Informática & Palestrante",
      organization: "Treinasoft · Conecta Treinamentos",
      summary:
        "Aulas de Informática, Web Design e Lógica de Programação para públicos de crianças a idosos (com atenção especial à terceira idade), além de palestra na Semana de Engenharia da Faculdade Mauá.",
    },
  ] as CareerItem[],

  education: [
    {
      period: "2020 – 2021",
      degree: "Pós-graduação em Engenharia de Qualidade de Software",
      institution: "Senac São Paulo",
    },
    {
      period: "2010 – 2013",
      degree: "Tecnólogo em Informática para Gestão de Negócios",
      institution: "Fatec São Bernardo do Campo",
      note: "TCC: Jogos Eletrônicos aplicados à reabilitação física e motora",
    },
    {
      period: "2006 – 2009",
      degree: "Técnico em Informática & Técnico em Administração",
      institution: "ETEC Lauro Gomes",
      note: "Representante dos alunos no Conselho da ETEC",
    },
  ] as EducationItem[],

  certifications: [
    "Formação de Auditores Internos — ISO 9001:2015 (Grupo Voitto)",
    "Primeiros passos para uso de Linguagem Simples (ENAP)",
    "Interpretação da Norma ISO/IEC 27001",
    "GDPR — Proteção de Dados & Fundamentos do Scrum",
    "JavaScript, Lógica de Programação e Git/GitHub (Alura)",
  ],

  beliefs: [
    {
      title: "QA vai além do código",
      text: "Um sistema pode passar em todos os testes e ainda assim frustrar, cansar ou enganar quem o usa.",
    },
    {
      title: "Pessoas antes de métricas",
      text: "Carga cognitiva, fadiga de decisão e empatia são requisitos de qualidade, não detalhes de UX.",
    },
    {
      title: "Ética é critério de aceite",
      text: "Dark patterns e manipulação são defeitos críticos, e QA é guardião da confiança.",
    },
    {
      title: "Aprender fazendo",
      text: "Conceito só fixa quando vira prática. Por isso os laboratórios interativos e os jogos do QAlém Kids.",
    },
  ],

  topics: [
    "Testes de usabilidade & UX/UI",
    "Psicologia cognitiva & carga mental (NASA-TLX)",
    "Acessibilidade, inclusão & linguagem simples",
    "Ética em software & dark patterns",
    "QA na era da IA",
    "Planejamento de testes, APIs & conformidade",
  ],
} as const;
