# Contexto Consolidado — Curadoria & Limpeza de Espanhol (`0a24c9b8`)

> **Origem:** Sessão `0a24c9b8` de limpeza arquitetural e curadoria editorial do catálogo de Espanhol.

---

## 1. Estado do Catálogo Após a Curadoria

- **Total sincronizado no app:** **730 itens** em [`app/src/data/content.json`](file:///c:/Users/vitor/Desktop/AI/Dev/🛠️%20dev-immersion-library/app/src/data/content.json) e `channels.ts`.
- **Sotaques mapeados (`accent`):** **68 itens nativos de Espanhol** classificados com `Espanha`, `México`, `Argentina`, `Colômbia`, `Latino-americano` ou `Múltiplos` (armazenado no banco sem exibição nos cards por enquanto).
- **Validações aprovadas após edição:**
  - `node scripts/validate-catalog.js` → **730 itens**, **0 erros, 0 avisos**
  - `npm.cmd run lint` (`oxlint`) → **0 warnings, 0 errors**
  - `npm.cmd run build` → **build de produção concluído sem erros**

---

## 2. Itens Ativos em Espanhol (`115 itens` no total)

- **`YouTube` (34 canais):**
  - **Imersão Adaptada / Iniciante (3):** *Dreaming Spanish*, *Easy Spanish* (legendas bilíngues) e *Español Automático | Speak Spanish Naturally* — com `beginnerFriendly: true`, badge `Iniciante` e tag `Materiais Adaptados`.
  - **Imersão Nativa (31):** metadados e avatares re-extraídos ao vivo do YouTube, auditoria real de legendas `[CC]` nos 8 últimos vídeos e taxonomia atômica canônica aplicada em 100% dos canais.
  - **Removido na faxina:** `Viajefest` (canal morto/vazio no YouTube).
- **`Professores` (8 canais):**
  - *Español con Juan*, *Español con María - Spanish with María*, *Tu escuela de español*, *StoryLearning Spanish*, *Spanishland School*, *Spanish with Vicente*, *Lirica - Language Learning with Music* e *Bilingue Blogs* (corrigido do link avulso de `Why Not Spanish`).
  - **Removido na faxina:** `PolyglotPanda` (mudou de nome/nicho para *Josep Marti | Aprende a hablar en Público*).
- **`Podcasts` (14 itens limpos e deduplicados):**
  - Links quebrados (404/403) substituídos pelas URLs oficiais ativas (`notesinspanish.com`, `hoyhablamos.com`, `1001reasonstolearnspanish.com/podcasts/`, `radioambulante.org`, `charlashispanas.com`, `historia.nationalgeographic.com.es`, `quincetc.es/podcast`).
  - `Spanishpodcast.org`: corrigido de descrição em português e favicon para descrição em espanhol e capa oficial (`600x600`).
  - Durações médias (`avgDuration`) extraídas via RSS/iTunes e links de `Transcrição` preenchidos quando disponíveis.
  - **Removidos:** `Spanish Podcast.net` (metadados errados de medicina + 404), duplicata de `Se Habla Español`, duplicata de `A Mi Aire (LingQ)` e episódio avulso `¡Desastre Climático!`.
- **`Sites / Recursos` (1 item):**
  - *A Mi Aire (LingQ)* com tags canônicas (`Aprendizado de Idiomas`, `Material de Apoio`, `Diálogos`).
- **`Séries` (58 itens ativos):**
  - **11 originais em espanhol:** *Berlín*, *Cien años de soledad*, *Club de Cuervos*, *El caso Asunta*, *El Eternauta*, *El Marginal*, *El Reino*, *Entrevías*, *La Casa de Papel*, *La cocinera de Castamar* e *Paquita Salas*.
  - **47 séries dubladas da Netflix** com pôster vertical `2:3` e indicação `Original em ...` (*Girls From Ipanema* removida pelo filtro NSFW).

---

## 3. Filtro NSFW Aplicado nas 17 Séries Originais Mapeadas

Critério adotado: **remover séries com sexo/nudez explícita forte**, mantendo drama policial e violência/crime:
- **Ingeridas (9):** *Berlín* (Espanha), *Entrevías* (Espanha), *Paquita Salas* (Espanha), *El caso Asunta* (Espanha), *Club de Cuervos* (México), *El Marginal* (Argentina), *El Reino* (Argentina), *El Eternauta* (Argentina), *Cien años de soledad* (Colômbia).
- **Descartadas pelo filtro NSFW (8):** *Élite*, *Vis a Vis*, *Valeria*, *Machos Alfa*, *El inocente*, *Pálpito*, *La Casa de las Flores*, *Respira*.

---

## 4. Pendência de Pronúncia (Notion Exports)

- Localizados **15 guias** em [`Notion exports/extracted_new/Languageflix v 1 0 1/Spanish/Spanish Language Guides/(ES) Pronunciación`](file:///c:/Users/vitor/Desktop/AI/immersion-library/Notion%20exports/extracted_new/Languageflix%20v%201%200%201/Spanish/Spanish%20Language%20Guides/(ES)%20Pronunciaci%C3%B3n) (`#1` a `#12` + guias `A`, `B`, `C`) com links de vídeos e materiais prontos para futura ingestão na aba `Pronúncia`.
