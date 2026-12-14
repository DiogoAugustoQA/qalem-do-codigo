export const ARTICLE_BACKUPS_BATCH_2: Record<string, string> = {
  "quando-o-corpo-para-a-mente-voa": `Você já reclamou hoje porque o mouse estava um pouco lento ou o trackpad travou? Para **Christopher Hills**, um editor de vídeo certificado pela Apple com paralisia cerebral e tetraplegia, o conceito de "mouse" não existe. Ele edita vídeos profissionais em 4K controlando toda a interface com toques de cabeça em um botão (Switch Control).

Para **Becky Tyler**, uma artista digital britânica que pinta quadros complexos usando apenas o movimento dos olhos (Eye Gaze), um "clique" é um ato de precisão ocular extrema.

E para **Diego Mateus**, gamer brasileiro tetraplégico, vencer uma partida online depende de soprar um tubo (Quadstick) no tempo exato.

Essas pessoas não são "limitadas" pela deficiência. A tecnologia assistiva já resolveu a parte do input. O que as limita, muitas vezes, é o **nosso software**.

### O Verdadeiro Bloqueio: Design Hostil

Quando um software não é pensado para acessibilidade motora severa, ele cria barreiras invisíveis para quem usa *Switch Control*, *Eye Tracking* ou voz.

1. **O Botão Fugitivo (Eye Tracking):** Para a Becky pintar, ela precisa fixar o olhar em um ponto por alguns milissegundos (Dwell Time). Se o botão for muito pequeno (menor que 44px) ou estiver colado em outro, o olhar dela "vibra" e clica no lugar errado. O software deleta a obra de arte dela não por erro dela, mas por erro de design nosso.
2. **O Labirinto Sem Saída (Switch Control):** O Christopher navega por varredura (o sistema destaca item por item sequencialmente). Se um modal (pop-up) abrir e o foco do teclado não for movido para dentro dele automaticamente, ele fica preso no fundo da tela, assistindo ao modal sem poder fechá-lo. Isso é um **Keyboard Trap**.
3. **O Comando Surdo (Voice Control):** Se o Diego disser "Clicar em Jogar" e o botão no código se chamar btn_start_game_v2, o comando de voz falha. O rótulo visual precisa bater com o nome acessível (WCAG 2.5.3).

### A Esperança Vem da Base

A boa notícia é que a próxima geração de desenvolvedores já entendeu isso muito antes de nós, seniores.

Basta olhar para projetos como o **"Óculos Inteligente com IA"** (desenvolvido por alunos da **ETEC Lauro Gomes**, aqui no ABC Paulista) ou os drones controlados por voz apresentados na **FEBRACE 2025**. Estudantes de 16, 17 anos não estão apenas "codando". Eles estão criando interfaces multimodais (voz, gesto, olhar) nativamente.

Eles não veem acessibilidade como "backlog técnico". Eles veem como o único jeito lógico de construir tecnologia.

### O verdadeiro limite não é o corpo. É o código.

Como QAs, temos o dever de testar para além do "Caminho Feliz" de um usuário com coordenação motora perfeita.

Da próxima vez que for validar uma tela, pergunte-se: *"Se eu não pudesse usar as mãos agora, eu conseguiria fechar esse modal?"*

Se a resposta for não, a falha não é de quem usa. É de quem construiu. Não seja o criador da barreira.

### Referências e Inspirações

Para ver na prática como essas tecnologias funcionam (e como testá-las), recomendo fortemente explorar:

1. **Christopher Hills (YouTube):** O canal dele é uma masterclass sobre *Switch Control*. Veja o vídeo *"Editing with Switch Control"* para entender a complexidade da navegação por varredura.
2. **@eyegazegirl (Becky Tyler):** Artista, gamer e estudante de Computação na *University of Dundee*. Com paralisia cerebral, ela usa *Eye Gaze* para tudo: de pintar obras expostas em museus a jogar *Minecraft* e *The Sims* na Twitch. É a prova viva de que, com a interface certa (e hardware como *Tobii Dynavox*), não há limites.
3. **Diego Mateus:** Gamer brasileiro de Criciúma (SC). Após ficar tetraplégico, ele se tornou streamer profissional de Tibia. Ele usa um mouse adaptado onde controla o cursor com o queixo e clica com a bochecha (além de usar o Quadstick). Link da reportagem: [Matéria do G1 sobre Diego Mateus](https://g1.globo.com/sc/santa-catarina/noticia/2021/12/15/gamer-tetraplegico-de-sc-supera-acidente-e-faz-sucesso-transmitindo-jogos-online.ghtml).
4. **Projeto Occhio (ETEC Lauro Gomes):** Estudantes de São Bernardo do Campo criaram óculos com IA para descrever o mundo a cegos. Finalistas do *Solve for Tomorrow* e destaque no *Web Summit Rio*. Prova de que a base técnica vem forte. Ver Matéria sobre o [Projeto Occhio](https://projeto-occhio.com.br/HTML/HOME.html).
5. **WCAG 2.2:** Critérios 2.5.5 (Tamanho do Alvo) e 2.5.3 (Rótulo no Nome).`,

  "autismo-feminino-bug-do-masking": `Hoje é Dia Internacional da Mulher. Geralmente, usamos essa data para falar sobre liderança, equidade salarial e representatividade. Mas hoje, quero convidar a comunidade de QA e Produto para olhar para um grupo específico — e muitas vezes invisível — dentro do espectro: **as mulheres autistas.**

Durante décadas, acreditou-se que o autismo era uma condição "masculina". Em 2026, sabemos que isso era um viés de diagnóstico. As mulheres autistas sempre estiveram aqui, mas muitas delas desenvolveram uma habilidade de sobrevivência chamada **Masking** (ou Camuflagem Social).

E é aqui que o design de software falha com elas.

### O Que é o Masking Digital?

O *Masking* é o esforço cognitivo consciente para suprimir traços autistas e imitar comportamentos neurotípicos. Para uma mulher autista, uma conversa casual não é automática; é um script executado manualmente.

Isso consome uma quantidade absurda de energia mental ("Bateria Social").

Quando trazemos isso para o software, descobrimos que **aplicativos "Social-First" são hostis por design** para esse perfil. Um app que força interações, exibe status "Online" indevidamente ou gamifica a socialização obriga a usuária a manter a "máscara" ativa até mesmo no mundo digital. O resultado? Exaustão e abandono do produto.

### A Diferença do Fenótipo Feminino na UX

Estudos recentes mostram que, enquanto o autismo masculino tende a buscar sistematização, o autismo feminino (devido ao treino social forçado) apresenta uma **hipervigilância sobre a percepção alheia**.

Isso gera barreiras de uso específicas:

1. **Ansiedade de Desempenho:** "Se eu demorar para responder, o app vai mostrar que visualizei?"
2. **Medo da Exposição Acidental:** "Se eu clicar neste botão, ele vai compartilhar no meu feed sem avisar?"

### Como Testar para o Fenótipo Feminino?

Se queremos softwares inclusivos, precisamos testar a **Segurança Psicológica** da interface. Aqui estão 3 testes essenciais:

**1. O Teste de "Clareza de Consequência"**

Para uma mulher autista em *masking*, cometer uma gafe social é um medo constante.

- **O Defeito:** Botões ambíguos. Ícones que não dizem se a ação é PÚBLICA ou PRIVADA.
- **O Teste:** Antes de qualquer clique que gere interação social, o sistema avisa explicitamente o resultado? (Ex: *"Isso será postado apenas para seus amigos"* vs ícone genérico de compartilhar).

**2. O Teste do "Modo Fantasma" (Ghost Mode)**

O software permite o descanso da máscara?

- **O Defeito:** Apps que mostram "Digitando...", "Visto por último" ou "Online" sem opção de desativar.
- **O Teste:** Valide se existe configuração de privacidade granular. A usuária deve ter o direito de consumir o conteúdo sem ser observada. A invisibilidade é um recurso de acessibilidade.

**3. Validação de Interrupção Sensorial**

Muitas mulheres autistas têm comorbidades sensoriais (fotossensibilidade, audição aguçada).

- **O Defeito:** Vídeos que tocam sozinhos (autoplay) com som ligado ou notificações que piscam.
- **O Teste:** O app respeita a configuração de "Não Perturbe" do sistema operacional rigorosamente? O Dark Mode é real (contraste adequado) ou apenas cinza escuro?

### Cuidar da experiência

Acessibilidade no Dia da Mulher é reconhecer que a experiência feminina não é única. Para a mulher autista, um software de qualidade é aquele que permite que ela interaja com o mundo, mas que também lhe dê a segurança de — finalmente — tirar a máscara e descansar.

Vamos construir produtos mais gentis?`,

  "dark-patterns-bug-etico": `Você já tentou cancelar uma assinatura e o botão parecia ter desaparecido? Ou foi comprar uma passagem aérea e apareceu um cronômetro falso dizendo "OFERTA ACABA EM 5 MINUTOS"?

Isso não é design ruim. Isso é **Dark Pattern**. São interfaces cuidadosamente desenhadas para enganar o cérebro humano, explorando nossos vieses cognitivos para forçar ações que não queremos.

**Por que isso é problema do QA?** Historicamente, o QA valida se a funcionalidade está "de acordo com o requisito". Mas e quando o próprio requisito é malicioso? Se a especificação diz: *"O botão de cancelar deve ser cinza claro sobre fundo branco (quase invisível)"*, tecnicamente o código está certo. Eticamente, o produto está quebrado.

**Os 3 Tipos de Bugs Éticos que devemos caçar:**

1. **O "Roach Motel" (Armadilha de Barata):** Aquele fluxo onde entrar é muito fácil (ex: Assinar Premium), mas sair é impossível (ex: precisa ligar para um 0800). *Teste de QA:* Cronometre o tempo de "Onboarding" vs. "Offboarding". Se sair demora 10x mais que entrar, abra um ticket.
2. **Confirmshaming (Vergonha da Confirmação):** O pop-up que diz: *"Não, eu não quero economizar dinheiro, prefiro ser pobre"* em vez de apenas *"Não, obrigado"*. *Teste de QA:* Isso fere a heurística de "Respeito ao Usuário". Reporte como defeito de UX Writing.
3. **Urgência Falsa:** Mensagens de *"Só restam 2 itens!"* geradas aleatoriamente por script, sem conexão com o estoque real. *Teste de QA:* Valide se a mensagem reflete o banco de dados. Se for um número "hardcoded" para gerar pressa, é um bug de integridade.

### O QA de olho no bug ético

Em 2026, com a regulamentação digital apertando, Dark Patterns deixaram de ser "estratégia de growth" para virar "risco jurídico". O QA é o guardião da qualidade. E qualidade sem ética não existe. Seu papel também é levantar a mão e dizer: *"Isso aqui não é um bug de código, é um bug de caráter."*`,

  "novo-qa-era-da-ia": `Porque a sua tolerância a falhas humanas não se aplica aos algoritmos (e como testar isso).

Em meu último artigo, discuti a **Aversão ao Algoritmo**, que é o fenômeno psicológico que nos faz perdoar o erro de um colega humano, mas "cancelar" uma IA após uma única falha. Hoje, quero trazer essa discussão para o nosso chão de fábrica: **como isso muda o meu e o seu trabalho como QA?**

Se o usuário não tolera erros da máquina, o nosso papel deixa de ser apenas técnico (achar bugs) e passa a ser estratégico (garantir confiança). Não estamos mais apenas validando se o software funciona, mas estamos validando se ele é **digno de crédito**.

### A Morte do "Passou/Falhou"

Tradicionalmente, nosso trabalho é determinístico.

- **Input:** Login com senha correta.
- **Output Esperado:** Acesso permitido.
- **Resultado:** Passou ✅.

Com IAs Generativas e modelos probabilísticos, essa lógica quebra. O mesmo prompt pode gerar respostas diferentes em momentos diferentes. Como você abre um bug para "o tom da resposta foi meio rude"?

Aqui entra a primeira mudança de chave: saímos da verificação binária para a **avaliação de riscos e comportamentos**. O novo QA não caça apenas o erro de código, mas a falha de caráter do modelo.

### O QA como Arquiteto da Confiança

Estudos do *The Decision Lab* e da *Harvard Business Review* mostram que a confiança em algoritmos é frágil. Um erro grotesco de uma IA (como uma alucinação em um dado financeiro) pode destruir a reputação de um produto inteiro, algo que um erro humano raramente faria com a mesma intensidade.

Portanto, o QA moderno precisa atuar em três novas frentes de batalha para segurar essa confiança:

### 1. Testes de Viés e Justiça (Fairness Testing)

Não basta o sistema funcionar; ele precisa ser justo. Se sua aplicação favorece um grupo demográfico em detrimento de outro, isso não é apenas um "bug", é um risco de imagem e legal.

- **Na prática:** Criar datasets de teste que representem diversidade real (gênero, etnia, dialetos) e validar se a performance do modelo se mantém estável para todos eles.
- **Referência Técnica:** A norma **ISO/IEC 25059** (Qualidade para Sistemas de IA) já inclui "ausência de viés" como sub-característica de qualidade.

### 2. Testes de Robustez

O usuário vai tentar enganar o seu sistema. Vai injetar prompts maliciosos, tentar fazer o chatbot falar o que não deve.

- **Na prática:** "Red Teaming". Tente ser o vilão. Use técnicas de *prompt injection* para ver se a IA mantém as diretrizes de segurança. Se ela falhar, a confiança do usuário (e da empresa) cai a zero.

### 3. Observabilidade e Drift (Deriva)

Diferente do software tradicional, o modelo de IA "envelhece". O mundo muda, os dados mudam, e a IA pode começar a alucinar ou perder precisão (o chamado *Concept Drift*).

- **Na prática:** O trabalho do QA não acaba no deploy. Precisamos monitorar métricas de produção. O QA deve definir os alertas: "Se a confiança da resposta cair abaixo de 80%, quero ser avisado".

### A Evolução Necessária

O medo da IA substituir o QA é infundado se olharmos para a complexidade do problema. A IA pode até gerar código de teste, mas ela não tem o julgamento crítico para entender a **Aversão ao Algoritmo**. Ela não sabe que um erro específico pode custar a confiança do cliente.

Você, humano, sabe.

Deixamos de ser apenas os "chatos" que barram o deploy para sermos os **Arquitetos da Confiança**. Somos nós que dizemos: "Este modelo está tecnicamente correto, mas eticamente duvidoso. Não vai para o ar."

E acredite: nesse novo mundo, essa é a validação mais valiosa que existe.

### Referências e Leitura Complementar

1. **Dietvorst, B. J., et al. (2015).** *"Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err"*. (O estudo base sobre por que perdoamos humanos e não IAs).
2. **ISO/IEC 25059:** *Software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Quality model for AI systems*. (A norma técnica que todo QA sênior deveria conhecer).
3. **ISTQB CT-AI Syllabus:** O currículo oficial de testes de IA que define categorias como "viés", "autonomia" e "evolução" como critérios de teste.
4. **Harvard Business Review:** *"The Psychology of Trust in AI"*.`,

  "carga-cognitiva-bug-invisivel": `Você já testou uma tela onde tudo funcionava tecnicamente — botões clicáveis, dados salvando — mas, ainda assim, usar o sistema parecia... cansativo?

Existe um defeito grave que não aparece nos logs de erro: a **Sobrecarga Cognitiva**.

**O que é isso?** Na psicologia, temos a **Lei de Miller**, que sugere que nosso cérebro só consegue processar cerca de 7 itens de informação por vez. Quando uma interface joga 20 opções, pop-ups e textos na cara do usuário, a "memória RAM" dele lota.

O resultado? Ansiedade tecnológica e abandono. O usuário não desiste porque o software quebrou, mas porque o cérebro dele "travou".

### O Novo Papel do QA

Nós somos ótimos em reportar Erro 500. Mas será que estamos reportando Complexidade Desnecessária?

Para 2026, a tendência de UX é a "Simplicidade Radical". Como QAs, precisamos começar a abrir tickets quando a interface exige esforço mental excessivo.

### 3 Testes Rápidos de Carga Cognitiva

1. **A Regra dos 7:** Conte quantos elementos principais (botões, menus, banners) competem por atenção na tela. Passou de 7? É um "Code Smell" de design.
2. **O Teste do "Squint" (Olhos Semicerrados):** Se você olhar para a tela com os olhos quase fechados, a ação principal ainda é óbvia? Se tudo virar um borrão cinza sem destaque, o usuário vai se perder.
3. **Formulários Vampiros:** O formulário pede dados que o sistema não precisa *agora*? Cada campo extra aumenta a chance de desistência (Churn).

### Use sua intuição ao seu favor

Um software sem bugs, mas difícil de entender, é um software com defeito. Vamos combinar uma coisa? Da próxima vez que você se sentir confuso testando uma tela, não ignore esse sentimento. Isso é um bug. Reporte!`,

  "arquiteto-da-confianca": `No último post do **QAlém do Código**, falei sobre a "Aversão ao Algoritmo": o fato de que usuários perdem a confiança na IA muito mais rápido do que em humanos.

Se o usuário não perdoa erros da máquina, quem defende o produto? É aqui que o jogo muda para nós, QA's.

O papel do QA na era da IA deixa de ser apenas técnico ("o código funciona?") para ser estratégico ("o sistema convence?"). O QA se torna o **Arquiteto da Confiança**.

Não basta achar NullPointerExceptions. Precisamos testar a psicologia da interação. Como?

**1. Testes de Consistência:** A IA sofre de "mudança de humor"? Se eu pergunto a mesma coisa três vezes de formas levemente diferentes, a resposta se mantém coerente? Se a IA se contradiz, a confiança do usuário quebra.

**2. Testes de Transparência e Incerteza:** O sistema admite quando não sabe? Paradoxalmente, uma IA que diz *"Não tenho certeza sobre essa informação"* gera MAIS confiança do que uma que inventa uma resposta (alucinação). O QA precisa validar se os "guardrails" (proteções) de honestidade estão funcionando.

**3. Validação de Vieses:** O algoritmo está reproduzindo preconceitos ou favorecendo um grupo? Isso não é apenas um problema social, é um defeito de qualidade que destrói a reputação da marca.

### A Revolução do QA Começou!

Estamos entrando em uma era onde "Qualidade" significa "Confiabilidade". O código pode estar perfeito, mas se a IA alucinar na primeira interação, o jogo acabou.

E você, QA? Já começou a adaptar seus cenários de teste para o mundo da IA ou ainda está focado apenas no funcional tradicional? Vamos conversar nos comentários!`,
};
