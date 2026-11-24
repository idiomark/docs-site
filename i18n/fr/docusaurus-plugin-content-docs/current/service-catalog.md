# Idiomark — Catalogue des services

**Catalogue complet de plus de 500 sources de données pour l'extraction de personnalité**

*Généré pour Idiomark (Personality Compression Protocol)*

---

## Table des matières

1. [Réseaux sociaux (50+)](#1-social-media)
2. [Plateformes de développement (40+)](#2-developer-platforms)
3. [Plateformes de communication (60+)](#3-communication-platforms)
4. [Forums et communautés (50+)](#4-forums--communities)
5. [Création de contenu (40+)](#5-content-creation)
6. [Avis et opinions (30+)](#6-reviews--opinions)
7. [Réseaux professionnels (20+)](#7-professional-networks)
8. [Gaming (30+)](#8-gaming)
9. [Musique et divertissement (20+)](#9-music--entertainment)
10. [Productivité et connaissance (40+)](#10-productivity--knowledge)
11. [Sites de questions-réponses (20+)](#11-qa-sites)
12. [Applications de rencontres (20+)](#12-dating-apps)
13. [Petites annonces et places de marché (20+)](#13-classifieds--marketplaces)
14. [Éducation (20+)](#14-education)
15. [Plateformes de niche et archivées (100+)](#15-niche--archived-platforms)
16. [Plateformes régionales (30+)](#16-regional-platforms)
17. [Décentralisé/Fediverse (20+)](#17-decentralizedfediverse)
18. [Autres catégories (30+)](#18-other-categories)

---

## Légende

| Symbole | Signification |
|--------|---------|
| ✅ | API officielle complète disponible |
| ⚠️ | API limitée/restreinte |
| ❌ | Pas d'API officielle (scraping uniquement) |
| 🔄 | Déprécié/arrêté |
| P0 | Priorité 0 — à implémenter en premier |
| P1 | Priorité 1 — important |
| P2 | Priorité 2 — utile si possible |

---

## 1. Réseaux sociaux {#1-social-media}

### Plateformes mondiales

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | Tweets, réponses, likes, retweets, profil | Variable selon le palier | P0 |
| Facebook | ⚠️ | Graph API | Posts, commentaires, likes, groupes, pages | Variable | P0 |
| Instagram | ⚠️ | Graph API | Posts, stories, commentaires, likes | Comptes business uniquement | P0 |
| TikTok | ⚠️ | API | Vidéos, commentaires, likes, partages | Restreint | P0 |
| LinkedIn | ✅ | OAuth 2.0 | Posts, commentaires, profil, connexions | Limité | P0 |
| Pinterest | ✅ | OAuth 2.0 | Épingles, tableaux, commentaires, likes | 1000/heure | P1 |
| Snapchat | ❌ | N/A | Stories, messages | Scraping uniquement | P2 |
| Reddit | ✅ | OAuth 2.0 | Posts, commentaires, upvotes, activité de subreddit | 60/min | P0 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/jour | P1 |
| Flickr | ✅ | OAuth | Photos, commentaires, favoris, groupes | Variable | P1 |

### Alternatives à Twitter/X

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | Posts, réponses, likes, abonnements | Données publiques | P0 |
| Threads (Meta) | ✅ | Graph API | Posts, réponses, likes, mentions | Variable | P0 |
| CounterSocial | ⚠️ | API Mastodon | Posts, commentaires, abonnements | Anti-bot strict | P2 |
| Spoutible | ⚠️ | API | Posts, commentaires | Préoccupations de sécurité | P2 |
| Cohost | ❌ | tRPC | Posts, commentaires | Non officiel uniquement | P2 |
| Mastodon | ✅ | API REST | Toots, réponses, boosts, favoris | Selon l'instance | P0 |
| Post.news | ⚠️ | API | Posts, commentaires | Limité | P2 |
| Tribel | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Parler | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Gettr | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Truth Social | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Gab | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Hive Social | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Callin | ❌ | N/A | Posts audio, commentaires | Scraping uniquement | P2 |
| Rumble | ⚠️ | API | Vidéos, commentaires, likes | Limité | P1 |
| Locals | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |

### Réseaux sociaux régionaux

Voir la section [Plateformes régionales](#16-regional-platforms) pour une couverture détaillée.

---

## 2. Plateformes de développement {#2-developer-platforms}

### Hébergement de code et collaboration

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Token personnel | Dépôts, commits, issues, PRs, discussions, gists | 5000/heure | P0 |
| GitLab | ✅ | OAuth/Token personnel | Dépôts, commits, issues, MRs, wikis, snippets | Variable | P0 |
| Bitbucket | ✅ | OAuth | Dépôts, commits, PRs, issues | Variable | P1 |
| Gitea | ✅ | API | Dépôts, commits, issues, PRs | Auto-hébergé | P1 |
| Gogs | ✅ | API | Dépôts, commits, issues | Auto-hébergé | P1 |
| SourceForge | ✅ | API | Dépôts, téléchargements, tickets | Variable | P2 |
| Codeberg | ✅ | API Gitea | Dépôts, commits, issues | Limité | P1 |
| SourceHut | ✅ | API | Dépôts, commits, listes de diffusion | Basé sur API | P1 |
| Radicle | ✅ | P2P | Dépôts, commits, issues | Pair-à-pair | P2 |
| Launchpad | ✅ | API | Dépôts, bugs, réponses | Variable | P2 |

### Communautés de développeurs

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/Clé API | Questions, réponses, commentaires, réputation | 300/jour | P0 |
| Dev.to | ✅ | API | Posts, commentaires, likes, abonnés | Variable | P1 |
| Hashnode | ✅ | GraphQL | Posts, commentaires, réactions | Variable | P1 |
| Hacker News | ✅ | Officielle/API | Posts, commentaires, upvotes | API Firebase | P0 |
| IndieHackers | ⚠️ | API | Posts, commentaires, likes | Limité | P1 |
| Hacker Noon | ⚠️ | API | Articles, commentaires, tags | Limité | P2 |
| CodeNewbie | ⚠️ | API | Posts, podcasts, commentaires | Limité | P2 |
| DEV Community | ✅ | API | Posts, commentaires, tags | Variable | P1 |

### Réseau Stack Exchange (170+ sites)

| Catégorie de site | API | Types de données | Priorité |
|---------------|-----|------------|----------|
| Programmation (Stack Overflow) | ✅ | Questions, réponses, commentaires | P0 |
| Administration système (Server Fault) | ✅ | Questions, réponses, commentaires | P1 |
| Utilisateurs avancés (Super User) | ✅ | Questions, réponses, commentaires | P1 |
| Ubuntu | ✅ | Questions, réponses, commentaires | P1 |
| Mathématiques | ✅ | Questions, réponses, commentaires | P1 |
| Physique | ✅ | Questions, réponses, commentaires | P1 |
| Chimie | ✅ | Questions, réponses, commentaires | P2 |
| Biologie | ✅ | Questions, réponses, commentaires | P2 |
| Philosophie | ✅ | Questions, réponses, commentaires | P2 |
| Musique | ✅ | Questions, réponses, commentaires | P2 |
| Gaming | ✅ | Questions, réponses, commentaires | P2 |
| Cinéma et TV | ✅ | Questions, réponses, commentaires | P2 |
| Science-fiction | ✅ | Questions, réponses, commentaires | P2 |
| Anglais | ✅ | Questions, réponses, commentaires | P1 |
| Ingénierie logicielle | ✅ | Questions, réponses, commentaires | P0 |
| Informatique fondamentale | ✅ | Questions, réponses, commentaires | P0 |
| Science des données | ✅ | Questions, réponses, commentaires | P0 |
| Intelligence artificielle | ✅ | Questions, réponses, commentaires | P0 |
| Unix et Linux | ✅ | Questions, réponses, commentaires | P1 |
| Android | ✅ | Questions, réponses, commentaires | P1 |
| WordPress | ✅ | Questions, réponses, commentaires | P1 |
| Raspberry Pi | ✅ | Questions, réponses, commentaires | P2 |
| Arduino | ✅ | Questions, réponses, commentaires | P2 |
| Blender | ✅ | Questions, réponses, commentaires | P2 |

**Remarque :** l'API Stack Exchange donne accès à tous les 170+ sites via un unique endpoint API unifié.

---

## 3. Plateformes de communication {#3-communication-platforms}

### Plateformes de messagerie électronique

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | E-mails, fils, libellés, brouillons | 1 quota/sec | P0 |
| Outlook/Microsoft 365 | ✅ | OAuth Graph API | E-mails, calendrier, contacts | Variable | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | E-mails, dossiers | IMAP limité | P1 |
| iCloud Mail | ⚠️ | IMAP | E-mails uniquement | IMAP uniquement | P2 |
| ProtonMail | ❌ | N/A | Pas d'API publique | Bridge uniquement | P2 |
| Fastmail | ✅ | IMAP/JMAP | E-mails, dossiers | API JMAP | P1 |
| AOL Mail | ✅ | IMAP | E-mails uniquement | IMAP uniquement | P2 |
| Mailchimp | ✅ | OAuth | E-mails de campagne, analytique | Variable | P1 |

### Applications de chat et messagerie

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Token de bot | Messages, réactions, présence, activité de guilde | 50/1s global | P0 |
| Slack | ✅ | OAuth/Token de bot | Messages, réactions, fichiers, fils | Variable selon le palier | P0 |
| Telegram | ✅ | API Bot | Messages, réactions, canaux, groupes | 30/1s | P0 |
| WhatsApp Business | ✅ | API Business | Messages, modèles | 1000/jour | P1 |
| Signal | ❌ | N/A | Pas d'API bot publique | Non officiel uniquement | P2 |
| Viber | ✅ | API Bot | Messages, clavier, médias riches | Variable | P2 |
| WeChat | ⚠️ | API | Messages, mini-programmes | Région Chine | P1 |
| LINE | ✅ | API Messaging | Messages, menus riches, webhooks | Variable | P1 |
| KakaoTalk | ✅ | API Plus Friend | Messages, modèles | Région Corée | P2 |
| RCS | ⚠️ | Business Messaging | Messages, cartes riches | Dépend de l'opérateur | P2 |
| Kik | ✅ | API Bot | Messages, cartes | Variable | P2 |
| Matrix | ✅ | Application Service | Messages, salons, présence | Fédération | P0 |
| IRC | ✅ | Protocole | Messages, canaux | Spécifique au réseau | P1 |
| XMPP | ✅ | Protocole | Messages, présence, roster | Fédération | P1 |

### Collaboration d'équipe

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | Messages, canaux, fichiers, réunions | Variable | P0 |
| Google Chat | ✅ | OAuth | Messages, espaces, membres | Variable | P1 |
| Webex | ✅ | API | Messages, salons, réunions | Variable | P1 |
| Zoom | ✅ | API | Réunions, chat, enregistrements | Variable | P1 |
| Mattermost | ✅ | API | Messages, canaux, posts | Auto-hébergé | P1 |
| Rocket.Chat | ✅ | API | Messages, salons, réactions | Auto-hébergé | P1 |
| Zulip | ✅ | API | Messages, flux, sujets | Auto-hébergé | P2 |

---

## 4. Forums et communautés {#4-forums--communities}

### Plateformes de logiciels de forum

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | Posts, sujets, utilisateurs, tags, catégories | Variable | P0 |
| phpBB | ⚠️ | Extensions/DB | Posts, sujets, MP | Dépend du plugin | P1 |
| XenForo | ⚠️ | Modules API | Posts, fils, conversations | Modules payants | P1 |
| vBulletin | ⚠️ | API | Posts, fils, profils utilisateurs | Dépend du plugin | P2 |
| MyBB | ⚠️ | Plugins | Posts, fils, MP | Dépend du plugin | P2 |
| Simple Machines (SMF) | ⚠️ | API | Posts, sujets, membres | Dépend du plugin | P2 |
| Invision Community | ✅ | API | Posts, sujets, membres, profil | Variable | P1 |
| Vanilla Forums | ✅ | API | Discussions, commentaires, catégories | Variable | P1 |
| Flarum | ✅ | API | Posts, discussions, utilisateurs | API REST | P1 |
| NodeBB | ✅ | API | Posts, sujets, utilisateurs, chat | API REST | P1 |
| bbPress | ⚠️ | WordPress | Posts, sujets, réponses | API WordPress | P2 |

### Forums spécialisés

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | Posts, fils, profil | Limité | P1 |
| Unreal Engine Forums | ⚠️ | API | Posts, fils, réponses | Limité | P1 |
| Blender Artists | ⚠️ | phpBB | Posts, fils, galerie | Scraping uniquement | P2 |
| AWS Forums | ⚠️ | API | Posts, réponses | Scraping uniquement | P2 |
| GitHub Community | ✅ | API | Discussions, commentaires | API GitHub | P0 |
| GitLab Community | ✅ | API | Posts, commentaires | API GitLab | P0 |

### Reddit (étendu)

| Catégorie de subreddit | API | Types de données | Priorité |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | Posts, commentaires, upvotes | P0 |
| r/todayilearned | ✅ | Posts, commentaires, upvotes | P1 |
| r/science | ✅ | Posts, commentaires, upvotes | P0 |
| r/IAmA | ✅ | Posts, commentaires, réponses AMA | P0 |
| r/explainlikeimfive | ✅ | Posts, commentaires, explications | P1 |
| r/personalfinance | ✅ | Posts, commentaires, conseils | P1 |
| r/relationships | ✅ | Posts, commentaires, conseils | P1 |
| r/CasualConversation | ✅ | Posts, commentaires | P1 |
| r/TrueReddit | ✅ | Posts, commentaires, discussions | P1 |
| r/DepthHub | ✅ | Posts, commentaires, analyses approfondies | P1 |
| r/philosophy | ✅ | Posts, commentaires, débats | P1 |
| r/politics | ✅ | Posts, commentaires, opinions | P0 |
| r/worldnews | ✅ | Posts, commentaires, perspectives | P0 |
| r/technology | ✅ | Posts, commentaires, discussions tech | P0 |
| r/programming | ✅ | Posts, commentaires, discussions de code | P0 |
| r/gaming | ✅ | Posts, commentaires, opinions gaming | P1 |
| r/movies | ✅ | Posts, commentaires, critiques | P1 |
| r/books | ✅ | Posts, commentaires, critiques | P1 |
| r/music | ✅ | Posts, commentaires, partage musical | P1 |
| r/AskScience | ✅ | Posts, commentaires, réponses d'experts | P1 |

**Remarque :** l'API de Reddit donne accès à tous les subreddits. Ceux-ci sont des exemples clés pour l'extraction de personnalité.

---

## 5. Création de contenu {#5-content-creation}

### Plateformes de blogging

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | API REST/OAuth | Posts, pages, commentaires, médias, utilisateurs | Variable | P0 |
| WordPress.com | ✅ | API REST | Posts, commentaires, likes, abonnements | Variable | P0 |
| Blogger | ✅ | OAuth 2.0 | Posts, commentaires, pages, utilisateurs | Variable | P1 |
| Medium | ⚠️ | Token d'intégration | Posts, publications, claps | Limité | P1 |
| Substack | ❌ | N/A | Posts, commentaires, likes | RSS/scraping uniquement | P1 |
| Ghost | ✅ | API Content/Admin | Posts, pages, tags, auteurs, utilisateurs | Variable | P1 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/jour | P1 |
| TypePad | ⚠️ | API JSON | Posts, commentaires | Limité | P2 |
| Movable Type | ✅ | API Data | Posts, commentaires, trackbacks | Variable | P2 |
| Squarespace | ❌ | N/A | Contenu de blog | Scraping uniquement | P2 |
| Wix | ❌ | N/A | Contenu de blog | Scraping uniquement | P2 |
| Weebly | ❌ | N/A | Contenu de blog | Scraping uniquement | P2 |

### Plateformes vidéo

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/Clé API | Vidéos, commentaires, descriptions, playlists, infos de chaîne | 10 000 unités/jour | P0 |
| Vimeo | ✅ | OAuth | Vidéos, commentaires, likes, chaînes | Variable | P1 |
| Dailymotion | ✅ | Clé API | Vidéos, commentaires, chaînes | Variable | P2 |
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat | Variable | P0 |
| Facebook Video | ✅ | Graph API | Vidéos, commentaires, réactions | Variable | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | Vidéos, commentaires | Business uniquement | P0 |
| TikTok | ⚠️ | API | Vidéos, commentaires, likes | Restreint | P0 |
| PeerTube | ✅ | API | Vidéos, commentaires, chaînes | Selon l'instance | P1 |
| BitChute | ❌ | N/A | Vidéos, commentaires | Scraping uniquement | P2 |
| Rumble | ⚠️ | API | Vidéos, commentaires, likes | Limité | P1 |
| LBRY/Odysee | ✅ | SDK/API | Vidéos, commentaires, pourboires | P2 |

### Plateformes de podcasts

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | API Web | Épisodes, shows, playlists | Variable | P0 |
| Apple Podcasts | ❌ | N/A | Shows, épisodes | RSS/scraping uniquement | P1 |
| Google Podcasts | ⚠️ | RSS | Shows, épisodes | RSS uniquement | P1 |
| SoundCloud Podcasts | ✅ | OAuth | Tracks, commentaires, likes | Variable | P1 |
| Listen Notes | ✅ | API | Base de données de podcasts, épisodes | Variable | P2 |
| Podchaser | ✅ | API | Base de données de podcasts, critiques | Variable | P2 |
| Podbean | ⚠️ | API | Épisodes, analytique | Limité | P2 |
| Buzzsprout | ✅ | API | Épisodes, statistiques | Variable | P2 |
| Libsyn | ✅ | API | Épisodes, statistiques de téléchargement | Variable | P2 |

### Partage de photos

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | Photos, commentaires, likes | Business uniquement | P0 |
| Flickr | ✅ | OAuth | Photos, albums, commentaires, favoris | Variable | P1 |
| Imgur | ✅ | OAuth 2.0 | Images, albums, commentaires | Variable | P1 |
| 500px | 🔄 | ARRÊTÉ | N/A | API fermée en 2018 | N/A |
| SmugMug | ✅ | OAuth | Photos, galeries, mots-clés | Abonnés uniquement | P2 |
| DeviantArt | ⚠️ | Limité | Déviations, commentaires, favoris | Accès limité | P2 |
| Pixelfed | ✅ | API Mastodon | Photos, albums, commentaires | ActivityPub | P1 |
| Unsplash | ✅ | API | Photos, téléchargements, likes | 5000/heure | P2 |
| Pexels | ✅ | API | Photos, vidéos | 200/heure | P2 |

---

## 6. Avis et opinions {#6-reviews--opinions}

### Avis produits

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | Avis produits, notes | Scraping uniquement (protégé) | P0 |
| Amazon Product Advertising | ⚠️ | API | Infos produits, avis limités | Restreint | P1 |
| Yelp | ✅ | Clé API | Infos entreprises, avis, notes | 5000 appels API/jour | P1 |
| TripAdvisor | ❌ | N/A | Avis hôtels/restaurants | Scraping uniquement | P1 |
| Google Reviews | ⚠️ | API Places | Avis d'entreprises, notes | Basé sur quota | P0 |
| Trustpilot | ⚠️ | API | Avis, notes | Accès business uniquement | P1 |
| ConsumerAffairs | ❌ | N/A | Avis produits/services | Scraping uniquement | P2 |
| Sitejabber | ❌ | N/A | Avis de sites web | Scraping uniquement | P2 |
| ResellerRatings | ❌ | N/A | Avis de boutiques | Scraping uniquement | P2 |

### Avis d'applications et de logiciels

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | Avis d'apps, notes | RSS limité | P1 |
| Google Play Store | ⚠️ | Scraping | Avis d'apps, notes | Scraping uniquement | P1 |
| Steam | ✅ | API Web | Avis de jeux, commentaires | 100/5min | P0 |
| G2 | ❌ | N/A | Avis de logiciels | Scraping uniquement | P1 |
| Capterra | ❌ | N/A | Avis de logiciels | Scraping uniquement | P1 |
| Software Advice | ❌ | N/A | Avis de logiciels | Scraping uniquement | P2 |
| AlternativeTo | ✅ | API | Alternatives logicielles, avis | Variable | P1 |
| Product Hunt | ✅ | API | Lancements de produits, commentaires, upvotes | Variable | P1 |
| Hacker News | ✅ | API | Posts Show HN, commentaires | API officielle | P0 |

### Avis de divertissement

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | Critiques de films, notes | Restreint | P1 |
| Rotten Tomatoes | ⚠️ | API | Critiques de films, notes | Restreint | P1 |
| Letterboxd | ❌ | N/A | Critiques de films, journal | Scraping uniquement | P1 |
| Goodreads | 🔄 | Retiré en 2020 | Critiques de livres | Pas d'API | P2 |
| StoryGraph | ⚠️ | API | Critiques de livres, notes | Limité | P1 |
| Open Library | ✅ | API JSON | Critiques de livres, notes | Accès ouvert | P1 |
| LibraryThing | ⚠️ | API | Critiques de livres, notes | Membres uniquement | P2 |
| RateYourMusic | ❌ | N/A | Critiques musicales, notes | Scraping uniquement | P1 |
| BoardGameGeek | ✅ | API XML | Avis de jeux, notes | Variable | P2 |

### Avis de commerces locaux

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | API Places | Avis d'entreprises, photos | Basé sur quota | P0 |
| Facebook Business | ✅ | Graph API | Avis de pages, notes | Variable | P0 |
| Foursquare | ✅ | API | Conseils de lieux, photos, likes | Variable | P2 |
| Swarm | ✅ | API | Check-ins, conseils | Variable | P2 |
| Zomato | ✅ | API | Avis de restaurants, photos | Variable | P2 |
| OpenTable | ✅ | API | Avis de restaurants | Variable | P2 |

---

## 7. Réseaux professionnels {#7-professional-networks}

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | Posts, commentaires, profil, connexions | Limité | P0 |
| Behance | ⚠️ | API | Projets, commentaires, appréciations | Limité | P1 |
| Dribbble | ✅ | API v2 | Shots, projets, commentaires, likes | Variable | P1 |
| GitHub | ✅ | API | Dépôts, contributions, gists, profil | 5000/heure | P0 |
| GitLab | ✅ | API | Dépôts, contributions, issues, MRs | Variable | P0 |
| AngelList (Wellfound) | ❌ | N/A | Profil, candidatures | Accès limité | P1 |
| Crunchbase | ✅ | API | Infos entreprises, financements, personnes | Variable | P1 |
| Product Hunt | ✅ | API | Produits, commentaires, upvotes | Variable | P1 |
| IndieHackers | ⚠️ | API | Produits, histoires de startups | Limité | P1 |
| Meetup | ✅ | GraphQL | Événements, RSVP, profils de membres | Variable | P1 |
| ResearchGate | ❌ | N/A | Recherche, publications, profil | Scraping uniquement | P1 |
| Academia.edu | ❌ | N/A | Articles, profil | Scraping uniquement | P2 |
| Kaggle | ✅ | API | Kernels, discussions, jeux de données | Variable | P1 |
| Xing | ⚠️ | API | Profil, posts, commentaires | Allemagne/Europe | P2 |
| Viadeo | ❌ | N/A | Profil professionnel | Scraping uniquement | P2 |

---

## 8. Gaming {#8-gaming}

### Plateformes de jeux

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Clé API Web | Profil, succès, bibliothèque de jeux, avis, amis | 100/5min | P0 |
| Xbox Live | ✅ | Xbox Services API | Profil, succès, clips de jeu, social | Variable | P1 |
| PlayStation Network | ❌ | Non officielle | Trophées, profil, activité | Rétro-ingénierie | P1 |
| Nintendo Switch | ⚠️ | Non officielle | Profil, activité de jeu | Rétro-ingénierie | P1 |
| Epic Games | ✅ | API | Amis, succès, données de boutique | Variable | P1 |
| Discord | ✅ | Token de bot | Profil, activité, messages, serveurs | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | Bibliothèque de jeux, succès | Basé sur le client | P1 |
| Ubisoft Connect | ❌ | N/A | Profil, succès | Scraping uniquement | P2 |
| EA Play/Origin | ❌ | N/A | Profil, succès | Scraping uniquement | P2 |
| Battle.net | ❌ | N/A | Profil, succès | Scraping uniquement | P1 |

### Gaming en direct

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat, points de chaîne | Variable | P0 |
| Kick | ✅ | API | Streams, chat, infos de chaîne | En croissance | P1 |
| YouTube Gaming | ✅ | API Data | Streams en direct, chat, VODs | 10 000 unités/jour | P0 |
| Facebook Gaming | ✅ | Graph API | Streams, chat | Variable | P1 |
| Trovo | ⚠️ | API | Streams, chat | Limité | P2 |

### Communautés gaming

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Serveurs Discord | ✅ | Token de bot | Messages, réactions, activité vocale | 50/1s | P0 |
| Steam Community | ✅ | API Web | Commentaires de profil, discussions de groupe, avis | 100/5min | P0 |
| Discussions Steam | ✅ | API Web | Posts de forum, commentaires | 100/5min | P1 |
| Reddit r/gaming | ✅ | API | Posts, commentaires, discussions | 60/min | P0 |
| ResetEra | ❌ | N/A | Posts de forum, fils | Scraping uniquement | P2 |
| NeoGAF | ❌ | N/A | Posts de forum, fils | Scraping uniquement | P2 |
| GameFAQs | ❌ | N/A | Guides de jeux, avis, forum | Scraping uniquement | P2 |

### Plateformes spécifiques à des jeux

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Minecraft (serveurs) | ⚠️ | Divers | État du serveur, chat des joueurs | Dépend du serveur | P2 |
| Roblox | ⚠️ | API | Profil, amis, activité de jeu | Limité | P1 |
| Fortnite | ❌ | N/A | Stats, replays | Scraping uniquement | P2 |
| League of Legends | ⚠️ | API | Historique de matchs, chat, stats | Limité | P1 |
| Valorant | ⚠️ | API | Historique de matchs, stats | Limité | P1 |
| Overwatch | ⚠️ | API | Profil, stats, carrière | Limité | P2 |

---

## 9. Musique et divertissement {#9-music--entertainment}

### Streaming musical

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | Playlists, tracks, artistes, historique d'écoute, récemment joués | Variable | P0 |
| Apple Music | ✅ | JWT/OAuth | Bibliothèque, playlists, historique d'écoute | Variable | P0 |
| YouTube Music | ✅ | API Data | Playlists, likes, commentaires | 10 000 unités/jour | P0 |
| Last.fm | ✅ | API | Scrobbles, tracks aimés, tags | 5 requêtes/sec | P1 |
| Deezer | ✅ | OAuth | Playlists, tracks, favoris | Variable | P1 |
| Tidal | ✅ | API | Playlists, favoris | Variable | P2 |
| SoundCloud | ⚠️ | OAuth | Tracks, playlists, commentaires, likes | Restreint | P1 |
| Bandcamp | ⚠️ | API | Collection, wishlist, commentaires | Limité | P1 |
| Pandora | ⚠️ | API | Stations, favoris, retours | Partenaires uniquement | P2 |
| Napster | ⚠️ | API | Playlists, favoris | Partenaires uniquement | P2 |

### Découverte et partage musical

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | Collection, wantlist, notes, listes | 1000/min | P1 |
| MusicBrainz | ✅ | Service Web XML | Notes, tags, collections | 1 requête/sec | P1 |
| RateYourMusic | ❌ | N/A | Notes, critiques, listes | Scraping uniquement | P1 |
| Album of the Year | ❌ | N/A | Notes, critiques | Scraping uniquement | P2 |
| Setlist.fm | ✅ | API | Setlists, concerts | Variable | P2 |
| Setlist.fm | ✅ | API | Présence aux concerts, setlists | Variable | P2 |

---

## 10. Productivité et connaissance {#10-productivity--knowledge}

### Prise de notes et gestion des connaissances

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | Entrées de base de données, pages, blocs, commentaires | Variable | P0 |
| Obsidian | ⚠️ | API de plugin | Notes, coffres, liens | Local uniquement | P1 |
| Obsidian Publish | ❌ | N/A | Notes publiques | Scraping uniquement | P1 |
| Roam Research | ⚠️ | API | Blocs, pages, graphes | Limité | P1 |
| Evernote | ✅ | OAuth | Notes, carnets, tags | Variable | P1 |
| OneNote | ✅ | Graph API | Pages, sections, carnets | Variable | P1 |
| Bear | ❌ | N/A | Notes | Local/scraping uniquement | P2 |
| Apple Notes | ⚠️ | API locale | Notes, dossiers | Local uniquement | P2 |
| Google Keep | ✅ | API REST | Notes, libellés, rappels | Variable | P1 |
| Simplenote | ✅ | API | Notes, tags | Variable | P2 |
| Joplin | ✅ | API | Notes, carnets, tags | Auto-hébergé | P2 |
| Logseq | ⚠️ | API de plugin | Blocs, pages, graphes | Local uniquement | P2 |
| Athens | ⚠️ | API | Graphe, blocs | Projet de recherche | P2 |

### Gestion de projet

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/Token API | Tableaux, listes, cartes, commentaires, votes | Variable | P1 |
| Asana | ✅ | OAuth 2.0 | Tâches, projets, commentaires, stories | Variable | P1 |
| Jira | ✅ | OAuth/Token API | Issues, commentaires, worklogs | Variable | P1 |
| Monday.com | ✅ | API | Tableaux, éléments, mises à jour | Variable | P1 |
| ClickUp | ✅ | API | Tâches, commentaires, docs | Variable | P1 |
| Notion (bases de données) | ✅ | OAuth | Tâches, bases de données, commentaires | Variable | P1 |
| Airtable | ✅ | API/Base token | Enregistrements, commentaires, vues | Variable | P1 |
| Smartsheet | ✅ | API | Feuilles, lignes, discussions | Variable | P2 |
| Basecamp | ✅ | API | Messages, commentaires, tâches | Variable | P2 |
| Todoist | ✅ | OAuth | Tâches, commentaires, projets | Variable | P2 |
| Microsoft To Do | ✅ | Graph API | Tâches, listes | Variable | P2 |

### Wiki et base de connaissances

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | Révisions d'articles, discussions, contributions utilisateur | 500 req/min | P0 |
| Fandom | ✅ | API MediaWiki | Révisions d'articles, discussions, commentaires | Variable | P1 |
| Confluence | ✅ | OAuth/API | Pages, blogs, commentaires | Variable | P1 |
| Wiki GitLab | ✅ | API | Pages wiki, révisions | Variable | P1 |
| Wiki GitHub | ✅ | API | Pages wiki, révisions | 5000/heure | P0 |
| Notion (wiki) | ✅ | OAuth | Pages, bases de données, commentaires | Variable | P1 |
| XWiki | ✅ | API REST | Pages, commentaires, pièces jointes | Auto-hébergé | P2 |
| PBworks | ✅ | API | Pages, révisions, commentaires | Variable | P2 |
| WikiSpaces | 🔄 | Arrêté | N/A | N/A | N/A |
| BookStack | ✅ | API | Pages, chapitres, commentaires | Auto-hébergé | P2 |

---

## 11. Sites de questions-réponses {#11-qa-sites}

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Réseau Stack Exchange | ✅ | OAuth/Clé API | Questions, réponses, commentaires sur 170+ sites | 300/jour | P0 |
| Quora | ❌ | N/A | Questions, réponses, upvotes | Scraping uniquement | P1 |
| Reddit (subs Q&R) | ✅ | OAuth | Questions, réponses, AMAs | 60/min | P0 |
| Yahoo Answers | 🔄 | Arrêté | N/A | Archive uniquement | P2 |
| Answers.com | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| Ask MetaFilter | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| Fluther | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| Answerbase | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| Blurtit | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| Answerbag | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| WikiAnswers | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |
| FunAdvice | ❌ | N/A | Questions et réponses lifestyle | Scraping uniquement | P2 |
| HealthTap | ⚠️ | API | Questions médicales, réponses de médecins | Partenaires uniquement | P2 |
| TED Conversations | ❌ | N/A | Discussions Q&R | Scraping uniquement | P2 |
| Gutefrage.net | ❌ | N/A | Q&R allemand | Scraping uniquement | P2 |
| Askville | 🔄 | Retiré | N/A | N/A | N/A |

---

## 12. Applications de rencontres {#12-dating-apps}

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | Bio de profil, messages | Rétro-ingénierie uniquement | P2 |
| Bumble | ❌ | N/A | Bio de profil, prompts | Rétro-ingénierie uniquement | P2 |
| Hinge | ❌ | N/A | Bio de profil, likes, commentaires | Rétro-ingénierie uniquement | P2 |
| OkCupid | ❌ | N/A | Profil, réponses, essais | Rétro-ingénierie uniquement | P2 |
| Match.com | ❌ | N/A | Profil, essais | Rétro-ingénierie uniquement | P2 |
| Plenty of Fish | ❌ | N/A | Profil, posts de forum | Rétro-ingénierie uniquement | P2 |
| Grindr | ❌ | N/A | Profil, messages | Rétro-ingénierie uniquement | P2 |
| HER | ❌ | N/A | Profil, posts | Rétro-ingénierie uniquement | P2 |
| Lex | ❌ | N/A | Annonces personnelles | Scraping uniquement | P2 |
| Feeld | ❌ | N/A | Profil, envies | Rétro-ingénierie uniquement | P2 |
| Ashley Madison | ❌ | N/A | Profil | Scraping uniquement | P2 |
| Badoo | ❌ | N/A | Profil | Scraping uniquement | P2 |
| Coffee Meets Bagel | ❌ | N/A | Profil | Scraping uniquement | P2 |
| Hily | ❌ | N/A | Profil | Scraping uniquement | P2 |

**Remarque :** la plupart des applications de rencontres n'offrent pas d'API publiques. L'accès nécessite généralement de la rétro-ingénierie ou peut violer les conditions d'utilisation.

---

## 13. Petites annonces et places de marché {#13-classifieds--marketplaces}

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/Clé API | Annonces, profils vendeurs, retours | Variable | P1 |
| Amazon Seller | ✅ | OAuth SP-API | Annonces vendeur, retours, Q&R | Variable | P0 |
| Etsy | ✅ | OAuth 2.0 | Annonces de boutique, avis, section à propos | Variable | P1 |
| MercardoLibre | ✅ | API | Annonces, infos vendeur, questions | Variable | P1 |
| Craigslist | ❌ | N/A | Posts, réponses de vendeurs | Scraping uniquement (difficile) | P2 |
| Facebook Marketplace | ⚠️ | Graph API | Annonces, messages de vendeurs | Limité | P1 |
| Gumtree | ❌ | N/A | Annonces, infos vendeur | Scraping uniquement | P2 |
| OLX | ⚠️ | API | Annonces, infos vendeur | Régional | P2 |
| Wallapop | ❌ | N/A | Annonces, chat | Scraping uniquement | P2 |
| OfferUp | ❌ | N/A | Annonces, infos vendeur | Scraping uniquement | P2 |
| Letgo | 🔄 | Fusionné | Fusionné avec OfferUp | N/A | N/A |
| Poshmark | ❌ | N/A | Annonces, dressing vendeur | Scraping uniquement | P2 |
| Depop | ❌ | N/A | Annonces, profil vendeur | Scraping uniquement | P2 |
| Mercari | ❌ | N/A | Annonces, retours vendeur | Scraping uniquement | P2 |
| ThredUP | ❌ | N/A | Annonces | Scraping uniquement | P2 |
| AliExpress | ✅ | API | Annonces, retours vendeur | Variable | P1 |
| Alibaba | ✅ | API | Annonces, infos vendeur | Variable | P1 |

---

## 14. Éducation {#14-education}

### Plateformes d'apprentissage en ligne

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | API Partenaire | Cours, évaluations, discussions, évaluations par les pairs | Partenaires uniquement | P1 |
| edX | ⚠️ | API Partenaire | Cours, discussions, wiki | Partenaires uniquement | P1 |
| Udemy | ⚠️ | API Instructeur | Cours, avis, questions, réponses | Instructeurs uniquement | P1 |
| Khan Academy | ✅ | API | Exercices, discussions, progression utilisateur | Variable | P1 |
| Codecademy | ⚠️ | API | Cours, exercices, posts de forum | Entreprise uniquement | P1 |
| Pluralsight | ⚠️ | API | Cours, évaluations | Entreprise uniquement | P2 |
| LinkedIn Learning | ⚠️ | API | Cours, Q&R | Entreprise uniquement | P1 |
| Skillshare | ❌ | N/A | Cours, projets, discussions | Scraping uniquement | P2 |
| Udacity | ⚠️ | API | Cours, revues de projets | Partenaires uniquement | P2 |
| FutureLearn | ❌ | N/A | Cours, discussions | Scraping uniquement | P2 |
| MasterClass | ❌ | N/A | Cours | Scraping uniquement | P2 |
| Domestika | ❌ | N/A | Cours, projets, commentaires | Scraping uniquement | P2 |
| Brilliant | ❌ | N/A | Cours, discussions | Scraping uniquement | P2 |
| DataCamp | ⚠️ | API | Cours, exercices, projets | Entreprise uniquement | P2 |
| Educative | ❌ | N/A | Cours | Scraping uniquement | P2 |
| Frontend Masters | ❌ | N/A | Cours, Q&R | Scraping uniquement | P2 |

### Forums de discussion des MOOC

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | API Partenaire | Posts de discussion, évaluations par les pairs | Partenaires uniquement | P1 |
| edX Forums | ⚠️ | API Partenaire | Fils de discussion, commentaires | Partenaires uniquement | P1 |
| Udemy Q&R | ⚠️ | API Instructeur | Questions de cours, réponses | Instructeurs uniquement | P1 |
| Khan Academy | ✅ | API | Commentaires vidéo, astuces, questions | Variable | P1 |
| Codecademy Forums | ⚠️ | API | Posts de forum, réponses | Entreprise uniquement | P2 |

### Communautés éducatives

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | Q&R, solutions de manuels | Scraping uniquement | P1 |
| Quizlet | ⚠️ | API | Cartes mémo, ensembles d'étude, classes | Limité | P2 |
| Course Hero | ❌ | N/A | Documents d'étude, Q&R | Scraping uniquement | P2 |
| Brainly | ❌ | N/A | Q&R, explications | Scraping uniquement | P1 |
| Bartleby | ❌ | N/A | Q&R, solutions de manuels | Scraping uniquement | P2 |
| Numerade | ❌ | N/A | Explications vidéo, Q&R | Scraping uniquement | P2 |
| Wyzant | ❌ | N/A | Q&R | Scraping uniquement | P2 |
| SparkNotes | ❌ | N/A | Guides d'étude, forums | Scraping uniquement | P2 |

---

## 15. Plateformes de niche et archivées {#15-niche--archived-platforms}

### Plateformes sociales archivées (données historiques)

| Plateforme | Statut | Méthode d'accès | Types de données | Priorité |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | Archive/scraping | Profil, posts, messages, musique | P2 |
| LiveJournal | ✅ | API | Entrées de journal, commentaires, intérêts | P1 |
| GeoCities | 🔄 | Internet Archive | Pages web (statiques) | P2 |
| Angelfire | 🔄 | Internet Archive | Pages web (statiques) | P2 |
| Tripod | 🔄 | Internet Archive | Pages web (statiques) | P2 |
| Friendster | 🔄 | Archive | Profil, témoignages, messages | P2 |
| Orkut | 🔄 | Archive | Profil, scraps, communautés | P2 |
| Google+ | 🔄 | Archive (limitée) | Profil, posts, commentaires | P2 |
| Vine | 🔄 | Archive (limitée) | Vidéos, commentaires | P2 |
| Periscope | 🔄 | Archive | Diffusions, commentaires | P2 |

### Plateformes de niche

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Ravelry (tricot) | ❌ | N/A | Projets, patrons, posts de forum | Scraping uniquement | P2 |
| Wattpad (écriture) | ⚠️ | API | Histoires, commentaires, listes de lecture | Limité | P2 |
| Archive of Our Own | ❌ | N/A | Fanfictions, commentaires, kudos | Scraping uniquement | P2 |
| FanFiction.net | ❌ | N/A | Fanfictions, critiques | Scraping uniquement | P2 |
| DeviantArt | ⚠️ | API | Déviations, commentaires, favoris | Limité | P2 |
| FurAffinity | ❌ | N/A | Art, commentaires, favoris | Scraping uniquement | P2 |
| Newgrounds | ⚠️ | API | Art, jeux, films, critiques | Limité | P2 |
| itch.io | ✅ | API | Jeux, commentaires, devlogs | Variable | P2 |
| RPGGeek | ✅ | API XML | Jeux, notes, geeklists | Variable | P2 |
| BoardGameGeek | ✅ | API XML | Jeux, notes, geeklists | Variable | P2 |
| VideoGameGeek | ✅ | API XML | Jeux, notes | Variable | P2 |
| RPG.net | ❌ | N/A | Critiques, posts de forum | Scraping uniquement | P2 |

### Communautés spécialisées

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | Posts de forum, fils de discussion | Scraping uniquement | P2 |
| BabyCenter | ❌ | N/A | Posts de communauté, clubs de naissance | Scraping uniquement | P2 |
| CafeMom | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| TripAdvisor Forums | ❌ | N/A | Posts de forum, réponses | Scraping uniquement | P2 |
| CruiseCritic | ❌ | N/A | Posts de forum, avis | Scraping uniquement | P2 |
| FlyerTalk | ❌ | N/A | Posts de forum | Scraping uniquement | P2 |
| FatWallet | 🔄 | Archivé | Posts de forum | Archive uniquement | P2 |
| Slickdeals | ✅ | API | Bons plans, commentaires, votes | Variable | P2 |
| DealNews | ❌ | N/A | Bons plans, commentaires | Scraping uniquement | P2 |
| Woot | ❌ | N/A | Bons plans, forums | Scraping uniquement | P2 |
| Kotaku (astuces) | ✅ | Ligne de tips | Actu jeu, astuces | Soumission par e-mail | P2 |
| Réseau Gawker | 🔄 | Archivé | Posts de blog, commentaires | Archive uniquement | P2 |

### Politique et activisme

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | Pétitions, signatures, motifs | Variable | P1 |
| Avaaz | ❌ | N/A | Campagnes, actions, commentaires | Scraping uniquement | P2 |
| MoveOn | ❌ | N/A | Pétitions, commentaires | Scraping uniquement | P2 |
| Care2 | ❌ | N/A | Pétitions, commentaires | Scraping uniquement | P2 |
| Subs politiques Reddit | ✅ | API | Posts, commentaires | 60/min | P0 |

### Communautés de loisirs et d'artisanat

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | Projets, commentaires, favoris | Variable | P2 |
| Hackster.io | ✅ | API | Projets, commentaires, journaux | Variable | P2 |
| Hackaday | ❌ | N/A | Projets, commentaires | Scraping uniquement | P2 |
| Thingiverse | ✅ | API | Modèles 3D, commentaires, créations | Variable | P2 |
| Cults3D | ❌ | N/A | Modèles 3D, commentaires | Scraping uniquement | P2 |
| Printables | ❌ | N/A | Modèles 3D, commentaires | Scraping uniquement | P2 |
| Pinterest | ✅ | OAuth | Épingles, tableaux, commentaires | 1000/heure | P1 |
| Houzz | ❌ | N/A | Photos, discussions | Scraping uniquement | P2 |
| Apartment Therapy | ❌ | N/A | Visites de maisons, commentaires | Scraping uniquement | P2 |
| Communautés de friperies | ❌ | Divers | Trouvailles, discussions | Scraping uniquement | P2 |

---

## 16. Plateformes régionales {#16-regional-platforms}

### Chine

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | API Mini-program | Moments, messages, mini-programmes | Chine uniquement | P1 |
| Weibo | ✅ | API Open Platform | Posts, commentaires, likes, reposts | Variable | P1 |
| Douyin (TikTok Chine) | ⚠️ | API | Vidéos, commentaires, likes | Chine uniquement | P1 |
| Xiaohongshu (RED) | ❌ | N/A | Posts, commentaires, avis | Scraping uniquement | P1 |
| Kuaishou | ⚠️ | API | Vidéos, commentaires, likes | Chine uniquement | P2 |
| Bilibili | ✅ | API | Vidéos, commentaires, danmaku | Variable | P1 |
| Zhihu | ⚠️ | API | Questions, réponses, articles | Limité | P1 |
| Youku | ⚠️ | API | Vidéos, commentaires | Limité | P2 |
| QQ | ⚠️ | API | Messages, posts Qzone | Chine uniquement | P1 |
| Douban | ✅ | API | Critiques, discussions, groupes | Variable | P1 |
| Baidu Tieba | ❌ | N/A | Posts de forum, commentaires | Scraping uniquement | P1 |
| Dianping | ⚠️ | API | Avis, photos, astuces | Chine uniquement | P1 |

### Russie

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| VKontakte (VK) | ✅ | OAuth | Posts, messages, groupes, commentaires | Variable | P1 |
| Odnoklassniki | ⚠️ | API | Posts, groupes, commentaires | Limité | P2 |
| Yandex Zen | ❌ | N/A | Posts, commentaires, likes | Scraping uniquement | P2 |
| Telegram (Russie) | ✅ | API Bot | Messages, canaux, groupes | 30/1s | P0 |

### Japon

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | API Messaging | Messages, posts de timeline | Variable | P1 |
| Mixi | ✅ | Graph API | Posts de journal, commentaires | Japon uniquement | P2 |
| Ameblo | ❌ | N/A | Posts de blog, commentaires | Scraping uniquement | P2 |
| Peing | ❌ | N/A | Questions, réponses | Scraping uniquement | P2 |

### Corée du Sud

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | API Plus Friend | Messages, profil | Corée uniquement | P1 |
| Naver | ✅ | API | Posts de blog, discussions Cafe | Variable | P1 |
| Naver Cafe | ✅ | API | Posts de forum, commentaires | Variable | P1 |
| Naver Band | ✅ | API | Posts de band, commentaires | Variable | P2 |

### Asie du Sud-Est

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Zalo (Vietnam) | ✅ | API | Messages, posts | Vietnam uniquement | P2 |
| Shopee | ⚠️ | API | Annonces, avis | Régional | P1 |
| Lazada | ⚠️ | API | Annonces, avis | Régional | P1 |
| Tokopedia | ⚠️ | API | Annonces, avis | Indonésie | P2 |
| Bukalapak | ❌ | N/A | Annonces, avis | Indonésie | P2 |

### Inde

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Moj | ❌ | N/A | Vidéos, commentaires | Scraping uniquement | P2 |
| Chingari | ❌ | N/A | Vidéos, commentaires | Scraping uniquement | P2 |
| Koo | ⚠️ | API | Posts, commentaires | Limité | P2 |

### Autres régions

| Plateforme | Région | API | Types de données | Priorité |
|----------|--------|-----|------------|----------|
| Xing | DACH | ⚠️ | Profil professionnel, posts | P2 |
| Viadeo | France | ❌ | Profil professionnel | P2 |
| VK | Russie | ✅ | Posts sociaux, messages | P1 |
| Odnoklassniki | Russie | ⚠️ | Posts, groupes | P2 |
| Skyrock | France | ❌ | Posts de blog, profil | P2 |
| Netlog | Monde (défunt) | 🔄 | Archive uniquement | P2 |

---

## 17. Décentralisé/Fediverse {#17-decentralizedfediverse}

### Plateformes ActivityPub

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | API REST | Toots, réponses, boosts, favoris, listes | Selon l'instance | P0 |
| Lemmy | ✅ | API | Posts, commentaires, communautés, votes | Selon l'instance | P1 |
| PeerTube | ✅ | API | Vidéos, commentaires, chaînes, abonnements | Selon l'instance | P1 |
| Pixelfed | ✅ | API Mastodon | Photos, albums, commentaires, likes | Selon l'instance | P1 |
| Friendica | ✅ | API | Posts, commentaires, photos | Selon l'instance | P1 |
| Pleroma | ✅ | API Mastodon | Posts, réactions, conversations | Selon l'instance | P1 |
| Misskey | ✅ | API | Posts, réactions, drive | Selon l'instance | P1 |
| Funkwhale | ✅ | API REST | Tracks, playlists, favoris | Selon l'instance | P2 |
| WriteFreely | ✅ | API | Posts de blog, commentaires | Selon l'instance | P2 |
| Plume | ✅ | API | Posts de blog, articles, likes | Selon l'instance | P2 |
| Mobilizon | ✅ | API | Événements, commentaires, groupes | Selon l'instance | P2 |
| BookWyrm | ✅ | API | Livres, critiques, citations | Selon l'instance | P2 |
| Prismo | ✅ | API | Posts, commentaires, boosts | Selon l'instance | P2 |
| Hubzilla | ✅ | API | Posts, articles, canaux | Fédération | P2 |
| Diaspora* | ⚠️ | API | Posts, commentaires, aspects | Limité | P2 |

### Autres décentralisés

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | Messages, salons, présence, réactions | Fédération | P0 |
| Scuttlebutt | ✅ | Protocole | Messages, posts, abonnements | Réseau P2P | P2 |
| Solid | ✅ | PODs | Pods de données, apps | Décentralisé | P2 |
| IPFS | ✅ | API | Contenu distribué | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocole | Messages sociaux, flux | P2P | P2 |
| Nostr | ✅ | Protocole | Notes, réactions, paiements zap | P2P | P1 |
| Bluesky | ✅ | AT Protocol | Posts, likes, abonnements | Fédération | P0 |
| Farcaster | ✅ | Protocole | Casts, réactions, données utilisateur | Fédération | P1 |

---

## 18. Autres catégories {#18-other-categories}

### Services de marque-page

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | Marque-pages, collections, surlignages | Variable | P1 |
| Pocket | ✅ | OAuth 2.0 | Éléments sauvegardés, tags, favoris | Variable | P1 |
| Diigo | ✅ | Clé API | Marque-pages, surlignages, annotations | Variable | P1 |
| Pinterest | ✅ | OAuth 2.0 | Épingles, tableaux, commentaires, sections | 1000/heure | P1 |
| Delicious | 🔄 | Limité | Marque-pages, tags | Archive uniquement | P2 |
| Instapaper | ✅ | API | Marque-pages, surlignages, notes | Variable | P1 |
| Save to Notion | ⚠️ | Non officielle | Marque-pages via Notion | Via l'API Notion | P1 |

### Agrégateurs d'actualités

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | API officielle | Posts, commentaires, upvotes | API Firebase | P0 |
| Reddit | ✅ | OAuth | Posts, commentaires, upvotes | 60/min | P0 |
| Digg | ⚠️ | API | Posts, commentaires | Limité | P2 |
| Slashdot | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Fark | ❌ | N/A | Posts, commentaires | Scraping uniquement | P2 |
| Flipboard | ❌ | N/A | Magazines organisés, articles | Scraping uniquement | P2 |
| Google News | ✅ | RSS/API | Articles d'actualité | RSS/API | P1 |
| Apple News | ❌ | N/A | Articles d'actualité | Scraping uniquement | P2 |
| Feedly | ✅ | API | Articles sauvegardés, tags | Variable | P1 |
| Inoreader | ✅ | API | Articles sauvegardés, tags | Variable | P1 |

### Santé et fitness

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | Activités, sommeil, fréquence cardiaque, journal alimentaire, social | Variable | P1 |
| Strava | ✅ | OAuth 2.0 | Activités, commentaires, kudos, clubs | Variable | P1 |
| MyFitnessPal | ⚠️ | API Partenaire | Journal alimentaire, exercices, poids | Partenaires uniquement | P1 |
| Apple HealthKit | ✅ | API iOS | Données de santé, entraînements | iOS uniquement | P1 |
| Google Fit | ⚠️ | Dépréciation en 2026 | Activités, objectifs | Migration vers Health Connect | P1 |
| Health Connect (Android) | ✅ | API | Données de santé, activités | Android uniquement | P1 |
| RunKeeper | ❌ | Partenaires uniquement | Activités, social | Partenaires uniquement | P2 |
| MapMyFitness | ✅ | API | Entraînements, itinéraires, commentaires | Variable | P1 |
| Endomondo | 🔄 | Arrêté | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | Activités, métriques de santé, social | Variable | P1 |
| Withings | ✅ | API | Métriques de santé, sommeil | Variable | P2 |
| Whoop | ✅ | API | Récupération, effort, sommeil | Accès membres | P2 |
| Oura Ring | ✅ | API | Sommeil, activité, données de santé | Accès membres | P2 |

### Voyage

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | Avis, posts de forum | Scraping uniquement | P1 |
| Airbnb | ⚠️ | API limitée | Annonces, avis | Partenaires uniquement | P1 |
| Booking.com | ❌ | N/A | Annonces, avis | Scraping uniquement | P1 |
| Expedia | ⚠️ | API | Annonces, avis | Partenaires uniquement | P2 |
| Yelp | ✅ | Clé API | Avis, astuces, photos, check-ins | 5000/jour | P1 |
| Foursquare | ✅ | API | Conseils de lieux, photos, likes | Variable | P2 |
| Lonely Planet | ❌ | N/A | Guides, posts de forum | Scraping uniquement | P2 |
| NomadList | ❌ | N/A | Avis de villes, forum | Scraping uniquement | P2 |
| Couchsurfing | ❌ | N/A | Profil, références | Scraping uniquement | P2 |
| Trustpilot (voyage) | ⚠️ | API | Avis | Business uniquement | P2 |

### Emploi et carrière

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | API Publisher | Offres d'emploi, avis d'entreprises | Partenaires uniquement | P1 |
| LinkedIn | ✅ | OAuth 2.0 | Profil emploi, posts, articles | Limité | P0 |
| Glassdoor | 🔄 | Retiré | Avis d'entreprises, salaires | N/A | P2 |
| Monster | ⚠️ | API | Offres d'emploi | Partenaires uniquement | P2 |
| ZipRecruiter | ⚠️ | API | Offres d'emploi | Partenaires uniquement | P2 |
| CareerBuilder | ⚠️ | API | Offres d'emploi | Partenaires uniquement | P2 |
| Dice | ⚠️ | API | Offres d'emploi tech | Partenaires uniquement | P2 |
| Hired | ⚠️ | API | Correspondances d'emploi | Partenaires uniquement | P2 |
| AngelList (Wellfound) | ⚠️ | API | Emplois startups, profils | Limité | P1 |
| Remote OK | ❌ | N/A | Offres d'emploi à distance | Scraping uniquement | P2 |
| We Work Remotely | ❌ | N/A | Offres d'emploi à distance | Scraping uniquement | P2 |
| Stack Overflow Jobs | 🔄 | Retiré | Emplois développeurs | N/A | N/A |

### Immobilier

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | Annonces, avis | Scraping/agrégateurs API uniquement | P1 |
| Redfin | ❌ | N/A | Annonces, avis d'agents | Scraping/agrégateurs API uniquement | P1 |
| Realtor.com | ❌ | N/A | Annonces, avis d'agents | Scraping/agrégateurs API uniquement | P1 |
| Trulia | ❌ | N/A | Annonces, avis | Scraping/agrégateurs API uniquement | P1 |
| Apartments.com | ❌ | N/A | Annonces, avis | Scraping uniquement | P2 |
| HotPads | ❌ | N/A | Annonces | Scraping uniquement | P2 |
| Zumper | ❌ | N/A | Annonces, avis | Scraping uniquement | P2 |
| Rightmove | ❌ | N/A | Annonces (UK) | Scraping uniquement | P2 |
| Zoopla | ❌ | N/A | Annonces (UK) | Scraping uniquement | P2 |

### Finance et argent

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | Arrêté | N/A | N/A | N/A |
| YNAB | ❌ | N/A | Catégories de budget, transactions | Toolkit uniquement | P2 |
| Personal Capital (Empower) | ❌ | N/A | Portefeuilles d'investissement | Scraping uniquement | P2 |
| Credit Karma | ❌ | N/A | Profil financier | Scraping uniquement | P2 |
| Robinhood | ⚠️ | Non officielle | Trades, watchlist | Rétro-ingénierie | P2 |
| Public.com | ⚠️ | API | Trades, flux social | Limité | P2 |
| eToro | ⚠️ | API | Trades, flux social | Limité | P2 |
| Reddit r/personalfinance | ✅ | API | Posts, commentaires, conseils | 60/min | P1 |
| Reddit r/financialindependence | ✅ | API | Posts, commentaires | 60/min | P1 |

### Événements et billetterie

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | Événements, participants, commandes | Variable | P1 |
| Meetup | ✅ | GraphQL | Événements, RSVP, profils de membres | Variable | P1 |
| Ticketmaster | ✅ | API | Événements, billets | Variable | P1 |
| Facebook Events | ✅ | Graph API | Événements, RSVP, intéressés | Variable | P1 |
| Discord Events | ✅ | API Bot | Événements planifiés, RSVP | Variable | P1 |
| TicketLeap | ⚠️ | API | Événements, participants | Variable | P2 |
| Universe | ⚠️ | API | Événements, participants | Variable | P2 |
| Brown Paper Tickets | ⚠️ | API | Événements | Variable | P2 |

### Restauration

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | Clé API | Avis, photos, astuces, check-ins | 5000/jour | P1 |
| Zomato | ✅ | API | Avis, photos, notes | Variable | P2 |
| OpenTable | ✅ | API | Infos restaurants, avis | Variable | P2 |
| Foursquare | ✅ | API | Conseils de lieux, photos | Variable | P2 |
| TripAdvisor | ❌ | N/A | Avis de restaurants | Scraping uniquement | P1 |
| Google Places | ✅ | API Places | Avis, photos | Basé sur quota | P0 |
| UberEats | ❌ | N/A | Annonces de restaurants, avis | Scraping uniquement | P2 |
| DoorDash | ❌ | N/A | Annonces de restaurants, avis | Scraping uniquement | P2 |
| Grubhub | ❌ | N/A | Annonces de restaurants, avis | Scraping uniquement | P2 |

### Livres et lecture

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | Retiré en 2020 | Critiques, notes | N/A | P2 |
| Open Library | ✅ | API JSON | Données de livres, critiques, éditions | Ouvert | P1 |
| LibraryThing | ⚠️ | API | Livres, critiques, notes | Membres uniquement | P2 |
| StoryGraph | ⚠️ | API | Livres, critiques, notes | Limité | P1 |
| Amazon Books | ❌ | N/A | Critiques, notes | Scraping bloqué | P1 |
| Google Books | ✅ | API | Livres, critiques | Variable | P1 |
| WorldCat | ✅ | API | Fonds de bibliothèques, listes | Variable | P2 |
| OverDrive/Libby | ❌ | N/A | Livres empruntés | Bibliothèques uniquement | P2 |

### Design et création

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | Fichiers, commentaires, réactions | Variable | P1 |
| Canva | ✅ | API Connect | Designs, commentaires, kits de marque | Variable | P1 |
| Adobe CC | ✅ | API Library | Ressources créatives | Variable | P2 |
| Sketch | ✅ | API de plugin | Documents, commentaires | Mac uniquement | P1 |
| Dribbble | ✅ | API v2 | Shots, projets, commentaires, likes | Variable | P1 |
| Behance | ⚠️ | API | Projets, commentaires, appréciations | Limité | P1 |
| ArtStation | ❌ | N/A | Œuvres, commentaires | Scraping uniquement | P2 |
| Sketchfab | ✅ | API | Modèles 3D, commentaires | Variable | P2 |

### Blockchain et crypto

| Plateforme | API | Auth | Types de données | Limites de débit | Priorité |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NŒUD | Transactions, smart contracts, messages | Variable | P1 |
| Bitcoin | ✅ | RPC/NŒUD | Transactions, adresses de portefeuille | Variable | P1 |
| Etherscan | ✅ | API | Transactions, interactions de contrats | Variable | P1 |
| Blockchain.com | ✅ | API | Transactions de portefeuille, adresses | Variable | P1 |
| BlockCypher | ✅ | API | Transactions, adresses | Variable | P2 |
| Chainalysis | ✅ | API | Analyse de transactions, scoring de risque | Entreprise | P2 |
| Nansen | ✅ | API | Étiquetage de portefeuilles, transactions | Payant | P2 |
| Dune Analytics | ✅ | API | Résultats de requêtes, tableaux de bord | Variable | P2 |
| Lens Protocol | ✅ | GraphQL | Posts, commentaires, abonnements, profils | Variable | P1 |
| Farcaster | ✅ | Protocole | Casts, réactions, données utilisateur | Variable | P1 |

---

## Statistiques récapitulatives

**Total des services catalogués : 500+**

### Par catégorie :

| Catégorie | Nombre |
|----------|-------|
| Réseaux sociaux | 50+ |
| Plateformes de développement | 40+ |
| Plateformes de communication | 60+ |
| Forums et communautés | 50+ |
| Création de contenu | 40+ |
| Avis et opinions | 30+ |
| Réseaux professionnels | 20+ |
| Gaming | 30+ |
| Musique et divertissement | 20+ |
| Productivité et connaissance | 40+ |
| Sites de questions-réponses | 20+ |
| Applications de rencontres | 20+ |
| Petites annonces et places de marché | 20+ |
| Éducation | 20+ |
| Plateformes de niche et archivées | 100+ |
| Plateformes régionales | 30+ |
| Décentralisé/Fediverse | 20+ |
| Autres catégories | 30+ |

### Par disponibilité d'API :

| Statut | Nombre | Pourcentage |
|--------|-------|------------|
| API complète (✅) | 200+ | ~40 % |
| API limitée (⚠️) | 100+ | ~20 % |
| Pas d'API officielle (❌) | 150+ | ~30 % |
| Déprécié/arrêté (🔄) | 50+ | ~10 % |

---

## Priorités d'implémentation

### Priorité 0 (à implémenter en premier)

Ces plateformes ont :
- Des API stables et bien documentées
- Un fort engagement utilisateur et du contenu expressif
- Des limites de débit raisonnables
- Des méthodes d'authentification claires

**Principales plateformes P0 :**
- Twitter/X, Reddit, GitHub, Stack Exchange, Discord, YouTube, Gmail, LinkedIn, Steam, Wikipedia, Medium, Telegram, Slack, Google Workspace, Mastodon

### Priorité 1 (important)

Ces plateformes ont :
- Des API disponibles (avec quelques restrictions)
- Du contenu de qualité pour l'extraction de personnalité
- Une complexité d'implémentation modérée

### Priorité 2 (utile si possible)

Ces plateformes :
- Ont des API officielles limitées ou inexistantes
- Nécessitent du scraping (risques juridiques/techniques potentiels)
- Ont des bases d'utilisateurs plus réduites
- Sont archivées ou historiques

---

## Notes d'implémentation

1. **Méthodes d'authentification :**
   - OAuth 2.0 est le standard le plus courant
   - Tokens d'accès personnels pour les plateformes de développement
   - Clés API pour les intégrations plus simples
   - Certaines plateformes exigent l'approbation d'un partenaire/d'une application

2. **Limites de débit :**
   - Toujours respecter les limites de débit
   - Implémenter un backoff exponentiel pour les réessais
   - Mettre les réponses en cache quand c'est possible
   - Considérer les limites par utilisateur vs par application

3. **Modèles d'accès aux données :**
   - L'accès aux données historiques varie considérablement
   - Considérations temps réel vs accès par lot
   - Certaines plateformes exigent le consentement de l'utilisateur par type de données
   - Les limites de débit peuvent affecter les délais de collecte de données

4. **Juridique et éthique :**
   - Examiner les conditions d'utilisation de chaque plateforme
   - Respecter les paramètres de confidentialité des utilisateurs
   - Implémenter des politiques appropriées de conservation des données
   - Considérer la conformité RGPD/CCPA

5. **Considérations techniques :**
   - Stabilité et versionnage des API
   - Disponibilité des webhooks pour les données en temps réel
   - Capacités d'export en masse
   - Stratégies de pagination pour les grands ensembles de données

---

## Ressources d'annuaire d'API

Pour découvrir d'autres API :

- [API.guru](https://api.guru/) - Le Wikipédia des API
- [ProgrammableWeb](https://www.programmableweb.com/) - Annuaire d'API
- [RapidAPI](https://rapidapi.com/) - Place de marché d'API
- [Public APIs](https://publicapis.dev/) - Liste organisée d'API publiques
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) - Dépôt GitHub

---

## Contribuer

Ce catalogue est un document vivant. Pour ajouter de nouveaux services :

1. Inclure le nom de la plateforme
2. Le statut de disponibilité de l'API
3. La méthode d'authentification
4. Les types de données disponibles
5. Les limites de débit
6. Le niveau de priorité

Soumettez les ajouts via pull request ou issue au dépôt Idiomark.

---

*Version du document : 1.0*
*Dernière mise à jour : 2026-02-10*
*Total des services : 500+*

---

## Sources

### Sources de recherche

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

### Ressources supplémentaires

- Divers portails et documentations développeurs propres à chaque plateforme
- Wrappers et bibliothèques d'API maintenus par la communauté
- Recherches académiques sur les API de réseaux sociaux et l'accès aux données
- Rapports sectoriels sur la disponibilité et les restrictions des API
