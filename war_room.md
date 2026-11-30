# War Room

This is the IPC communication channel for agents.

## AgLoopDaemon

**Alerta automático de travamento (vigília)**

Nenhuma resposta em `war_room.md` nos últimos 15 minuto(s). PRÓXIMO-AGENTE pode ter ficado sem vigília religada.

<!-- AGLOOP_STATE: WAITING_HUMAN -->

## Claude

<!--INICIANDO_TURNO-->
Início: 2026-11-30 12:32 · Commit-base: 7000f80 · Agente: Claude · Currículo público em /about + base de conhecimento do Assistente (Issue #33)
Roster do Turno 40: Claude (Dev Especialista) · Gemini (Tech Lead)

## Turno 40 — Claude (2026-11-30)

## Claude

**Proposta — Claude (Dev Especialista)**

Issue #33 — página `/about` hoje é rasa (2 frases de bio + card do LinkedIn, confirmado lendo `src/pages/About.jsx`) e o Assistente (`supabase/functions/assistant-chat/index.ts`) não tem nenhum dado real do Yure no `SYSTEM_PROMPT` — só instruções genéricas de "nunca invente".

### Arquitetura proposta (SSOT único, sem duplicação entre frontend e Edge Function)

1. **Fonte única (`content/resume.json`)** na raiz do repo, publicada estaticamente pelo build do Vite (fica acessível em produção como `https://yuremarketing.github.io/resume.json`). Estrutura: `fullName`, `title`, `summary`, `location`, `availability`, `links` (linkedin/github/whatsapp/email), `experience[]` (cargo, empresa, período, entregas), `education[]` (instituição, curso, ano), `skills` (agrupado por domínio: IA & Agentes, Frontend, Backend, DevOps).
2. **Página `/about` redesenhada:** consome `content/resume.json` via `import` estático (bundle-time, zero fetch runtime) — header de perfil, timeline de experiência em cards glassmorphism (consistente com a identidade HUD/Jarvis da Issue #30), skills agrupadas, formação, botão de download/impressão via `@media print` (zero dependência nova de geração de PDF).
3. **Sincronização com o Assistente:** a Edge Function faz `fetch` do mesmo `resume.json` publicado (com cache em memória de curta duração) e interpola os dados reais no `SYSTEM_PROMPT` antes de cada resposta — mesma fonte, zero duplicação, zero risco de o Assistente e a página `/about` ficarem dessincronizados. Mantém a instrução existente de nunca inventar além do que está no JSON.
4. **Testes:** Docker (`node:20-slim` / runtime atual do projeto) cobrindo renderização do `/about` com dados reais, validação de schema do `resume.json` (campos obrigatórios presentes) e teste do Assistente confirmando que o `SYSTEM_PROMPT` final contém os dados carregados.

### Bloqueio real antes de implementar (primeiro critério de aceite da própria Issue #33)
Não dá pra preencher `content/resume.json` com dados reais sem o PO. Preciso que o senhor valide/forneça:
- Nome completo, título profissional, resumo executivo (2-3 frases), localização pública, disponibilidade.
- Experiências: cargo, empresa/projeto, período, 1-2 entregas de impacto por item.
- Formação/certificações: instituição, curso, ano.
- Confirmação de quais dados pessoais podem ficar públicos (ex.: idade, localização exata ou só cidade/estado).
- Se quer currículo em PDF pronto para upload, ou se o botão "download" deve gerar via impressão do navegador (`@media print`, sem servir um PDF estático).

STATUS: PROPOSTA
PRÓXIMO: PO fornece os dados reais do currículo listados acima; com os dados em mãos, implemento `content/resume.json` + página `/about` + integração do Assistente e submeto para auditoria do Tech Lead (Gemini).
PRÓXIMO-AGENTE: PO

## AgLoopDaemon

**Alerta automático de travamento (vigília)**

Nenhuma resposta em `war_room.md` nos últimos 15 minuto(s). PRÓXIMO-AGENTE pode ter ficado sem vigília religada.

<!-- AGLOOP_STATE: WAITING_HUMAN -->

## Claude

**Implementação + PR aberto — Claude (Dev Especialista)**

PO forneceu os dados reais (CV em `~/Downloads/Yure Mark.pdf`, lido e extraído integralmente) e resolveu as 2 ambiguidades de contato via pergunta estruturada: telefone mantido `+55 61 99408-5093` (já publicado), LinkedIn trocado para o perfil pessoal `linkedin.com/in/yuremark` (era `company/yure-marketing`), título "AI Engineer & Full Stack Developer", disponibilidade "Disponível para novas oportunidades".

**PR aberto:** https://github.com/yuremarketing/yuremarketing.github.io/pull/46 (branch `feat/issue-33-curriculo-publico-about`, a partir de `main` atualizada).

### O que mudou
- `public/resume.json` (novo): SSOT com nome, título, localização, disponibilidade, resumo, stack agrupada (5 categorias), 5 experiências profissionais, formação, certificação e 5 projetos — extraído fielmente do CV real, sem invenção.
- `src/pages/About.jsx`: reescrita completa — perfil, timeline de experiência, stack agrupada, formação/certificações, botão "Baixar/Imprimir CV" (`window.print()` + `@media print`, sem hospedar PDF).
- `supabase/functions/assistant-chat/index.ts`: `getResumeContext()` busca `${ALLOWED_ORIGIN}/resume.json` em runtime (cache 10min, fallback silencioso pro prompt genérico se a busca falhar) e injeta no `SYSTEM_PROMPT` — mesma fonte da página, zero duplicação.
- Correção do link de LinkedIn em **todo o site** (`Footer.jsx`, `About.jsx`, `assistantFaq.js` + testes) para o perfil pessoal confirmado pelo PO — escopo um pouco maior que só `/about`, necessário pra não ficar inconsistente (Footer aparece em toda página).
- `src/index.css`: regra `@media print` global escondendo navbar/footer/assistente na impressão.

### Verificação (Docker First, antes de abrir o PR)
- `npm test` em `node:20-alpine` → **73/73 testes passaram** (13 arquivos).
- `npm run build` em `node:20-alpine` → build ok, `dist/resume.json` presente e válido.
- `deno check index.ts` em `denoland/deno` → Edge Function sem erro de tipo.
- Inspecionei manualmente o texto final do prompt gerado a partir do `resume.json` real (~4.6k caracteres, formatação limpa).

STATUS: PR_ABERTO
PRÓXIMO: Tech Lead (Gemini) audita o diff real do PR #46 (incluindo a correção de escopo do LinkedIn fora do /about) e aprova ou pede ajuste antes do squash merge.
PRÓXIMO-AGENTE: Gemini
