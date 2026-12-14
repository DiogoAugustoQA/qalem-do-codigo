# Handoff Técnico — QAlém do Código

**Projeto:** Site interativo oficial da newsletter **QAlém do Código** (Diogo Augusto) + **QAlém Kids Arcade**  
**Diretório:** `d:\Projetos\QAlemdoCodigo`  
**Stack:** Next.js 15 (App Router) • React 19 • TypeScript • Tailwind CSS v4 (OKLCH) • Lucide Icons • Web Audio API • PWA Manifest

---

## 1. Status Atual (O que está pronto e validado)

* **Build & Tipagem:** Validado com `npx tsc --noEmit` (zero erros) e `next build` funcional (todas as rotas pré-renderizadas estaticamente).
* **Servidor Local:** Next.js dev server rodando em `http://localhost:3000` (e acessível na rede local via IP da máquina para testar no celular).
* **Design System & Conforto Cognitivo (`src/context/CognitiveContext.tsx` + `src/app/globals.css`):**
  * 3 temas acessíveis em `OKLCH`: **Escuro (Brand Navy)**, **Claro Editorial** e **Alto Contraste (WCAG AAA)**.
  * Controle de escala de fonte (`A`, `A+`, `A++`), **Modo Foco** (reduz estímulos visuais), **Modo Raio-X QA** (revela anotações de acessibilidade e heurísticas) e botão **Tela cheia** na barra superior e nos jogos.
* **Acervo Editorial + Backup Completo das 11 Edições de 2026:**
  * Metadados, resumos, citações e checklists interativos em `src/data/editions.ts`.
  * Cópia fiel na íntegra de todos os 11 artigos do LinkedIn em `src/data/articleBackupsBatch1.ts`, `src/data/articleBackupsBatch2.ts` e `src/data/articleBackups.ts`.
  * Páginas individuais `/edicoes/[slug]` com barra de progresso de leitura, botão **Baixar Backup (.md)** e CTA convidando para comentar no LinkedIn.
* **3 Laboratórios Interativos de QA (`/labs`):**
  * **Calculadora NASA-TLX** (`NasaTlxLab.tsx`): 6 sliders, gráfico Radar SVG em tempo real, diagnóstico e exportação em Markdown.
  * **Desafio "A Beleza Engana"** (`BelezaEnganaLab.tsx`): 5 bugs sutis escondidos em uma UI SaaS.
  * **Simulador de Empatia Digital** (`EmpathySimulatorLab.tsx`): filtros de timeout cruel (20s), baixa visão, dificuldade motora e fadiga de decisão.
* **QAlém Kids — Jogos Mobile & Web (`/kids`):**
  * 4 jogos pontuados pensados para toque/swipe no celular e clique/teclado no PC (`KidsGames.tsx`):
    1. **Esmaga-Bug!** (Teste Exploratório — toque rápido + combos + pontuação flutuante)
    2. **Pista do Robô!** (Valores-Limite / Edge Cases — robô animado reagindo a cada comando)
    3. **Swipe do Escudo!** (Dark Patterns — cartas arrastáveis no dedo esquerda/direita + botões acessíveis)
    4. **Ajude a Vovó!** (Acessibilidade — celular animado transformado pelos 4 poderes)
  * **Motor de Som (`src/lib/soundEngine.ts`):** Web Audio API sintetizada (funciona offline e sem latência), com 4 melodias clássicas de domínio público, efeitos sonoros e botões independentes de **Música** e **Efeitos**.
  * **Mascote Lupa-Bot (`MascoteLupaBot.tsx`)**, **Confetes (`ConfettiBurst.tsx`)**, **Tela cheia** (compatível com Desktop, Android e iOS), **Placar Top 10 local** (`leaderboard.ts`) e **Modo 2 Jogadores (1v1 em turnos)**.
  * **PWA Manifest (`public/manifest.webmanifest`):** pronto para adicionar à tela inicial do celular.

---

## 2. Mapa de Rotas e Arquivos Principais

| Rota / Arquivo | Responsabilidade |
| :--- | :--- |
| `/` (`src/app/page.tsx`) | Home com Hero, Modo Raio-X QA, 4 Pilares, destaque Kids e Edições em destaque |
| `/edicoes` (`src/app/edicoes/page.tsx`) | Acervo com busca, filtro por pilar, checklists copiáveis em Markdown e links **Ler artigo** / **LinkedIn** |
| `/edicoes/[slug]` (`src/app/edicoes/[slug]/page.tsx`) | Página completa de cada artigo (backup fiel) + download `.md` + CTA para comentar no LinkedIn |
| `/labs` (`src/app/labs/page.tsx`) | Hub dos 3 laboratórios interativos de QA |
| `/kids` (`src/app/kids/page.tsx`) | Arcade QAlém Kids com 4 jogos, modo 1P/2P, tela cheia, áudio e placar Top 10 |
| `src/components/Navbar.tsx` | Navegação principal (ícone de casa no Início), Raio-X QA, Conforto e Tela cheia |
| `src/lib/soundEngine.ts` | Sintetizador Web Audio API (músicas de domínio público + efeitos + vibração mobile) |
| `src/data/editions.ts` | Catálogo das edições, pilares, URLs do LinkedIn e checklists |
| `src/data/articleBackups.ts` | Consolidação do texto completo dos artigos |

---

## 3. Comandos Úteis (Windows PowerShell)

> **Nota:** No Windows PowerShell, use `npm.cmd` e `npx.cmd` caso a política de execução bloqueie scripts `.ps1`.

```powershell
# Rodar em desenvolvimento (http://localhost:3000)
npm.cmd run dev

# Verificar tipos TypeScript
npx.cmd tsc --noEmit

# Gerar build de produção
npm.cmd run build

# Rodar build de produção localmente
npm.cmd run start
```

---

## 4. Como Adicionar uma Nova Edição da Newsletter

1. Em `src/data/editions.ts`, adicione um novo objeto no início do array `EDITIONS` com `slug`, `title`, `date`, `readTime`, `pillar`, `linkedinUrl`, `quote`, `summary`, `playbook` e `references`.
2. Em `src/data/articleBackupsBatch1.ts` (ou novo arquivo importado em `articleBackups.ts`), adicione a chave `[slug]` com o texto completo em Markdown.
3. O Next.js gera automaticamente a rota `/edicoes/[slug]` e inclui a edição na busca e nos filtros.

---

## 5. Próximos Passos Sugeridos (Fase 3 / Publicação)

1. **Publicação gratuita na Vercel:** conectar o repositório Git (GitHub) à Vercel — deploy automático a cada push, HTTPS nativo e suporte completo ao PWA no celular.
2. **Ícones PWA & Open Graph:** adicionar ícones PNG (`192x192` e `512x512`) no `manifest.webmanifest` e imagens OG dinâmicas (`@vercel/og`) para previews ricos ao compartilhar artigos no LinkedIn.
3. **Qualidade Contínua (Dogfooding):** adicionar suíte automatizada de **Playwright + `@axe-core/playwright`** para validar acessibilidade WCAG e fluxos críticos no CI.
4. **Ranking Online (Opcional):** conectar um banco leve (ex.: Supabase ou Vercel KV) se quiser placar online compartilhável entre alunos/turmas no QAlém Kids.
