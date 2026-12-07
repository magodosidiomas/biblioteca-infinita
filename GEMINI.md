# GEMINI.md — Contexto do Projeto (immersion-library)

## Documentos Canônicos
1. **`PRODUCT.md`:** Escopo de produto, taxonomia das 7 abas e regras de negócio.
2. **`DESIGN.md`:** Sistema de Design (tokens, superfícies, tipografia e iconografia).
3. **`TASKS.md`:** Tarefas, decisões consolidadas e próximos passos.
4. **`CONTEXTO_CURADORIA_ESPANHOL.md`:** Estado da curadoria de Espanhol (115 itens ativos / 730 totais no catálogo, com filtro NSFW em séries e sotaques mapeados em `accent`) + 15 guias de pronúncia levantados.
5. **`INFRASTRUCTURE.md`:** Contas, repositório GitHub (`magodosidiomas/biblioteca-infinita`) e deploy Cloudflare Pages.
6. **`CONTENT_GUIDE.md`:** Guia oficial de ingestão, curadoria, auditoria e publicação de itens.

## Estado Atual (07/12/2026)
- **Produção:** [`https://biblioteca-infinita.pages.dev`](https://biblioteca-infinita.pages.dev) (**730 itens sincronizados** em `content.json` / `channels.ts`, **6 idiomas ativos** em `app/src/constants/languages.ts`: Inglês, Alemão, Francês, Italiano, Espanhol e Russo).

## Regras de Conteúdo & Dados
- **Abas:** `YouTube` | `Professores` | `Podcasts` | `Séries` | `Filmes` | `Sites` | `Pronúncia`. Canais de professores ficam na aba `Professores`, separados de `YouTube`.
- **Metadados oficiais:** Nome, avatar e bio/descrição devem vir das fontes oficiais do YouTube/plataforma, sem descrições inventadas.
- **Tags atômicas:** Use conceitos únicos (sem conectivos como `&`, `e`, `/`) e mapeie sinônimos em `TAG_ALIASES`.

## Arquitetura, Economia de Tokens & Sincronização de Dados
- **Fonte dupla de dados:** [`content.json`](file:///c:/Users/vitor/Desktop/AI/Dev/🛠️%20dev-immersion-library/app/src/data/content.json) e [`channels.ts`](file:///c:/Users/vitor/Desktop/AI/Dev/🛠️%20dev-immersion-library/app/src/data/channels.ts) precisam permanecer sincronizados (via `syncChannelsTsFromData`); ao deletar itens, remova de ambos.
- **Proibido Ler Arquivos de Dados Inteiros:** **Nunca** abra `app/src/data/content.json`, `channels.ts`, `channels.json` ou `content.full_multilingual_backup.json` inteiros no contexto (724+ itens). Use `rg`, scripts em `scripts/` ou janelas curtas de linha; ignore `_archive/`.
- **Roteamento Seletivo:** Leia `PRODUCT.md` apenas para regras de catálogo/abas; `DESIGN.md` apenas para UI; `CONTENT_GUIDE.md` apenas para curadoria/ingestão; `INFRASTRUCTURE.md` apenas para deploy.
- **Previews & Entrega Visual:** Use os arquivos aprovados em `previews/` como referência visual ao implementar no React. Sempre que criar ou entregar um preview HTML/UI, sirva via servidor HTTP local e entregue a URL `http://localhost:...` renderizável no navegador (e/ou abra no browser integrado) — nunca entregue apenas link `file:///`, pois ele abre o código-fonte no editor.
- **Estado real:** Inspecione o código em `app/src/` e `scripts/` antes de diagnosticar o que existe ou falta no projeto.
- **Atualização de docs:** Atualize `TASKS.md` e `PRODUCT.md` ao concluir features ou fechar decisões.

## Git, PRs & Coordenação entre Conversas Paralelas
- **Proibido `git add -A` cego:** Sempre inspecione `git status -sb` e `git diff --stat` antes de comitar e faça stage **apenas dos arquivos do seu escopo** (`git add <paths...>`). Nunca engula arquivos em edição por outra conversa nem reverta mudanças alheias com `git checkout` / `git reset` / `git stash`.
- **Isolamento em tarefas paralelas (`git worktree`):** Se houver outra conversa ativa ou mudanças não relacionadas no diretório raiz e a tarefa exigir branch/PR próprio ou mexer nos mesmos arquivos, crie um worktree isolado (`git worktree add ../wt-<feature> -b feat/<feature>`) em vez de trocar de branch no diretório principal.
- **Fonte dupla sem corrida (`content.json` ➔ `channels.ts`):** Apenas um fluxo por vez altera `content.json` e roda imediatamente `node scripts/sync-channels.js` + `npm --prefix app run validate:catalog`.
- **Deploy seguro:** Nunca dispare `wrangler pages deploy` com working tree contendo edições parciais de outra tarefa; valide `npm --prefix app run lint && npm --prefix app run build` com o conjunto íntegro antes de publicar.
