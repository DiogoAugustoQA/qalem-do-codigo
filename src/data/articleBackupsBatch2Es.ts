export const ARTICLE_BACKUPS_BATCH_2_ES: Record<string, string> = {
  "quando-o-corpo-para-a-mente-voa": `¿Hoy te quejaste porque el ratón iba un poco lento o el trackpad se trabó? Para **Christopher Hills**, editor de video certificado por Apple con parálisis cerebral y tetraplejia, el concepto de "ratón" no existe. Edita videos profesionales en 4K controlando toda la interfaz con toques de cabeza sobre un botón (Switch Control).

Para **Becky Tyler**, una artista digital británica que pinta obras complejas usando únicamente el movimiento de los ojos (Eye Gaze), un "clic" es un acto de precisión ocular extrema.

Y para **Diego Mateus**, gamer brasileño tetrapléjico, ganar una partida online depende de soplar un tubo (Quadstick) en el momento exacto.

Estas personas no están "limitadas" por su discapacidad. La tecnología asistiva ya resolvió la parte del input. Lo que las limita, muchas veces, es **nuestro software**.

### El Verdadero Bloqueo: Diseño Hostil

Cuando un software no está pensado para discapacidad motora severa, crea barreras invisibles para quienes usan *Switch Control*, *Eye Tracking* o voz.

1. **El Botón Fugitivo (Eye Tracking):** Para que Becky pinte, necesita fijar la mirada en un punto durante algunos milisegundos (Dwell Time). Si el botón es demasiado pequeño (menor de 44px) o está pegado a otro, su mirada "vibra" y hace clic en el lugar equivocado. El software borra su obra de arte no por un error suyo, sino por un error de diseño nuestro.
2. **El Laberinto Sin Salida (Switch Control):** Christopher navega por barrido (el sistema resalta elemento por elemento de forma secuencial). Si se abre un modal (pop-up) y el foco del teclado no se mueve automáticamente a su interior, queda atrapado en el fondo de la pantalla, mirando el modal sin poder cerrarlo. Eso es una **Keyboard Trap** (trampa de teclado).
3. **El Comando Sordo (Voice Control):** Si Diego dice "Hacer clic en Jugar" y el botón en el código se llama btn_start_game_v2, el comando de voz falla. La etiqueta visible debe coincidir con el nombre accesible (WCAG 2.5.3).

### La Esperanza Viene de la Base

La buena noticia es que la próxima generación de desarrolladores entendió esto mucho antes que nosotros, los sénior.

Basta mirar proyectos como las **"Gafas Inteligentes con IA"** (desarrolladas por estudiantes de la **ETEC Lauro Gomes**, en el ABC Paulista, Brasil) o los drones controlados por voz presentados en la **FEBRACE 2025**. Estudiantes de 16 y 17 años no están solo "programando". Están creando interfaces multimodales (voz, gesto, mirada) de forma nativa.

No ven la accesibilidad como "backlog técnico". La ven como la única manera lógica de construir tecnología.

### El verdadero límite no es el cuerpo. Es el código.

Como QAs, tenemos el deber de probar más allá del "Camino Feliz" de un usuario con coordinación motora perfecta.

La próxima vez que valides una pantalla, pregúntate: *"Si no pudiera usar las manos ahora mismo, ¿podría cerrar este modal?"*

Si la respuesta es no, el fallo no es de quien usa el producto. Es de quien lo construyó. No seas el creador de la barrera.

### Referencias e Inspiraciones

Para ver en la práctica cómo funcionan estas tecnologías (y cómo probarlas), recomiendo mucho explorar:

1. **Christopher Hills (YouTube):** Su canal es una clase magistral sobre *Switch Control*. Mira el video *"Editing with Switch Control"* para entender la complejidad de la navegación por barrido.
2. **@eyegazegirl (Becky Tyler):** Artista, gamer y estudiante de Computación en la *University of Dundee*. Con parálisis cerebral, usa *Eye Gaze* para todo: desde pintar obras expuestas en museos hasta jugar *Minecraft* y *The Sims* en Twitch. Es la prueba viva de que, con la interfaz adecuada (y hardware como *Tobii Dynavox*), no hay límites.
3. **Diego Mateus:** Gamer brasileño de Criciúma (SC). Tras quedar tetrapléjico, se convirtió en streamer profesional de Tibia. Utiliza un ratón adaptado con el que controla el cursor con la barbilla y hace clic con la mejilla (además de usar el Quadstick). Enlace del reportaje: [Artículo de G1 sobre Diego Mateus](https://g1.globo.com/sc/santa-catarina/noticia/2021/12/15/gamer-tetraplegico-de-sc-supera-acidente-e-faz-sucesso-transmitindo-jogos-online.ghtml).
4. **Projeto Occhio (ETEC Lauro Gomes):** Estudiantes de São Bernardo do Campo crearon gafas con IA para describir el mundo a personas ciegas. Finalistas de *Solve for Tomorrow* y destacados en el *Web Summit Rio*. Prueba de que la nueva base técnica viene con fuerza. Ver más sobre el [Projeto Occhio](https://projeto-occhio.com.br/HTML/HOME.html).
5. **WCAG 2.2:** Criterios 2.5.5 (Tamaño del objetivo) y 2.5.3 (Etiqueta en el nombre).`,

  "autismo-feminino-bug-do-masking": `Hoy es el Día Internacional de la Mujer. Por lo general, usamos esta fecha para hablar de liderazgo, equidad salarial y representatividad. Pero hoy quiero invitar a la comunidad de QA y Producto a mirar a un grupo específico — y muchas veces invisible — dentro del espectro: **las mujeres autistas.**

Durante décadas se creyó que el autismo era una condición "masculina". En 2026 sabemos que eso era un sesgo de diagnóstico. Las mujeres autistas siempre han estado aquí, pero muchas de ellas desarrollaron una habilidad de supervivencia llamada **Masking** (o Camuflaje Social).

Y es aquí donde el diseño de software les falla.

### ¿Qué es el Masking Digital?

El *Masking* es el esfuerzo cognitivo consciente para suprimir rasgos autistas e imitar comportamientos neurotípicos. Para una mujer autista, una conversación casual no es automática; es un guion ejecutado manualmente.

Eso consume una cantidad descomunal de energía mental ("Batería Social").

Cuando llevamos esto al software, descubrimos que **las aplicaciones "Social-First" son hostiles por diseño** para este perfil. Una app que fuerza interacciones, muestra el estado "En línea" sin necesidad o gamifica la socialización obliga a la usuaria a mantener la "máscara" puesta incluso en el mundo digital. ¿El resultado? Agotamiento y abandono del producto.

### La Diferencia del Fenotipo Femenino en la UX

Estudios recientes muestran que, mientras el autismo masculino tiende a buscar la sistematización, el autismo femenino (debido al entrenamiento social forzado) presenta una **hipervigilancia sobre la percepción ajena**.

Esto genera barreras de uso específicas:

1. **Ansiedad de Desempeño:** "Si tardo en responder, ¿la app mostrará que ya lo vi?"
2. **Miedo a la Exposición Accidental:** "Si hago clic en este botón, ¿lo compartirá en mi feed sin avisar?"

### ¿Cómo Probar para el Fenotipo Femenino?

Si queremos software inclusivo, debemos probar la **Seguridad Psicológica** de la interfaz. Aquí tienes 3 pruebas esenciales:

**1. La Prueba de "Claridad de Consecuencia"**

Para una mujer autista en *masking*, cometer una torpeza social es un miedo constante.

- **El Defecto:** Botones ambiguos. Íconos que no indican si la acción es PÚBLICA o PRIVADA.
- **La Prueba:** Antes de cualquier clic que genere una interacción social, ¿el sistema avisa explícitamente cuál será el resultado? (Ej.: *"Esto se publicará solo para tus amigos"* frente a un ícono genérico de compartir).

**2. La Prueba del "Modo Fantasma" (Ghost Mode)**

¿El software permite descansar de la máscara?

- **El Defecto:** Apps que muestran "Escribiendo...", "Última vez" o "En línea" sin opción para desactivarlo.
- **La Prueba:** Valida si existe configuración de privacidad granular. La usuaria debe tener derecho a consumir contenido sin sentirse observada. La invisibilidad es un recurso de accesibilidad.

**3. Validación de Interrupción Sensorial**

Muchas mujeres autistas tienen comorbilidades sensoriales (fotosensibilidad, audición agudizada).

- **El Defecto:** Videos que se reproducen solos (autoplay) con sonido activado o notificaciones que parpadean.
- **La Prueba:** ¿La app respeta rigurosamente la configuración de "No Molestar" del sistema operativo? ¿El Modo Oscuro es real (contraste adecuado) o solo un gris oscuro?

### Cuidar la experiencia

La accesibilidad en el Día de la Mujer consiste en reconocer que la experiencia femenina no es única. Para la mujer autista, un software de calidad es aquel que le permite interactuar con el mundo, pero que también le brinda la seguridad de — por fin — quitarse la máscara y descansar.

¿Construimos productos más amables?`,

  "dark-patterns-bug-etico": `¿Alguna vez intentaste cancelar una suscripción y el botón parecía haber desaparecido? ¿O fuiste a comprar un pasaje aéreo y apareció un cronómetro falso diciendo "LA OFERTA TERMINA EN 5 MINUTOS"?

Eso no es mal diseño. Eso es un **Dark Pattern** (patrón oscuro). Son interfaces cuidadosamente diseñadas para engañar al cerebro humano, explotando nuestros sesgos cognitivos para forzarnos a realizar acciones que no queremos.

**¿Por qué es un problema de QA?** Históricamente, QA valida si la funcionalidad cumple con el requisito. Pero ¿qué pasa cuando el propio requisito es malicioso? Si la especificación dice: *"El botón de cancelar debe ser gris claro sobre fondo blanco (casi invisible)"*, técnicamente el código está bien. Éticamente, el producto está roto.

**Los 3 Tipos de Bugs Éticos que debemos cazar:**

1. **El "Roach Motel" (Trampa de Cucarachas):** Ese flujo donde entrar es facilísimo (ej.: suscribirse a Premium), pero salir es imposible (ej.: hay que llamar a un número 0800). *Prueba de QA:* Cronometra el tiempo de "Onboarding" frente a "Offboarding". Si salir toma 10 veces más tiempo que entrar, abre un ticket.
2. **Confirmshaming (Vergüenza de Confirmación):** El pop-up que dice: *"No, no quiero ahorrar dinero, prefiero ser pobre"* en lugar de simplemente *"No, gracias"*. *Prueba de QA:* Esto viola la heurística de "Respeto al Usuario". Repórtalo como defecto de UX Writing.
3. **Urgencia Falsa:** Mensajes de *"¡Solo quedan 2 unidades!"* generados aleatoriamente por un script, sin conexión con el inventario real. *Prueba de QA:* Valida si el mensaje refleja la base de datos. Si es un número "hardcodeado" para generar apuro, es un bug de integridad.

### El QA atento al bug ético

En 2026, con la regulación digital endureciéndose, los Dark Patterns dejaron de ser "estrategia de growth" para convertirse en "riesgo legal". QA es el guardián de la calidad. Y la calidad sin ética no existe. Tu papel también es levantar la mano y decir: *"Esto no es un bug de código, es un bug de carácter."*`,

  "novo-qa-era-da-ia": `Por qué tu tolerancia a los fallos humanos no aplica a los algoritmos (y cómo probarlo).

En mi último artículo hablé sobre la **Aversión al Algoritmo**, el fenómeno psicológico que nos hace perdonar el error de un colega humano, pero "cancelar" a una IA tras un único fallo. Hoy quiero llevar esa discusión a nuestra operación diaria: **¿cómo cambia esto mi trabajo y el tuyo como QA?**

Si el usuario no tolera errores de la máquina, nuestro rol deja de ser meramente técnico (encontrar bugs) y pasa a ser estratégico (garantizar confianza). Ya no validamos solo si el software funciona, sino si es **digno de crédito**.

### La Muerte del "Pasó/Falló"

Tradicionalmente, nuestro trabajo es determinista.

- **Input:** Inicio de sesión con contraseña correcta.
- **Output Esperado:** Acceso permitido.
- **Resultado:** Pasó ✅.

Con las IA Generativas y los modelos probabilísticos, esa lógica se rompe. El mismo prompt puede generar respuestas distintas en momentos distintos. ¿Cómo abres un bug porque "el tono de la respuesta fue algo grosero"?

Aquí llega el primer cambio de mentalidad: pasamos de la verificación binaria a la **evaluación de riesgos y comportamientos**. El nuevo QA no persigue solo el error de código, sino el fallo de carácter del modelo.

### El QA como Arquitecto de la Confianza

Estudios de *The Decision Lab* y de *Harvard Business Review* muestran que la confianza en los algoritmos es frágil. Un error grotesco de una IA (como una alucinación en un dato financiero) puede destruir la reputación de todo un producto, algo que un error humano rara vez provocaría con la misma intensidad.

Por lo tanto, el QA moderno necesita actuar en tres nuevos frentes de batalla para sostener esa confianza:

### 1. Pruebas de Sesgo y Equidad (Fairness Testing)

No basta con que el sistema funcione; tiene que ser justo. Si tu aplicación favorece a un grupo demográfico en detrimento de otro, eso no es solo un "bug": es un riesgo reputacional y legal.

- **En la práctica:** Crear datasets de prueba que representen diversidad real (género, etnia, dialectos) y validar que el rendimiento del modelo se mantenga estable para todos ellos.
- **Referencia Técnica:** La norma **ISO/IEC 25059** (Calidad para Sistemas de IA) ya incluye la "ausencia de sesgo" como subcaracterística de calidad.

### 2. Pruebas de Robustez

El usuario intentará engañar a tu sistema. Inyectará prompts maliciosos e intentará hacer que el chatbot diga lo que no debe.

- **En la práctica:** "Red Teaming". Intenta ser el villano. Usa técnicas de *prompt injection* para comprobar si la IA mantiene las directrices de seguridad. Si falla, la confianza del usuario (y de la empresa) cae a cero.

### 3. Observabilidad y Drift (Deriva)

A diferencia del software tradicional, el modelo de IA "envejece". El mundo cambia, los datos cambian, y la IA puede empezar a alucinar o perder precisión (el llamado *Concept Drift*).

- **En la práctica:** El trabajo de QA no termina en el deploy. Debemos monitorear métricas en producción. QA debe definir las alertas: "Si la confianza de la respuesta cae por debajo del 80%, quiero recibir un aviso".

### La Evolución Necesaria

El miedo a que la IA reemplace al QA carece de fundamento si miramos la complejidad del problema. La IA puede incluso generar código de prueba, pero no tiene el juicio crítico para entender la **Aversión al Algoritmo**. No sabe que un error concreto puede costar la confianza del cliente.

Tú, humano, sí lo sabes.

Dejamos de ser solo los "molestos" que frenan el deploy para convertirnos en los **Arquitectos de la Confianza**. Somos quienes decimos: "Este modelo es técnicamente correcto, pero éticamente dudoso. No sale a producción."

Y créeme: en este nuevo mundo, esa es la validación más valiosa que existe.

### Referencias y Lectura Complementaria

1. **Dietvorst, B. J., et al. (2015).** *"Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err"*. (El estudio base sobre por qué perdonamos a los humanos y no a las IA).
2. **ISO/IEC 25059:** *Software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Quality model for AI systems*. (La norma técnica que todo QA sénior debería conocer).
3. **ISTQB CT-AI Syllabus:** El programa oficial de pruebas de IA que define categorías como "sesgo", "autonomía" y "evolución" como criterios de prueba.
4. **Harvard Business Review:** *"The Psychology of Trust in AI"*.`,

  "carga-cognitiva-bug-invisivel": `¿Alguna vez probaste una pantalla donde todo funcionaba técnicamente — botones clicables, datos guardándose — pero, aun así, usar el sistema resultaba... agotador?

Existe un defecto grave que no aparece en los logs de error: la **Sobrecarga Cognitiva**.

**¿Qué es esto?** En psicología tenemos la **Ley de Miller**, que sugiere que nuestro cerebro solo logra procesar alrededor de 7 elementos de información a la vez. Cuando una interfaz arroja 20 opciones, pop-ups y textos en la cara del usuario, su "memoria RAM" se satura.

¿El resultado? Ansiedad tecnológica y abandono. El usuario no desiste porque el software se haya roto, sino porque su cerebro "se colgó".

### El Nuevo Rol del QA

Somos excelentes reportando Errores 500. Pero ¿estamos reportando la Complejidad Innecesaria?

Para 2026, la tendencia de UX es la "Simplicidad Radical". Como QAs, debemos empezar a abrir tickets cuando la interfaz exige un esfuerzo mental excesivo.

### 3 Pruebas Rápidas de Carga Cognitiva

1. **La Regla de los 7:** Cuenta cuántos elementos principales (botones, menús, banners) compiten por la atención en la pantalla. ¿Pasó de 7? Es un "Code Smell" de diseño.
2. **La Prueba del "Squint" (Ojos Entrecerrados):** Si miras la pantalla con los ojos casi cerrados, ¿la acción principal sigue siendo obvia? Si todo se vuelve una mancha gris sin destaque, el usuario se va a perder.
3. **Formularios Vampiro:** ¿El formulario pide datos que el sistema no necesita *ahora*? Cada campo extra aumenta la probabilidad de abandono (Churn).

### Usa tu intuición a tu favor

Un software sin bugs, pero difícil de entender, es un software defectuoso. ¿Hacemos un trato? La próxima vez que te sientas confundido probando una pantalla, no ignores esa sensación. Eso es un bug. ¡Repórtalo!`,

  "arquiteto-da-confianca": `En el último post de **QAlém do Código**, hablé sobre la "Aversión al Algoritmo": el hecho de que los usuarios pierden la confianza en la IA mucho más rápido que en los humanos.

Si el usuario no perdona errores de la máquina, ¿quién defiende el producto? Aquí es donde cambia el juego para nosotros, los QAs.

El rol del QA en la era de la IA deja de ser solo técnico ("¿funciona el código?") para ser estratégico ("¿convence el sistema?"). El QA se convierte en el **Arquitecto de la Confianza**.

No basta con encontrar NullPointerExceptions. Necesitamos probar la psicología de la interacción. ¿Cómo?

**1. Pruebas de Consistencia:** ¿La IA sufre "cambios de humor"? Si pregunto lo mismo tres veces de formas ligeramente distintas, ¿la respuesta se mantiene coherente? Si la IA se contradice, la confianza del usuario se rompe.

**2. Pruebas de Transparencia e Incertidumbre:** ¿El sistema admite cuando no sabe? Paradójicamente, una IA que dice *"No estoy segura de esa información"* genera MÁS confianza que una que inventa una respuesta (alucinación). QA debe validar que los "guardrails" (protecciones) de honestidad estén funcionando.

**3. Validación de Sesgos:** ¿El algoritmo está reproduciendo prejuicios o favoreciendo a un grupo? Esto no es solo un problema social, es un defecto de calidad que destruye la reputación de la marca.

### ¡La Revolución del QA Comenzó!

Estamos entrando en una era donde "Calidad" significa "Confiabilidad". El código puede estar perfecto, pero si la IA alucina en la primera interacción, se acabó el juego.

¿Y tú, QA? ¿Ya empezaste a adaptar tus escenarios de prueba al mundo de la IA o sigues enfocado únicamente en lo funcional tradicional? ¡Hablemos en los comentarios!`,
};
