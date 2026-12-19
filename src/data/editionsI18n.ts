import { Locale } from "@/i18n/config";
import { EDITIONS, Edition, PILLARS, PillarId, PillarInfo } from "./editions";

type PillarTranslation = Pick<PillarInfo, "label" | "shortLabel" | "description">;

const PILLAR_TRANSLATIONS: Record<Exclude<Locale, "pt">, Record<PillarId, PillarTranslation>> = {
  en: {
    cognitiva: {
      label: "Cognitive Psychology & UX Quality",
      shortLabel: "Cognitive & UX",
      description:
        "How cognitive biases, decision fatigue, and mental load hide bugs that automated tests never catch.",
    },
    acessibilidade: {
      label: "Accessibility, Inclusion & Empathy",
      shortLabel: "Accessibility",
      description:
        "Software that respects human autonomy: older adults, neurodivergent users, and diverse motor abilities.",
    },
    etica: {
      label: "Software Ethics & Dark Patterns",
      shortLabel: "Ethics & Design",
      description:
        "When manipulative design becomes a critical defect and QA steps up as the guardian of trust.",
    },
    ia: {
      label: "The New QA in the Age of AI",
      shortLabel: "QA & AI",
      description:
        "AI-generated code churn, bloated PRs, and the shift from bug hunter to Architect of Trust.",
    },
  },
  es: {
    cognitiva: {
      label: "Psicología Cognitiva y UX Quality",
      shortLabel: "Cognitiva y UX",
      description:
        "Cómo los sesgos cognitivos, la fatiga de decisión y la carga mental ocultan bugs invisibles para las pruebas automatizadas.",
    },
    acessibilidade: {
      label: "Accesibilidad, Inclusión y Empatía",
      shortLabel: "Accesibilidad",
      description:
        "Software que respeta la autonomía humana: personas mayores, neurodivergentes y diversas capacidades motoras.",
    },
    etica: {
      label: "Ética en Software y Dark Patterns",
      shortLabel: "Ética y Diseño",
      description:
        "Cuando el diseño manipulativo se convierte en un defecto crítico y QA asume el rol de guardián de la confianza.",
    },
    ia: {
      label: "El Nuevo QA en la Era de la IA",
      shortLabel: "QA e IA",
      description:
        "Code churn generado por IA, PRs inflados y la evolución de cazador de bugs a Arquitecto de la Confianza.",
    },
  },
};

type EditionTranslation = Pick<
  Edition,
  "title" | "date" | "readTime" | "quote" | "summary" | "keyTakeaways" | "playbook"
> & {
  relatedLabLabel?: string;
};

const EDITION_TRANSLATIONS: Record<Exclude<Locale, "pt">, Record<string, EditionTranslation>> = {
  en: {
    "a-beleza-engana": {
      title: "Looks can deceive: how great design lets bugs slip unnoticed",
      date: "Nov 30, 2026",
      readTime: "6 min",
      quote: "Looking right is the greatest enemy of being right.",
      summary:
        "Why visually polished interfaces trigger System 1 and the Aesthetic-Usability Effect, causing even seasoned QAs to miss logic flaws, rounding errors, and broken empty states.",
      keyTakeaways: [
        "The Aesthetic-Usability Effect makes the brain forgive serious flaws when the UI looks polished.",
        "Pretty empty states often mask silent HTTP 500 errors.",
        "We must deliberately trigger System 2 analytical effort during QA validation.",
      ],
      playbook: [
        "Distrust spotless screens: verify every calculation and sum manually.",
        "Inspect the Network tab even when the UI displays a friendly empty state.",
        "Read button copy in destructive modals looking for ambiguity.",
        "Test with extreme real-world data (negative values, long names, 0 items).",
      ],
      relatedLabLabel: "Play 'Looks Can Deceive' Challenge",
    },
    "o-cansaco-invisivel": {
      title: "The Invisible Fatigue: How Decision Fatigue Destroys User Experience",
      date: "Aug 17, 2026",
      readTime: "7 min",
      quote: "Users don't quit because the button broke — they quit because they got exhausted.",
      summary:
        "Your user doesn't arrive at your software well-rested. Too many choices, unnecessary micro-decisions, and Hick's Law violations drain mental energy before conversion.",
      keyTakeaways: [
        "Every unnecessary choice on screen charges a cumulative cognitive tax.",
        "Hick's Law shows that more options exponentially increase decision time.",
        "Testing only while fresh in a QA environment hides real-world drop-offs.",
      ],
      playbook: [
        "Run the 'Single Action Test': can the user spot the next step within 3 seconds?",
        "Run the 'Fatigued User Test' at the end of the day, with noise and time pressure.",
        "Count how many mandatory decisions stand before delivering value.",
      ],
      relatedLabLabel: "Try the Empathy Simulator",
    },
    "o-paradoxo-da-produtividade": {
      title: "The Productivity Paradox: How AI-Generated Code Churn Blinds Product Quality",
      date: "Jul 13, 2026",
      readTime: "7 min",
      quote:
        "AI solved the blank-page problem, but created a flood of code nobody reviews deeply.",
      summary:
        "Lines of code generated do not equal quality delivered. How rising code churn, giant PRs, and flaky tests call for risk-based QA and Shift-Left thinking.",
      keyTakeaways: [
        "Accelerated code churn raises the risk of silent regressions in production.",
        "Bloated AI-generated PRs exhaust human reviewers and let subtle bugs pass.",
        "Quality in the AI era demands risk-based exploratory testing, not just more scripts.",
      ],
      playbook: [
        "Cap PR size and require clear acceptance criteria before writing code.",
        "Track rework rate (code churn) and flaky tests as product health metrics.",
        "Combine Shift-Left static analysis with business-focused exploratory review.",
      ],
    },
    "medir-carga-cognitiva-nasa-tlx": {
      title: "The code works, yet users quit: How to measure cognitive load with NASA-TLX",
      date: "Jun 1, 2026",
      readTime: "8 min",
      quote: "You run automation. The report shows 100% pass. Yet the user abandoned checkout.",
      summary:
        "Our most-engaged edition: how to bring the NASA-TLX framework (built for pilots and astronauts) to objectively measure mental effort, time pressure, and frustration in software flows.",
      keyTakeaways: [
        "100% green CI does not measure whether a flow is mentally exhausting.",
        "NASA-TLX evaluates 6 dimensions: Mental, Physical, Temporal, Performance, Effort, and Frustration.",
        "Turning subjective UX friction into a concrete score gives QA an objective technical voice.",
      ],
      playbook: [
        "Pick a critical flow (checkout, signup, payment) and ask 3–5 people to complete it.",
        "Apply the 6 NASA-TLX scales immediately after the task.",
        "Attach the score and Radar Chart as evidence in the improvement ticket or PR.",
      ],
      relatedLabLabel: "Open NASA-TLX Calculator",
    },
    "o-timeout-da-exclusao": {
      title: "The Timeout of Exclusion: How Your Banking App Stole Your Grandma's Autonomy",
      date: "May 4, 2026",
      readTime: "6 min",
      quote: "If the flow breaks, the bug isn't in the user. It's in our lack of empathy in code.",
      summary:
        "60-second timeouts, rigid facial biometrics, and tiny fonts don't protect older adults — they confiscate their digital autonomy. How to test real inclusion.",
      keyTakeaways: [
        "Security without empathy creates exclusionary barriers for millions of people.",
        "A 30-second pause to read or find a document must not wipe the entire session.",
        "Accessibility testing must include enlarged fonts, high contrast, and unstable networks.",
      ],
      playbook: [
        "Test the entire flow with system font at 200% and high contrast enabled.",
        "Simulate a 30–60 second pause mid-form: does the app preserve entered data?",
        "Validate accessible fallbacks when biometrics or camera checks fail.",
      ],
      relatedLabLabel: "Experience the Empathy Simulator",
    },
    "quando-o-corpo-para-a-mente-voa": {
      title: "When the body stops, the mind flies (if software allows): Lessons from creating without hands",
      date: "Apr 5, 2026",
      readTime: "5 min",
      quote: "Motor accessibility isn't an extra feature — it's the bridge between dependence and freedom.",
      summary:
        "The story of someone who creates and edits without using hands, and what it teaches us about keyboard navigation, assistive switches, and logical focus order.",
      keyTakeaways: [
        "Every interactive flow must be 100% operable without a mouse.",
        "Visible focus indicators are vital for assistive navigation.",
      ],
      playbook: [
        "Unplug the mouse and complete the entire core journey using only Tab, Enter, and Esc.",
        "Verify that modals trap focus properly and restore focus when closed.",
      ],
    },
    "autismo-feminino-bug-do-masking": {
      title: 'Female Autism and the "Masking" Bug: Why Social Interfaces Exhaust Neurodivergent Women',
      date: "Mar 8, 2026",
      readTime: "6 min",
      quote: "Noisy, unpredictable interfaces multiply the invisible cost of sensory overload.",
      summary:
        "How predictability, reduced visual noise, and clear communication make digital products more humane for neurodivergent people.",
      keyTakeaways: [
        "Constant animations, unexpected pop-ups, and ambiguous copy cause sensory exhaustion.",
        "Respecting `prefers-reduced-motion` and offering a focus mode benefits everyone.",
      ],
      playbook: [
        "Test the app with 'Reduce Motion' enabled in the operating system.",
        "Eliminate ambiguous copy, irony in error messages, and intrusive notifications.",
      ],
    },
    "dark-patterns-bug-etico": {
      title: "Dark Patterns: When Design Becomes an Ethical Bug (And Why QA Must Intervene)",
      date: "Feb 22, 2026",
      readTime: "6 min",
      quote: "Tricking users to hit a quarterly target destroys the trust that sustains the product.",
      summary:
        "Hidden cancel buttons, guilt-tripping confirmations, and easy-to-join, impossible-to-leave subscriptions: why QA should report dark patterns as critical bugs.",
      keyTakeaways: [
        "Dark patterns are product integrity defects, not 'conversion tricks'.",
        "Effort symmetry (canceling as easy as subscribing) is a core ethical indicator.",
      ],
      playbook: [
        "Compare the number of clicks to subscribe vs. cancel — flag asymmetries.",
        "Challenge pre-checked boxes and manipulative copy ('confirmshaming').",
      ],
      relatedLabLabel: "Play 'Friend or Trick?' (Kids)",
    },
    "novo-qa-era-da-ia": {
      title: "The New QA in the Age of AI",
      date: "Feb 13, 2026",
      readTime: "5 min",
      quote: "AI automates repetitive tasks — what remains and grows in value is human critical judgment.",
      summary:
        "How to redefine quality engineering when non-deterministic AI systems ship to production.",
      keyTakeaways: [
        "Testing AI involves consistency, hallucinations, bias, and honesty in answers.",
        "Critical thinking and empathy become the rarest skills on the team.",
      ],
      playbook: [
        "Build adversarial prompt suites and edge cases for AI features.",
        "Evaluate transparency when the model does not know the answer.",
      ],
    },
    "carga-cognitiva-bug-invisivel": {
      title: "Cognitive Load: The Invisible Bug Your Automated Tests Miss",
      date: "Feb 8, 2026",
      readTime: "6 min",
      quote: "Automated tests check if the system responds; only humans feel if it drains them.",
      summary:
        "A practical introduction to Cognitive Load Theory applied to software engineering and product quality.",
      keyTakeaways: [
        "Distinguish intrinsic load (from the problem) from extraneous load (caused by confusing UI).",
        "Reducing extraneous load is a shared responsibility across Design, Dev, and QA.",
      ],
      playbook: [
        "Map screens with more than 1 primary goal and propose progressive disclosure.",
        "Review error messages: do they help solve the problem or just scare the user?",
      ],
    },
    "arquiteto-da-confianca": {
      title: "From Bug Hunter to Architect of Trust: The New QA in the Age of AI",
      date: "Jan 25, 2026",
      readTime: "6 min",
      quote: "We don't just test if code compiles — we protect the trust between people and technology.",
      summary:
        "The 2026 opening manifesto on QA career maturity: moving from a reactive end-of-pipeline role to leading strategic quality.",
      keyTakeaways: [
        "Trust is the true quality KPI of any digital product.",
        "Strategic QA participates in discovery, ethics, accessibility, and observability.",
      ],
      playbook: [
        "Join refinements raising human, ethical, and edge-case risks early.",
        "Translate QA findings into business impact and user trust.",
      ],
    },
  },

  es: {
    "a-beleza-engana": {
      title: "La belleza engaña: cómo un buen diseño deja pasar bugs desapercibidos",
      date: "30 nov 2026",
      readTime: "6 min",
      quote: "Parecer correcto es el mayor enemigo de estar en lo correcto.",
      summary:
        "Por qué interfaces visualmente impecables activan el Sistema 1 y el Efecto Estética-Usabilidad, haciendo que incluso QAs con experiencia pasen por alto fallos de lógica, redondeo y estados vacíos.",
      keyTakeaways: [
        "El Efecto Estética-Usabilidad hace que el cerebro perdone fallos graves cuando la UI es atractiva.",
        "Estados vacíos elegantes a menudo ocultan errores HTTP 500 silenciosos.",
        "Es necesario inducir esfuerzo cognitivo (Sistema 2) de forma intencional durante la validación.",
      ],
      playbook: [
        "Desconfía de pantallas visualmente impecables: valida cada cálculo y suma manualmente.",
        "Inspecciona la pestaña Network aunque la UI muestre un estado vacío amigable.",
        "Lee los textos de botones en modales destructivos buscando ambigüedades.",
        "Prueba con datos reales extremos (valores negativos, nombres largos, 0 elementos).",
      ],
      relatedLabLabel: "Jugar Desafío 'La Belleza Engaña'",
    },
    "o-cansaco-invisivel": {
      title: "El Cansancio Invisible: Cómo la Fatiga de Decisión Destruye la Experiencia del Usuario",
      date: "17 ago 2026",
      readTime: "7 min",
      quote: "El usuario no abandona porque el botón se rompió, sino porque se cansó.",
      summary:
        "Tu usuario no llega al software con la mente descansada. El exceso de opciones, microdecisiones innecesarias y violaciones de la Ley de Hick agotan la energía mental antes de la conversión.",
      keyTakeaways: [
        "Cada elección innecesaria en pantalla cobra un impuesto cognitivo acumulativo.",
        "La Ley de Hick muestra que más opciones aumentan exponencialmente el tiempo de decisión.",
        "Probar solo descansado en el entorno de QA oculta el abandono real.",
      ],
      playbook: [
        "Aplica la 'Prueba de la Acción Única': ¿sabe el usuario cuál es el siguiente paso en 3 segundos?",
        "Aplica la 'Prueba del Usuario Fatigado' al final del día, con ruido y prisa.",
        "Cuenta cuántas decisiones obligatorias existen antes de entregar valor.",
      ],
      relatedLabLabel: "Probar en el Simulador de Empatía",
    },
    "o-paradoxo-da-produtividade": {
      title: "La Paradoja de la Productividad: Cómo el code churn generado por IA ciega la calidad del producto",
      date: "13 jul 2026",
      readTime: "7 min",
      quote:
        "La IA resolvió el problema de la página en blanco, pero creó una avalancha de código que nadie revisa en profundidad.",
      summary:
        "El volumen de líneas generadas no equivale a calidad entregada. Cómo el aumento de code churn, PRs gigantes y pruebas flaky exigen un QA enfocado en análisis de riesgo y Shift-Left.",
      keyTakeaways: [
        "El code churn acelerado eleva el riesgo de regresiones silenciosas en producción.",
        "PRs inflados generados por IA agotan a los revisores humanos y aprueban bugs sutiles.",
        "La calidad en la era de la IA exige pruebas exploratorias basadas en riesgo, no solo más scripts.",
      ],
      playbook: [
        "Limita el tamaño de los PRs y exige criterios de aceptación claros antes del código.",
        "Monitorea la tasa de retrabajo (code churn) y las pruebas flaky como métricas de salud.",
        "Combina análisis estático Shift-Left con revisión exploratoria enfocada en el negocio.",
      ],
    },
    "medir-carga-cognitiva-nasa-tlx": {
      title: "El código funciona, pero el usuario abandona: Cómo medir la carga cognitiva con NASA-TLX",
      date: "1 jun 2026",
      readTime: "8 min",
      quote: "Ejecutas la automatización. El reporte marca 100% de éxito. Pero el usuario abandonó el carrito.",
      summary:
        "La edición más comentada de la newsletter: cómo aplicar el marco NASA-TLX (creado para pilotos y astronautas) para medir objetivamente el esfuerzo mental, la presión temporal y la frustración en flujos de software.",
      keyTakeaways: [
        "Un 100% en verde en CI no mide si el flujo es mentalmente agotador.",
        "NASA-TLX evalúa 6 dimensiones: Mental, Física, Temporal, Rendimiento, Esfuerzo y Frustración.",
        "Convertir la percepción subjetiva de UX en una puntuación concreta da voz técnica a QA.",
      ],
      playbook: [
        "Elige un flujo crítico (checkout, registro, pago) y pide a 3–5 personas que lo completen.",
        "Aplica las 6 escalas de NASA-TLX inmediatamente después de la tarea.",
        "Adjunta el índice y el gráfico Radar como evidencia en el ticket o PR de mejora.",
      ],
      relatedLabLabel: "Abrir Calculadora NASA-TLX",
    },
    "o-timeout-da-exclusao": {
      title: "El timeout de la exclusión: Cómo tu app bancaria le robó la autonomía a tu abuela",
      date: "4 may 2026",
      readTime: "6 min",
      quote: "Si el flujo se rompe, el bug no está en el usuario. Está en nuestra falta de empatía en el código.",
      summary:
        "Timeouts de 60 segundos, biometría facial rígida y fuentes pequeñas no protegen a las personas mayores — les confiscan su autonomía digital. Cómo probar inclusión de verdad.",
      keyTakeaways: [
        "La seguridad sin empatía crea barreras excluyentes para millones de personas.",
        "Pausas de 30 segundos para leer o buscar un documento no pueden reiniciar toda la sesión.",
        "Probar accesibilidad debe incluir fuente ampliada, alto contraste y red inestable.",
      ],
      playbook: [
        "Prueba todo el flujo con la fuente del sistema al 200% y alto contraste activado.",
        "Simula una pausa de 30–60 segundos a mitad del formulario: ¿la app conserva los datos?",
        "Valida alternativas accesibles cuando falle la biometría o la cámara.",
      ],
      relatedLabLabel: "Probar el Simulador de Empatía",
    },
    "quando-o-corpo-para-a-mente-voa": {
      title: "Cuando el cuerpo se detiene, la mente vuela (si el software lo permite): La lección de crear sin manos",
      date: "5 abr 2026",
      readTime: "5 min",
      quote: "La accesibilidad motora no es un extra — es el puente entre la dependencia y la libertad.",
      summary:
        "La historia de quien crea y edita sin usar las manos y lo que enseña sobre navegación por teclado, pulsadores asistivos y orden lógico de foco.",
      keyTakeaways: [
        "Todo flujo interactivo debe ser 100% operable sin ratón.",
        "Los indicadores visibles de foco son esenciales para la navegación asistiva.",
      ],
      playbook: [
        "Desconecta el ratón y recorre todo el flujo principal usando solo Tab, Enter y Esc.",
        "Verifica que los modales atrapen el foco correctamente y lo devuelvan al cerrarse.",
      ],
    },
    "autismo-feminino-bug-do-masking": {
      title: 'Autismo Femenino y el "Bug" del Masking: Por qué las interfaces sociales agotan a mujeres neurodivergentes',
      date: "8 mar 2026",
      readTime: "6 min",
      quote: "Interfaces ruidosas e impredecibles multiplican el costo invisible de la sobrecarga sensorial.",
      summary:
        "Cómo la previsibilidad, la reducción de estímulos excesivos y la comunicación clara hacen los productos digitales más humanos para personas neurodivergentes.",
      keyTakeaways: [
        "Animaciones constantes, pop-ups inesperados y textos ambiguos generan agotamiento sensorial.",
        "Respetar `prefers-reduced-motion` y ofrecer un modo foco beneficia a todos los usuarios.",
      ],
      playbook: [
        "Prueba la aplicación con 'Reducir movimiento' activado en el sistema operativo.",
        "Elimina textos ambiguos, ironías en mensajes de error y notificaciones intrusivas.",
      ],
    },
    "dark-patterns-bug-etico": {
      title: "Dark Patterns: Cuando el Diseño se Convierte en un Bug Ético (Y por qué QA debe intervenir)",
      date: "22 feb 2026",
      readTime: "6 min",
      quote: "Engañar al usuario para cumplir una meta trimestral destruye la confianza que sostiene el producto.",
      summary:
        "Botones de cancelar ocultos, confirmaciones culpabilizantes y suscripciones fáciles de iniciar pero imposibles de cancelar: por qué QA debe reportar dark patterns como bugs críticos.",
      keyTakeaways: [
        "Los dark patterns son defectos de integridad del producto, no 'trucos de conversión'.",
        "La simetría de esfuerzo (cancelar tan fácil como suscribirse) es un indicador ético clave.",
      ],
      playbook: [
        "Compara el número de clics para suscribirse vs. cancelar — señala asimetrías.",
        "Cuestiona casillas premarcadas y textos manipulativos ('confirmshaming').",
      ],
      relatedLabLabel: "Jugar '¿Amigo o Trampa?' (Kids)",
    },
    "novo-qa-era-da-ia": {
      title: "El Nuevo QA en la Era de la IA",
      date: "13 feb 2026",
      readTime: "5 min",
      quote: "La IA automatiza tareas repetitivas — lo que permanece y gana valor es el juicio crítico humano.",
      summary:
        "Cómo redefinir el rol de la ingeniería de calidad cuando sistemas no deterministas llegan a producción.",
      keyTakeaways: [
        "Probar IA implica consistencia, alucinaciones, sesgos y honestidad en las respuestas.",
        "El pensamiento crítico y la empatía se convierten en las habilidades más valiosas del equipo.",
      ],
      playbook: [
        "Crea conjuntos de prompts adversariales y casos límite para funciones de IA.",
        "Evalúa la transparencia cuando el modelo no sabe responder.",
      ],
    },
    "carga-cognitiva-bug-invisivel": {
      title: "Carga Cognitiva: El bug invisible que tus pruebas automatizadas no detectan",
      date: "8 feb 2026",
      readTime: "6 min",
      quote: "Las pruebas automatizadas verifican si el sistema responde; solo los humanos sienten si los agota.",
      summary:
        "Una introducción práctica a la Teoría de la Carga Cognitiva aplicada a la ingeniería de software y la calidad de producto.",
      keyTakeaways: [
        "Diferencia carga intrínseca (del problema) de carga extrínseca (causada por una UI confusa).",
        "Reducir la carga extrínseca es responsabilidad compartida entre Diseño, Dev y QA.",
      ],
      playbook: [
        "Mapea pantallas con más de 1 objetivo principal y propón divulgación progresiva.",
        "Revisa los mensajes de error: ¿ayudan a resolver o solo asustan?",
      ],
    },
    "arquiteto-da-confianca": {
      title: "De Cazador de Bugs a Arquitecto de la Confianza: El nuevo QA en la Era de la IA",
      date: "25 ene 2026",
      readTime: "6 min",
      quote: "No solo probamos si el código compila — protegemos la confianza entre personas y tecnología.",
      summary:
        "El manifiesto de apertura de 2026 sobre la madurez de la carrera de QA: pasar de un rol reactivo al final del proceso a liderar la calidad estratégica.",
      keyTakeaways: [
        "La confianza es el verdadero KPI de calidad de cualquier producto digital.",
        "El QA estratégico participa en concepción, ética, accesibilidad y observabilidad.",
      ],
      playbook: [
        "Participa en refinamientos señalando riesgos humanos, éticos y de borde.",
        "Traduce los hallazgos de QA en impacto de negocio y confianza del usuario.",
      ],
    },
  },
};

export function getPillars(locale: Locale): PillarInfo[] {
  if (locale === "pt") return PILLARS;
  const map = PILLAR_TRANSLATIONS[locale];
  return PILLARS.map((p) => ({
    ...p,
    ...map[p.id],
  }));
}

export function getPillarInfoForLocale(id: PillarId, locale: Locale): PillarInfo {
  const list = getPillars(locale);
  return list.find((p) => p.id === id) ?? list[0];
}

export function getEditions(locale: Locale): Edition[] {
  if (locale === "pt") return EDITIONS;
  const map = EDITION_TRANSLATIONS[locale];
  return EDITIONS.map((ed) => {
    const tr = map[ed.slug];
    if (!tr) return ed;
    return {
      ...ed,
      title: tr.title,
      date: tr.date,
      readTime: tr.readTime,
      quote: tr.quote,
      summary: tr.summary,
      keyTakeaways: tr.keyTakeaways,
      playbook: tr.playbook,
      relatedLab: ed.relatedLab
        ? {
            ...ed.relatedLab,
            label: tr.relatedLabLabel ?? ed.relatedLab.label,
          }
        : undefined,
    };
  });
}
