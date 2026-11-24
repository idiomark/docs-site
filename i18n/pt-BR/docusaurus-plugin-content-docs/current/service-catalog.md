# Idiomark - Catálogo de serviços

**Catálogo completo de mais de 500 fontes de dados para extração de personalidade**

*Gerado para o Idiomark (Protocolo de Compressão de Personalidade)*

---

## Tabela de conteúdos

1. [Redes sociais (50+)](#1-social-media)
2. [Plataformas de desenvolvedores (40+)](#2-developer-platforms)
3. [Plataformas de comunicação (60+)](#3-communication-platforms)
4. [Fóruns e comunidades (50+)](#4-forums--communities)
5. [Criação de conteúdo (40+)](#5-content-creation)
6. [Avaliações e opiniões (30+)](#6-reviews--opinions)
7. [Redes profissionais (20+)](#7-professional-networks)
8. [Jogos (30+)](#8-gaming)
9. [Música e entretenimento (20+)](#9-music--entertainment)
10. [Produtividade e conhecimento (40+)](#10-productivity--knowledge)
11. [Sites de perguntas e respostas (20+)](#11-qa-sites)
12. [Apps de namoro (20+)](#12-dating-apps)
13. [Classificados e marketplaces (20+)](#13-classifieds--marketplaces)
14. [Educação (20+)](#14-education)
15. [Plataformas de nicho e arquivadas (100+)](#15-niche--archived-platforms)
16. [Plataformas regionais (30+)](#16-regional-platforms)
17. [Descentralizadas/Fediverso (20+)](#17-decentralizedfediverse)
18. [Outras categorias (30+)](#18-other-categories)

---

## Legenda

| Símbolo | Significado |
|--------|---------|
| ✅ | API oficial completa disponível |
| ⚠️ | API limitada/restrita |
| ❌ | Sem API oficial (apenas scraping) |
| 🔄 | Descontinuada/Encerrada |
| P0 | Prioridade 0 - Implementar primeiro |
| P1 | Prioridade 1 - Importante |
| P2 | Prioridade 2 - Desejável |

---

## 1. Redes sociais {#1-social-media}

### Plataformas globais

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | Tweets, respostas, likes, retweets, perfil | Varia por tier | P0 |
| Facebook | ⚠️ | Graph API | Posts, comentários, likes, grupos, páginas | Varia | P0 |
| Instagram | ⚠️ | Graph API | Posts, stories, comentários, likes | Apenas contas business | P0 |
| TikTok | ⚠️ | API | Vídeos, comentários, likes, compartilhamentos | Restrita | P0 |
| LinkedIn | ✅ | OAuth 2.0 | Posts, comentários, perfil, conexões | Limitada | P0 |
| Pinterest | ✅ | OAuth 2.0 | Pins, quadros, comentários, likes | 1000/hora | P1 |
| Snapchat | ❌ | N/A | Stories, mensagens | Apenas scraping | P2 |
| Reddit | ✅ | OAuth 2.0 | Posts, comentários, upvotes, atividade em subreddits | 60/min | P0 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/dia | P1 |
| Flickr | ✅ | OAuth | Fotos, comentários, favoritos, grupos | Varia | P1 |

### Alternativas ao Twitter/X

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | Posts, respostas, likes, follows | Dados públicos | P0 |
| Threads (Meta) | ✅ | Graph API | Posts, respostas, likes, menções | Varia | P0 |
| CounterSocial | ⚠️ | Mastodon API | Posts, comentários, follows | Anti-bot estrito | P2 |
| Spoutible | ⚠️ | API | Posts, comentários | Preocupações de segurança | P2 |
| Cohost | ❌ | tRPC | Posts, comentários | Apenas não oficial | P2 |
| Mastodon | ✅ | REST API | Toots, respostas, boosts, favoritos | Por instância | P0 |
| Post.news | ⚠️ | API | Posts, comentários | Limitada | P2 |
| Tribel | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Parler | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Gettr | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Truth Social | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Gab | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Hive Social | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Callin | ❌ | N/A | Posts de áudio, comentários | Apenas scraping | P2 |
| Rumble | ⚠️ | API | Vídeos, comentários, likes | Limitada | P1 |
| Locals | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |

### Redes sociais regionais

Veja a seção [Plataformas regionais](#16-regional-platforms) para cobertura detalhada.

---

## 2. Plataformas de desenvolvedores {#2-developer-platforms}

### Hospedagem de código e colaboração

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Token pessoal | Repos, commits, issues, PRs, discussions, gists | 5000/hora | P0 |
| GitLab | ✅ | OAuth/Token pessoal | Repos, commits, issues, MRs, wikis, snippets | Varia | P0 |
| Bitbucket | ✅ | OAuth | Repos, commits, PRs, issues | Varia | P1 |
| Gitea | ✅ | API | Repos, commits, issues, PRs | Self-hosted | P1 |
| Gogs | ✅ | API | Repos, commits, issues | Self-hosted | P1 |
| SourceForge | ✅ | API | Repos, downloads, tickets | Varia | P2 |
| Codeberg | ✅ | Gitea API | Repos, commits, issues | Limitada | P1 |
| SourceHut | ✅ | API | Repos, commits, listas de e-mail | Baseada em API | P1 |
| Radicle | ✅ | P2P | Repos, commits, issues | Peer-to-peer | P2 |
| Launchpad | ✅ | API | Repos, bugs, respostas | Varia | P2 |

### Comunidades de desenvolvedores

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/Chave de API | Perguntas, respostas, comentários, reputação | 300/dia | P0 |
| Dev.to | ✅ | API | Posts, comentários, likes, seguidores | Varia | P1 |
| Hashnode | ✅ | GraphQL | Posts, comentários, reações | Varia | P1 |
| Hacker News | ✅ | Oficial/API | Posts, comentários, upvotes | Firebase API | P0 |
| IndieHackers | ⚠️ | API | Posts, comentários, likes | Limitada | P1 |
| Hacker Noon | ⚠️ | API | Artigos, comentários, tags | Limitada | P2 |
| CodeNewbie | ⚠️ | API | Posts, podcasts, comentários | Limitada | P2 |
| DEV Community | ✅ | API | Posts, comentários, tags | Varia | P1 |

### Rede Stack Exchange (170+ sites)

| Categoria de site | API | Tipos de dados | Prioridade |
|---------------|-----|------------|----------|
| Programação (Stack Overflow) | ✅ | Perguntas, respostas, comentários | P0 |
| Administração de sistemas (Server Fault) | ✅ | Perguntas, respostas, comentários | P1 |
| Usuários avançados (Super User) | ✅ | Perguntas, respostas, comentários | P1 |
| Ubuntu | ✅ | Perguntas, respostas, comentários | P1 |
| Matemática | ✅ | Perguntas, respostas, comentários | P1 |
| Física | ✅ | Perguntas, respostas, comentários | P1 |
| Química | ✅ | Perguntas, respostas, comentários | P2 |
| Biologia | ✅ | Perguntas, respostas, comentários | P2 |
| Filosofia | ✅ | Perguntas, respostas, comentários | P2 |
| Música | ✅ | Perguntas, respostas, comentários | P2 |
| Jogos | ✅ | Perguntas, respostas, comentários | P2 |
| Cinema e TV | ✅ | Perguntas, respostas, comentários | P2 |
| Ficção científica | ✅ | Perguntas, respostas, comentários | P2 |
| Inglês | ✅ | Perguntas, respostas, comentários | P1 |
| Engenharia de software | ✅ | Perguntas, respostas, comentários | P0 |
| Ciência da computação | ✅ | Perguntas, respostas, comentários | P0 |
| Ciência de dados | ✅ | Perguntas, respostas, comentários | P0 |
| Inteligência artificial | ✅ | Perguntas, respostas, comentários | P0 |
| Unix e Linux | ✅ | Perguntas, respostas, comentários | P1 |
| Android | ✅ | Perguntas, respostas, comentários | P1 |
| WordPress | ✅ | Perguntas, respostas, comentários | P1 |
| Raspberry Pi | ✅ | Perguntas, respostas, comentários | P2 |
| Arduino | ✅ | Perguntas, respostas, comentários | P2 |
| Blender | ✅ | Perguntas, respostas, comentários | P2 |

**Nota:** a API do Stack Exchange dá acesso a todos os 170+ sites por meio de um único endpoint unificado.

---

## 3. Plataformas de comunicação {#3-communication-platforms}

### Plataformas de e-mail

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | E-mails, threads, labels, rascunhos | 1 quota/seg | P0 |
| Outlook/Microsoft 365 | ✅ | Graph API OAuth | E-mails, calendário, contatos | Varia | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | E-mails, pastas | IMAP limitado | P1 |
| iCloud Mail | ⚠️ | IMAP | Apenas e-mails | Apenas IMAP | P2 |
| ProtonMail | ❌ | N/A | Sem API pública | Apenas Bridge | P2 |
| Fastmail | ✅ | IMAP/JMAP | E-mails, pastas | API JMAP | P1 |
| AOL Mail | ✅ | IMAP | Apenas e-mails | Apenas IMAP | P2 |
| Mailchimp | ✅ | OAuth | E-mails de campanha, analytics | Varia | P1 |

### Apps de chat e mensageria

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Bot token | Mensagens, reações, presença, atividade em guilds | 50/1s global | P0 |
| Slack | ✅ | OAuth/Bot token | Mensagens, reações, arquivos, threads | Varia por tier | P0 |
| Telegram | ✅ | Bot API | Mensagens, reações, canais, grupos | 30/1s | P0 |
| WhatsApp Business | ✅ | Business API | Mensagens, templates | 1000/dia | P1 |
| Signal | ❌ | N/A | Sem API pública de bot | Apenas não oficial | P2 |
| Viber | ✅ | Bot API | Mensagens, teclado, rich media | Varia | P2 |
| WeChat | ⚠️ | API | Mensagens, mini-programs | Região da China | P1 |
| LINE | ✅ | Messaging API | Mensagens, rich menus, webhooks | Varia | P1 |
| KakaoTalk | ✅ | Plus Friend API | Mensagens, templates | Região da Coreia | P2 |
| RCS | ⚠️ | Business Messaging | Mensagens, rich cards | Dependente da operadora | P2 |
| Kik | ✅ | Bot API | Mensagens, cards | Varia | P2 |
| Matrix | ✅ | Application Service | Mensagens, salas, presença | Federação | P0 |
| IRC | ✅ | Protocolo | Mensagens, canais | Específico por rede | P1 |
| XMPP | ✅ | Protocolo | Mensagens, presença, roster | Federação | P1 |

### Colaboração em equipe

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | Mensagens, canais, arquivos, reuniões | Varia | P0 |
| Google Chat | ✅ | OAuth | Mensagens, spaces, membros | Varia | P1 |
| Webex | ✅ | API | Mensagens, salas, reuniões | Varia | P1 |
| Zoom | ✅ | API | Reuniões, chat, gravações | Varia | P1 |
| Mattermost | ✅ | API | Mensagens, canais, posts | Self-hosted | P1 |
| Rocket.Chat | ✅ | API | Mensagens, salas, reações | Self-hosted | P1 |
| Zulip | ✅ | API | Mensagens, streams, tópicos | Self-hosted | P2 |

---

## 4. Fóruns e comunidades {#4-forums--communities}

### Plataformas de software de fórum

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | Posts, tópicos, usuários, tags, categorias | Varia | P0 |
| phpBB | ⚠️ | Extensões/BD | Posts, tópicos, MPs | Dependente de plugin | P1 |
| XenForo | ⚠️ | Add-ons de API | Posts, threads, conversas | Add-ons pagos | P1 |
| vBulletin | ⚠️ | API | Posts, threads, perfis de usuário | Dependente de plugin | P2 |
| MyBB | ⚠️ | Plugins | Posts, threads, MPs | Dependente de plugin | P2 |
| Simple Machines (SMF) | ⚠️ | API | Posts, tópicos, membros | Dependente de plugin | P2 |
| Invision Community | ✅ | API | Posts, tópicos, membros, perfil | Varia | P1 |
| Vanilla Forums | ✅ | API | Discussões, comentários, categorias | Varia | P1 |
| Flarum | ✅ | API | Posts, discussões, usuários | REST API | P1 |
| NodeBB | ✅ | API | Posts, tópicos, usuários, chat | REST API | P1 |
| bbPress | ⚠️ | WordPress | Posts, tópicos, respostas | API do WordPress | P2 |

### Fóruns especializados

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | Posts, threads, perfil | Limitada | P1 |
| Unreal Engine Forums | ⚠️ | API | Posts, threads, respostas | Limitada | P1 |
| Blender Artists | ⚠️ | phpBB | Posts, threads, galeria | Apenas scraping | P2 |
| AWS Forums | ⚠️ | API | Posts, respostas | Apenas scraping | P2 |
| GitHub Community | ✅ | API | Discussions, comentários | GitHub API | P0 |
| GitLab Community | ✅ | API | Posts, comentários | GitLab API | P0 |

### Reddit (estendido)

| Categoria de subreddit | API | Tipos de dados | Prioridade |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | Posts, comentários, upvotes | P0 |
| r/todayilearned | ✅ | Posts, comentários, upvotes | P1 |
| r/science | ✅ | Posts, comentários, upvotes | P0 |
| r/IAmA | ✅ | Posts, comentários, respostas de AMA | P0 |
| r/explainlikeimfive | ✅ | Posts, comentários, explicações | P1 |
| r/personalfinance | ✅ | Posts, comentários, conselhos | P1 |
| r/relationships | ✅ | Posts, comentários, conselhos | P1 |
| r/CasualConversation | ✅ | Posts, comentários | P1 |
| r/TrueReddit | ✅ | Posts, comentários, discussões | P1 |
| r/DepthHub | ✅ | Posts, comentários, análises profundas | P1 |
| r/philosophy | ✅ | Posts, comentários, debates | P1 |
| r/politics | ✅ | Posts, comentários, opiniões | P0 |
| r/worldnews | ✅ | Posts, comentários, perspectivas | P0 |
| r/technology | ✅ | Posts, comentários, discussões de tecnologia | P0 |
| r/programming | ✅ | Posts, comentários, discussões de código | P0 |
| r/gaming | ✅ | Posts, comentários, opiniões sobre jogos | P1 |
| r/movies | ✅ | Posts, comentários, avaliações | P1 |
| r/books | ✅ | Posts, comentários, avaliações | P1 |
| r/music | ✅ | Posts, comentários, compartilhamento de música | P1 |
| r/AskScience | ✅ | Posts, comentários, respostas de especialistas | P1 |

**Nota:** a API do Reddit dá acesso a todos os subreddits. Estes são exemplos-chave para extração de personalidade.

---

## 5. Criação de conteúdo {#5-content-creation}

### Plataformas de blog

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | REST API/OAuth | Posts, páginas, comentários, mídia, usuários | Varia | P0 |
| WordPress.com | ✅ | REST API | Posts, comentários, likes, follows | Varia | P0 |
| Blogger | ✅ | OAuth 2.0 | Posts, comentários, páginas, usuários | Varia | P1 |
| Medium | ⚠️ | Integration token | Posts, publicações, claps | Limitada | P1 |
| Substack | ❌ | N/A | Posts, comentários, likes | Apenas RSS/scraping | P1 |
| Ghost | ✅ | Content/Admin API | Posts, páginas, tags, autores, usuários | Varia | P1 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/dia | P1 |
| TypePad | ⚠️ | JSON API | Posts, comentários | Limitada | P2 |
| Movable Type | ✅ | Data API | Posts, comentários, trackbacks | Varia | P2 |
| Squarespace | ❌ | N/A | Conteúdo de blog | Apenas scraping | P2 |
| Wix | ❌ | N/A | Conteúdo de blog | Apenas scraping | P2 |
| Weebly | ❌ | N/A | Conteúdo de blog | Apenas scraping | P2 |

### Plataformas de vídeo

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/Chave de API | Vídeos, comentários, descrições, playlists, info do canal | 10.000 unidades/dia | P0 |
| Vimeo | ✅ | OAuth | Vídeos, comentários, likes, canais | Varia | P1 |
| Dailymotion | ✅ | Chave de API | Vídeos, comentários, canais | Varia | P2 |
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat | Varia | P0 |
| Facebook Video | ✅ | Graph API | Vídeos, comentários, reações | Varia | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | Vídeos, comentários | Apenas business | P0 |
| TikTok | ⚠️ | API | Vídeos, comentários, likes | Restrita | P0 |
| PeerTube | ✅ | API | Vídeos, comentários, canais | Por instância | P1 |
| BitChute | ❌ | N/A | Vídeos, comentários | Apenas scraping | P2 |
| Rumble | ⚠️ | API | Vídeos, comentários, likes | Limitada | P1 |
| LBRY/Odysee | ✅ | SDK/API | Vídeos, comentários, tips | P2 |

### Plataformas de podcast

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | Web API | Episódios, shows, playlists | Varia | P0 |
| Apple Podcasts | ❌ | N/A | Shows, episódios | Apenas RSS/scraping | P1 |
| Google Podcasts | ⚠️ | RSS | Shows, episódios | Apenas RSS | P1 |
| SoundCloud Podcasts | ✅ | OAuth | Tracks, comentários, likes | Varia | P1 |
| Listen Notes | ✅ | API | Banco de dados de podcasts, episódios | Varia | P2 |
| Podchaser | ✅ | API | Banco de dados de podcasts, avaliações | Varia | P2 |
| Podbean | ⚠️ | API | Episódios, analytics | Limitada | P2 |
| Buzzsprout | ✅ | API | Episódios, estatísticas | Varia | P2 |
| Libsyn | ✅ | API | Episódios, estatísticas de download | Varia | P2 |

### Compartilhamento de fotos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | Fotos, comentários, likes | Apenas business | P0 |
| Flickr | ✅ | OAuth | Fotos, álbuns, comentários, favoritos | Varia | P1 |
| Imgur | ✅ | OAuth 2.0 | Imagens, álbuns, comentários | Varia | P1 |
| 500px | 🔄 | ENCERRADA | N/A | API fechada em 2018 | N/A |
| SmugMug | ✅ | OAuth | Fotos, galerias, palavras-chave | Apenas assinantes | P2 |
| DeviantArt | ⚠️ | Limitada | Deviations, comentários, favoritos | Acesso limitado | P2 |
| Pixelfed | ✅ | Mastodon API | Fotos, álbuns, comentários | ActivityPub | P1 |
| Unsplash | ✅ | API | Fotos, downloads, likes | 5000/hora | P2 |
| Pexels | ✅ | API | Fotos, vídeos | 200/hora | P2 |

---

## 6. Avaliações e opiniões {#6-reviews--opinions}

### Avaliações de produtos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | Avaliações de produtos, ratings | Apenas scraping (protegido) | P0 |
| Amazon Product Advertising | ⚠️ | API | Info de produtos, avaliações limitadas | Restrita | P1 |
| Yelp | ✅ | Chave de API | Info de negócios, avaliações, ratings | 5000 chamadas de API/dia | P1 |
| TripAdvisor | ❌ | N/A | Avaliações de hotéis/restaurantes | Apenas scraping | P1 |
| Google Reviews | ⚠️ | Places API | Avaliações de negócios, ratings | Baseada em quota | P0 |
| Trustpilot | ⚠️ | API | Avaliações, ratings | Apenas acesso business | P1 |
| ConsumerAffairs | ❌ | N/A | Avaliações de produtos/serviços | Apenas scraping | P2 |
| Sitejabber | ❌ | N/A | Avaliações de sites | Apenas scraping | P2 |
| ResellerRatings | ❌ | N/A | Avaliações de lojas | Apenas scraping | P2 |

### Avaliações de apps e software

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | Avaliações de apps, ratings | RSS limitado | P1 |
| Google Play Store | ⚠️ | Scraping | Avaliações de apps, ratings | Apenas scraping | P1 |
| Steam | ✅ | Web API | Avaliações de jogos, comentários | 100/5min | P0 |
| G2 | ❌ | N/A | Avaliações de software | Apenas scraping | P1 |
| Capterra | ❌ | N/A | Avaliações de software | Apenas scraping | P1 |
| Software Advice | ❌ | N/A | Avaliações de software | Apenas scraping | P2 |
| AlternativeTo | ✅ | API | Alternativas de software, avaliações | Varia | P1 |
| Product Hunt | ✅ | API | Lançamentos de produtos, comentários, upvotes | Varia | P1 |
| Hacker News | ✅ | API | Posts Show HN, comentários | API oficial | P0 |

### Avaliações de entretenimento

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | Avaliações de filmes, ratings | Restrita | P1 |
| Rotten Tomatoes | ⚠️ | API | Avaliações de filmes, ratings | Restrita | P1 |
| Letterboxd | ❌ | N/A | Avaliações de filmes, diário | Apenas scraping | P1 |
| Goodreads | 🔄 | Desativada em 2020 | Avaliações de livros | Sem API | P2 |
| StoryGraph | ⚠️ | API | Avaliações de livros, ratings | Limitada | P1 |
| Open Library | ✅ | JSON API | Avaliações de livros, ratings | Acesso aberto | P1 |
| LibraryThing | ⚠️ | API | Avaliações de livros, ratings | Apenas membros | P2 |
| RateYourMusic | ❌ | N/A | Avaliações de música, ratings | Apenas scraping | P1 |
| BoardGameGeek | ✅ | XML API | Avaliações de jogos, ratings | Varia | P2 |

### Avaliações de negócios locais

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | Places API | Avaliações de negócios, fotos | Baseada em quota | P0 |
| Facebook Business | ✅ | Graph API | Avaliações de páginas, ratings | Varia | P0 |
| Foursquare | ✅ | API | Tips de locais, fotos, likes | Varia | P2 |
| Swarm | ✅ | API | Check-ins, tips | Varia | P2 |
| Zomato | ✅ | API | Avaliações de restaurantes, fotos | Varia | P2 |
| OpenTable | ✅ | API | Avaliações de restaurantes | Varia | P2 |

---

## 7. Redes profissionais {#7-professional-networks}

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | Posts, comentários, perfil, conexões | Limitada | P0 |
| Behance | ⚠️ | API | Projetos, comentários, appreciations | Limitada | P1 |
| Dribbble | ✅ | v2 API | Shots, projetos, comentários, likes | Varia | P1 |
| GitHub | ✅ | API | Repos, contribuições, gists, perfil | 5000/hora | P0 |
| GitLab | ✅ | API | Repos, contribuições, issues, MRs | Varia | P0 |
| AngelList (Wellfound) | ❌ | N/A | Perfil, candidaturas | Acesso limitado | P1 |
| Crunchbase | ✅ | API | Info de empresas, funding, pessoas | Varia | P1 |
| Product Hunt | ✅ | API | Produtos, comentários, upvotes | Varia | P1 |
| IndieHackers | ⚠️ | API | Produtos, histórias de startups | Limitada | P1 |
| Meetup | ✅ | GraphQL | Eventos, RSVPs, perfis de membros | Varia | P1 |
| ResearchGate | ❌ | N/A | Pesquisa, publicações, perfil | Apenas scraping | P1 |
| Academia.edu | ❌ | N/A | Papers, perfil | Apenas scraping | P2 |
| Kaggle | ✅ | API | Kernels, discussões, datasets | Varia | P1 |
| Xing | ⚠️ | API | Perfil, posts, comentários | Alemanha/Europa | P2 |
| Viadeo | ❌ | N/A | Perfil profissional | Apenas scraping | P2 |

---

## 8. Jogos {#8-gaming}

### Plataformas de jogos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Chave da Web API | Perfil, conquistas, biblioteca de jogos, avaliações, amigos | 100/5min | P0 |
| Xbox Live | ✅ | Xbox Services API | Perfil, conquistas, clipes de jogos, social | Varia | P1 |
| PlayStation Network | ❌ | Não oficial | Troféus, perfil, atividade | Engenharia reversa | P1 |
| Nintendo Switch | ⚠️ | Não oficial | Perfil, atividade em jogos | Engenharia reversa | P1 |
| Epic Games | ✅ | API | Amigos, conquistas, dados da loja | Varia | P1 |
| Discord | ✅ | Bot token | Perfil, atividade, mensagens, servidores | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | Biblioteca de jogos, conquistas | Baseada no cliente | P1 |
| Ubisoft Connect | ❌ | N/A | Perfil, conquistas | Apenas scraping | P2 |
| EA Play/Origin | ❌ | N/A | Perfil, conquistas | Apenas scraping | P2 |
| Battle.net | ❌ | N/A | Perfil, conquistas | Apenas scraping | P1 |

### Jogos ao vivo

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat, channel points | Varia | P0 |
| Kick | ✅ | API | Streams, chat, info do canal | Crescendo | P1 |
| YouTube Gaming | ✅ | Data API | Lives, chat, VODs | 10.000 unidades/dia | P0 |
| Facebook Gaming | ✅ | Graph API | Streams, chat | Varia | P1 |
| Trovo | ⚠️ | API | Streams, chat | Limitada | P2 |

### Comunidades de jogos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Servidores Discord | ✅ | Bot token | Mensagens, reações, atividade de voz | 50/1s | P0 |
| Steam Community | ✅ | Web API | Comentários de perfil, discussões de grupos, avaliações | 100/5min | P0 |
| Steam Discussions | ✅ | Web API | Posts de fórum, comentários | 100/5min | P1 |
| Reddit r/gaming | ✅ | API | Posts, comentários, discussões | 60/min | P0 |
| ResetEra | ❌ | N/A | Posts de fórum, threads | Apenas scraping | P2 |
| NeoGAF | ❌ | N/A | Posts de fórum, threads | Apenas scraping | P2 |
| GameFAQs | ❌ | N/A | Guias de jogos, avaliações, fórum | Apenas scraping | P2 |

### Plataformas específicas de jogos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Minecraft (servidores) | ⚠️ | Variadas | Status do servidor, chat de jogadores | Dependente do servidor | P2 |
| Roblox | ⚠️ | API | Perfil, amigos, atividade em jogos | Limitada | P1 |
| Fortnite | ❌ | N/A | Estatísticas, replays | Apenas scraping | P2 |
| League of Legends | ⚠️ | API | Histórico de partidas, chat, estatísticas | Limitada | P1 |
| Valorant | ⚠️ | API | Histórico de partidas, estatísticas | Limitada | P1 |
| Overwatch | ⚠️ | API | Perfil, estatísticas, carreira | Limitada | P2 |

---

## 9. Música e entretenimento {#9-music--entertainment}

### Streaming de música

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | Playlists, tracks, artistas, histórico de escuta, tocadas recentemente | Varia | P0 |
| Apple Music | ✅ | JWT/OAuth | Biblioteca, playlists, histórico de reprodução | Varia | P0 |
| YouTube Music | ✅ | Data API | Playlists, likes, comentários | 10.000 unidades/dia | P0 |
| Last.fm | ✅ | API | Scrobbles, tracks favoritas, tags | 5 requisições/seg | P1 |
| Deezer | ✅ | OAuth | Playlists, tracks, favoritos | Varia | P1 |
| Tidal | ✅ | API | Playlists, favoritos | Varia | P2 |
| SoundCloud | ⚠️ | OAuth | Tracks, playlists, comentários, likes | Restrita | P1 |
| Bandcamp | ⚠️ | API | Coleção, wishlist, comentários | Limitada | P1 |
| Pandora | ⚠️ | API | Estações, bookmarks, feedback | Apenas parceiros | P2 |
| Napster | ⚠️ | API | Playlists, favoritos | Apenas parceiros | P2 |

### Descoberta e compartilhamento de música

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | Coleção, wantlist, ratings, listas | 1000/min | P1 |
| MusicBrainz | ✅ | XML/Web Service | Ratings, tags, coleções | 1 requisição/seg | P1 |
| RateYourMusic | ❌ | N/A | Ratings, avaliações, listas | Apenas scraping | P1 |
| Album of the Year | ❌ | N/A | Ratings, avaliações | Apenas scraping | P2 |
| Setlist.fm | ✅ | API | Setlists, shows | Varia | P2 |
| Setlist.fm | ✅ | API | Presença em shows, setlists | Varia | P2 |

---

## 10. Produtividade e conhecimento {#10-productivity--knowledge}

### Notas e gestão do conhecimento

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | Entradas de banco de dados, páginas, blocks, comentários | Varia | P0 |
| Obsidian | ⚠️ | Plugin API | Notas, vaults, links | Apenas local | P1 |
| Obsidian Publish | ❌ | N/A | Notas públicas | Apenas scraping | P1 |
| Roam Research | ⚠️ | API | Blocks, páginas, grafos | Limitada | P1 |
| Evernote | ✅ | OAuth | Notas, cadernos, tags | Varia | P1 |
| OneNote | ✅ | Graph API | Páginas, seções, cadernos | Varia | P1 |
| Bear | ❌ | N/A | Notas | Apenas local/scraping | P2 |
| Apple Notes | ⚠️ | API local | Notas, pastas | Apenas local | P2 |
| Google Keep | ✅ | REST API | Notas, labels, lembretes | Varia | P1 |
| Simplenote | ✅ | API | Notas, tags | Varia | P2 |
| Joplin | ✅ | API | Notas, cadernos, tags | Self-hosted | P2 |
| Logseq | ⚠️ | Plugin API | Blocks, páginas, grafos | Apenas local | P2 |
| Athens | ⚠️ | API | Grafo, blocks | Projeto de pesquisa | P2 |

### Gestão de projetos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/Token de API | Quadros, listas, cards, comentários, votos | Varia | P1 |
| Asana | ✅ | OAuth 2.0 | Tarefas, projetos, comentários, stories | Varia | P1 |
| Jira | ✅ | OAuth/Token de API | Issues, comentários, worklogs | Varia | P1 |
| Monday.com | ✅ | API | Quadros, itens, atualizações | Varia | P1 |
| ClickUp | ✅ | API | Tarefas, comentários, docs | Varia | P1 |
| Notion (databases) | ✅ | OAuth | Tarefas, bancos de dados, comentários | Varia | P1 |
| Airtable | ✅ | API/Base token | Registros, comentários, views | Varia | P1 |
| Smartsheet | ✅ | API | Planilhas, linhas, discussões | Varia | P2 |
| Basecamp | ✅ | API | Mensagens, comentários, to-dos | Varia | P2 |
| Todoist | ✅ | OAuth | Tarefas, comentários, projetos | Varia | P2 |
| Microsoft To Do | ✅ | Graph API | Tarefas, listas | Varia | P2 |

### Wikis e bases de conhecimento

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | Revisões de artigos, discussões, contribuições de usuários | 500 req/min | P0 |
| Fandom | ✅ | MediaWiki API | Revisões de artigos, discussões, comentários | Varia | P1 |
| Confluence | ✅ | OAuth/API | Páginas, blogs, comentários | Varia | P1 |
| GitLab Wiki | ✅ | API | Páginas de wiki, revisões | Varia | P1 |
| GitHub Wiki | ✅ | API | Páginas de wiki, revisões | 5000/hora | P0 |
| Notion (wiki) | ✅ | OAuth | Páginas, bancos de dados, comentários | Varia | P1 |
| XWiki | ✅ | REST API | Páginas, comentários, anexos | Self-hosted | P2 |
| PBworks | ✅ | API | Páginas, revisões, comentários | Varia | P2 |
| WikiSpaces | 🔄 | Encerrada | N/A | N/A | N/A |
| BookStack | ✅ | API | Páginas, capítulos, comentários | Self-hosted | P2 |

---

## 11. Sites de perguntas e respostas {#11-qa-sites}

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Stack Exchange Network | ✅ | OAuth/Chave de API | Perguntas, respostas, comentários em 170+ sites | 300/dia | P0 |
| Quora | ❌ | N/A | Perguntas, respostas, upvotes | Apenas scraping | P1 |
| Reddit (subs de Q&A) | ✅ | OAuth | Perguntas, respostas, AMAs | 60/min | P0 |
| Yahoo Answers | 🔄 | Encerrada | N/A | Apenas arquivo | P2 |
| Answers.com | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| Ask MetaFilter | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| Fluther | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| Answerbase | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| Blurtit | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| Answerbag | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| WikiAnswers | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |
| FunAdvice | ❌ | N/A | Perguntas e respostas sobre estilo de vida | Apenas scraping | P2 |
| HealthTap | ⚠️ | API | Perguntas médicas, respostas de médicos | Apenas parceiros | P2 |
| TED Conversations | ❌ | N/A | Discussões de Q&A | Apenas scraping | P2 |
| Gutefrage.net | ❌ | N/A | Q&A alemão | Apenas scraping | P2 |
| Askville | 🔄 | Desativado | N/A | N/A | N/A |

---

## 12. Apps de namoro {#12-dating-apps}

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | Bio do perfil, mensagens | Apenas engenharia reversa | P2 |
| Bumble | ❌ | N/A | Bio do perfil, prompts | Apenas engenharia reversa | P2 |
| Hinge | ❌ | N/A | Bio do perfil, likes, comentários | Apenas engenharia reversa | P2 |
| OkCupid | ❌ | N/A | Perfil, respostas, ensaios | Apenas engenharia reversa | P2 |
| Match.com | ❌ | N/A | Perfil, ensaios | Apenas engenharia reversa | P2 |
| Plenty of Fish | ❌ | N/A | Perfil, posts de fórum | Apenas engenharia reversa | P2 |
| Grindr | ❌ | N/A | Perfil, mensagens | Apenas engenharia reversa | P2 |
| HER | ❌ | N/A | Perfil, posts | Apenas engenharia reversa | P2 |
| Lex | ❌ | N/A | Anúncios pessoais | Apenas scraping | P2 |
| Feeld | ❌ | N/A | Perfil, desejos | Apenas engenharia reversa | P2 |
| Ashley Madison | ❌ | N/A | Perfil | Apenas scraping | P2 |
| Badoo | ❌ | N/A | Perfil | Apenas scraping | P2 |
| Coffee Meets Bagel | ❌ | N/A | Perfil | Apenas scraping | P2 |
| Hily | ❌ | N/A | Perfil | Apenas scraping | P2 |

**Nota:** a maioria dos apps de namoro não oferece APIs públicas. O acesso geralmente exige engenharia reversa ou pode violar os termos de serviço.

---

## 13. Classificados e marketplaces {#13-classifieds--marketplaces}

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/Chave de API | Anúncios, perfis de vendedores, feedback | Varia | P1 |
| Amazon Seller | ✅ | SP-API OAuth | Anúncios de vendedores, feedback, Q&A | Varia | P0 |
| Etsy | ✅ | OAuth 2.0 | Anúncios da loja, avaliações, seção sobre | Varia | P1 |
| MercardoLibre | ✅ | API | Anúncios, info de vendedores, perguntas | Varia | P1 |
| Craigslist | ❌ | N/A | Posts, respostas de vendedores | Apenas scraping (difícil) | P2 |
| Facebook Marketplace | ⚠️ | Graph API | Anúncios, mensagens de vendedores | Limitada | P1 |
| Gumtree | ❌ | N/A | Anúncios, info de vendedores | Apenas scraping | P2 |
| OLX | ⚠️ | API | Anúncios, info de vendedores | Regional | P2 |
| Wallapop | ❌ | N/A | Anúncios, chat | Apenas scraping | P2 |
| OfferUp | ❌ | N/A | Anúncios, info de vendedores | Apenas scraping | P2 |
| Letgo | 🔄 | Fundida | Fundida com o OfferUp | N/A | N/A |
| Poshmark | ❌ | N/A | Anúncios, closet do vendedor | Apenas scraping | P2 |
| Depop | ❌ | N/A | Anúncios, perfil do vendedor | Apenas scraping | P2 |
| Mercari | ❌ | N/A | Anúncios, feedback de vendedores | Apenas scraping | P2 |
| ThredUP | ❌ | N/A | Anúncios | Apenas scraping | P2 |
| AliExpress | ✅ | API | Anúncios, feedback de vendedores | Varia | P1 |
| Alibaba | ✅ | API | Anúncios, info de vendedores | Varia | P1 |

---

## 14. Educação {#14-education}

### Plataformas de aprendizado online

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | Partner API | Cursos, avaliações, discussões, peer reviews | Apenas parceiros | P1 |
| edX | ⚠️ | Partner API | Cursos, discussões, wiki | Apenas parceiros | P1 |
| Udemy | ⚠️ | Instructor API | Cursos, avaliações, perguntas, respostas | Apenas instrutores | P1 |
| Khan Academy | ✅ | API | Exercícios, discussões, progresso do usuário | Varia | P1 |
| Codecademy | ⚠️ | API | Cursos, exercícios, posts de fórum | Apenas enterprise | P1 |
| Pluralsight | ⚠️ | API | Cursos, avaliações | Apenas enterprise | P2 |
| LinkedIn Learning | ⚠️ | API | Cursos, Q&A | Apenas enterprise | P1 |
| Skillshare | ❌ | N/A | Cursos, projetos, discussões | Apenas scraping | P2 |
| Udacity | ⚠️ | API | Cursos, avaliações de projetos | Apenas parceiros | P2 |
| FutureLearn | ❌ | N/A | Cursos, discussões | Apenas scraping | P2 |
| MasterClass | ❌ | N/A | Cursos | Apenas scraping | P2 |
| Domestika | ❌ | N/A | Cursos, projetos, comentários | Apenas scraping | P2 |
| Brilliant | ❌ | N/A | Cursos, discussões | Apenas scraping | P2 |
| DataCamp | ⚠️ | API | Cursos, exercícios, projetos | Apenas enterprise | P2 |
| Educative | ❌ | N/A | Cursos | Apenas scraping | P2 |
| Frontend Masters | ❌ | N/A | Cursos, Q&A | Apenas scraping | P2 |

### Fóruns de discussão de MOOCs

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | Partner API | Posts de discussão, peer reviews | Apenas parceiros | P1 |
| edX Forums | ⚠️ | Partner API | Threads de discussão, comentários | Apenas parceiros | P1 |
| Udemy Q&A | ⚠️ | Instructor API | Perguntas do curso, respostas | Apenas instrutores | P1 |
| Khan Academy | ✅ | API | Comentários de vídeos, tips, perguntas | Varia | P1 |
| Codecademy Forums | ⚠️ | API | Posts de fórum, respostas | Apenas enterprise | P2 |

### Comunidades educacionais

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | Q&A, soluções de livros didáticos | Apenas scraping | P1 |
| Quizlet | ⚠️ | API | Flashcards, study sets, turmas | Limitada | P2 |
| Course Hero | ❌ | N/A | Documentos de estudo, Q&A | Apenas scraping | P2 |
| Brainly | ❌ | N/A | Q&A, explicações | Apenas scraping | P1 |
| Bartleby | ❌ | N/A | Q&A, soluções de livros didáticos | Apenas scraping | P2 |
| Numerade | ❌ | N/A | Explicações em vídeo, Q&A | Apenas scraping | P2 |
| Wyzant | ❌ | N/A | Q&A | Apenas scraping | P2 |
| SparkNotes | ❌ | N/A | Guias de estudo, fóruns | Apenas scraping | P2 |

---

## 15. Plataformas de nicho e arquivadas {#15-niche--archived-platforms}

### Plataformas sociais arquivadas (dados históricos)

| Plataforma | Status | Método de acesso | Tipos de dados | Prioridade |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | Arquivo/scraping | Perfil, posts, mensagens, música | P2 |
| LiveJournal | ✅ | API | Entradas de diário, comentários, interesses | P1 |
| GeoCities | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Angelfire | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Tripod | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Friendster | 🔄 | Arquivo | Perfil, testimonials, mensagens | P2 |
| Orkut | 🔄 | Arquivo | Perfil, scraps, comunidades | P2 |
| Google+ | 🔄 | Arquivo (limitado) | Perfil, posts, comentários | P2 |
| Vine | 🔄 | Arquivo (limitado) | Vídeos, comentários | P2 |
| Periscope | 🔄 | Arquivo | Transmissões, comentários | P2 |

### Plataformas de interesses de nicho

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Ravelry (tricô) | ❌ | N/A | Projetos, patterns, posts de fórum | Apenas scraping | P2 |
| Wattpad (escrita) | ⚠️ | API | Histórias, comentários, listas de leitura | Limitada | P2 |
| Archive of Our Own | ❌ | N/A | Fanfiction, comentários, kudos | Apenas scraping | P2 |
| FanFiction.net | ❌ | N/A | Fanfiction, avaliações | Apenas scraping | P2 |
| DeviantArt | ⚠️ | API | Deviations, comentários, favoritos | Limitada | P2 |
| FurAffinity | ❌ | N/A | Arte, comentários, favoritos | Apenas scraping | P2 |
| Newgrounds | ⚠️ | API | Arte, jogos, filmes, avaliações | Limitada | P2 |
| itch.io | ✅ | API | Jogos, comentários, devlogs | Varia | P2 |
| RPGGeek | ✅ | XML API | Jogos, ratings, geeklists | Varia | P2 |
| BoardGameGeek | ✅ | XML API | Jogos, ratings, geeklists | Varia | P2 |
| VideoGameGeek | ✅ | XML API | Jogos, ratings | Varia | P2 |
| RPG.net | ❌ | N/A | Avaliações, posts de fórum | Apenas scraping | P2 |

### Comunidades especializadas

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | Posts de fórum, threads de conversa | Apenas scraping | P2 |
| BabyCenter | ❌ | N/A | Posts da comunidade, birth clubs | Apenas scraping | P2 |
| CafeMom | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| TripAdvisor Forums | ❌ | N/A | Posts de fórum, respostas | Apenas scraping | P2 |
| CruiseCritic | ❌ | N/A | Posts de fórum, avaliações | Apenas scraping | P2 |
| FlyerTalk | ❌ | N/A | Posts de fórum | Apenas scraping | P2 |
| FatWallet | 🔄 | Arquivado | Posts de fórum | Apenas arquivo | P2 |
| Slickdeals | ✅ | API | Promoções, comentários, votos | Varia | P2 |
| DealNews | ❌ | N/A | Promoções, comentários | Apenas scraping | P2 |
| Woot | ❌ | N/A | Promoções, fóruns | Apenas scraping | P2 |
| Kotaku (tips) | ✅ | Linha de tips | Notícias de jogos, tips | Envio por e-mail | P2 |
| Rede Gawker | 🔄 | Arquivada | Posts de blog, comentários | Apenas arquivo | P2 |

### Política e ativismo

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | Petições, assinaturas, justificativas | Varia | P1 |
| Avaaz | ❌ | N/A | Campanhas, ações, comentários | Apenas scraping | P2 |
| MoveOn | ❌ | N/A | Petições, comentários | Apenas scraping | P2 |
| Care2 | ❌ | N/A | Petições, comentários | Apenas scraping | P2 |
| Subs políticos do Reddit | ✅ | API | Posts, comentários | 60/min | P0 |

### Comunidades de hobbies e artesanato

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | Projetos, comentários, favoritos | Varia | P2 |
| Hackster.io | ✅ | API | Projetos, comentários, logs | Varia | P2 |
| Hackaday | ❌ | N/A | Projetos, comentários | Apenas scraping | P2 |
| Thingiverse | ✅ | API | Modelos 3D, comentários, makes | Varia | P2 |
| Cults3D | ❌ | N/A | Modelos 3D, comentários | Apenas scraping | P2 |
| Printables | ❌ | N/A | Modelos 3D, comentários | Apenas scraping | P2 |
| Pinterest | ✅ | OAuth | Pins, quadros, comentários | 1000/hora | P1 |
| Houzz | ❌ | N/A | Fotos, discussões | Apenas scraping | P2 |
| Apartment Therapy | ❌ | N/A | Tours de casas, comentários | Apenas scraping | P2 |
| Comunidades de brechós | ❌ | Variadas | Achados, discussões | Apenas scraping | P2 |

---

## 16. Plataformas regionais {#16-regional-platforms}

### China

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | Mini-program API | Moments, mensagens, mini-programs | Apenas China | P1 |
| Weibo | ✅ | Open Platform API | Posts, comentários, likes, reposts | Varia | P1 |
| Douyin (TikTok China) | ⚠️ | API | Vídeos, comentários, likes | Apenas China | P1 |
| Xiaohongshu (RED) | ❌ | N/A | Posts, comentários, avaliações | Apenas scraping | P1 |
| Kuaishou | ⚠️ | API | Vídeos, comentários, likes | Apenas China | P2 |
| Bilibili | ✅ | API | Vídeos, comentários, danmaku | Varia | P1 |
| Zhihu | ⚠️ | API | Perguntas, respostas, artigos | Limitada | P1 |
| Youku | ⚠️ | API | Vídeos, comentários | Limitada | P2 |
| QQ | ⚠️ | API | Mensagens, posts no Qzone | Apenas China | P1 |
| Douban | ✅ | API | Avaliações, discussões, grupos | Varia | P1 |
| Baidu Tieba | ❌ | N/A | Posts de fórum, comentários | Apenas scraping | P1 |
| Dianping | ⚠️ | API | Avaliações, fotos, tips | Apenas China | P1 |

### Rússia

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| VKontakte (VK) | ✅ | OAuth | Posts, mensagens, grupos, comentários | Varia | P1 |
| Odnoklassniki | ⚠️ | API | Posts, grupos, comentários | Limitada | P2 |
| Yandex Zen | ❌ | N/A | Posts, comentários, likes | Apenas scraping | P2 |
| Telegram (Rússia) | ✅ | Bot API | Mensagens, canais, grupos | 30/1s | P0 |

### Japão

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | Messaging API | Mensagens, posts de timeline | Varia | P1 |
| Mixi | ✅ | Graph API | Posts de diário, comentários | Apenas Japão | P2 |
| Ameblo | ❌ | N/A | Posts de blog, comentários | Apenas scraping | P2 |
| Peing | ❌ | N/A | Perguntas, respostas | Apenas scraping | P2 |

### Coreia do Sul

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | Plus Friend API | Mensagens, perfil | Apenas Coreia | P1 |
| Naver | ✅ | API | Posts de blog, discussões no Cafe | Varia | P1 |
| Naver Cafe | ✅ | API | Posts de fórum, comentários | Varia | P1 |
| Naver Band | ✅ | API | Posts de band, comentários | Varia | P2 |

### Sudeste Asiático

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Zalo (Vietnã) | ✅ | API | Mensagens, posts | Apenas Vietnã | P2 |
| Shopee | ⚠️ | API | Anúncios, avaliações | Regional | P1 |
| Lazada | ⚠️ | API | Anúncios, avaliações | Regional | P1 |
| Tokopedia | ⚠️ | API | Anúncios, avaliações | Indonésia | P2 |
| Bukalapak | ❌ | N/A | Anúncios, avaliações | Indonésia | P2 |

### Índia

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Moj | ❌ | N/A | Vídeos, comentários | Apenas scraping | P2 |
| Chingari | ❌ | N/A | Vídeos, comentários | Apenas scraping | P2 |
| Koo | ⚠️ | API | Posts, comentários | Limitada | P2 |

### Outras regionais

| Plataforma | Região | API | Tipos de dados | Prioridade |
|----------|--------|-----|------------|----------|
| Xing | DACH | ⚠️ | Perfil profissional, posts | P2 |
| Viadeo | França | ❌ | Perfil profissional | P2 |
| VK | Rússia | ✅ | Posts sociais, mensagens | P1 |
| Odnoklassniki | Rússia | ⚠️ | Posts, grupos | P2 |
| Skyrock | França | ❌ | Posts de blog, perfil | P2 |
| Netlog | Global (extinta) | 🔄 | Apenas arquivo | P2 |

---

## 17. Descentralizadas/Fediverso {#17-decentralizedfediverse}

### Plataformas ActivityPub

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | REST API | Toots, respostas, boosts, favoritos, listas | Por instância | P0 |
| Lemmy | ✅ | API | Posts, comentários, comunidades, votos | Por instância | P1 |
| PeerTube | ✅ | API | Vídeos, comentários, canais, follows | Por instância | P1 |
| Pixelfed | ✅ | Mastodon API | Fotos, álbuns, comentários, likes | Por instância | P1 |
| Friendica | ✅ | API | Posts, comentários, fotos | Por instância | P1 |
| Pleroma | ✅ | Mastodon API | Posts, reações, conversas | Por instância | P1 |
| Misskey | ✅ | API | Posts, reações, drive | Por instância | P1 |
| Funkwhale | ✅ | REST API | Tracks, playlists, favoritos | Por instância | P2 |
| WriteFreely | ✅ | API | Posts de blog, comentários | Por instância | P2 |
| Plume | ✅ | API | Posts de blog, artigos, likes | Por instância | P2 |
| Mobilizon | ✅ | API | Eventos, comentários, grupos | Por instância | P2 |
| BookWyrm | ✅ | API | Livros, avaliações, citações | Por instância | P2 |
| Prismo | ✅ | API | Posts, comentários, boosts | Por instância | P2 |
| Hubzilla | ✅ | API | Posts, artigos, canais | Federação | P2 |
| Diaspora* | ⚠️ | API | Posts, comentários, aspects | Limitada | P2 |

### Outras descentralizadas

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | Mensagens, salas, presença, reações | Federação | P0 |
| Scuttlebutt | ✅ | Protocolo | Mensagens, posts, follows | Rede P2P | P2 |
| Solid | ✅ | PODs | Pods de dados, apps | Descentralizado | P2 |
| IPFS | ✅ | API | Conteúdo distribuído | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocolo | Mensagens sociais, feeds | P2P | P2 |
| Nostr | ✅ | Protocolo | Notas, reações, pagamentos zap | P2P | P1 |
| Bluesky | ✅ | AT Protocol | Posts, likes, follows | Federação | P0 |
| Farcaster | ✅ | Protocolo | Casts, reações, dados de usuários | Federação | P1 |

---

## 18. Outras categorias {#18-other-categories}

### Serviços de bookmarking

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | Bookmarks, coleções, highlights | Varia | P1 |
| Pocket | ✅ | OAuth 2.0 | Itens salvos, tags, favoritos | Varia | P1 |
| Diigo | ✅ | Chave de API | Bookmarks, highlights, anotações | Varia | P1 |
| Pinterest | ✅ | OAuth 2.0 | Pins, quadros, comentários, seções | 1000/hora | P1 |
| Delicious | 🔄 | Limitada | Bookmarks, tags | Apenas arquivo | P2 |
| Instapaper | ✅ | API | Bookmarks, highlights, notas | Varia | P1 |
| Save to Notion | ⚠️ | Não oficial | Bookmarks via Notion | Via API do Notion | P1 |

### Agregadores de notícias

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | API oficial | Posts, comentários, upvotes | Firebase API | P0 |
| Reddit | ✅ | OAuth | Posts, comentários, upvotes | 60/min | P0 |
| Digg | ⚠️ | API | Posts, comentários | Limitada | P2 |
| Slashdot | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Fark | ❌ | N/A | Posts, comentários | Apenas scraping | P2 |
| Flipboard | ❌ | N/A | Revistas curadas, artigos | Apenas scraping | P2 |
| Google News | ✅ | RSS/API | Notícias | RSS/API | P1 |
| Apple News | ❌ | N/A | Notícias | Apenas scraping | P2 |
| Feedly | ✅ | API | Artigos salvos, tags | Varia | P1 |
| Inoreader | ✅ | API | Artigos salvos, tags | Varia | P1 |

### Saúde e fitness

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | Atividades, sono, batimentos, registro alimentar, social | Varia | P1 |
| Strava | ✅ | OAuth 2.0 | Atividades, comentários, kudos, clubes | Varia | P1 |
| MyFitnessPal | ⚠️ | Partner API | Diário alimentar, exercícios, peso | Apenas parceiros | P1 |
| Apple HealthKit | ✅ | API iOS | Dados de saúde, treinos | Apenas iOS | P1 |
| Google Fit | ⚠️ | Descontinuando em 2026 | Atividades, metas | Migração para Health Connect | P1 |
| Health Connect (Android) | ✅ | API | Dados de saúde, atividades | Apenas Android | P1 |
| RunKeeper | ❌ | Apenas parceiros | Atividades, social | Apenas parceiros | P2 |
| MapMyFitness | ✅ | API | Treinos, rotas, comentários | Varia | P1 |
| Endomondo | 🔄 | Encerrada | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | Atividades, métricas de saúde, social | Varia | P1 |
| Withings | ✅ | API | Métricas de saúde, sono | Varia | P2 |
| Whoop | ✅ | API | Recuperação, strain, sono | Acesso de membros | P2 |
| Oura Ring | ✅ | API | Sono, atividade, dados de saúde | Acesso de membros | P2 |

### Viagens

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | Avaliações, posts de fórum | Apenas scraping | P1 |
| Airbnb | ⚠️ | API limitada | Anúncios, avaliações | Apenas parceiros | P1 |
| Booking.com | ❌ | N/A | Anúncios, avaliações | Apenas scraping | P1 |
| Expedia | ⚠️ | API | Anúncios, avaliações | Apenas parceiros | P2 |
| Yelp | ✅ | Chave de API | Avaliações, tips, fotos, check-ins | 5000/dia | P1 |
| Foursquare | ✅ | API | Tips de locais, fotos, likes | Varia | P2 |
| Lonely Planet | ❌ | N/A | Guias, posts de fórum | Apenas scraping | P2 |
| NomadList | ❌ | N/A | Avaliações de cidades, fórum | Apenas scraping | P2 |
| Couchsurfing | ❌ | N/A | Perfil, referências | Apenas scraping | P2 |
| Trustpilot (viagens) | ⚠️ | API | Avaliações | Apenas business | P2 |

### Vagas e carreira

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | Publisher API | Vagas, avaliações de empresas | Apenas parceiros | P1 |
| LinkedIn | ✅ | OAuth 2.0 | Perfil de vagas, posts, artigos | Limitada | P0 |
| Glassdoor | 🔄 | Desativada | Avaliações de empresas, salários | N/A | P2 |
| Monster | ⚠️ | API | Vagas | Apenas parceiros | P2 |
| ZipRecruiter | ⚠️ | API | Vagas | Apenas parceiros | P2 |
| CareerBuilder | ⚠️ | API | Vagas | Apenas parceiros | P2 |
| Dice | ⚠️ | API | Vagas de tecnologia | Apenas parceiros | P2 |
| Hired | ⚠️ | API | Matches de vagas | Apenas parceiros | P2 |
| AngelList (Wellfound) | ⚠️ | API | Vagas de startups, perfis | Limitada | P1 |
| Remote OK | ❌ | N/A | Vagas remotas | Apenas scraping | P2 |
| We Work Remotely | ❌ | N/A | Vagas remotas | Apenas scraping | P2 |
| Stack Overflow Jobs | 🔄 | Desativado | Vagas para desenvolvedores | N/A | N/A |

### Imóveis

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | Anúncios, avaliações | Apenas scraping/agregadores de API | P1 |
| Redfin | ❌ | N/A | Anúncios, avaliações de corretores | Apenas scraping/agregadores de API | P1 |
| Realtor.com | ❌ | N/A | Anúncios, avaliações de corretores | Apenas scraping/agregadores de API | P1 |
| Trulia | ❌ | N/A | Anúncios, avaliações | Apenas scraping/agregadores de API | P1 |
| Apartments.com | ❌ | N/A | Anúncios, avaliações | Apenas scraping | P2 |
| HotPads | ❌ | N/A | Anúncios | Apenas scraping | P2 |
| Zumper | ❌ | N/A | Anúncios, avaliações | Apenas scraping | P2 |
| Rightmove | ❌ | N/A | Anúncios (Reino Unido) | Apenas scraping | P2 |
| Zoopla | ❌ | N/A | Anúncios (Reino Unido) | Apenas scraping | P2 |

### Finanças e dinheiro

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | Encerrada | N/A | N/A | N/A |
| YNAB | ❌ | N/A | Categorias de orçamento, transações | Apenas toolkit | P2 |
| Personal Capital (Empower) | ❌ | N/A | Carteira de investimentos | Apenas scraping | P2 |
| Credit Karma | ❌ | N/A | Perfil financeiro | Apenas scraping | P2 |
| Robinhood | ⚠️ | Não oficial | Trades, watchlist | Engenharia reversa | P2 |
| Public.com | ⚠️ | API | Trades, feed social | Limitada | P2 |
| eToro | ⚠️ | API | Trades, feed social | Limitada | P2 |
| Reddit r/personalfinance | ✅ | API | Posts, comentários, conselhos | 60/min | P1 |
| Reddit r/financialindependence | ✅ | API | Posts, comentários | 60/min | P1 |

### Eventos e ingressos

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | Eventos, participantes, pedidos | Varia | P1 |
| Meetup | ✅ | GraphQL | Eventos, RSVPs, perfis de membros | Varia | P1 |
| Ticketmaster | ✅ | API | Eventos, ingressos | Varia | P1 |
| Facebook Events | ✅ | Graph API | Eventos, RSVPs, interessados | Varia | P1 |
| Discord Events | ✅ | Bot API | Eventos agendados, RSVPs | Varia | P1 |
| TicketLeap | ⚠️ | API | Eventos, participantes | Varia | P2 |
| Universe | ⚠️ | API | Eventos, participantes | Varia | P2 |
| Brown Paper Tickets | ⚠️ | API | Eventos | Varia | P2 |

### Comida e restaurantes

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | Chave de API | Avaliações, fotos, tips, check-ins | 5000/dia | P1 |
| Zomato | ✅ | API | Avaliações, fotos, ratings | Varia | P2 |
| OpenTable | ✅ | API | Info de restaurantes, avaliações | Varia | P2 |
| Foursquare | ✅ | API | Tips de locais, fotos | Varia | P2 |
| TripAdvisor | ❌ | N/A | Avaliações de restaurantes | Apenas scraping | P1 |
| Google Places | ✅ | Places API | Avaliações, fotos | Baseada em quota | P0 |
| UberEats | ❌ | N/A | Anúncios de restaurantes, avaliações | Apenas scraping | P2 |
| DoorDash | ❌ | N/A | Anúncios de restaurantes, avaliações | Apenas scraping | P2 |
| Grubhub | ❌ | N/A | Anúncios de restaurantes, avaliações | Apenas scraping | P2 |

### Livros e leitura

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | Desativada em 2020 | Avaliações, ratings | N/A | P2 |
| Open Library | ✅ | JSON API | Dados de livros, avaliações, edições | Aberta | P1 |
| LibraryThing | ⚠️ | API | Livros, avaliações, ratings | Apenas membros | P2 |
| StoryGraph | ⚠️ | API | Livros, avaliações, ratings | Limitada | P1 |
| Amazon Books | ❌ | N/A | Avaliações, ratings | Scraping bloqueado | P1 |
| Google Books | ✅ | API | Livros, avaliações | Varia | P1 |
| WorldCat | ✅ | API | Acervos de bibliotecas, listas | Varia | P2 |
| OverDrive/Libby | ❌ | N/A | Livros emprestados | Apenas bibliotecas | P2 |

### Design e criação

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | Arquivos, comentários, reações | Varia | P1 |
| Canva | ✅ | Connect API | Designs, comentários, brand kits | Varia | P1 |
| Adobe CC | ✅ | Library API | Ativos criativos | Varia | P2 |
| Sketch | ✅ | Plugin API | Documentos, comentários | Apenas Mac | P1 |
| Dribbble | ✅ | v2 API | Shots, projetos, comentários, likes | Varia | P1 |
| Behance | ⚠️ | API | Projetos, comentários, appreciations | Limitada | P1 |
| ArtStation | ❌ | N/A | Obras de arte, comentários | Apenas scraping | P2 |
| Sketchfab | ✅ | API | Modelos 3D, comentários | Varia | P2 |

### Blockchain e cripto

| Plataforma | API | Auth | Tipos de dados | Limites de taxa | Prioridade |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NODE | Transações, smart contracts, mensagens | Varia | P1 |
| Bitcoin | ✅ | RPC/NODE | Transações, endereços de carteira | Varia | P1 |
| Etherscan | ✅ | API | Transações, interações com contratos | Varia | P1 |
| Blockchain.com | ✅ | API | Transações de carteira, endereços | Varia | P1 |
| BlockCypher | ✅ | API | Transações, endereços | Varia | P2 |
| Chainalysis | ✅ | API | Análise de transações, risk scoring | Enterprise | P2 |
| Nansen | ✅ | API | Rotulação de carteiras, transações | Paga | P2 |
| Dune Analytics | ✅ | API | Resultados de queries, dashboards | Varia | P2 |
| Lens Protocol | ✅ | GraphQL | Posts, comentários, follows, perfis | Varia | P1 |
| Farcaster | ✅ | Protocolo | Casts, reações, dados de usuários | Varia | P1 |

---

## Estatísticas resumidas

**Total de serviços catalogados: 500+**

### Por categoria:

| Categoria | Contagem |
|----------|-------|
| Redes sociais | 50+ |
| Plataformas de desenvolvedores | 40+ |
| Plataformas de comunicação | 60+ |
| Fóruns e comunidades | 50+ |
| Criação de conteúdo | 40+ |
| Avaliações e opiniões | 30+ |
| Redes profissionais | 20+ |
| Jogos | 30+ |
| Música e entretenimento | 20+ |
| Produtividade e conhecimento | 40+ |
| Sites de perguntas e respostas | 20+ |
| Apps de namoro | 20+ |
| Classificados e marketplaces | 20+ |
| Educação | 20+ |
| Plataformas de nicho e arquivadas | 100+ |
| Plataformas regionais | 30+ |
| Descentralizadas/Fediverso | 20+ |
| Outras categorias | 30+ |

### Por disponibilidade de API:

| Status | Contagem | Porcentagem |
|--------|-------|------------|
| API completa (✅) | 200+ | ~40% |
| API limitada (⚠️) | 100+ | ~20% |
| Sem API oficial (❌) | 150+ | ~30% |
| Descontinuada/Encerrada (🔄) | 50+ | ~10% |

---

## Prioridades de implementação

### Prioridade 0 (implementar primeiro)

Estas plataformas têm:
- APIs bem documentadas e estáveis
- Alto engajamento de usuários e conteúdo expressivo
- Limites de taxa razoáveis
- Métodos de autenticação claros

**Principais plataformas P0:**
- Twitter/X, Reddit, GitHub, Stack Exchange, Discord, YouTube, Gmail, LinkedIn, Steam, Wikipedia, Medium, Telegram, Slack, Google Workspace, Mastodon

### Prioridade 1 (importante)

Estas plataformas têm:
- APIs disponíveis (com algumas restrições)
- Bom conteúdo para extração de personalidade
- Complexidade de implementação moderada

### Prioridade 2 (desejável)

Estas plataformas:
- Têm APIs oficiais limitadas ou inexistentes
- Exigem scraping (possíveis questões jurídicas/técnicas)
- Têm bases de usuários menores
- Estão arquivadas ou são históricas

---

## Notas de implementação

1. **Métodos de autenticação:**
   - OAuth 2.0 é o padrão mais comum
   - Tokens de acesso pessoal para plataformas de desenvolvedores
   - Chaves de API para integrações mais simples
   - Algumas plataformas exigem aprovação de parceiro/aplicação

2. **Rate limiting:**
   - Sempre respeite os limites de taxa
   - Implemente backoff exponencial para tentativas
   - Faça cache das respostas sempre que possível
   - Considere limites por usuário vs. por aplicação

3. **Padrões de acesso a dados:**
   - O acesso a dados históricos varia significativamente
   - Considerações de acesso em tempo real vs. em lote
   - Algumas plataformas exigem consentimento do usuário por tipo de dado
   - Os limites de taxa podem afetar os prazos de coleta de dados

4. **Jurídico e ético:**
   - Revise os termos de serviço de cada plataforma
   - Respeite as configurações de privacidade dos usuários
   - Implemente políticas adequadas de retenção de dados
   - Considere a conformidade com GDPR/CCPA

5. **Considerações técnicas:**
   - Estabilidade e versionamento de APIs
   - Disponibilidade de webhooks para dados em tempo real
   - Capacidades de exportação em massa
   - Estratégias de paginação para grandes conjuntos de dados

---

## Recursos de diretórios de APIs

Para descobrir APIs adicionais:

- [API.guru](https://api.guru/) - Wikipédia das APIs
- [ProgrammableWeb](https://www.programmableweb.com/) - Diretório de APIs
- [RapidAPI](https://rapidapi.com/) - Marketplace de APIs
- [Public APIs](https://publicapis.dev/) - Lista curada de APIs públicas
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) - Repositório no GitHub

---

## Contribuindo

Este catálogo é um documento vivo. Para adicionar novos serviços:

1. Inclua o nome da plataforma
2. Status de disponibilidade da API
3. Método de autenticação
4. Tipos de dados disponíveis
5. Limites de taxa
6. Nível de prioridade

Envie adições via pull request ou issue no repositório do Idiomark.

---

*Versão do documento: 1.0*
*Última atualização: 10/02/2026*
*Total de serviços: 500+*

---

## Fontes

### Fontes de pesquisa

- [10 Best Unified Social Media APIs for Developers in 2026 - Outstand](https://www.outstand.so/blog/best-unified-social-media-apis-for-devs)
- [10 Best Social Media APIs for Developers [2026 Comparison]](https://getlate.dev/blog/top-10-social-media-apis-for-developers)
- [Top 5 Social Media API for Data Collection and Analytics in 2026](https://www.cm-alliance.com/cybersecurity-blog/top-5-social-media-api-for-data-collection-and-analytics-in-2026)
- [The Ultimate Guide to the Best Social Media Scraping APIs in 2026](https://sociavault.com/blog/best-social-media-scraping-apis-2026)
- [Instagram Graph API: Complete Developer Guide for 2026](https://elfsight.com/blog/instagram-graph-api-complete-developer-guide-for-2026)
- [Top Twitter/X Data API Providers Compared (2026)](https://netrows.com/blog/top-twitter-x-data-api-providers-2026)
- [Stack Exchange API - Official Documentation](https://api.stackexchange.com/)
- [Stack Exchange Sites Directory](https://stackexchange.com/sites)
- [YouTube Data API v3 - Google Developers](https://developers.google.com/youtube/v3)
- [WordPress REST API - Developer Resources](https://developer.wordpress.org/rest-api/)
- [Medium API Documentation - GitHub](https://github.com/Medium/medium-api-docs)
- [Blogger API v3 - Google Developers](https://developers.google.com/blogger)
- [Steam Web API - Valve](https://steamcommunity.com/dev)
- [Steamworks Documentation](https://partner.steamgames.com/doc/webapi_overview)
- [Twitch API Documentation](https://dev.twitch.tv/docs)
- [Discord Developer Portal](https://discord.com/developers/docs)
- [Slack API Documentation](https://api.slack.com/)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Signal - No Public API](https://signal.org/)
- [Notion API Documentation](https://developers.notion.com/)
- [Figma Developer Documentation](https://developers.figma.com/)
- [Canva Developer Documentation](https://www.canva.dev/docs/connect/)
- [Dribbble API v2](https://developer.dribbble.com/)
- [Spotify Web API](https://developer.spotify.com/documentation/web-api)
- [Apple Music API - Apple Developer](https://developer.apple.com/documentation/applemusicapi)
- [Last.fm API](https://www.last.fm/api)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
- [GitLab REST API Documentation](https://docs.gitlab.com/api/rest/)
- [Dev.to API Documentation](https://developers.forem.com/api)
- [Hacker News Official API](https://github.com/HackerNews/API)
- [Reddit API Documentation](https://www.reddit.com/dev/api/)
- [Mastodon API Documentation](https://docs.joinmastodon.org/)
- [Matrix Application Service API](https://matrix.org/docs/spec/application_service/r0.1.2)
- [Eventbrite API Documentation](https://www.eventbrite.com/platform/)
- [Meetup GraphQL API](https://www.meetup.com/graphql/)
- [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
- [Yelp Fusion API](https://docs.developer.yelp.com/)
- [Fitbit Web API](https://dev.fitbit.com/)
- [Strava API v3](https://developers.strava.com/)
- [Wikipedia/MediaWiki API](https://www.mediawiki.org/wiki/API)
- [LinkedIn API Documentation](https://learn.microsoft.com/en-us/linkedin/)
- [Twitch Developer Documentation](https://dev.twitch.tv/docs)
- [Kick Developer Portal](https://dev.kick.com/)
- [Threads API - Meta for Developers](https://developers.facebook.com/docs/threads/)
- [BlueSky API Documentation](https://docs.bsky.app/)
- [VK API Documentation](https://dev.vk.com/en/reference)
- [LINE Developers](https://developers.line.biz/en/)
- [NAVER Developers](https://developers.naver.com/)
- [Weibo Open Platform](https://open.weibo.com/)
- [Funkwhale API Documentation](https://docs.funkwhale.audio/)
- [Friendica API Documentation](https://wiki.friendi.ca/docs/api)
- [Misskey API Documentation](https://misskey-hub.net/en/docs/for-developers/api/)
- [Pleroma API Documentation](https://api.pleroma.social/)
- [Pixelfed API Documentation](https://docs.pixelfed.org/technical-documentation/api/)
- [Lemmy Documentation](https://join-lemmy.org/docs/)
- [PeerTube Documentation](https://docs.joinpeertube.org/)
- [Fediverse.Party](https://fediverse.party/)

### Recursos adicionais

- Portais de desenvolvedores e documentações específicas de cada plataforma
- Wrappers e bibliotecas de API mantidos pela comunidade
- Pesquisas acadêmicas sobre APIs de redes sociais e acesso a dados
- Relatórios do setor sobre disponibilidade e restrições de APIs
