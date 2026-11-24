# Idiomark – Service-Katalog

**Umfassender Katalog mit 500+ Datenquellen für die Persönlichkeitsextraktion**

*Erstellt für Idiomark (Personality Compression Protocol)*

---

## Inhaltsverzeichnis

1. [Social Media (50+)](#1-social-media)
2. [Entwicklerplattformen (40+)](#2-developer-platforms)
3. [Kommunikationsplattformen (60+)](#3-communication-platforms)
4. [Foren & Communities (50+)](#4-forums--communities)
5. [Content-Erstellung (40+)](#5-content-creation)
6. [Rezensionen & Meinungen (30+)](#6-reviews--opinions)
7. [Berufliche Netzwerke (20+)](#7-professional-networks)
8. [Gaming (30+)](#8-gaming)
9. [Musik & Unterhaltung (20+)](#9-music--entertainment)
10. [Produktivität & Wissen (40+)](#10-productivity--knowledge)
11. [Q&A-Seiten (20+)](#11-qa-sites)
12. [Dating-Apps (20+)](#12-dating-apps)
13. [Kleinanzeigen & Marktplätze (20+)](#13-classifieds--marketplaces)
14. [Bildung (20+)](#14-education)
15. [Nischen- & Archivplattformen (100+)](#15-niche--archived-platforms)
16. [Regionale Plattformen (30+)](#16-regional-platforms)
17. [Dezentral/Fediverse (20+)](#17-decentralizedfediverse)
18. [Weitere Kategorien (30+)](#18-other-categories)

---

## Legende

| Symbol | Bedeutung |
|--------|---------|
| ✅ | Vollständige offizielle API verfügbar |
| ⚠️ | Eingeschränkte/restringierte API |
| ❌ | Keine offizielle API (nur Scraping) |
| 🔄 | Veraltet/eingestellt |
| P0 | Priorität 0 – zuerst implementieren |
| P1 | Priorität 1 – wichtig |
| P2 | Priorität 2 – wünschenswert |

---

## 1. Social Media {#1-social-media}

### Globale Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | Tweets, Antworten, Likes, Retweets, Profil | Je nach Tarif | P0 |
| Facebook | ⚠️ | Graph API | Beiträge, Kommentare, Likes, Gruppen, Seiten | Variiert | P0 |
| Instagram | ⚠️ | Graph API | Beiträge, Stories, Kommentare, Likes | Nur Geschäftskonten | P0 |
| TikTok | ⚠️ | API | Videos, Kommentare, Likes, Shares | Eingeschränkt | P0 |
| LinkedIn | ✅ | OAuth 2.0 | Beiträge, Kommentare, Profil, Kontakte | Begrenzt | P0 |
| Pinterest | ✅ | OAuth 2.0 | Pins, Boards, Kommentare, Likes | 1000/Stunde | P1 |
| Snapchat | ❌ | N/A | Stories, Nachrichten | Nur Scraping | P2 |
| Reddit | ✅ | OAuth 2.0 | Beiträge, Kommentare, Upvotes, Subreddit-Aktivität | 60/Min | P0 |
| Tumblr | ✅ | OAuth 2.0 | Beiträge, Reblogs, Likes, Asks | 1000/Tag | P1 |
| Flickr | ✅ | OAuth | Fotos, Kommentare, Favoriten, Gruppen | Variiert | P1 |

### Twitter/X-Alternativen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | Beiträge, Antworten, Likes, Follows | Öffentliche Daten | P0 |
| Threads (Meta) | ✅ | Graph API | Beiträge, Antworten, Likes, Erwähnungen | Variiert | P0 |
| CounterSocial | ⚠️ | Mastodon API | Beiträge, Kommentare, Follows | Strenge Anti-Bot-Maßnahmen | P2 |
| Spoutible | ⚠️ | API | Beiträge, Kommentare | Sicherheitsbedenken | P2 |
| Cohost | ❌ | tRPC | Beiträge, Kommentare | Nur inoffiziell | P2 |
| Mastodon | ✅ | REST API | Toots, Antworten, Boosts, Favoriten | Instanzabhängig | P0 |
| Post.news | ⚠️ | API | Beiträge, Kommentare | Begrenzt | P2 |
| Tribel | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Parler | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Gettr | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Truth Social | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Gab | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Hive Social | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Callin | ❌ | N/A | Audiobeiträge, Kommentare | Nur Scraping | P2 |
| Rumble | ⚠️ | API | Videos, Kommentare, Likes | Begrenzt | P1 |
| Locals | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |

### Regionales Social Media

Detaillierte Abdeckung siehe Abschnitt [Regionale Plattformen](#16-regional-platforms).

---

## 2. Developer Platforms {#2-developer-platforms}

### Code-Hosting & Kollaboration

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Personal Token | Repos, Commits, Issues, PRs, Discussions, Gists | 5000/Stunde | P0 |
| GitLab | ✅ | OAuth/Personal Token | Repos, Commits, Issues, MRs, Wikis, Snippets | Variiert | P0 |
| Bitbucket | ✅ | OAuth | Repos, Commits, PRs, Issues | Variiert | P1 |
| Gitea | ✅ | API | Repos, Commits, Issues, PRs | Self-hosted | P1 |
| Gogs | ✅ | API | Repos, Commits, Issues | Self-hosted | P1 |
| SourceForge | ✅ | API | Repos, Downloads, Tickets | Variiert | P2 |
| Codeberg | ✅ | Gitea API | Repos, Commits, Issues | Begrenzt | P1 |
| SourceHut | ✅ | API | Repos, Commits, Mailinglisten | API-basiert | P1 |
| Radicle | ✅ | P2P | Repos, Commits, Issues | Peer-to-Peer | P2 |
| Launchpad | ✅ | API | Repos, Bugs, Answers | Variiert | P2 |

### Entwickler-Communities

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/API Key | Fragen, Antworten, Kommentare, Reputation | 300/Tag | P0 |
| Dev.to | ✅ | API | Beiträge, Kommentare, Likes, Follower | Variiert | P1 |
| Hashnode | ✅ | GraphQL | Beiträge, Kommentare, Reaktionen | Variiert | P1 |
| Hacker News | ✅ | Official/API | Beiträge, Kommentare, Upvotes | Firebase API | P0 |
| IndieHackers | ⚠️ | API | Beiträge, Kommentare, Likes | Begrenzt | P1 |
| Hacker Noon | ⚠️ | API | Artikel, Kommentare, Tags | Begrenzt | P2 |
| CodeNewbie | ⚠️ | API | Beiträge, Podcasts, Kommentare | Begrenzt | P2 |
| DEV Community | ✅ | API | Beiträge, Kommentare, Tags | Variiert | P1 |

### Stack-Exchange-Netzwerk (170+ Seiten)

| Seitenkategorie | API | Datentypen | Priorität |
|---------------|-----|------------|----------|
| Programmierung (Stack Overflow) | ✅ | Fragen, Antworten, Kommentare | P0 |
| Systemadministration (Server Fault) | ✅ | Fragen, Antworten, Kommentare | P1 |
| Power-User (Super User) | ✅ | Fragen, Antworten, Kommentare | P1 |
| Ubuntu | ✅ | Fragen, Antworten, Kommentare | P1 |
| Mathematik | ✅ | Fragen, Antworten, Kommentare | P1 |
| Physik | ✅ | Fragen, Antworten, Kommentare | P1 |
| Chemie | ✅ | Fragen, Antworten, Kommentare | P2 |
| Biologie | ✅ | Fragen, Antworten, Kommentare | P2 |
| Philosophie | ✅ | Fragen, Antworten, Kommentare | P2 |
| Musik | ✅ | Fragen, Antworten, Kommentare | P2 |
| Gaming | ✅ | Fragen, Antworten, Kommentare | P2 |
| Film & TV | ✅ | Fragen, Antworten, Kommentare | P2 |
| Science Fiction | ✅ | Fragen, Antworten, Kommentare | P2 |
| Englisch | ✅ | Fragen, Antworten, Kommentare | P1 |
| Software Engineering | ✅ | Fragen, Antworten, Kommentare | P0 |
| Informatik | ✅ | Fragen, Antworten, Kommentare | P0 |
| Data Science | ✅ | Fragen, Antworten, Kommentare | P0 |
| Künstliche Intelligenz | ✅ | Fragen, Antworten, Kommentare | P0 |
| Unix & Linux | ✅ | Fragen, Antworten, Kommentare | P1 |
| Android | ✅ | Fragen, Antworten, Kommentare | P1 |
| WordPress | ✅ | Fragen, Antworten, Kommentare | P1 |
| Raspberry Pi | ✅ | Fragen, Antworten, Kommentare | P2 |
| Arduino | ✅ | Fragen, Antworten, Kommentare | P2 |
| Blender | ✅ | Fragen, Antworten, Kommentare | P2 |

**Hinweis:** Die Stack-Exchange-API bietet über einen einzigen, einheitlichen API-Endpunkt Zugriff auf alle 170+ Seiten.

---

## 3. Communication Platforms {#3-communication-platforms}

### E-Mail-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | E-Mails, Threads, Labels, Entwürfe | 1 Quota/Sek | P0 |
| Outlook/Microsoft 365 | ✅ | Graph API OAuth | E-Mails, Kalender, Kontakte | Variiert | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | E-Mails, Ordner | IMAP begrenzt | P1 |
| iCloud Mail | ⚠️ | IMAP | Nur E-Mails | Nur IMAP | P2 |
| ProtonMail | ❌ | N/A | Keine öffentliche API | Nur Bridge | P2 |
| Fastmail | ✅ | IMAP/JMAP | E-Mails, Ordner | JMAP API | P1 |
| AOL Mail | ✅ | IMAP | Nur E-Mails | Nur IMAP | P2 |
| Mailchimp | ✅ | OAuth | Kampagnen-E-Mails, Analytics | Variiert | P1 |

### Chat- & Messaging-Apps

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Bot token | Nachrichten, Reaktionen, Präsenz, Guild-Aktivität | 50/1s global | P0 |
| Slack | ✅ | OAuth/Bot token | Nachrichten, Reaktionen, Dateien, Threads | Je nach Tarif | P0 |
| Telegram | ✅ | Bot API | Nachrichten, Reaktionen, Kanäle, Gruppen | 30/1s | P0 |
| WhatsApp Business | ✅ | Business API | Nachrichten, Vorlagen | 1000/Tag | P1 |
| Signal | ❌ | N/A | Keine öffentliche Bot-API | Nur inoffiziell | P2 |
| Viber | ✅ | Bot API | Nachrichten, Tastatur, Rich Media | Variiert | P2 |
| WeChat | ⚠️ | API | Nachrichten, Mini-Programme | Region China | P1 |
| LINE | ✅ | Messaging API | Nachrichten, Rich Menüs, Webhooks | Variiert | P1 |
| KakaoTalk | ✅ | Plus Friend API | Nachrichten, Vorlagen | Region Korea | P2 |
| RCS | ⚠️ | Business Messaging | Nachrichten, Rich Cards | Netzbetreiberabhängig | P2 |
| Kik | ✅ | Bot API | Nachrichten, Cards | Variiert | P2 |
| Matrix | ✅ | Application Service | Nachrichten, Räume, Präsenz | Föderation | P0 |
| IRC | ✅ | Protocol | Nachrichten, Kanäle | Netzwerkspezifisch | P1 |
| XMPP | ✅ | Protocol | Nachrichten, Präsenz, Roster | Föderation | P1 |

### Team-Kollaboration

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | Nachrichten, Kanäle, Dateien, Meetings | Variiert | P0 |
| Google Chat | ✅ | OAuth | Nachrichten, Spaces, Mitglieder | Variiert | P1 |
| Webex | ✅ | API | Nachrichten, Räume, Meetings | Variiert | P1 |
| Zoom | ✅ | API | Meetings, Chat, Aufzeichnungen | Variiert | P1 |
| Mattermost | ✅ | API | Nachrichten, Kanäle, Beiträge | Self-hosted | P1 |
| Rocket.Chat | ✅ | API | Nachrichten, Räume, Reaktionen | Self-hosted | P1 |
| Zulip | ✅ | API | Nachrichten, Streams, Themen | Self-hosted | P2 |

---

## 4. Forums & Communities {#4-forums--communities}

### Forensoftware-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | Beiträge, Themen, Nutzer, Tags, Kategorien | Variiert | P0 |
| phpBB | ⚠️ | Extensions/DB | Beiträge, Themen, PMs | Plugin-abhängig | P1 |
| XenForo | ⚠️ | API add-ons | Beiträge, Threads, Konversationen | Bezahle Add-ons | P1 |
| vBulletin | ⚠️ | API | Beiträge, Threads, Nutzerprofile | Plugin-abhängig | P2 |
| MyBB | ⚠️ | Plugins | Beiträge, Threads, PMs | Plugin-abhängig | P2 |
| Simple Machines (SMF) | ⚠️ | API | Beiträge, Themen, Mitglieder | Plugin-abhängig | P2 |
| Invision Community | ✅ | API | Beiträge, Themen, Mitglieder, Profil | Variiert | P1 |
| Vanilla Forums | ✅ | API | Diskussionen, Kommentare, Kategorien | Variiert | P1 |
| Flarum | ✅ | API | Beiträge, Diskussionen, Nutzer | REST API | P1 |
| NodeBB | ✅ | API | Beiträge, Themen, Nutzer, Chat | REST API | P1 |
| bbPress | ⚠️ | WordPress | Beiträge, Themen, Antworten | WordPress API | P2 |

### Spezialisierte Foren

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | Beiträge, Threads, Profil | Begrenzt | P1 |
| Unreal Engine Forums | ⚠️ | API | Beiträge, Threads, Antworten | Begrenzt | P1 |
| Blender Artists | ⚠️ | phpBB | Beiträge, Threads, Galerie | Nur Scraping | P2 |
| AWS Forums | ⚠️ | API | Beiträge, Antworten | Nur Scraping | P2 |
| GitHub Community | ✅ | API | Discussions, Kommentare | GitHub API | P0 |
| GitLab Community | ✅ | API | Beiträge, Kommentare | GitLab API | P0 |

### Reddit (erweitert)

| Subreddit-Kategorie | API | Datentypen | Priorität |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | Beiträge, Kommentare, Upvotes | P0 |
| r/todayilearned | ✅ | Beiträge, Kommentare, Upvotes | P1 |
| r/science | ✅ | Beiträge, Kommentare, Upvotes | P0 |
| r/IAmA | ✅ | Beiträge, Kommentare, AMA-Antworten | P0 |
| r/explainlikeimfive | ✅ | Beiträge, Kommentare, Erklärungen | P1 |
| r/personalfinance | ✅ | Beiträge, Kommentare, Ratschläge | P1 |
| r/relationships | ✅ | Beiträge, Kommentare, Ratschläge | P1 |
| r/CasualConversation | ✅ | Beiträge, Kommentare | P1 |
| r/TrueReddit | ✅ | Beiträge, Kommentare, Diskussionen | P1 |
| r/DepthHub | ✅ | Beiträge, Kommentare, Deep Dives | P1 |
| r/philosophy | ✅ | Beiträge, Kommentare, Debatten | P1 |
| r/politics | ✅ | Beiträge, Kommentare, Meinungen | P0 |
| r/worldnews | ✅ | Beiträge, Kommentare, Perspektiven | P0 |
| r/technology | ✅ | Beiträge, Kommentare, Tech-Diskussionen | P0 |
| r/programming | ✅ | Beiträge, Kommentare, Code-Diskussionen | P0 |
| r/gaming | ✅ | Beiträge, Kommentare, Gaming-Meinungen | P1 |
| r/movies | ✅ | Beiträge, Kommentare, Rezensionen | P1 |
| r/books | ✅ | Beiträge, Kommentare, Rezensionen | P1 |
| r/music | ✅ | Beiträge, Kommentare, Musik-Sharing | P1 |
| r/AskScience | ✅ | Beiträge, Kommentare, Expertenantworten | P1 |

**Hinweis:** Reddits API bietet Zugriff auf alle Subreddits. Dies sind Schlüsselbeispiele für die Persönlichkeitsextraktion.

---

## 5. Content Creation {#5-content-creation}

### Blogging-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | REST API/OAuth | Beiträge, Seiten, Kommentare, Media, Nutzer | Variiert | P0 |
| WordPress.com | ✅ | REST API | Beiträge, Kommentare, Likes, Follows | Variiert | P0 |
| Blogger | ✅ | OAuth 2.0 | Beiträge, Kommentare, Seiten, Nutzer | Variiert | P1 |
| Medium | ⚠️ | Integration token | Beiträge, Publikationen, Claps | Begrenzt | P1 |
| Substack | ❌ | N/A | Beiträge, Kommentare, Likes | Nur RSS/Scraping | P1 |
| Ghost | ✅ | Content/Admin API | Beiträge, Seiten, Tags, Autoren, Nutzer | Variiert | P1 |
| Tumblr | ✅ | OAuth 2.0 | Beiträge, Reblogs, Likes, Asks | 1000/Tag | P1 |
| TypePad | ⚠️ | JSON API | Beiträge, Kommentare | Begrenzt | P2 |
| Movable Type | ✅ | Data API | Beiträge, Kommentare, Trackbacks | Variiert | P2 |
| Squarespace | ❌ | N/A | Blog-Inhalte | Nur Scraping | P2 |
| Wix | ❌ | N/A | Blog-Inhalte | Nur Scraping | P2 |
| Weebly | ❌ | N/A | Blog-Inhalte | Nur Scraping | P2 |

### Video-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/API Key | Videos, Kommentare, Beschreibungen, Playlists, Kanalinfos | 10.000 Einheiten/Tag | P0 |
| Vimeo | ✅ | OAuth | Videos, Kommentare, Likes, Kanäle | Variiert | P1 |
| Dailymotion | ✅ | API Key | Videos, Kommentare, Kanäle | Variiert | P2 |
| Twitch | ✅ | OAuth | Streams, VODs, Clips, Chat | Variiert | P0 |
| Facebook Video | ✅ | Graph API | Videos, Kommentare, Reaktionen | Variiert | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | Videos, Kommentare | Nur Business | P0 |
| TikTok | ⚠️ | API | Videos, Kommentare, Likes | Eingeschränkt | P0 |
| PeerTube | ✅ | API | Videos, Kommentare, Kanäle | Instanzabhängig | P1 |
| BitChute | ❌ | N/A | Videos, Kommentare | Nur Scraping | P2 |
| Rumble | ⚠️ | API | Videos, Kommentare, Likes | Begrenzt | P1 |
| LBRY/Odysee | ✅ | SDK/API | Videos, Kommentare, Tipps | P2 |

### Podcast-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | Web API | Episoden, Shows, Playlists | Variiert | P0 |
| Apple Podcasts | ❌ | N/A | Shows, Episoden | Nur RSS/Scraping | P1 |
| Google Podcasts | ⚠️ | RSS | Shows, Episoden | Nur RSS | P1 |
| SoundCloud Podcasts | ✅ | OAuth | Tracks, Kommentare, Likes | Variiert | P1 |
| Listen Notes | ✅ | API | Podcast-Datenbank, Episoden | Variiert | P2 |
| Podchaser | ✅ | API | Podcast-Datenbank, Rezensionen | Variiert | P2 |
| Podbean | ⚠️ | API | Episoden, Analytics | Begrenzt | P2 |
| Buzzsprout | ✅ | API | Episoden, Statistiken | Variiert | P2 |
| Libsyn | ✅ | API | Episoden, Download-Statistiken | Variiert | P2 |

### Foto-Sharing

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | Fotos, Kommentare, Likes | Nur Business | P0 |
| Flickr | ✅ | OAuth | Fotos, Alben, Kommentare, Favoriten | Variiert | P1 |
| Imgur | ✅ | OAuth 2.0 | Bilder, Alben, Kommentare | Variiert | P1 |
| 500px | 🔄 | SHUT DOWN | N/A | API 2018 geschlossen | N/A |
| SmugMug | ✅ | OAuth | Fotos, Galerien, Keywords | Nur Abonnenten | P2 |
| DeviantArt | ⚠️ | Limited | Deviations, Kommentare, Favoriten | Eingeschränkter Zugriff | P2 |
| Pixelfed | ✅ | Mastodon API | Fotos, Alben, Kommentare | ActivityPub | P1 |
| Unsplash | ✅ | API | Fotos, Downloads, Likes | 5000/Stunde | P2 |
| Pexels | ✅ | API | Fotos, Videos | 200/Stunde | P2 |

---

## 6. Reviews & Opinions {#6-reviews--opinions}

### Produktrezensionen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | Produktrezensionen, Bewertungen | Nur Scraping (geschützt) | P0 |
| Amazon Product Advertising | ⚠️ | API | Produktinfos, eingeschränkte Rezensionen | Eingeschränkt | P1 |
| Yelp | ✅ | API Key | Unternehmensinfos, Rezensionen, Bewertungen | 5000 API-Aufrufe/Tag | P1 |
| TripAdvisor | ❌ | N/A | Hotel-/Restaurantrezensionen | Nur Scraping | P1 |
| Google Reviews | ⚠️ | Places API | Unternehmensrezensionen, Bewertungen | Quota-basiert | P0 |
| Trustpilot | ⚠️ | API | Rezensionen, Bewertungen | Nur Business-Zugang | P1 |
| ConsumerAffairs | ❌ | N/A | Produkt-/Servicerezensionen | Nur Scraping | P2 |
| Sitejabber | ❌ | N/A | Website-Rezensionen | Nur Scraping | P2 |
| ResellerRatings | ❌ | N/A | Ladenrezensionen | Nur Scraping | P2 |

### App- & Software-Rezensionen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | App-Rezensionen, Bewertungen | RSS begrenzt | P1 |
| Google Play Store | ⚠️ | Scraping | App-Rezensionen, Bewertungen | Nur Scraping | P1 |
| Steam | ✅ | Web API | Spielrezensionen, Kommentare | 100/5 Min | P0 |
| G2 | ❌ | N/A | Software-Rezensionen | Nur Scraping | P1 |
| Capterra | ❌ | N/A | Software-Rezensionen | Nur Scraping | P1 |
| Software Advice | ❌ | N/A | Software-Rezensionen | Nur Scraping | P2 |
| AlternativeTo | ✅ | API | Software-Alternativen, Rezensionen | Variiert | P1 |
| Product Hunt | ✅ | API | Produkt-Launches, Kommentare, Upvotes | Variiert | P1 |
| Hacker News | ✅ | API | Show-HN-Beiträge, Kommentare | Offizielle API | P0 |

### Unterhaltungs-Rezensionen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | Filmrezensionen, Bewertungen | Eingeschränkt | P1 |
| Rotten Tomatoes | ⚠️ | API | Filmrezensionen, Bewertungen | Eingeschränkt | P1 |
| Letterboxd | ❌ | N/A | Filmrezensionen, Tagebuch | Nur Scraping | P1 |
| Goodreads | 🔄 | Retired 2020 | Buchrezensionen | Keine API | P2 |
| StoryGraph | ⚠️ | API | Buchrezensionen, Bewertungen | Begrenzt | P1 |
| Open Library | ✅ | JSON API | Buchrezensionen, Bewertungen | Offener Zugriff | P1 |
| LibraryThing | ⚠️ | API | Buchrezensionen, Bewertungen | Nur Mitglieder | P2 |
| RateYourMusic | ❌ | N/A | Musikrezensionen, Bewertungen | Nur Scraping | P1 |
| BoardGameGeek | ✅ | XML API | Spielrezensionen, Bewertungen | Variiert | P2 |

### Rezensionen lokaler Unternehmen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | Places API | Unternehmensrezensionen, Fotos | Quota-basiert | P0 |
| Facebook Business | ✅ | Graph API | Seitenrezensionen, Bewertungen | Variiert | P0 |
| Foursquare | ✅ | API | Venue-Tipps, Fotos, Likes | Variiert | P2 |
| Swarm | ✅ | API | Check-ins, Tipps | Variiert | P2 |
| Zomato | ✅ | API | Restaurantrezensionen, Fotos | Variiert | P2 |
| OpenTable | ✅ | API | Restaurantrezensionen | Variiert | P2 |

---

## 7. Professional Networks {#7-professional-networks}

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | Beiträge, Kommentare, Profil, Kontakte | Begrenzt | P0 |
| Behance | ⚠️ | API | Projekte, Kommentare, Appreciations | Begrenzt | P1 |
| Dribbble | ✅ | v2 API | Shots, Projekte, Kommentare, Likes | Variiert | P1 |
| GitHub | ✅ | API | Repos, Contributions, Gists, Profil | 5000/Stunde | P0 |
| GitLab | ✅ | API | Repos, Contributions, Issues, MRs | Variiert | P0 |
| AngelList (Wellfound) | ❌ | N/A | Profil, Bewerbungen | Eingeschränkter Zugriff | P1 |
| Crunchbase | ✅ | API | Firmeninfos, Finanzierung, Personen | Variiert | P1 |
| Product Hunt | ✅ | API | Produkte, Kommentare, Upvotes | Variiert | P1 |
| IndieHackers | ⚠️ | API | Produkte, Startup-Geschichten | Begrenzt | P1 |
| Meetup | ✅ | GraphQL | Events, RSVPs, Mitgliederprofile | Variiert | P1 |
| ResearchGate | ❌ | N/A | Forschung, Publikationen, Profil | Nur Scraping | P1 |
| Academia.edu | ❌ | N/A | Papers, Profil | Nur Scraping | P2 |
| Kaggle | ✅ | API | Kernels, Diskussionen, Datensätze | Variiert | P1 |
| Xing | ⚠️ | API | Profil, Beiträge, Kommentare | Deutschland/Europa | P2 |
| Viadeo | ❌ | N/A | Berufsprofil | Nur Scraping | P2 |

---

## 8. Gaming {#8-gaming}

### Spielplattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Web API key | Profil, Achievements, Spielesammlung, Rezensionen, Freunde | 100/5 Min | P0 |
| Xbox Live | ✅ | Xbox Services API | Profil, Achievements, Game Clips, Social | Variiert | P1 |
| PlayStation Network | ❌ | Unofficial | Trophäen, Profil, Aktivität | Reverse-engineered | P1 |
| Nintendo Switch | ⚠️ | Unofficial | Profil, Spielaktivität | Reverse-engineered | P1 |
| Epic Games | ✅ | API | Freunde, Achievements, Store-Daten | Variiert | P1 |
| Discord | ✅ | Bot token | Profil, Aktivität, Nachrichten, Server | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | Spielesammlung, Achievements | Client-basiert | P1 |
| Ubisoft Connect | ❌ | N/A | Profil, Achievements | Nur Scraping | P2 |
| EA Play/Origin | ❌ | N/A | Profil, Achievements | Nur Scraping | P2 |
| Battle.net | ❌ | N/A | Profil, Achievements | Nur Scraping | P1 |

### Live-Gaming

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | Streams, VODs, Clips, Chat, Channel Points | Variiert | P0 |
| Kick | ✅ | API | Streams, Chat, Kanalinfos | Wachsend | P1 |
| YouTube Gaming | ✅ | Data API | Live-Streams, Chat, VODs | 10.000 Einheiten/Tag | P0 |
| Facebook Gaming | ✅ | Graph API | Streams, Chat | Variiert | P1 |
| Trovo | ⚠️ | API | Streams, Chat | Begrenzt | P2 |

### Gaming-Communities

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Discord-Server | ✅ | Bot token | Nachrichten, Reaktionen, Sprachaktivität | 50/1s | P0 |
| Steam Community | ✅ | Web API | Profilkommentare, Gruppendiskussionen, Rezensionen | 100/5 Min | P0 |
| Steam Discussions | ✅ | Web API | Forumsbeiträge, Kommentare | 100/5 Min | P1 |
| Reddit r/gaming | ✅ | API | Beiträge, Kommentare, Diskussionen | 60/Min | P0 |
| ResetEra | ❌ | N/A | Forumsbeiträge, Threads | Nur Scraping | P2 |
| NeoGAF | ❌ | N/A | Forumsbeiträge, Threads | Nur Scraping | P2 |
| GameFAQs | ❌ | N/A | Spielguides, Rezensionen, Forum | Nur Scraping | P2 |

### Spielspezifische Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Minecraft (Server) | ⚠️ | Various | Serverstatus, Spielerchat | Serverabhängig | P2 |
| Roblox | ⚠️ | API | Profil, Freunde, Spielaktivität | Begrenzt | P1 |
| Fortnite | ❌ | N/A | Statistiken, Replays | Nur Scraping | P2 |
| League of Legends | ⚠️ | API | Match-Verlauf, Chat, Statistiken | Begrenzt | P1 |
| Valorant | ⚠️ | API | Match-Verlauf, Statistiken | Begrenzt | P1 |
| Overwatch | ⚠️ | API | Profil, Statistiken, Karriere | Begrenzt | P2 |

---

## 9. Music & Entertainment {#9-music--entertainment}

### Musik-Streaming

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | Playlists, Tracks, Künstler, Hörverlauf, Zuletzt gespielt | Variiert | P0 |
| Apple Music | ✅ | JWT/OAuth | Bibliothek, Playlists, Hörverlauf | Variiert | P0 |
| YouTube Music | ✅ | Data API | Playlists, Likes, Kommentare | 10.000 Einheiten/Tag | P0 |
| Last.fm | ✅ | API | Scrobbles, Lieblingstracks, Tags | 5 Anfragen/Sek | P1 |
| Deezer | ✅ | OAuth | Playlists, Tracks, Favoriten | Variiert | P1 |
| Tidal | ✅ | API | Playlists, Favoriten | Variiert | P2 |
| SoundCloud | ⚠️ | OAuth | Tracks, Playlists, Kommentare, Likes | Eingeschränkt | P1 |
| Bandcamp | ⚠️ | API | Sammlung, Wunschliste, Kommentare | Begrenzt | P1 |
| Pandora | ⚠️ | API | Stationen, Lesezeichen, Feedback | Nur Partner | P2 |
| Napster | ⚠️ | API | Playlists, Favoriten | Nur Partner | P2 |

### Musik-Entdeckung & -Sharing

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | Sammlung, Wantlist, Bewertungen, Listen | 1000/Min | P1 |
| MusicBrainz | ✅ | XML/Web Service | Bewertungen, Tags, Sammlungen | 1 Anfrage/Sek | P1 |
| RateYourMusic | ❌ | N/A | Bewertungen, Rezensionen, Listen | Nur Scraping | P1 |
| Album of the Year | ❌ | N/A | Bewertungen, Rezensionen | Nur Scraping | P2 |
| Setlist.fm | ✅ | API | Setlists, Konzerte | Variiert | P2 |
| Setlist.fm | ✅ | API | Konzertbesuche, Setlists | Variiert | P2 |

---

## 10. Productivity & Knowledge {#10-productivity--knowledge}

### Notizen & Wissensmanagement

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | Datenbankeinträge, Seiten, Blöcke, Kommentare | Variiert | P0 |
| Obsidian | ⚠️ | Plugin API | Notizen, Vaults, Links | Nur lokal | P1 |
| Obsidian Publish | ❌ | N/A | Öffentliche Notizen | Nur Scraping | P1 |
| Roam Research | ⚠️ | API | Blöcke, Seiten, Graphen | Begrenzt | P1 |
| Evernote | ✅ | OAuth | Notizen, Notizbücher, Tags | Variiert | P1 |
| OneNote | ✅ | Graph API | Seiten, Abschnitte, Notizbücher | Variiert | P1 |
| Bear | ❌ | N/A | Notizen | Nur lokal/Scraping | P2 |
| Apple Notes | ⚠️ | Local API | Notizen, Ordner | Nur lokal | P2 |
| Google Keep | ✅ | REST API | Notizen, Labels, Erinnerungen | Variiert | P1 |
| Simplenote | ✅ | API | Notizen, Tags | Variiert | P2 |
| Joplin | ✅ | API | Notizen, Notizbücher, Tags | Self-hosted | P2 |
| Logseq | ⚠️ | Plugin API | Blöcke, Seiten, Graphen | Nur lokal | P2 |
| Athens | ⚠️ | API | Graph, Blöcke | Forschungsprojekt | P2 |

### Projektmanagement

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/API Token | Boards, Listen, Karten, Kommentare, Votes | Variiert | P1 |
| Asana | ✅ | OAuth 2.0 | Aufgaben, Projekte, Kommentare, Stories | Variiert | P1 |
| Jira | ✅ | OAuth/API Token | Issues, Kommentare, Worklogs | Variiert | P1 |
| Monday.com | ✅ | API | Boards, Items, Updates | Variiert | P1 |
| ClickUp | ✅ | API | Aufgaben, Kommentare, Docs | Variiert | P1 |
| Notion (Datenbanken) | ✅ | OAuth | Aufgaben, Datenbanken, Kommentare | Variiert | P1 |
| Airtable | ✅ | API/Base token | Datensätze, Kommentare, Views | Variiert | P1 |
| Smartsheet | ✅ | API | Sheets, Zeilen, Diskussionen | Variiert | P2 |
| Basecamp | ✅ | API | Nachrichten, Kommentare, To-dos | Variiert | P2 |
| Todoist | ✅ | OAuth | Aufgaben, Kommentare, Projekte | Variiert | P2 |
| Microsoft To Do | ✅ | Graph API | Aufgaben, Listen | Variiert | P2 |

### Wiki & Wissensbasis

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | Artikelrevisionen, Diskussionen, Nutzerbeiträge | 500 Req/Min | P0 |
| Fandom | ✅ | MediaWiki API | Artikelrevisionen, Diskussionen, Kommentare | Variiert | P1 |
| Confluence | ✅ | OAuth/API | Seiten, Blogs, Kommentare | Variiert | P1 |
| GitLab Wiki | ✅ | API | Wiki-Seiten, Revisionen | Variiert | P1 |
| GitHub Wiki | ✅ | API | Wiki-Seiten, Revisionen | 5000/Stunde | P0 |
| Notion (Wiki) | ✅ | OAuth | Seiten, Datenbanken, Kommentare | Variiert | P1 |
| XWiki | ✅ | REST API | Seiten, Kommentare, Anhänge | Self-hosted | P2 |
| PBworks | ✅ | API | Seiten, Revisionen, Kommentare | Variiert | P2 |
| WikiSpaces | 🔄 | Shut Down | N/A | N/A | N/A |
| BookStack | ✅ | API | Seiten, Kapitel, Kommentare | Self-hosted | P2 |

---

## 11. Q&A Sites {#11-qa-sites}

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Stack-Exchange-Netzwerk | ✅ | OAuth/API Key | Fragen, Antworten, Kommentare über 170+ Seiten | 300/Tag | P0 |
| Quora | ❌ | N/A | Fragen, Antworten, Upvotes | Nur Scraping | P1 |
| Reddit (Q&A-Subs) | ✅ | OAuth | Fragen, Antworten, AMAs | 60/Min | P0 |
| Yahoo Answers | 🔄 | Shut Down | N/A | Nur Archiv | P2 |
| Answers.com | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| Ask MetaFilter | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| Fluther | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| Answerbase | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| Blurtit | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| Answerbag | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| WikiAnswers | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |
| FunAdvice | ❌ | N/A | Lifestyle-Fragen, Antworten | Nur Scraping | P2 |
| HealthTap | ⚠️ | API | Medizinische Fragen, Arztantworten | Nur Partner | P2 |
| TED Conversations | ❌ | N/A | Q&A-Diskussionen | Nur Scraping | P2 |
| Gutefrage.net | ❌ | N/A | Deutsche Q&A | Nur Scraping | P2 |
| Askville | 🔄 | Retired | N/A | N/A | N/A |

---

## 12. Dating Apps {#12-dating-apps}

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | Profil-Bio, Nachrichten | Nur Reverse-engineered | P2 |
| Bumble | ❌ | N/A | Profil-Bio, Prompts | Nur Reverse-engineered | P2 |
| Hinge | ❌ | N/A | Profil-Bio, Likes, Kommentare | Nur Reverse-engineered | P2 |
| OkCupid | ❌ | N/A | Profil, Antworten, Essays | Nur Reverse-engineered | P2 |
| Match.com | ❌ | N/A | Profil, Essays | Nur Reverse-engineered | P2 |
| Plenty of Fish | ❌ | N/A | Profil, Forumsbeiträge | Nur Reverse-engineered | P2 |
| Grindr | ❌ | N/A | Profil, Nachrichten | Nur Reverse-engineered | P2 |
| HER | ❌ | N/A | Profil, Beiträge | Nur Reverse-engineered | P2 |
| Lex | ❌ | N/A | Kontaktanzeigen | Nur Scraping | P2 |
| Feeld | ❌ | N/A | Profil, Wünsche | Nur Reverse-engineered | P2 |
| Ashley Madison | ❌ | N/A | Profil | Nur Scraping | P2 |
| Badoo | ❌ | N/A | Profil | Nur Scraping | P2 |
| Coffee Meets Bagel | ❌ | N/A | Profil | Nur Scraping | P2 |
| Hily | ❌ | N/A | Profil | Nur Scraping | P2 |

**Hinweis:** Die meisten Dating-Apps bieten keine öffentlichen APIs an. Der Zugriff erfordert typischerweise Reverse Engineering oder kann gegen die Nutzungsbedingungen verstoßen.

---

## 13. Classifieds & Marketplaces {#13-classifieds--marketplaces}

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/API Key | Inserate, Verkäuferprofile, Feedback | Variiert | P1 |
| Amazon Seller | ✅ | SP-API OAuth | Verkäuferinserate, Feedback, Q&A | Variiert | P0 |
| Etsy | ✅ | OAuth 2.0 | Shop-Inserate, Rezensionen, Über-uns-Sektion | Variiert | P1 |
| MercadoLibre | ✅ | API | Inserate, Verkäuferinfos, Fragen | Variiert | P1 |
| Craigslist | ❌ | N/A | Inserate, Verkäuferantworten | Nur Scraping (schwierig) | P2 |
| Facebook Marketplace | ⚠️ | Graph API | Inserate, Verkäufernachrichten | Begrenzt | P1 |
| Gumtree | ❌ | N/A | Inserate, Verkäuferinfos | Nur Scraping | P2 |
| OLX | ⚠️ | API | Inserate, Verkäuferinfos | Regional | P2 |
| Wallapop | ❌ | N/A | Inserate, Chat | Nur Scraping | P2 |
| OfferUp | ❌ | N/A | Inserate, Verkäuferinfos | Nur Scraping | P2 |
| Letgo | 🔄 | Merged | Mit OfferUp fusioniert | N/A | N/A |
| Poshmark | ❌ | N/A | Inserate, Verkäufer-Closet | Nur Scraping | P2 |
| Depop | ❌ | N/A | Inserate, Verkäuferprofil | Nur Scraping | P2 |
| Mercari | ❌ | N/A | Inserate, Verkäuferfeedback | Nur Scraping | P2 |
| ThredUP | ❌ | N/A | Inserate | Nur Scraping | P2 |
| AliExpress | ✅ | API | Inserate, Verkäuferfeedback | Variiert | P1 |
| Alibaba | ✅ | API | Inserate, Verkäuferinfos | Variiert | P1 |

---

## 14. Education {#14-education}

### Online-Lernplattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | Partner API | Kurse, Assessments, Diskussionen, Peer-Reviews | Nur Partner | P1 |
| edX | ⚠️ | Partner API | Kurse, Diskussionen, Wiki | Nur Partner | P1 |
| Udemy | ⚠️ | Instructor API | Kurse, Rezensionen, Fragen, Antworten | Nur Instructor | P1 |
| Khan Academy | ✅ | API | Übungen, Diskussionen, Nutzerfortschritt | Variiert | P1 |
| Codecademy | ⚠️ | API | Kurse, Übungen, Forumsbeiträge | Nur Enterprise | P1 |
| Pluralsight | ⚠️ | API | Kurse, Assessments | Nur Enterprise | P2 |
| LinkedIn Learning | ⚠️ | API | Kurse, Q&A | Nur Enterprise | P1 |
| Skillshare | ❌ | N/A | Kurse, Projekte, Diskussionen | Nur Scraping | P2 |
| Udacity | ⚠️ | API | Kurse, Projekt-Reviews | Nur Partner | P2 |
| FutureLearn | ❌ | N/A | Kurse, Diskussionen | Nur Scraping | P2 |
| MasterClass | ❌ | N/A | Kurse | Nur Scraping | P2 |
| Domestika | ❌ | N/A | Kurse, Projekte, Kommentare | Nur Scraping | P2 |
| Brilliant | ❌ | N/A | Kurse, Diskussionen | Nur Scraping | P2 |
| DataCamp | ⚠️ | API | Kurse, Übungen, Projekte | Nur Enterprise | P2 |
| Educative | ❌ | N/A | Kurse | Nur Scraping | P2 |
| Frontend Masters | ❌ | N/A | Kurse, Q&A | Nur Scraping | P2 |

### MOOC-Diskussionsforen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | Partner API | Diskussionsbeiträge, Peer-Reviews | Nur Partner | P1 |
| edX Forums | ⚠️ | Partner API | Diskussionsthreads, Kommentare | Nur Partner | P1 |
| Udemy Q&A | ⚠️ | Instructor API | Kursfragen, Antworten | Nur Instructor | P1 |
| Khan Academy | ✅ | API | Videokommentare, Tipps, Fragen | Variiert | P1 |
| Codecademy Forums | ⚠️ | API | Forumsbeiträge, Antworten | Nur Enterprise | P2 |

### Bildungs-Communities

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | Q&A, Lehrbuchlösungen | Nur Scraping | P1 |
| Quizlet | ⚠️ | API | Lernkarten, Study Sets, Klassen | Begrenzt | P2 |
| Course Hero | ❌ | N/A | Lernmaterialien, Q&A | Nur Scraping | P2 |
| Brainly | ❌ | N/A | Q&A, Erklärungen | Nur Scraping | P1 |
| Bartleby | ❌ | N/A | Q&A, Lehrbuchlösungen | Nur Scraping | P2 |
| Numerade | ❌ | N/A | Videoerklärungen, Q&A | Nur Scraping | P2 |
| Wyzant | ❌ | N/A | Q&A | Nur Scraping | P2 |
| SparkNotes | ❌ | N/A | Lernhilfen, Foren | Nur Scraping | P2 |

---

## 15. Niche & Archived Platforms {#15-niche--archived-platforms}

### Archivierte Social-Plattformen (historische Daten)

| Plattform | Status | Zugriffsmethode | Datentypen | Priorität |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | Archiv/Scraping | Profil, Beiträge, Nachrichten, Musik | P2 |
| LiveJournal | ✅ | API | Tagebucheinträge, Kommentare, Interessen | P1 |
| GeoCities | 🔄 | Internet Archive | Webseiten (statisch) | P2 |
| Angelfire | 🔄 | Internet Archive | Webseiten (statisch) | P2 |
| Tripod | 🔄 | Internet Archive | Webseiten (statisch) | P2 |
| Friendster | 🔄 | Archiv | Profil, Testimonials, Nachrichten | P2 |
| Orkut | 🔄 | Archiv | Profil, Scraps, Communities | P2 |
| Google+ | 🔄 | Archiv (begrenzt) | Profil, Beiträge, Kommentare | P2 |
| Vine | 🔄 | Archiv (begrenzt) | Videos, Kommentare | P2 |
| Periscope | 🔄 | Archiv | Übertragungen, Kommentare | P2 |

### Nischen-Interessenplattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Ravelry (Stricken) | ❌ | N/A | Projekte, Muster, Forumsbeiträge | Nur Scraping | P2 |
| Wattpad (Schreiben) | ⚠️ | API | Stories, Kommentare, Leselisten | Begrenzt | P2 |
| Archive of Our Own | ❌ | N/A | Fanfiction, Kommentare, Kudos | Nur Scraping | P2 |
| FanFiction.net | ❌ | N/A | Fanfiction, Rezensionen | Nur Scraping | P2 |
| DeviantArt | ⚠️ | API | Deviations, Kommentare, Favoriten | Begrenzt | P2 |
| FurAffinity | ❌ | N/A | Kunst, Kommentare, Favoriten | Nur Scraping | P2 |
| Newgrounds | ⚠️ | API | Kunst, Spiele, Filme, Rezensionen | Begrenzt | P2 |
| itch.io | ✅ | API | Spiele, Kommentare, Devlogs | Variiert | P2 |
| RPGGeek | ✅ | XML API | Spiele, Bewertungen, Geeklists | Variiert | P2 |
| BoardGameGeek | ✅ | XML API | Spiele, Bewertungen, Geeklists | Variiert | P2 |
| VideoGameGeek | ✅ | XML API | Spiele, Bewertungen | Variiert | P2 |
| RPG.net | ❌ | N/A | Rezensionen, Forumsbeiträge | Nur Scraping | P2 |

### Spezialisierte Communities

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | Forumsbeiträge, Talk-Threads | Nur Scraping | P2 |
| BabyCenter | ❌ | N/A | Community-Beiträge, Geburtsclubs | Nur Scraping | P2 |
| CafeMom | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| TripAdvisor Forums | ❌ | N/A | Forumsbeiträge, Antworten | Nur Scraping | P2 |
| CruiseCritic | ❌ | N/A | Forumsbeiträge, Rezensionen | Nur Scraping | P2 |
| FlyerTalk | ❌ | N/A | Forumsbeiträge | Nur Scraping | P2 |
| FatWallet | 🔄 | Archived | Forumsbeiträge | Nur Archiv | P2 |
| Slickdeals | ✅ | API | Deals, Kommentare, Votes | Variiert | P2 |
| DealNews | ❌ | N/A | Deals, Kommentare | Nur Scraping | P2 |
| Woot | ❌ | N/A | Deals, Foren | Nur Scraping | P2 |
| Kotaku (Tips) | ✅ | Tips line | Spielnachrichten, Tipps | Einreichung per E-Mail | P2 |
| Gawker-Netzwerk | 🔄 | Archived | Blogbeiträge, Kommentare | Nur Archiv | P2 |

### Politik & Aktivismus

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | Petitionen, Unterschriften, Begründungen | Variiert | P1 |
| Avaaz | ❌ | N/A | Kampagnen, Aktionen, Kommentare | Nur Scraping | P2 |
| MoveOn | ❌ | N/A | Petitionen, Kommentare | Nur Scraping | P2 |
| Care2 | ❌ | N/A | Petitionen, Kommentare | Nur Scraping | P2 |
| Reddit politische Subs | ✅ | API | Beiträge, Kommentare | 60/Min | P0 |

### Hobby- & Craft-Communities

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | Projekte, Kommentare, Favoriten | Variiert | P2 |
| Hackster.io | ✅ | API | Projekte, Kommentare, Logs | Variiert | P2 |
| Hackaday | ❌ | N/A | Projekte, Kommentare | Nur Scraping | P2 |
| Thingiverse | ✅ | API | 3D-Modelle, Kommentare, Makes | Variiert | P2 |
| Cults3D | ❌ | N/A | 3D-Modelle, Kommentare | Nur Scraping | P2 |
| Printables | ❌ | N/A | 3D-Modelle, Kommentare | Nur Scraping | P2 |
| Pinterest | ✅ | OAuth | Pins, Boards, Kommentare | 1000/Stunde | P1 |
| Houzz | ❌ | N/A | Fotos, Diskussionen | Nur Scraping | P2 |
| Apartment Therapy | ❌ | N/A | Haustouren, Kommentare | Nur Scraping | P2 |
| Second-Hand-Store-Communities | ❌ | Various | Fundstücke, Diskussionen | Nur Scraping | P2 |

---

## 16. Regional Platforms {#16-regional-platforms}

### China

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | Mini-program API | Moments, Nachrichten, Mini-Programme | Nur China | P1 |
| Weibo | ✅ | Open Platform API | Beiträge, Kommentare, Likes, Reposts | Variiert | P1 |
| Douyin (TikTok China) | ⚠️ | API | Videos, Kommentare, Likes | Nur China | P1 |
| Xiaohongshu (RED) | ❌ | N/A | Beiträge, Kommentare, Rezensionen | Nur Scraping | P1 |
| Kuaishou | ⚠️ | API | Videos, Kommentare, Likes | Nur China | P2 |
| Bilibili | ✅ | API | Videos, Kommentare, Danmaku | Variiert | P1 |
| Zhihu | ⚠️ | API | Fragen, Antworten, Artikel | Begrenzt | P1 |
| Youku | ⚠️ | API | Videos, Kommentare | Begrenzt | P2 |
| QQ | ⚠️ | API | Nachrichten, Qzone-Beiträge | Nur China | P1 |
| Douban | ✅ | API | Rezensionen, Diskussionen, Gruppen | Variiert | P1 |
| Baidu Tieba | ❌ | N/A | Forumsbeiträge, Kommentare | Nur Scraping | P1 |
| Dianping | ⚠️ | API | Rezensionen, Fotos, Tipps | Nur China | P1 |

### Russland

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| VKontakte (VK) | ✅ | OAuth | Beiträge, Nachrichten, Gruppen, Kommentare | Variiert | P1 |
| Odnoklassniki | ⚠️ | API | Beiträge, Gruppen, Kommentare | Begrenzt | P2 |
| Yandex Zen | ❌ | N/A | Beiträge, Kommentare, Likes | Nur Scraping | P2 |
| Telegram (Russland) | ✅ | Bot API | Nachrichten, Kanäle, Gruppen | 30/1s | P0 |

### Japan

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | Messaging API | Nachrichten, Timeline-Beiträge | Variiert | P1 |
| Mixi | ✅ | Graph API | Tagebuchbeiträge, Kommentare | Nur Japan | P2 |
| Ameblo | ❌ | N/A | Blogbeiträge, Kommentare | Nur Scraping | P2 |
| Peing | ❌ | N/A | Fragen, Antworten | Nur Scraping | P2 |

### Südkorea

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | Plus Friend API | Nachrichten, Profil | Nur Korea | P1 |
| Naver | ✅ | API | Blogbeiträge, Cafe-Diskussionen | Variiert | P1 |
| Naver Cafe | ✅ | API | Forumsbeiträge, Kommentare | Variiert | P1 |
| Naver Band | ✅ | API | Band-Beiträge, Kommentare | Variiert | P2 |

### Südostasien

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Zalo (Vietnam) | ✅ | API | Nachrichten, Beiträge | Nur Vietnam | P2 |
| Shopee | ⚠️ | API | Inserate, Rezensionen | Regional | P1 |
| Lazada | ⚠️ | API | Inserate, Rezensionen | Regional | P1 |
| Tokopedia | ⚠️ | API | Inserate, Rezensionen | Indonesien | P2 |
| Bukalapak | ❌ | N/A | Inserate, Rezensionen | Indonesien | P2 |

### Indien

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Moj | ❌ | N/A | Videos, Kommentare | Nur Scraping | P2 |
| Chingari | ❌ | N/A | Videos, Kommentare | Nur Scraping | P2 |
| Koo | ⚠️ | API | Beiträge, Kommentare | Begrenzt | P2 |

### Weitere Regionale

| Plattform | Region | API | Datentypen | Priorität |
|----------|--------|-----|------------|----------|
| Xing | DACH | ⚠️ | Berufsprofil, Beiträge | P2 |
| Viadeo | Frankreich | ❌ | Berufsprofil | P2 |
| VK | Russland | ✅ | Social-Beiträge, Nachrichten | P1 |
| Odnoklassniki | Russland | ⚠️ | Beiträge, Gruppen | P2 |
| Skyrock | Frankreich | ❌ | Blogbeiträge, Profil | P2 |
| Netlog | Global (eingestellt) | 🔄 | Nur Archiv | P2 |

---

## 17. Decentralized/Fediverse {#17-decentralizedfediverse}

### ActivityPub-Plattformen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | REST API | Toots, Antworten, Boosts, Favoriten, Listen | Instanzabhängig | P0 |
| Lemmy | ✅ | API | Beiträge, Kommentare, Communities, Votes | Instanzabhängig | P1 |
| PeerTube | ✅ | API | Videos, Kommentare, Kanäle, Follows | Instanzabhängig | P1 |
| Pixelfed | ✅ | Mastodon API | Fotos, Alben, Kommentare, Likes | Instanzabhängig | P1 |
| Friendica | ✅ | API | Beiträge, Kommentare, Fotos | Instanzabhängig | P1 |
| Pleroma | ✅ | Mastodon API | Beiträge, Reaktionen, Konversationen | Instanzabhängig | P1 |
| Misskey | ✅ | API | Beiträge, Reaktionen, Drive | Instanzabhängig | P1 |
| Funkwhale | ✅ | REST API | Tracks, Playlists, Favoriten | Instanzabhängig | P2 |
| WriteFreely | ✅ | API | Blogbeiträge, Kommentare | Instanzabhängig | P2 |
| Plume | ✅ | API | Blogbeiträge, Artikel, Likes | Instanzabhängig | P2 |
| Mobilizon | ✅ | API | Events, Kommentare, Gruppen | Instanzabhängig | P2 |
| BookWyrm | ✅ | API | Bücher, Rezensionen, Zitate | Instanzabhängig | P2 |
| Prismo | ✅ | API | Beiträge, Kommentare, Boosts | Instanzabhängig | P2 |
| Hubzilla | ✅ | API | Beiträge, Artikel, Kanäle | Föderation | P2 |
| Diaspora* | ⚠️ | API | Beiträge, Kommentare, Aspekte | Begrenzt | P2 |

### Weitere dezentrale Systeme

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | Nachrichten, Räume, Präsenz, Reaktionen | Föderation | P0 |
| Scuttlebutt | ✅ | Protocol | Nachrichten, Beiträge, Follows | P2P-Netzwerk | P2 |
| Solid | ✅ | PODs | Data Pods, Apps | Dezentral | P2 |
| IPFS | ✅ | API | Verteilte Inhalte | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocol | Social-Nachrichten, Feeds | P2P | P2 |
| Nostr | ✅ | Protocol | Notes, Reaktionen, Zap-Zahlungen | P2P | P1 |
| Bluesky | ✅ | AT Protocol | Beiträge, Likes, Follows | Föderation | P0 |
| Farcaster | ✅ | Protocol | Casts, Reaktionen, Nutzerdaten | Föderation | P1 |

---

## 18. Other Categories {#18-other-categories}

### Lesezeichen-Dienste

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | Lesezeichen, Sammlungen, Highlights | Variiert | P1 |
| Pocket | ✅ | OAuth 2.0 | Gespeicherte Inhalte, Tags, Favoriten | Variiert | P1 |
| Diigo | ✅ | API Key | Lesezeichen, Highlights, Annotationen | Variiert | P1 |
| Pinterest | ✅ | OAuth 2.0 | Pins, Boards, Kommentare, Sektionen | 1000/Stunde | P1 |
| Delicious | 🔄 | Limited | Lesezeichen, Tags | Nur Archiv | P2 |
| Instapaper | ✅ | API | Lesezeichen, Highlights, Notizen | Variiert | P1 |
| Save to Notion | ⚠️ | Unofficial | Lesezeichen via Notion | Über Notion API | P1 |

### News-Aggregatoren

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | Official API | Beiträge, Kommentare, Upvotes | Firebase API | P0 |
| Reddit | ✅ | OAuth | Beiträge, Kommentare, Upvotes | 60/Min | P0 |
| Digg | ⚠️ | API | Beiträge, Kommentare | Begrenzt | P2 |
| Slashdot | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Fark | ❌ | N/A | Beiträge, Kommentare | Nur Scraping | P2 |
| Flipboard | ❌ | N/A | Kuratierte Magazine, Artikel | Nur Scraping | P2 |
| Google News | ✅ | RSS/API | Nachrichteneinträge | RSS/API | P1 |
| Apple News | ❌ | N/A | Nachrichteneinträge | Nur Scraping | P2 |
| Feedly | ✅ | API | Gespeicherte Artikel, Tags | Variiert | P1 |
| Inoreader | ✅ | API | Gespeicherte Artikel, Tags | Variiert | P1 |

### Gesundheit & Fitness

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | Aktivitäten, Schlaf, Herzfrequenz, Ernährungstagebuch, Social | Variiert | P1 |
| Strava | ✅ | OAuth 2.0 | Aktivitäten, Kommentare, Kudos, Clubs | Variiert | P1 |
| MyFitnessPal | ⚠️ | Partner API | Ernährungstagebuch, Übungen, Gewicht | Nur Partner | P1 |
| Apple HealthKit | ✅ | iOS API | Gesundheitsdaten, Workouts | Nur iOS | P1 |
| Google Fit | ⚠️ | Deprecating 2026 | Aktivitäten, Ziele | Migration zu Health Connect | P1 |
| Health Connect (Android) | ✅ | API | Gesundheitsdaten, Aktivitäten | Nur Android | P1 |
| RunKeeper | ❌ | Partner only | Aktivitäten, Social | Nur Partner | P2 |
| MapMyFitness | ✅ | API | Workouts, Routen, Kommentare | Variiert | P1 |
| Endomondo | 🔄 | Shut down | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | Aktivitäten, Gesundheitsmetriken, Social | Variiert | P1 |
| Withings | ✅ | API | Gesundheitsmetriken, Schlaf | Variiert | P2 |
| Whoop | ✅ | API | Recovery, Belastung, Schlaf | Mitgliederzugang | P2 |
| Oura Ring | ✅ | API | Schlaf, Aktivität, Gesundheitsdaten | Mitgliederzugang | P2 |

### Reisen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | Rezensionen, Forumsbeiträge | Nur Scraping | P1 |
| Airbnb | ⚠️ | Limited API | Inserate, Rezensionen | Nur Partner | P1 |
| Booking.com | ❌ | N/A | Inserate, Rezensionen | Nur Scraping | P1 |
| Expedia | ⚠️ | API | Inserate, Rezensionen | Nur Partner | P2 |
| Yelp | ✅ | API Key | Rezensionen, Tipps, Fotos, Check-ins | 5000/Tag | P1 |
| Foursquare | ✅ | API | Venue-Tipps, Fotos, Likes | Variiert | P2 |
| Lonely Planet | ❌ | N/A | Guides, Forumsbeiträge | Nur Scraping | P2 |
| NomadList | ❌ | N/A | Stadtrezensionen, Forum | Nur Scraping | P2 |
| Couchsurfing | ❌ | N/A | Profil, Referenzen | Nur Scraping | P2 |
| Trustpilot (Reisen) | ⚠️ | API | Rezensionen | Nur Business | P2 |

### Jobbörsen & Karriere

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | Publisher API | Stellenanzeigen, Firmenrezensionen | Nur Partner | P1 |
| LinkedIn | ✅ | OAuth 2.0 | Jobs-Profil, Beiträge, Artikel | Begrenzt | P0 |
| Glassdoor | 🔄 | Retired | Firmenrezensionen, Gehälter | N/A | P2 |
| Monster | ⚠️ | API | Stellenanzeigen | Nur Partner | P2 |
| ZipRecruiter | ⚠️ | API | Stellenanzeigen | Nur Partner | P2 |
| CareerBuilder | ⚠️ | API | Stellenanzeigen | Nur Partner | P2 |
| Dice | ⚠️ | API | Tech-Stellenanzeigen | Nur Partner | P2 |
| Hired | ⚠️ | API | Job-Matches | Nur Partner | P2 |
| AngelList (Wellfound) | ⚠️ | API | Startup-Jobs, Profile | Begrenzt | P1 |
| Remote OK | ❌ | N/A | Remote-Stellenanzeigen | Nur Scraping | P2 |
| We Work Remotely | ❌ | N/A | Remote-Stellenanzeigen | Nur Scraping | P2 |
| Stack Overflow Jobs | 🔄 | Retired | Entwicklerjobs | N/A | N/A |

### Immobilien

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | Inserate, Rezensionen | Nur Scraping/API-Aggregatoren | P1 |
| Redfin | ❌ | N/A | Inserate, Maklerrezensionen | Nur Scraping/API-Aggregatoren | P1 |
| Realtor.com | ❌ | N/A | Inserate, Maklerrezensionen | Nur Scraping/API-Aggregatoren | P1 |
| Trulia | ❌ | N/A | Inserate, Rezensionen | Nur Scraping/API-Aggregatoren | P1 |
| Apartments.com | ❌ | N/A | Inserate, Rezensionen | Nur Scraping | P2 |
| HotPads | ❌ | N/A | Inserate | Nur Scraping | P2 |
| Zumper | ❌ | N/A | Inserate, Rezensionen | Nur Scraping | P2 |
| Rightmove | ❌ | N/A | Inserate (UK) | Nur Scraping | P2 |
| Zoopla | ❌ | N/A | Inserate (UK) | Nur Scraping | P2 |

### Finanzen & Geld

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | Shut down | N/A | N/A | N/A |
| YNAB | ❌ | N/A | Budgetkategorien, Transaktionen | Nur Toolkit | P2 |
| Personal Capital (Empower) | ❌ | N/A | Investmentbestände | Nur Scraping | P2 |
| Credit Karma | ❌ | N/A | Finanzprofil | Nur Scraping | P2 |
| Robinhood | ⚠️ | Unofficial | Trades, Watchlist | Reverse-engineered | P2 |
| Public.com | ⚠️ | API | Trades, Social Feed | Begrenzt | P2 |
| eToro | ⚠️ | API | Trades, Social Feed | Begrenzt | P2 |
| Reddit r/personalfinance | ✅ | API | Beiträge, Kommentare, Ratschläge | 60/Min | P1 |
| Reddit r/financialindependence | ✅ | API | Beiträge, Kommentare | 60/Min | P1 |

### Events & Ticketing

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | Events, Teilnehmer, Bestellungen | Variiert | P1 |
| Meetup | ✅ | GraphQL | Events, RSVPs, Mitgliederprofile | Variiert | P1 |
| Ticketmaster | ✅ | API | Events, Tickets | Variiert | P1 |
| Facebook Events | ✅ | Graph API | Events, RSVPs, Interessiert | Variiert | P1 |
| Discord Events | ✅ | Bot API | Geplante Events, RSVPs | Variiert | P1 |
| TicketLeap | ⚠️ | API | Events, Teilnehmer | Variiert | P2 |
| Universe | ⚠️ | API | Events, Teilnehmer | Variiert | P2 |
| Brown Paper Tickets | ⚠️ | API | Events | Variiert | P2 |

### Essen & Gastronomie

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | API Key | Rezensionen, Fotos, Tipps, Check-ins | 5000/Tag | P1 |
| Zomato | ✅ | API | Rezensionen, Fotos, Bewertungen | Variiert | P2 |
| OpenTable | ✅ | API | Restaurantinfos, Rezensionen | Variiert | P2 |
| Foursquare | ✅ | API | Venue-Tipps, Fotos | Variiert | P2 |
| TripAdvisor | ❌ | N/A | Restaurantrezensionen | Nur Scraping | P1 |
| Google Places | ✅ | Places API | Rezensionen, Fotos | Quota-basiert | P0 |
| UberEats | ❌ | N/A | Restaurantinserate, Rezensionen | Nur Scraping | P2 |
| DoorDash | ❌ | N/A | Restaurantinserate, Rezensionen | Nur Scraping | P2 |
| Grubhub | ❌ | N/A | Restaurantinserate, Rezensionen | Nur Scraping | P2 |

### Bücher & Lesen

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | Retired 2020 | Rezensionen, Bewertungen | N/A | P2 |
| Open Library | ✅ | JSON API | Buchdaten, Rezensionen, Ausgaben | Offen | P1 |
| LibraryThing | ⚠️ | API | Bücher, Rezensionen, Bewertungen | Nur Mitglieder | P2 |
| StoryGraph | ⚠️ | API | Bücher, Rezensionen, Bewertungen | Begrenzt | P1 |
| Amazon Books | ❌ | N/A | Rezensionen, Bewertungen | Scraping blockiert | P1 |
| Google Books | ✅ | API | Bücher, Rezensionen | Variiert | P1 |
| WorldCat | ✅ | API | Bibliotheksbestände, Listen | Variiert | P2 |
| OverDrive/Libby | ❌ | N/A | Ausgeliehene Bücher | Nur Bibliotheken | P2 |

### Design & Kreativität

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | Dateien, Kommentare, Reaktionen | Variiert | P1 |
| Canva | ✅ | Connect API | Designs, Kommentare, Brand Kits | Variiert | P1 |
| Adobe CC | ✅ | Library API | Kreative Assets | Variiert | P2 |
| Sketch | ✅ | Plugin API | Dokumente, Kommentare | Nur Mac | P1 |
| Dribbble | ✅ | v2 API | Shots, Projekte, Kommentare, Likes | Variiert | P1 |
| Behance | ⚠️ | API | Projekte, Kommentare, Appreciations | Begrenzt | P1 |
| ArtStation | ❌ | N/A | Kunstwerke, Kommentare | Nur Scraping | P2 |
| Sketchfab | ✅ | API | 3D-Modelle, Kommentare | Variiert | P2 |

### Blockchain & Crypto

| Plattform | API | Auth | Datentypen | Rate Limits | Priorität |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NODE | Transaktionen, Smart Contracts, Nachrichten | Variiert | P1 |
| Bitcoin | ✅ | RPC/NODE | Transaktionen, Wallet-Adressen | Variiert | P1 |
| Etherscan | ✅ | API | Transaktionen, Contract-Interaktionen | Variiert | P1 |
| Blockchain.com | ✅ | API | Wallet-Transaktionen, Adressen | Variiert | P1 |
| BlockCypher | ✅ | API | Transaktionen, Adressen | Variiert | P2 |
| Chainalysis | ✅ | API | Transaktionsanalyse, Risiko-Scoring | Enterprise | P2 |
| Nansen | ✅ | API | Wallet-Labeling, Transaktionen | Bezahlt | P2 |
| Dune Analytics | ✅ | API | Query-Ergebnisse, Dashboards | Variiert | P2 |
| Lens Protocol | ✅ | GraphQL | Beiträge, Kommentare, Follows, Profile | Variiert | P1 |
| Farcaster | ✅ | Protocol | Casts, Reaktionen, Nutzerdaten | Variiert | P1 |

---

## Zusammenfassende Statistiken

**Katalogisierte Dienste gesamt: 500+**

### Nach Kategorie:

| Kategorie | Anzahl |
|----------|-------|
| Social Media | 50+ |
| Entwicklerplattformen | 40+ |
| Kommunikationsplattformen | 60+ |
| Foren & Communities | 50+ |
| Content-Erstellung | 40+ |
| Rezensionen & Meinungen | 30+ |
| Berufliche Netzwerke | 20+ |
| Gaming | 30+ |
| Musik & Unterhaltung | 20+ |
| Produktivität & Wissen | 40+ |
| Q&A-Seiten | 20+ |
| Dating-Apps | 20+ |
| Kleinanzeigen & Marktplätze | 20+ |
| Bildung | 20+ |
| Nischen- & Archivplattformen | 100+ |
| Regionale Plattformen | 30+ |
| Dezentral/Fediverse | 20+ |
| Weitere Kategorien | 30+ |

### Nach API-Verfügbarkeit:

| Status | Anzahl | Anteil |
|--------|-------|------------|
| Vollständige API (✅) | 200+ | ~40 % |
| Eingeschränkte API (⚠️) | 100+ | ~20 % |
| Keine offizielle API (❌) | 150+ | ~30 % |
| Veraltet/Eingestellt (🔄) | 50+ | ~10 % |

---

## Implementierungsprioritäten

### Priorität 0 (zuerst implementieren)

Diese Plattformen haben:
- Gut dokumentierte, stabile APIs
- Hohe Nutzeraktivität und ausdrucksstarke Inhalte
- Angemessene Rate Limits
- Klare Authentifizierungsmethoden

**Top-P0-Plattformen:**
- Twitter/X, Reddit, GitHub, Stack Exchange, Discord, YouTube, Gmail, LinkedIn, Steam, Wikipedia, Medium, Telegram, Slack, Google Workspace, Mastodon

### Priorität 1 (wichtig)

Diese Plattformen haben:
- Verfügbare APIs (mit einigen Einschränkungen)
- Gute Inhalte für die Persönlichkeitsextraktion
- Moderate Implementierungskomplexität

### Priorität 2 (wünschenswert)

Diese Plattformen:
- Haben begrenzte oder keine offiziellen APIs
- Erfordern Scraping (potenzielle rechtliche/technische Probleme)
- Haben kleinere Nutzerbasen
- Sind archiviert oder historisch

---

## Implementierungshinweise

1. **Authentifizierungsmethoden:**
   - OAuth 2.0 ist der gängigste Standard
   - Personal Access Tokens für Entwicklerplattformen
   - API-Schlüssel für einfachere Integrationen
   - Manche Plattformen erfordern eine Partner-/Anwendungs-Freigabe

2. **Rate Limiting:**
   - Rate Limits immer respektieren
   - Exponentiellen Backoff für Wiederholungsversuche implementieren
   - Antworten nach Möglichkeit cachen
   - Nutzerbasierte vs. anwendungsbasierte Limits berücksichtigen

3. **Datenzugriffsmuster:**
   - Der Zugriff auf historische Daten variiert stark
   - Echtzeit- vs. Batch-Zugriff abwägen
   - Manche Plattformen erfordern die Nutzereinwilligung pro Datentyp
   - Rate Limits können die Zeitpläne der Datensammlung beeinflussen

4. **Rechtliches & Ethik:**
   - Nutzungsbedingungen jeder Plattform prüfen
   - Privatsphäre-Einstellungen der Nutzer respektieren
   - Angemessene Datenaufbewahrungsrichtlinien implementieren
   - DSGVO-/CCPA-Konformität berücksichtigen

5. **Technische Überlegungen:**
   - API-Stabilität und Versionierung
   - Webhook-Verfügbarkeit für Echtzeitdaten
   - Bulk-Export-Fähigkeiten
   - Paginierungsstrategien für große Datensätze

---

## API-Verzeichnis-Ressourcen

Zum Auffinden weiterer APIs:

- [API.guru](https://api.guru/) – Wikipedia für APIs
- [ProgrammableWeb](https://www.programmableweb.com/) – API-Verzeichnis
- [RapidAPI](https://rapidapi.com/) – API-Marktplatz
- [Public APIs](https://publicapis.dev/) – Kuratierte Liste öffentlicher APIs
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) – GitHub-Repo

---

## Mitwirken

Dieser Katalog ist ein lebendes Dokument. Um neue Dienste hinzuzufügen:

1. Plattformnamen angeben
2. API-Verfügbarkeitsstatus
3. Authentifizierungsmethode
4. Verfügbare Datentypen
5. Rate Limits
6. Prioritätsstufe

Ergänzungen per Pull Request oder Issue an das Idiomark-Repository einreichen.

---

*Dokumentversion: 1.0*
*Zuletzt aktualisiert: 2026-02-10*
*Dienste gesamt: 500+*

---

## Quellen

### Recherchequellen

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

### Weitere Ressourcen

- Verschiedene plattformspezifische Entwicklerportale und Dokumentationen
- Community-gepflegte API-Wrapper und Bibliotheken
- Akademische Forschung zu Social-Media-APIs und Datenzugriff
- Industrieberichte zur API-Verfügbarkeit und -Einschränkungen
