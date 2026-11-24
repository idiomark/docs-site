# Limitações de Acesso a Dados dos Adapters do Idiomark

## Verificação crítica da realidade

**Os adapters do Idiomark não conseguem acessar magicamente os dados privados de ninguém.** Este documento explica o que cada adapter consegue realmente acessar, considerando as restrições das plataformas.

---

## A verdade fundamental

A maioria das plataformas sociais **NÃO** fornece APIs públicas que permitam buscar dados arbitrários de usuários. Tokens OAuth concedem acesso apenas aos **dados do próprio usuário autenticado** (e, às vezes, aos de seus amigos/seguidores).

**O que isso significa:**
- Você não pode simplesmente digitar "@elonmusk" e obter os dados de Twitter dele
- Você não pode digitar "@defunkt" e obter os repositórios privados de GitHub dele
- O Idiomark **NÃO é uma ferramenta de vigilância**
- O Idiomark **NÃO é um serviço de verificação de antecedentes**

---

## Padrões de acesso dos adapters

### Padrão 1: OAuth — "Apenas meus dados"

Esses adapters usam tokens OAuth que concedem acesso **apenas aos dados do próprio usuário autenticado**.

| Adapter | O que você PODE acessar | O que você NÃO PODE acessar |
|---------|---------------------|----------------------|
| **GitHub** | Seu perfil público, commits, issues, PRs, comentários. Seus repositórios privados SE o token tiver o escopo repo. | Dados privados de terceiros. Dados de qualquer pessoa sem o token dela. |
| **Twitter/X** | Seus próprios tweets, respostas, curtidas, retweets. Informações do perfil. | Tweets privados ou DMs de terceiros. Dados arbitrários de usuários via API. |
| **Reddit** | Seus posts, comentários, upvotes, subreddits seguidos. | Subreddits privados de terceiros, posts salvos ou atividade oculta. |
| **Mastodon** | Seus próprios toots, boosts, favoritos. | Toots privados/restritos a seguidores de outros usuários. |
| **Bluesky** | Seus próprios posts, curtidas, follows. | Posts privados de outros usuários. |
| **LinkedIn** | Seu próprio perfil, posts, comentários (limitado pela API). | Mensagens privadas ou dados de perfil de terceiros. |
| **Instagram** | Seus próprios posts, stories, comentários (limitado). | Mensagens privadas ou lista de amigos próximos de terceiros. |
| **Threads** | Seus próprios posts e respostas. | Interações privadas de terceiros. |
| **Pinterest** | Seus próprios pins, boards, curtidas. | Boards privados de terceiros. |
| **Medium** | Seus próprios posts públicos (RSS/API). | Conteúdo restrito a membros de terceiros. |
| **Flickr** | Suas próprias fotos públicas, favoritos. | Álbuns privados de terceiros. |
| **Tumblr** | Seus próprios posts de blog, curtidas. | Posts privados de blogs de terceiros. |
| **SoundCloud** | Suas próprias faixas, playlists, curtidas. | Faixas privadas de terceiros. |
| **Spotify** | Suas próprias playlists, faixas salvas (limitado). | Histórico de escuta privado de terceiros. |
| **Vimeo** | Seus próprios vídeos, comentários, curtidas. | Vídeos privados de terceiros. |
| **YouTube** | Seus próprios vídeos públicos, comentários. | Vídeos privados/não listados ou histórico de exibição de terceiros. |
| **Twitch** | Suas próprias streams, clipes, informações do canal. | Streams privadas ou contagens de inscritos de terceiros. |
| **Stack Exchange** | Suas próprias perguntas, respostas, comentários. | Atividade privada ou padrões de voto de terceiros. |
| **GitLab** | Seus próprios projetos, issues, MRs (com token). | Projetos privados de terceiros sem o token deles. |
| **Bitbucket** | Seus próprios repositórios, PRs, issues (com autenticação). | Dados privados de terceiros. |
| **Codeberg** | Seus próprios repositórios públicos e atividade. | Dados privados de terceiros. |

**Autenticação necessária:** fluxo OAuth 2.0 — o usuário precisa autorizar seu app.

---

### Padrão 2: Token de bot — "Onde o bot tem acesso"

Esses adapters usam tokens de bot que concedem acesso a **servidores/canais onde o bot está instalado**.

| Adapter | O que você PODE acessar | O que você NÃO PODE acessar |
|---------|---------------------|----------------------|
| **Discord** | Mensagens de servidores onde SEU bot foi convidado. Dados de perfil do usuário nesses servidores. | Servidores sem o seu bot. DMs com usuários que nunca interagiram com o bot. |
| **Slack** | Mensagens de workspaces onde SEU bot está instalado. Canais aos quais o bot tem acesso. | Outros workspaces. DMs privadas. |
| **Telegram** | Mensagens de grupos onde SEU bot foi adicionado. | Chats privados sem bot. Grupos sem bot. |

**Autenticação necessária:** token de bot criado via portal de desenvolvedor.

**Limitação:** os usuários precisam convidar SEU bot para os servidores deles. Você não pode usar SEU bot para acessar os servidores DELES sem convite.

---

### Padrão 3: Importação de arquivos locais — "Dados privados, exportação manual"

Esses adapters leem **arquivos de dados exportados localmente**. Esta é a ÚNICA forma de acessar comunicações verdadeiramente privadas.

| Adapter | O que você PODE acessar | Origem |
|---------|---------------------|---------|
| **Signal** | TODAS as mensagens (diretas + grupos), reações, anexos, contatos. Metadados de conversas. | Banco de dados SQLite local do Signal Desktop. |
| **WhatsApp** | TODAS as mensagens, chats de grupo, metadados de mídia. | Arquivo de chat exportado do WhatsApp (.txt ou .zip). |
| **Minecraft** | Logs de chat, estatísticas de jogador, conquistas dos logs locais do servidor. | Arquivos de log do servidor (é preciso ser admin do servidor ou ter acesso). |

**Autenticação necessária:** caminho de arquivo local ou arquivo enviado.

**Honestidade:** isso exige que os usuários exportem/importem arquivos manualmente. O Idiomark não consegue puxar esses dados magicamente.

---

### Padrão 4: Web scraping — "Apenas público, frágil"

Esses adapters tentam coletar dados publicamente disponíveis via scraping. São frágeis, podem violar os Termos de Serviço e só conseguem acessar perfis públicos.

| Adapter | O que você PODE acessar | Confiabilidade |
|---------|---------------------|--------------|
| **TikTok** | Vídeos públicos, comentários, curtidas (via scraping). | Baixa — o TikTok bloqueia ativamente scrapers. |
| **Behance** | Projetos públicos, comentários, seguidores (via scraping). | Baixa — sem API pública oficial. |
| **Roblox** | Perfil público, jogos, amigos. | Média — dados públicos limitados. |
| **VRChat** | Informações públicas de perfil, lista de amigos, datas de ingresso. | Média — API limitada. |
| **Fortnite** | Estatísticas públicas de jogadores (via rastreadores de terceiros). | Baixa — sem API oficial. |
| **Snapchat** | Stories + memórias públicas (via scraping do app móvel). | Muito baixa — exige sessão ativa. |

**Autenticação necessária:** cookies de sessão, chaves de API ou scrapers.

**Risco:** esses métodos podem violar os Termos de Serviço das plataformas. Use por sua conta e risco.

---

### Padrão 5: Chave de API — "Público ou privado limitado"

| Adapter | O que você PODE acessar | Observações |
|---------|---------------------|-------|
| **Steam** | Perfil público, jogos, conquistas, tempo de jogo. | Sem mensagens privadas ou lista de amigos. |
| **Xbox** | Perfil público, conquistas, clipes, atividade. | Limitado pela API do Xbox Live. |
| **Gmail** | SEUS e-mails (com escopo OAuth). | Não é possível acessar o e-mail de terceiros. |
| **Outlook** | SEUS e-mails e calendário (com escopo OAuth). | Não é possível acessar o e-mail de terceiros. |

---

## O que isso significa para a UI web

### Problemas do fluxo atual

O fluxo atual da página `/extract` é **enganoso**:

1. **Etapa 1 — Plataformas:** o usuário seleciona plataformas ✅ (honesto)
2. **Etapa 2 — Handles:** a UI pede um "username" ⚠️ **ENGANOSO**
3. **Etapa 3 — Opções:** configuração da extração ✅ (honesto)

### Por que a etapa "Handles" é enganosa

Para adapters OAuth (GitHub, Twitter, etc.), inserir o username de outra pessoa não funciona. O token OAuth está vinculado à **SUA conta**, não à dela.

**O que realmente acontece:**
1. O usuário digita "elonmusk" para o Twitter
2. O adapter usa O PRÓPRIO token OAuth dele
3. O adapter busca os tweets DO PRÓPRIO usuário, não os do Elon
4. Resultado: o perfil de personalidade sai errado, mas é processado de qualquer forma

### Comportamento honesto esperado da UI

Em vez de pedir "handles", a UI deveria:

1. **Para adapters OAuth:** mostrar botão "Conectar [Plataforma]" → abre OAuth → token armazenado → busca SEUS dados
2. **Para adapters de importação local:** mostrar campo de upload de arquivo para dados exportados
3. **Para adapters com token de bot:** mostrar campo de token de bot + instruções para convidar o bot
4. **Para adapters apenas públicos:** mostrar campo de username + aviso "Apenas dados públicos disponíveis"

---

## Limitações específicas por plataforma

### GitHub
- ✅ Pode acessar: seus commits, issues, PRs, comentários, discussions (com os escopos OAuth adequados)
- ❌ Não pode acessar: repositórios privados sem o escopo `repo` explícito, dados privados de terceiros
- ⚠️ Rate limits: 5.000 requisições/hora autenticado, 60/hora não autenticado

### Twitter/X
- ✅ Pode acessar: seus tweets, respostas, curtidas (últimos 3.200 tweets)
- ❌ Não pode acessar: DMs, tweets protegidos, dados privados de terceiros
- ⚠️ Rate limits: varia por plano (Free: 15 req/15min, Basic: 100/dia, Pro: 300/3h)

### Discord
- ✅ Pode acessar: mensagens de servidores onde SEU bot está
- ❌ Não pode acessar: servidores sem o seu bot, DMs de terceiros
- ⚠️ O bot precisa ser convidado aos servidores primeiro

### Signal
- ✅ Pode acessar: TODAS as mensagens, grupos, contatos (do banco de dados local)
- ⚠️ Requer: que o usuário localize/aponte manualmente o banco de dados SQLite do Signal Desktop
- ⚠️ Sem acesso via API — esta é a única forma

### Reddit
- ✅ Pode acessar: seus posts, comentários, upvotes, subreddits seguidos
- ❌ Não pode acessar: subreddits privados de terceiros, posts salvos, atividade oculta
- ⚠️ Rate limits: 60 requisições/minuto

### Instagram
- ✅ Pode acessar: seus posts, stories, comentários (limitado)
- ❌ Não pode acessar: mensagens privadas, listas de amigos próximos de terceiros
- ⚠️ A API do Instagram é fortemente restrita

---

## Declaração de privacidade e ética

### Para o que o Idiomark foi projetado

O Idiomark foi projetado para **autossouverania digital** — capacitando indivíduos a:
1. Extrair O PRÓPRIO rastro digital deles
2. Criar perfis de personalidade portáveis
3. Usar esse perfil em diferentes sistemas de IA

### Para o que o Idiomark NÃO foi projetado

- ❌ Stalking ou vigilância
- ❌ Verificação de antecedentes de indivíduos
- ❌ Coleta de inteligência competitiva
- ❌ Assédio ou doxxing
- ❌ Acesso a dados privados de terceiros sem consentimento

### Uso ético

Os usuários devem extrair dados apenas de:
- ✅ Suas próprias contas (via OAuth)
- ✅ Contas às quais têm permissão explícita de acesso
- ✅ Informações disponíveis publicamente, e apenas elas

### Considerações legais

- Respeite os Termos de Serviço das plataformas
- Cumpra as leis de proteção de dados (GDPR, CCPA)
- Obtenha consentimento antes de acessar dados de terceiros (quando aplicável)
- Respeite os rate limits e as diretrizes das APIs

---

## Perguntas frequentes

### P: Posso extrair a personalidade de outra pessoa sem a permissão dela?
**R:** Não. Tokens OAuth concedem acesso apenas aos seus próprios dados. O scraping público é limitado e pode violar os ToS.

### P: Por que a UI pede "handles" se o OAuth é obrigatório?
**R:** Este é um problema conhecido. A UI deveria ser atualizada para deixar claros os requisitos de autenticação.

### P: E se eu quiser analisar o rastro digital do meu filho/familiar?
**R:** A pessoa precisaria autorizar seu app ela mesma (OAuth) ou fornecer os arquivos de dados exportados dela (para plataformas como Signal/WhatsApp).

### P: O Idiomark pode acessar mensagens privadas?
**R:** Apenas para adapters de importação local (Signal, WhatsApp), nos quais o usuário fornece os dados exportados. APIs OAuth não concedem acesso a mensagens privadas.

### P: Isso é legal?
**R:** Usar seus próprios dados via OAuth autorizado é legal e está dentro dos ToS das plataformas. Scraping de dados públicos existe em uma zona cinzenta. Sempre respeite os ToS e as leis de privacidade.

---

## Recomendações

### Para usuários

1. **Entenda o que você está extraindo:** OAuth = seus dados. Importação local = dados privados (seus ou fornecidos).
2. **Verifique as permissões:** conceda apenas os escopos OAuth necessários.
3. **Respeite a privacidade:** não tente acessar dados de terceiros sem consentimento.
4. **Confira os ToS da plataforma:** alguns métodos de extração (scraping) podem violar os termos.

### Para desenvolvedores

1. **Corrija a UI:** atualize a página `/extract` para refletir a realidade da autenticação.
2. **Documente por adapter:** cada adapter deve indicar claramente o que pode e o que não pode acessar.
3. **Adicione avisos:** alerte os usuários quando métodos de scraping podem violar os ToS.
4. **Ofereça alternativas:** priorize APIs oficiais em vez de scraping.

---

## Conclusão

O Idiomark é uma ferramenta de **autossouverania digital**, não de vigilância. Seja honesto sobre quais dados podem ser acessados e de onde eles vêm.

**A UI atual induz os usuários ao erro**, fazendo-os acreditar que podem extrair a personalidade pública de qualquer pessoa simplesmente digitando um username. Isso é fundamentalmente falso para a maioria das plataformas.

**Corrija isso.**

---

*Última atualização: 2025-02-12*
