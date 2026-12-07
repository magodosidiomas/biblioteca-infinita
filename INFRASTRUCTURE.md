# INFRASTRUCTURE.md — Arquitetura de Hospedagem & Deploy

> **Documento Canônico de Infraestrutura:** Define contas, repositórios, credenciais e pipelines de build/deploy da **Biblioteca Infinita**. Consulte este arquivo antes de alterar qualquer configuração de ambiente ou deploy.

---

## 1. Contas & Provedores

- **Organização / Identidade:** `Mago dos Idiomas`
- **Email / Proprietário:** `languagelaboratory22@gmail.com`
- **Hospedagem Frontend:** **Cloudflare Pages** (mesma conta usada no `imerso`)
- **Controle de Versão:** **GitHub** (usuário `magodosidiomas`)

---

## 2. Repositório GitHub

- **URL do Repositório:** [https://github.com/magodosidiomas/biblioteca-infinita](https://github.com/magodosidiomas/biblioteca-infinita)
- **Nome:** `biblioteca-infinita`
- **Branch Principal:** `main`
- **Visibilidade:** Pública
- **Remoto Git Local:** `origin -> https://github.com/magodosidiomas/biblioteca-infinita.git`

---

## 3. Hospedagem Cloudflare Pages

- **Nome do Projeto Pages:** `biblioteca-infinita`
- **Account Name:** `Languagelaboratory22@gmail.com's Account`
- **Account ID:** `bd8d27b8235a4e99bfbfdadec70bfa7e`
- **Production Branch:** `main`
- **URL Canônica de Produção:** [https://biblioteca-infinita.pages.dev](https://biblioteca-infinita.pages.dev)
- **Framework / Runtime:** SPA React + Vite + Tailwind CSS (estático compilado em `app/dist`)

---

## 4. Pipeline de Build, Commits Atômicos & Deploy Local

> **Regra Anti-Colisão (Conversas/PRs Paralelos):**
> 1. **Nunca use `git add -A` sem auditar `git status -sb`.** Faça stage explícito apenas dos caminhos pertencentes ao commit/PR atual (`git add <arquivos>`).
> 2. **Branches / PRs em paralelo:** Não rode `git checkout -b` no diretório raiz se outra conversa estiver trabalhando nele. Use **`git worktree`** (`git worktree add ../wt-<slug> -b feat/<slug>`) para isolar branches/PRs sem atropelar o working tree principal.
> 3. **Gate de Qualidade Único:** Antes de qualquer commit de release ou deploy no Cloudflare Pages, garanta que nenhuma conversa paralela está no meio de edições parciais e valide `lint` + `build` (que já executa `validate:catalog`).

```bash
# 1. Validar catálogo, lint e build de produção
npm --prefix app run lint
npm --prefix app run build

# 2. Stage explícito por escopo (evitar git add -A quando houver frentes paralelas)
git status -sb
git add <caminhos-do-escopo>
git commit -m "feat/fix: <descrição atômica>"
git push origin <branch-ou-main>

# 3. Deploy para Cloudflare Pages (somente com working tree consistente e validado)
npx wrangler pages deploy app/dist --project-name biblioteca-infinita --branch main --commit-dirty=true
```

---

## 5. Histórico de Decisões de Infraestrutura

- **14/10/2026:**
  - Repositório inicializado e vinculado a `magodosidiomas/biblioteca-infinita`.
  - Projeto criado no Cloudflare Pages sob o nome `biblioteca-infinita`.
  - Configurado `.gitignore` estrito para manter fora caches (`.wrangler/`), `node_modules` e zips pesados brutos (`Notion exports/*.zip`).
