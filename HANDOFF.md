# Handoff Técnico — QAlém do Código

**Projeto:** Site interativo oficial da newsletter **QAlém do Código** (Diogo Augusto) + **QAlém Kids Arcade**  
**Diretório:** `d:\Projetos\QAlemdoCodigo`  
**Stack:** Next.js 15 (App Router) • React 19 • TypeScript • Tailwind CSS v4 (OKLCH) • Lucide Icons • Web Audio API • PWA Manifest

---

## 1. Status Atual (O que está pronto e validado)

* **Build & Tipagem:** Validado com `npm.cmd run build` (51/51 páginas estáticas pré-renderizadas via SSG + Middleware) e `npx.cmd tsc --noEmit` (zero erros).
* **Multilíngue Completo (PT-BR · EN · ES):**
  * Rotas por idioma com URLs limpas via `src/middleware.ts` e `src/app/[locale]/...`:
    * Português (padrão): `/`, `/edicoes`, `/labs`, `/kids`, `/sobre`
    * Inglês: `/en`, `/en/edicoes`, `/en/labs`, `/en/kids`, `/en/sobre`
    * Espanhol: `/es`, `/es/edicoes`, `/es/labs`, `/es/kids`, `/es/sobre`
  * Seletor `PT | EN | ES` na barra superior (`Navbar.tsx`) e menu mobile, `<html lang>` dinâmico, `hreflang`, metadados SEO e Open Graph dinâmicos (`[locale]/opengraph-image.tsx`) nos 3 idiomas.
  * Todos os **11 artigos completos**, **3 Laboratórios de QA**, **QAlém Kids (4 jogos)**, **Sobre**, **Mapa de Leitores** e **Novidades** traduzidos e adaptados em PT, EN e ES.
* **Mapa da Comunidade — De Onde Vêm os Leitores (`src/components/AudienceMap.tsx` + `src/data/audience.ts`):**
  * Visualização SVG interativa e acessível (respeitando os 3 temas OKLCH + Alto Contraste + Modo Foco) mostrando distribuição por país, principais regiões/cidades e perfis profissionais da audiência no LinkedIn.
* **Seção Novidades & Últimas Atualizações (`src/components/LatestUpdates.tsx` + `src/data/updates.ts`):**
  * Changelog editorial na Home (`/#novidades`) nos 3 idiomas, com badges por categoria e links diretos.
* **Rodapé limpo (`src/components/Footer.tsx`):**
  * Removida a menção técnica sobre a stack de construção do site no rodapé.
* **Design System & Conforto Cognitivo (`src/context/CognitiveContext.tsx` + `src/app/globals.css`):**
  * 3 temas acessíveis em `OKLCH`: **Escuro (Brand Navy)**, **Claro Editorial** e **Alto Contraste (WCAG AAA)**.
  * Controle de escala de fonte (`A`, `A+`, `A++`), **Modo Foco**, **Modo Raio-X QA** e botão **Tela cheia**.
* **3 Laboratórios Interativos de QA (`/[locale]/labs`):**
  * **Calculadora NASA-TLX**, **Desafio "A Beleza Engana"** e **Simulador de Empatia Digital** (todos em PT, EN e ES).
* **QAlém Kids — Jogos Mobile & Web (`/[locale]/kids`):**
  * 4 jogos pontuados (**Esmaga-Bug**, **Pista do Robô**, **Swipe do Escudo**, **Ajude a Vovó**), Web Audio API, Lupa-Bot, confetes, tela cheia, placar Top 10 local e modo 2 jogadores (todos em PT, EN e ES).

---

## 2. Mapa de Rotas e Arquivos Principais

| Rota / Arquivo | Responsabilidade |
| :--- | :--- |
| `src/middleware.ts` | Roteamento limpo de idiomas (`/` → `/pt`, `/en/...`, `/es/...`) |
| `src/i18n/config.ts` & `dictionaries.ts` | Configuração dos locales (`pt`, `en`, `es`), helpers de URL e dicionários de UI |
| `src/app/[locale]/page.tsx` | Home com Hero, Novidades, 4 Pilares, Mapa de Leitores, Kids, Edições e Sobre |
| `src/app/[locale]/edicoes/page.tsx` | Acervo com busca, filtro por pilar e checklists copiáveis em Markdown |
| `src/app/[locale]/edicoes/[slug]/page.tsx` | Artigo completo em PT, EN ou ES + download `.md` + CTA LinkedIn |
| `src/app/[locale]/labs/page.tsx` | Hub dos 3 laboratórios interativos de QA |
| `src/app/[locale]/kids/page.tsx` | Arcade QAlém Kids com 4 jogos, modo 1P/2P, tela cheia, áudio e placar |
| `src/app/[locale]/sobre/page.tsx` | Página Sobre Diogo Augusto localizada nos 3 idiomas |
| `src/data/audience.ts` | Dados agregados de origem dos leitores (LinkedIn Analytics) |
| `src/data/updates.ts` | Entradas da seção Novidades & Últimas Atualizações |
| `src/data/editions.ts` & `editionsI18n.ts` | Catálogo das edições, pilares e traduções EN/ES |
| `src/data/articleBackups*.ts` | Texto completo dos 11 artigos em PT, EN e ES |

---

## 3. Como Atualizar os Novos Recursos

### Atualizar "De onde vêm os leitores" (LinkedIn Analytics)
1. Abra `src/data/audience.ts`.
2. Atualize `totalSubscribers`, `countriesCount`, `lastUpdated`, `countries`, `regions` e `roles` com os percentuais do painel **Analytics da Newsletter** no LinkedIn.

### Adicionar uma Novidade / Atualização
1. Abra `src/data/updates.ts`.
2. Adicione um novo item no topo do array `SITE_UPDATES` com `date`, `category` (`"feature" | "edition" | "labs" | "kids"`), `title`, `description` (em `pt`, `en`, `es`) e `href` opcional.

### Adicionar uma Nova Edição da Newsletter
1. Adicione o objeto em `src/data/editions.ts` e as traduções de metadados em `src/data/editionsI18n.ts`.
2. Adicione o texto completo em `src/data/articleBackupsBatch1.ts` (PT), `articleBackupsBatch1En.ts` (EN) e `articleBackupsBatch1Es.ts` (ES).

---

## 4. Comandos Úteis (Windows PowerShell)

```powershell
# Rodar em desenvolvimento (http://localhost:3000)
npm.cmd run dev

# Verificar tipos TypeScript
npx.cmd tsc --noEmit

# Gerar build de produção (51 páginas estáticas)
npm.cmd run build
```

---

## 5. Próximos Passos Sugeridos (Publicação & Evolução)

1. **Commit & Push + Deploy na Vercel:** subir as alterações no GitHub (`DiogoAugustoQA/qalem-do-codigo`) e conectar o repositório na Vercel (deploy automático + HTTPS + PWA).
2. **Qualidade Contínua (Dogfooding):** adicionar suíte automatizada de **Playwright + `@axe-core/playwright`** para validar acessibilidade WCAG e fluxos críticos nos 3 idiomas.
3. **Ranking Online (Opcional):** conectar Supabase ou Upstash Redis para placar online no QAlém Kids.
