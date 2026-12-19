import { Locale } from "@/i18n/config";
import { ABOUT, CareerItem, EducationItem } from "./about";

export interface AboutData {
  name: string;
  initials: string;
  headline: string;
  role: string;
  company: string;
  experience: string;
  location: string;
  profileUrl: string;
  bio: readonly string[];
  career: readonly CareerItem[];
  education: readonly EducationItem[];
  certifications: readonly string[];
  beliefs: readonly { title: string; text: string }[];
  topics: readonly string[];
}

const ABOUT_EN: AboutData = {
  ...ABOUT,
  headline: "Senior Software Quality Analyst | QA & Creator of QAlém do Código",
  role: "Senior Software Quality Analyst",
  experience: "16+ years in technology, consulting, and QA",
  location: "São Bernardo do Campo, SP, Brazil",
  bio: [
    "I am a Senior Software Quality Analyst with over 16 years at Datamace, focused on ensuring stability, usability, and compliance across desktop, web, and mobile platforms. I work side by side with agile, multidisciplinary teams connecting technical quality, business rules, and real user satisfaction.",
    "Before diving into QA, I taught computer literacy to groups ranging from children to older adults — and in college I researched using video games for physical and motor rehabilitation. That journey shaped my perspective: great software isn't just what passes regression tests, it's what respects each person's pace, autonomy, and mind.",
    "From that conviction came QAlém do Código, my monthly LinkedIn newsletter uniting Software Quality, Cognitive Psychology, Accessibility, Plain Language, Ethics, and AI. This site is the living lab of that mission: full edition archive, interactive labs, and QAlém Kids.",
  ],
  career: [
    {
      period: "2015 – present",
      role: "Senior Software Quality Analyst",
      organization: "Datamace",
      summary:
        "Test planning, regression, integration, API validation (Postman), usability and UX/UI analysis across desktop, web, and mobile systems, plus AI-assisted workflows and legal compliance.",
    },
    {
      period: "2012 – 2015",
      role: "Software Quality Analyst (Junior & Mid-level)",
      organization: "Datamace",
      summary:
        "Growth in quality assurance, functional and integration testing across enterprise HR and Payroll software suites.",
    },
    {
      period: "2010 – 2012",
      role: "Systems Consultant",
      organization: "Datamace",
      summary:
        "Implementation, support, technical visits, and end-user training — direct contact with the real daily pain points of people operating the software.",
    },
    {
      period: "2008 – 2009",
      role: "IT Instructor & Speaker",
      organization: "Treinasoft · Conecta Treinamentos",
      summary:
        "Classes in Computing, Web Design, and Programming Logic for audiences from kids to seniors (with special focus on older adults), plus a talk at Mauá Engineering Week.",
    },
  ],
  education: [
    {
      period: "2020 – 2021",
      degree: "Postgraduate Degree in Software Quality Engineering",
      institution: "Senac São Paulo",
    },
    {
      period: "2010 – 2013",
      degree: "B.Tech in Information Technology for Business Management",
      institution: "Fatec São Bernardo do Campo",
      note: "Thesis: Video Games Applied to Physical and Motor Rehabilitation",
    },
    {
      period: "2006 – 2009",
      degree: "Technical Diplomas in IT & Business Administration",
      institution: "ETEC Lauro Gomes",
      note: "Student representative on the ETEC School Council",
    },
  ],
  certifications: [
    "Internal Auditor Training — ISO 9001:2015 (Grupo Voitto)",
    "First Steps in Plain Language (ENAP)",
    "Interpretation of ISO/IEC 27001 Standard",
    "GDPR — Data Protection & Scrum Fundamentals",
    "JavaScript, Programming Logic, and Git/GitHub (Alura)",
  ],
  beliefs: [
    {
      title: "QA goes beyond code",
      text: "A system can pass every automated test and still frustrate, exhaust, or deceive the person using it.",
    },
    {
      title: "People before metrics",
      text: "Cognitive load, decision fatigue, and empathy are quality requirements — not optional UX details.",
    },
    {
      title: "Ethics is an acceptance criterion",
      text: "Dark patterns and manipulation are critical defects, and QA is the guardian of trust.",
    },
    {
      title: "Learning by doing",
      text: "Concepts stick when they become hands-on practice. That's why we built the interactive labs and QAlém Kids.",
    },
  ],
  topics: [
    "Usability & UX/UI testing",
    "Cognitive psychology & mental load (NASA-TLX)",
    "Accessibility, inclusion & plain language",
    "Software ethics & dark patterns",
    "QA in the age of AI",
    "Test planning, APIs & compliance",
  ],
};

const ABOUT_ES: AboutData = {
  ...ABOUT,
  headline: "Analista de Calidad de Software Senior | QA y Creador de QAlém do Código",
  role: "Analista de Calidad de Software Senior",
  experience: "16+ años en tecnología, consultoría y QA",
  location: "São Bernardo do Campo, SP, Brasil",
  bio: [
    "Soy Analista de Calidad de Software Senior con más de 16 años de trayectoria en Datamace, enfocado en garantizar estabilidad, usabilidad y cumplimiento de sistemas en plataformas desktop, web y móvil. Trabajo codo a codo con equipos ágiles y multidisciplinarios conectando calidad técnica, reglas de negocio y satisfacción real de quienes usan el software.",
    "Antes de sumergirme en QA, fui instructor de informática para grupos que iban desde niños hasta personas mayores — y en la universidad investigué el uso de videojuegos en la rehabilitación física y motora. Esa vivencia moldeó mi mirada: un buen software no es solo el que pasa la regresión, sino el que respeta el ritmo, la autonomía y la mente de cada persona.",
    "De esa inquietud nació QAlém do Código, mi newsletter mensual en LinkedIn que une Calidad de Software, Psicología Cognitiva, Accesibilidad, Lenguaje Claro, Ética e IA. Este sitio es el laboratorio vivo de esa misión: archivo de ediciones, laboratorios interactivos y QAlém Kids.",
  ],
  career: [
    {
      period: "2015 – actual",
      role: "Analista de Calidad de Software Senior",
      organization: "Datamace",
      summary:
        "Planificación de pruebas, regresión, integración, validación de APIs (Postman), análisis de usabilidad y UX/UI en sistemas desktop, web y móvil, además de apoyo con herramientas de IA y cumplimiento legal.",
    },
    {
      period: "2012 – 2015",
      role: "Analista de Calidad de Software (Junior y Semi-Senior)",
      organization: "Datamace",
      summary:
        "Evolución en aseguramiento de calidad, pruebas funcionales y de integración en la suite de sistemas corporativos de RR. HH. y Nómina.",
    },
    {
      period: "2010 – 2012",
      role: "Consultor de Sistemas",
      organization: "Datamace",
      summary:
        "Implantación, soporte, visitas técnicas y capacitación de usuarios finales — contacto directo con el dolor real de quien opera el sistema día a día.",
    },
    {
      period: "2008 – 2009",
      role: "Instructor de Informática y Conferencista",
      organization: "Treinasoft · Conecta Treinamentos",
      summary:
        "Clases de Informática, Diseño Web y Lógica de Programación para públicos desde niños hasta adultos mayores, además de charla en la Semana de Ingeniería de la Facultad Mauá.",
    },
  ],
  education: [
    {
      period: "2020 – 2021",
      degree: "Posgrado en Ingeniería de Calidad de Software",
      institution: "Senac São Paulo",
    },
    {
      period: "2010 – 2013",
      degree: "Tecnólogo en Informática para Gestión de Negocios",
      institution: "Fatec São Bernardo do Campo",
      note: "Tesis: Videojuegos aplicados a la rehabilitación física y motora",
    },
    {
      period: "2006 – 2009",
      degree: "Técnico en Informática y Técnico en Administración",
      institution: "ETEC Lauro Gomes",
      note: "Representante estudiantil en el Consejo de la ETEC",
    },
  ],
  certifications: [
    "Formación de Auditores Internos — ISO 9001:2015 (Grupo Voitto)",
    "Primeros pasos en Lenguaje Claro (ENAP)",
    "Interpretación de la Norma ISO/IEC 27001",
    "GDPR — Protección de Datos y Fundamentos de Scrum",
    "JavaScript, Lógica de Programación y Git/GitHub (Alura)",
  ],
  beliefs: [
    {
      title: "QA va más allá del código",
      text: "Un sistema puede pasar todas las pruebas y aun así frustrar, agotar o engañar a quien lo usa.",
    },
    {
      title: "Personas antes que métricas",
      text: "La carga cognitiva, la fatiga de decisión y la empatía son requisitos de calidad, no detalles de UX.",
    },
    {
      title: "La ética es criterio de aceptación",
      text: "Los dark patterns y la manipulación son defectos críticos, y QA es guardián de la confianza.",
    },
    {
      title: "Aprender haciendo",
      text: "Un concepto solo se fija cuando se vuelve práctica. Por eso existen los laboratorios interactivos y QAlém Kids.",
    },
  ],
  topics: [
    "Pruebas de usabilidad y UX/UI",
    "Psicología cognitiva y carga mental (NASA-TLX)",
    "Accesibilidad, inclusión y lenguaje claro",
    "Ética en software y dark patterns",
    "QA en la era de la IA",
    "Planificación de pruebas, APIs y cumplimiento",
  ],
};

export function getAbout(locale: Locale): AboutData {
  if (locale === "en") return ABOUT_EN;
  if (locale === "es") return ABOUT_ES;
  return ABOUT;
}
