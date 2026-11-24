# Idiomark — Catálogo de servicios

**Catálogo completo de más de 500 fuentes de datos para la extracción de personalidad**

*Generado para Idiomark (Personality Compression Protocol)*

---

## Tabla de contenidos

1. [Redes sociales (50+)](#1-social-media)
2. [Plataformas de desarrolladores (40+)](#2-developer-platforms)
3. [Plataformas de comunicación (60+)](#3-communication-platforms)
4. [Foros y comunidades (50+)](#4-forums--communities)
5. [Creación de contenido (40+)](#5-content-creation)
6. [Reseñas y opiniones (30+)](#6-reviews--opinions)
7. [Redes profesionales (20+)](#7-professional-networks)
8. [Gaming (30+)](#8-gaming)
9. [Música y entretenimiento (20+)](#9-music--entertainment)
10. [Productividad y conocimiento (40+)](#10-productivity--knowledge)
11. [Sitios de preguntas y respuestas (20+)](#11-qa-sites)
12. [Apps de citas (20+)](#12-dating-apps)
13. [Anuncios clasificados y marketplaces (20+)](#13-classifieds--marketplaces)
14. [Educación (20+)](#14-education)
15. [Plataformas de nicho y archivadas (100+)](#15-niche--archived-platforms)
16. [Plataformas regionales (30+)](#16-regional-platforms)
17. [Descentralizadas/Fediverso (20+)](#17-decentralizedfediverse)
18. [Otras categorías (30+)](#18-other-categories)

---

## Leyenda

| Símbolo | Significado |
|--------|---------|
| ✅ | API oficial completa disponible |
| ⚠️ | API limitada/restringida |
| ❌ | Sin API oficial (solo scraping) |
| 🔄 | Obsoleta/Cerrada |
| P0 | Prioridad 0 — Implementar primero |
| P1 | Prioridad 1 — Importante |
| P2 | Prioridad 2 — Deseable |

---

## 1. Redes sociales {#1-social-media}

### Plataformas globales

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | Tweets, respuestas, likes, retweets, perfil | Varía por nivel | P0 |
| Facebook | ⚠️ | Graph API | Posts, comentarios, likes, grupos, páginas | Varía | P0 |
| Instagram | ⚠️ | Graph API | Posts, stories, comentarios, likes | Solo cuentas de negocio | P0 |
| TikTok | ⚠️ | API | Vídeos, comentarios, likes, compartidos | Restringida | P0 |
| LinkedIn | ✅ | OAuth 2.0 | Posts, comentarios, perfil, conexiones | Limitada | P0 |
| Pinterest | ✅ | OAuth 2.0 | Pines, tableros, comentarios, likes | 1000/hora | P1 |
| Snapchat | ❌ | N/A | Stories, mensajes | Solo scraping | P2 |
| Reddit | ✅ | OAuth 2.0 | Posts, comentarios, upvotes, actividad en subreddits | 60/min | P0 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/día | P1 |
| Flickr | ✅ | OAuth | Fotos, comentarios, favoritos, grupos | Varía | P1 |

### Alternativas a Twitter/X

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | Posts, respuestas, likes, follows | Datos públicos | P0 |
| Threads (Meta) | ✅ | Graph API | Posts, respuestas, likes, menciones | Varía | P0 |
| CounterSocial | ⚠️ | API de Mastodon | Posts, comentarios, follows | Antibot estricto | P2 |
| Spoutible | ⚠️ | API | Posts, comentarios | Preocupaciones de seguridad | P2 |
| Cohost | ❌ | tRPC | Posts, comentarios | Solo no oficial | P2 |
| Mastodon | ✅ | API REST | Toots, respuestas, boosts, favoritos | Por instancia | P0 |
| Post.news | ⚠️ | API | Posts, comentarios | Limitada | P2 |
| Tribel | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Parler | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Gettr | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Truth Social | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Gab | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Hive Social | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Callin | ❌ | N/A | Posts de audio, comentarios | Solo scraping | P2 |
| Rumble | ⚠️ | API | Vídeos, comentarios, likes | Limitada | P1 |
| Locals | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |

### Redes sociales regionales

Consulta la sección de [Plataformas regionales](#16-regional-platforms) para una cobertura detallada.

---

## 2. Plataformas de desarrolladores {#2-developer-platforms}

### Alojamiento de código y colaboración

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Token personal | Repos, commits, issues, PRs, discusiones, gists | 5000/hora | P0 |
| GitLab | ✅ | OAuth/Token personal | Repos, commits, issues, MRs, wikis, snippets | Varía | P0 |
| Bitbucket | ✅ | OAuth | Repos, commits, PRs, issues | Varía | P1 |
| Gitea | ✅ | API | Repos, commits, issues, PRs | Self-hosted | P1 |
| Gogs | ✅ | API | Repos, commits, issues | Self-hosted | P1 |
| SourceForge | ✅ | API | Repos, descargas, tickets | Varía | P2 |
| Codeberg | ✅ | API de Gitea | Repos, commits, issues | Limitada | P1 |
| SourceHut | ✅ | API | Repos, commits, listas de correo | Basada en API | P1 |
| Radicle | ✅ | P2P | Repos, commits, issues | Peer-to-peer | P2 |
| Launchpad | ✅ | API | Repos, bugs, respuestas | Varía | P2 |

### Comunidades de desarrolladores

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/Clave de API | Preguntas, respuestas, comentarios, reputación | 300/día | P0 |
| Dev.to | ✅ | API | Posts, comentarios, likes, seguidores | Varía | P1 |
| Hashnode | ✅ | GraphQL | Posts, comentarios, reacciones | Varía | P1 |
| Hacker News | ✅ | Oficial/API | Posts, comentarios, upvotes | API de Firebase | P0 |
| IndieHackers | ⚠️ | API | Posts, comentarios, likes | Limitada | P1 |
| Hacker Noon | ⚠️ | API | Artículos, comentarios, etiquetas | Limitada | P2 |
| CodeNewbie | ⚠️ | API | Posts, podcasts, comentarios | Limitada | P2 |
| DEV Community | ✅ | API | Posts, comentarios, etiquetas | Varía | P1 |

### Red Stack Exchange (170+ sitios)

| Categoría de sitio | API | Tipos de datos | Prioridad |
|---------------|-----|------------|----------|
| Programación (Stack Overflow) | ✅ | Preguntas, respuestas, comentarios | P0 |
| Administración de sistemas (Server Fault) | ✅ | Preguntas, respuestas, comentarios | P1 |
| Usuarios avanzados (Super User) | ✅ | Preguntas, respuestas, comentarios | P1 |
| Ubuntu | ✅ | Preguntas, respuestas, comentarios | P1 |
| Matemáticas | ✅ | Preguntas, respuestas, comentarios | P1 |
| Física | ✅ | Preguntas, respuestas, comentarios | P1 |
| Química | ✅ | Preguntas, respuestas, comentarios | P2 |
| Biología | ✅ | Preguntas, respuestas, comentarios | P2 |
| Filosofía | ✅ | Preguntas, respuestas, comentarios | P2 |
| Música | ✅ | Preguntas, respuestas, comentarios | P2 |
| Gaming | ✅ | Preguntas, respuestas, comentarios | P2 |
| Cine y TV | ✅ | Preguntas, respuestas, comentarios | P2 |
| Ciencia ficción | ✅ | Preguntas, respuestas, comentarios | P2 |
| Inglés | ✅ | Preguntas, respuestas, comentarios | P1 |
| Ingeniería de software | ✅ | Preguntas, respuestas, comentarios | P0 |
| Ciencias de la computación | ✅ | Preguntas, respuestas, comentarios | P0 |
| Ciencia de datos | ✅ | Preguntas, respuestas, comentarios | P0 |
| Inteligencia artificial | ✅ | Preguntas, respuestas, comentarios | P0 |
| Unix y Linux | ✅ | Preguntas, respuestas, comentarios | P1 |
| Android | ✅ | Preguntas, respuestas, comentarios | P1 |
| WordPress | ✅ | Preguntas, respuestas, comentarios | P1 |
| Raspberry Pi | ✅ | Preguntas, respuestas, comentarios | P2 |
| Arduino | ✅ | Preguntas, respuestas, comentarios | P2 |
| Blender | ✅ | Preguntas, respuestas, comentarios | P2 |

**Nota:** La API de Stack Exchange da acceso a los más de 170 sitios a través de un único endpoint de API unificado.

---

## 3. Plataformas de comunicación {#3-communication-platforms}

### Plataformas de correo electrónico

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | Correos, hilos, etiquetas, borradores | 1 cuota/seg | P0 |
| Outlook/Microsoft 365 | ✅ | Graph API OAuth | Correos, calendario, contactos | Varía | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | Correos, carpetas | IMAP limitado | P1 |
| iCloud Mail | ⚠️ | IMAP | Solo correos | Solo IMAP | P2 |
| ProtonMail | ❌ | N/A | Sin API pública | Solo Bridge | P2 |
| Fastmail | ✅ | IMAP/JMAP | Correos, carpetas | API JMAP | P1 |
| AOL Mail | ✅ | IMAP | Solo correos | Solo IMAP | P2 |
| Mailchimp | ✅ | OAuth | Correos de campañas, analíticas | Varía | P1 |

### Apps de chat y mensajería

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Token de bot | Mensajes, reacciones, presencia, actividad del guild | 50/1s global | P0 |
| Slack | ✅ | OAuth/Token de bot | Mensajes, reacciones, archivos, hilos | Varía por nivel | P0 |
| Telegram | ✅ | Bot API | Mensajes, reacciones, canales, grupos | 30/1s | P0 |
| WhatsApp Business | ✅ | Business API | Mensajes, plantillas | 1000/día | P1 |
| Signal | ❌ | N/A | Sin API pública de bots | Solo no oficial | P2 |
| Viber | ✅ | Bot API | Mensajes, teclado, medios enriquecidos | Varía | P2 |
| WeChat | ⚠️ | API | Mensajes, mini-programas | Región de China | P1 |
| LINE | ✅ | Messaging API | Mensajes, menús enriquecidos, webhooks | Varía | P1 |
| KakaoTalk | ✅ | Plus Friend API | Mensajes, plantillas | Región de Corea | P2 |
| RCS | ⚠️ | Business Messaging | Mensajes, tarjetas enriquecidas | Depende del operador | P2 |
| Kik | ✅ | Bot API | Mensajes, tarjetas | Varía | P2 |
| Matrix | ✅ | Application Service | Mensajes, salas, presencia | Federación | P0 |
| IRC | ✅ | Protocolo | Mensajes, canales | Específico de la red | P1 |
| XMPP | ✅ | Protocolo | Mensajes, presencia, roster | Federación | P1 |

### Colaboración en equipo

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | Mensajes, canales, archivos, reuniones | Varía | P0 |
| Google Chat | ✅ | OAuth | Mensajes, espacios, miembros | Varía | P1 |
| Webex | ✅ | API | Mensajes, salas, reuniones | Varía | P1 |
| Zoom | ✅ | API | Reuniones, chat, grabaciones | Varía | P1 |
| Mattermost | ✅ | API | Mensajes, canales, posts | Self-hosted | P1 |
| Rocket.Chat | ✅ | API | Mensajes, salas, reacciones | Self-hosted | P1 |
| Zulip | ✅ | API | Mensajes, streams, temas | Self-hosted | P2 |

---

## 4. Foros y comunidades

### Plataformas de software de foros

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | Posts, temas, usuarios, etiquetas, categorías | Varía | P0 |
| phpBB | ⚠️ | Extensiones/BD | Posts, temas, MP | Depende de plugins | P1 |
| XenForo | ⚠️ | Complementos de API | Posts, hilos, conversaciones | Complementos de pago | P1 |
| vBulletin | ⚠️ | API | Posts, hilos, perfiles de usuario | Depende de plugins | P2 |
| MyBB | ⚠️ | Plugins | Posts, hilos, MP | Depende de plugins | P2 |
| Simple Machines (SMF) | ⚠️ | API | Posts, temas, miembros | Depende de plugins | P2 |
| Invision Community | ✅ | API | Posts, temas, miembros, perfil | Varía | P1 |
| Vanilla Forums | ✅ | API | Discusiones, comentarios, categorías | Varía | P1 |
| Flarum | ✅ | API | Posts, discusiones, usuarios | API REST | P1 |
| NodeBB | ✅ | API | Posts, temas, usuarios, chat | API REST | P1 |
| bbPress | ⚠️ | WordPress | Posts, temas, respuestas | API de WordPress | P2 |

### Foros especializados

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | Posts, hilos, perfil | Limitada | P1 |
| Unreal Engine Forums | ⚠️ | API | Posts, hilos, respuestas | Limitada | P1 |
| Blender Artists | ⚠️ | phpBB | Posts, hilos, galería | Solo scraping | P2 |
| AWS Forums | ⚠️ | API | Posts, respuestas | Solo scraping | P2 |
| GitHub Community | ✅ | API | Discusiones, comentarios | API de GitHub | P0 |
| GitLab Community | ✅ | API | Posts, comentarios | API de GitLab | P0 |

### Reddit (extendido)

| Categoría de subreddit | API | Tipos de datos | Prioridad |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | Posts, comentarios, upvotes | P0 |
| r/todayilearned | ✅ | Posts, comentarios, upvotes | P1 |
| r/science | ✅ | Posts, comentarios, upvotes | P0 |
| r/IAmA | ✅ | Posts, comentarios, respuestas de AMA | P0 |
| r/explainlikeimfive | ✅ | Posts, comentarios, explicaciones | P1 |
| r/personalfinance | ✅ | Posts, comentarios, consejos | P1 |
| r/relationships | ✅ | Posts, comentarios, consejos | P1 |
| r/CasualConversation | ✅ | Posts, comentarios | P1 |
| r/TrueReddit | ✅ | Posts, comentarios, discusiones | P1 |
| r/DepthHub | ✅ | Posts, comentarios, análisis en profundidad | P1 |
| r/philosophy | ✅ | Posts, comentarios, debates | P1 |
| r/politics | ✅ | Posts, comentarios, opiniones | P0 |
| r/worldnews | ✅ | Posts, comentarios, perspectivas | P0 |
| r/technology | ✅ | Posts, comentarios, discusiones tecnológicas | P0 |
| r/programming | ✅ | Posts, comentarios, discusiones sobre código | P0 |
| r/gaming | ✅ | Posts, comentarios, opiniones sobre gaming | P1 |
| r/movies | ✅ | Posts, comentarios, reseñas | P1 |
| r/books | ✅ | Posts, comentarios, reseñas | P1 |
| r/music | ✅ | Posts, comentarios, compartición de música | P1 |
| r/AskScience | ✅ | Posts, comentarios, respuestas de expertos | P1 |

**Nota:** La API de Reddit da acceso a todos los subreddits. Estos son ejemplos clave para la extracción de personalidad.

---

## 5. Creación de contenido {#5-content-creation}

### Plataformas de blogging

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | API REST/OAuth | Posts, páginas, comentarios, media, usuarios | Varía | P0 |
| WordPress.com | ✅ | API REST | Posts, comentarios, likes, follows | Varía | P0 |
| Blogger | ✅ | OAuth 2.0 | Posts, comentarios, páginas, usuarios | Varía | P1 |
| Medium | ⚠️ | Token de integración | Posts, publicaciones, claps | Limitada | P1 |
| Substack | ❌ | N/A | Posts, comentarios, likes | Solo RSS/scraping | P1 |
| Ghost | ✅ | API de contenido/admin | Posts, páginas, etiquetas, autores, usuarios | Varía | P1 |
| Tumblr | ✅ | OAuth 2.0 | Posts, reblogs, likes, asks | 1000/día | P1 |
| TypePad | ⚠️ | API JSON | Posts, comentarios | Limitada | P2 |
| Movable Type | ✅ | Data API | Posts, comentarios, trackbacks | Varía | P2 |
| Squarespace | ❌ | N/A | Contenido del blog | Solo scraping | P2 |
| Wix | ❌ | N/A | Contenido del blog | Solo scraping | P2 |
| Weebly | ❌ | N/A | Contenido del blog | Solo scraping | P2 |

### Plataformas de vídeo

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/Clave de API | Vídeos, comentarios, descripciones, playlists, info del canal | 10.000 unidades/día | P0 |
| Vimeo | ✅ | OAuth | Vídeos, comentarios, likes, canales | Varía | P1 |
| Dailymotion | ✅ | Clave de API | Vídeos, comentarios, canales | Varía | P2 |
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat | Varía | P0 |
| Facebook Video | ✅ | Graph API | Vídeos, comentarios, reacciones | Varía | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | Vídeos, comentarios | Solo business | P0 |
| TikTok | ⚠️ | API | Vídeos, comentarios, likes | Restringida | P0 |
| PeerTube | ✅ | API | Vídeos, comentarios, canales | Por instancia | P1 |
| BitChute | ❌ | N/A | Vídeos, comentarios | Solo scraping | P2 |
| Rumble | ⚠️ | API | Vídeos, comentarios, likes | Limitada | P1 |
| LBRY/Odysee | ✅ | SDK/API | Vídeos, comentarios, propinas | P2 |

### Plataformas de podcasts

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | Web API | Episodios, shows, playlists | Varía | P0 |
| Apple Podcasts | ❌ | N/A | Shows, episodios | Solo RSS/scraping | P1 |
| Google Podcasts | ⚠️ | RSS | Shows, episodios | Solo RSS | P1 |
| SoundCloud Podcasts | ✅ | OAuth | Tracks, comentarios, likes | Varía | P1 |
| Listen Notes | ✅ | API | Base de datos de podcasts, episodios | Varía | P2 |
| Podchaser | ✅ | API | Base de datos de podcasts, reseñas | Varía | P2 |
| Podbean | ⚠️ | API | Episodios, analíticas | Limitada | P2 |
| Buzzsprout | ✅ | API | Episodios, estadísticas | Varía | P2 |
| Libsyn | ✅ | API | Episodios, estadísticas de descargas | Varía | P2 |

### Compartición de fotos

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | Fotos, comentarios, likes | Solo business | P0 |
| Flickr | ✅ | OAuth | Fotos, álbumes, comentarios, favoritos | Varía | P1 |
| Imgur | ✅ | OAuth 2.0 | Imágenes, álbumes, comentarios | Varía | P1 |
| 500px | 🔄 | CERRADA | N/A | API cerrada en 2018 | N/A |
| SmugMug | ✅ | OAuth | Fotos, galerías, palabras clave | Solo suscriptores | P2 |
| DeviantArt | ⚠️ | Limitada | Deviations, comentarios, favoritos | Acceso limitado | P2 |
| Pixelfed | ✅ | API de Mastodon | Fotos, álbumes, comentarios | ActivityPub | P1 |
| Unsplash | ✅ | API | Fotos, descargas, likes | 5000/hora | P2 |
| Pexels | ✅ | API | Fotos, vídeos | 200/hora | P2 |

---

## 6. Reseñas y opiniones

### Reseñas de productos

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | Reseñas de productos, valoraciones | Solo scraping (protegido) | P0 |
| Amazon Product Advertising | ⚠️ | API | Info de productos, reseñas limitadas | Restringida | P1 |
| Yelp | ✅ | Clave de API | Info de negocios, reseñas, valoraciones | 5000 llamadas API/día | P1 |
| TripAdvisor | ❌ | N/A | Reseñas de hoteles/restaurantes | Solo scraping | P1 |
| Google Reviews | ⚠️ | Places API | Reseñas de negocios, valoraciones | Basada en cuotas | P0 |
| Trustpilot | ⚠️ | API | Reseñas, valoraciones | Solo acceso business | P1 |
| ConsumerAffairs | ❌ | N/A | Reseñas de productos/servicios | Solo scraping | P2 |
| Sitejabber | ❌ | N/A | Reseñas de sitios web | Solo scraping | P2 |
| ResellerRatings | ❌ | N/A | Reseñas de tiendas | Solo scraping | P2 |

### Reseñas de apps y software

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | Reseñas de apps, valoraciones | RSS limitado | P1 |
| Google Play Store | ⚠️ | Scraping | Reseñas de apps, valoraciones | Solo scraping | P1 |
| Steam | ✅ | Web API | Reseñas de juegos, comentarios | 100/5min | P0 |
| G2 | ❌ | N/A | Reseñas de software | Solo scraping | P1 |
| Capterra | ❌ | N/A | Reseñas de software | Solo scraping | P1 |
| Software Advice | ❌ | N/A | Reseñas de software | Solo scraping | P2 |
| AlternativeTo | ✅ | API | Alternativas de software, reseñas | Varía | P1 |
| Product Hunt | ✅ | API | Lanzamientos de productos, comentarios, upvotes | Varía | P1 |
| Hacker News | ✅ | API | Posts de Show HN, comentarios | API oficial | P0 |

### Reseñas de entretenimiento

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | Reseñas de películas, valoraciones | Restringida | P1 |
| Rotten Tomatoes | ⚠️ | API | Reseñas de películas, valoraciones | Restringida | P1 |
| Letterboxd | ❌ | N/A | Reseñas de películas, diario | Solo scraping | P1 |
| Goodreads | 🔄 | Retirada en 2020 | Reseñas de libros | Sin API | P2 |
| StoryGraph | ⚠️ | API | Reseñas de libros, valoraciones | Limitada | P1 |
| Open Library | ✅ | API JSON | Reseñas de libros, valoraciones | Acceso abierto | P1 |
| LibraryThing | ⚠️ | API | Reseñas de libros, valoraciones | Solo miembros | P2 |
| RateYourMusic | ❌ | N/A | Reseñas de música, valoraciones | Solo scraping | P1 |
| BoardGameGeek | ✅ | API XML | Reseñas de juegos, valoraciones | Varía | P2 |

### Reseñas de negocios locales

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | Places API | Reseñas de negocios, fotos | Basada en cuotas | P0 |
| Facebook Business | ✅ | Graph API | Reseñas de páginas, valoraciones | Varía | P0 |
| Foursquare | ✅ | API | Tips de locales, fotos, likes | Varía | P2 |
| Swarm | ✅ | API | Check-ins, tips | Varía | P2 |
| Zomato | ✅ | API | Reseñas de restaurantes, fotos | Varía | P2 |
| OpenTable | ✅ | API | Reseñas de restaurantes | Varía | P2 |

---

## 7. Redes profesionales {#7-professional-networks}

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | Posts, comentarios, perfil, conexiones | Limitada | P0 |
| Behance | ⚠️ | API | Proyectos, comentarios, apreciaciones | Limitada | P1 |
| Dribbble | ✅ | API v2 | Shots, proyectos, comentarios, likes | Varía | P1 |
| GitHub | ✅ | API | Repos, contribuciones, gists, perfil | 5000/hora | P0 |
| GitLab | ✅ | API | Repos, contribuciones, issues, MRs | Varía | P0 |
| AngelList (Wellfound) | ❌ | N/A | Perfil, solicitudes de empleo | Acceso limitado | P1 |
| Crunchbase | ✅ | API | Info de empresas, financiación, personas | Varía | P1 |
| Product Hunt | ✅ | API | Productos, comentarios, upvotes | Varía | P1 |
| IndieHackers | ⚠️ | API | Productos, historias de startups | Limitada | P1 |
| Meetup | ✅ | GraphQL | Eventos, RSVPs, perfiles de miembros | Varía | P1 |
| ResearchGate | ❌ | N/A | Investigación, publicaciones, perfil | Solo scraping | P1 |
| Academia.edu | ❌ | N/A | Papers, perfil | Solo scraping | P2 |
| Kaggle | ✅ | API | Kernels, discusiones, datasets | Varía | P1 |
| Xing | ⚠️ | API | Perfil, posts, comentarios | Alemania/Europa | P2 |
| Viadeo | ❌ | N/A | Perfil profesional | Solo scraping | P2 |

---

## 8. Gaming {#8-gaming}

### Plataformas de juegos

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Clave de Web API | Perfil, logros, biblioteca de juegos, reseñas, amigos | 100/5min | P0 |
| Xbox Live | ✅ | Xbox Services API | Perfil, logros, clips de juego, social | Varía | P1 |
| PlayStation Network | ❌ | No oficial | Trofeos, perfil, actividad | Ingeniería inversa | P1 |
| Nintendo Switch | ⚠️ | No oficial | Perfil, actividad de juego | Ingeniería inversa | P1 |
| Epic Games | ✅ | API | Amigos, logros, datos de la tienda | Varía | P1 |
| Discord | ✅ | Token de bot | Perfil, actividad, mensajes, servidores | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | Biblioteca de juegos, logros | Basada en cliente | P1 |
| Ubisoft Connect | ❌ | N/A | Perfil, logros | Solo scraping | P2 |
| EA Play/Origin | ❌ | N/A | Perfil, logros | Solo scraping | P2 |
| Battle.net | ❌ | N/A | Perfil, logros | Solo scraping | P1 |

### Gaming en directo

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | Streams, VODs, clips, chat, puntos de canal | Varía | P0 |
| Kick | ✅ | API | Streams, chat, info del canal | En crecimiento | P1 |
| YouTube Gaming | ✅ | Data API | Streams en directo, chat, VODs | 10.000 unidades/día | P0 |
| Facebook Gaming | ✅ | Graph API | Streams, chat | Varía | P1 |
| Trovo | ⚠️ | API | Streams, chat | Limitada | P2 |

### Comunidades de gaming

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Servidores de Discord | ✅ | Token de bot | Mensajes, reacciones, actividad de voz | 50/1s | P0 |
| Steam Community | ✅ | Web API | Comentarios de perfil, discusiones de grupo, reseñas | 100/5min | P0 |
| Steam Discussions | ✅ | Web API | Posts de foro, comentarios | 100/5min | P1 |
| Reddit r/gaming | ✅ | API | Posts, comentarios, discusiones | 60/min | P0 |
| ResetEra | ❌ | N/A | Posts de foro, hilos | Solo scraping | P2 |
| NeoGAF | ❌ | N/A | Posts de foro, hilos | Solo scraping | P2 |
| GameFAQs | ❌ | N/A | Guías de juegos, reseñas, foro | Solo scraping | P2 |

### Plataformas específicas de juegos

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Minecraft (servidores) | ⚠️ | Varias | Estado del servidor, chat de jugadores | Depende del servidor | P2 |
| Roblox | ⚠️ | API | Perfil, amigos, actividad de juego | Limitada | P1 |
| Fortnite | ❌ | N/A | Estadísticas, repeticiones | Solo scraping | P2 |
| League of Legends | ⚠️ | API | Historial de partidas, chat, estadísticas | Limitada | P1 |
| Valorant | ⚠️ | API | Historial de partidas, estadísticas | Limitada | P1 |
| Overwatch | ⚠️ | API | Perfil, estadísticas, carrera | Limitada | P2 |

---

## 9. Música y entretenimiento

### Streaming de música

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | Playlists, tracks, artistas, historial de escucha, reproducidos recientemente | Varía | P0 |
| Apple Music | ✅ | JWT/OAuth | Biblioteca, playlists, historial de reproducción | Varía | P0 |
| YouTube Music | ✅ | Data API | Playlists, likes, comentarios | 10.000 unidades/día | P0 |
| Last.fm | ✅ | API | Scrobbles, tracks favoritos, etiquetas | 5 peticiones/seg | P1 |
| Deezer | ✅ | OAuth | Playlists, tracks, favoritos | Varía | P1 |
| Tidal | ✅ | API | Playlists, favoritos | Varía | P2 |
| SoundCloud | ⚠️ | OAuth | Tracks, playlists, comentarios, likes | Restringida | P1 |
| Bandcamp | ⚠️ | API | Colección, wishlist, comentarios | Limitada | P1 |
| Pandora | ⚠️ | API | Emisoras, marcadores, feedback | Solo partners | P2 |
| Napster | ⚠️ | API | Playlists, favoritos | Solo partners | P2 |

### Descubrimiento y compartición de música

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | Colección, wantlist, valoraciones, listas | 1000/min | P1 |
| MusicBrainz | ✅ | XML/Web Service | Valoraciones, etiquetas, colecciones | 1 petición/seg | P1 |
| RateYourMusic | ❌ | N/A | Valoraciones, reseñas, listas | Solo scraping | P1 |
| Album of the Year | ❌ | N/A | Valoraciones, reseñas | Solo scraping | P2 |
| Setlist.fm | ✅ | API | Setlists, conciertos | Varía | P2 |
| Setlist.fm | ✅ | API | Asistencia a conciertos, setlists | Varía | P2 |

---

## 10. Productividad y conocimiento

### Notas y gestión del conocimiento

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | Entradas de bases de datos, páginas, bloques, comentarios | Varía | P0 |
| Obsidian | ⚠️ | API de plugins | Notas, vaults, enlaces | Solo local | P1 |
| Obsidian Publish | ❌ | N/A | Notas públicas | Solo scraping | P1 |
| Roam Research | ⚠️ | API | Bloques, páginas, grafos | Limitada | P1 |
| Evernote | ✅ | OAuth | Notas, cuadernos, etiquetas | Varía | P1 |
| OneNote | ✅ | Graph API | Páginas, secciones, cuadernos | Varía | P1 |
| Bear | ❌ | N/A | Notas | Solo local/scraping | P2 |
| Apple Notes | ⚠️ | API local | Notas, carpetas | Solo local | P2 |
| Google Keep | ✅ | API REST | Notas, etiquetas, recordatorios | Varía | P1 |
| Simplenote | ✅ | API | Notas, etiquetas | Varía | P2 |
| Joplin | ✅ | API | Notas, cuadernos, etiquetas | Self-hosted | P2 |
| Logseq | ⚠️ | API de plugins | Bloques, páginas, grafos | Solo local | P2 |
| Athens | ⚠️ | API | Grafo, bloques | Proyecto de investigación | P2 |

### Gestión de proyectos

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/Token de API | Tableros, listas, tarjetas, comentarios, votos | Varía | P1 |
| Asana | ✅ | OAuth 2.0 | Tareas, proyectos, comentarios, historias | Varía | P1 |
| Jira | ✅ | OAuth/Token de API | Issues, comentarios, worklogs | Varía | P1 |
| Monday.com | ✅ | API | Tableros, elementos, actualizaciones | Varía | P1 |
| ClickUp | ✅ | API | Tareas, comentarios, docs | Varía | P1 |
| Notion (bases de datos) | ✅ | OAuth | Tareas, bases de datos, comentarios | Varía | P1 |
| Airtable | ✅ | API/Token de base | Registros, comentarios, vistas | Varía | P1 |
| Smartsheet | ✅ | API | Hojas, filas, discusiones | Varía | P2 |
| Basecamp | ✅ | API | Mensajes, comentarios, tareas pendientes | Varía | P2 |
| Todoist | ✅ | OAuth | Tareas, comentarios, proyectos | Varía | P2 |
| Microsoft To Do | ✅ | Graph API | Tareas, listas | Varía | P2 |

### Wiki y base de conocimiento

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | Revisiones de artículos, discusiones, contribuciones de usuarios | 500 req/min | P0 |
| Fandom | ✅ | API de MediaWiki | Revisiones de artículos, discusiones, comentarios | Varía | P1 |
| Confluence | ✅ | OAuth/API | Páginas, blogs, comentarios | Varía | P1 |
| GitLab Wiki | ✅ | API | Páginas wiki, revisiones | Varía | P1 |
| GitHub Wiki | ✅ | API | Páginas wiki, revisiones | 5000/hora | P0 |
| Notion (wiki) | ✅ | OAuth | Páginas, bases de datos, comentarios | Varía | P1 |
| XWiki | ✅ | API REST | Páginas, comentarios, adjuntos | Self-hosted | P2 |
| PBworks | ✅ | API | Páginas, revisiones, comentarios | Varía | P2 |
| WikiSpaces | 🔄 | Cerrada | N/A | N/A | N/A |
| BookStack | ✅ | API | Páginas, capítulos, comentarios | Self-hosted | P2 |

---

## 11. Sitios de preguntas y respuestas {#11-qa-sites}

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Red Stack Exchange | ✅ | OAuth/Clave de API | Preguntas, respuestas, comentarios en más de 170 sitios | 300/día | P0 |
| Quora | ❌ | N/A | Preguntas, respuestas, upvotes | Solo scraping | P1 |
| Reddit (subs de Q&A) | ✅ | OAuth | Preguntas, respuestas, AMAs | 60/min | P0 |
| Yahoo Answers | 🔄 | Cerrada | N/A | Solo archivo | P2 |
| Answers.com | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| Ask MetaFilter | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| Fluther | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| Answerbase | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| Blurtit | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| Answerbag | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| WikiAnswers | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |
| FunAdvice | ❌ | N/A | Preguntas y respuestas sobre estilo de vida | Solo scraping | P2 |
| HealthTap | ⚠️ | API | Preguntas médicas, respuestas de médicos | Solo partners | P2 |
| TED Conversations | ❌ | N/A | Discusiones de Q&A | Solo scraping | P2 |
| Gutefrage.net | ❌ | N/A | Q&A en alemán | Solo scraping | P2 |
| Askville | 🔄 | Retirada | N/A | N/A | N/A |

---

## 12. Apps de citas {#12-dating-apps}

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | Bio del perfil, mensajes | Solo ingeniería inversa | P2 |
| Bumble | ❌ | N/A | Bio del perfil, prompts | Solo ingeniería inversa | P2 |
| Hinge | ❌ | N/A | Bio del perfil, likes, comentarios | Solo ingeniería inversa | P2 |
| OkCupid | ❌ | N/A | Perfil, respuestas, ensayos | Solo ingeniería inversa | P2 |
| Match.com | ❌ | N/A | Perfil, ensayos | Solo ingeniería inversa | P2 |
| Plenty of Fish | ❌ | N/A | Perfil, posts de foro | Solo ingeniería inversa | P2 |
| Grindr | ❌ | N/A | Perfil, mensajes | Solo ingeniería inversa | P2 |
| HER | ❌ | N/A | Perfil, posts | Solo ingeniería inversa | P2 |
| Lex | ❌ | N/A | Anuncios personales | Solo scraping | P2 |
| Feeld | ❌ | N/A | Perfil, deseos | Solo ingeniería inversa | P2 |
| Ashley Madison | ❌ | N/A | Perfil | Solo scraping | P2 |
| Badoo | ❌ | N/A | Perfil | Solo scraping | P2 |
| Coffee Meets Bagel | ❌ | N/A | Perfil | Solo scraping | P2 |
| Hily | ❌ | N/A | Perfil | Solo scraping | P2 |

**Nota:** La mayoría de las apps de citas no ofrecen APIs públicas. El acceso normalmente requiere ingeniería inversa o puede violar los términos de servicio.

---

## 13. Anuncios clasificados y marketplaces

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/Clave de API | Anuncios, perfiles de vendedor, feedback | Varía | P1 |
| Amazon Seller | ✅ | SP-API OAuth | Anuncios del vendedor, feedback, Q&A | Varía | P0 |
| Etsy | ✅ | OAuth 2.0 | Anuncios de la tienda, reseñas, sección "acerca de" | Varía | P1 |
| MercadoLibre | ✅ | API | Anuncios, info del vendedor, preguntas | Varía | P1 |
| Craigslist | ❌ | N/A | Posts, respuestas del vendedor | Solo scraping (difícil) | P2 |
| Facebook Marketplace | ⚠️ | Graph API | Anuncios, mensajes del vendedor | Limitada | P1 |
| Gumtree | ❌ | N/A | Anuncios, info del vendedor | Solo scraping | P2 |
| OLX | ⚠️ | API | Anuncios, info del vendedor | Regional | P2 |
| Wallapop | ❌ | N/A | Anuncios, chat | Solo scraping | P2 |
| OfferUp | ❌ | N/A | Anuncios, info del vendedor | Solo scraping | P2 |
| Letgo | 🔄 | Fusionada | Fusionada con OfferUp | N/A | N/A |
| Poshmark | ❌ | N/A | Anuncios, armario del vendedor | Solo scraping | P2 |
| Depop | ❌ | N/A | Anuncios, perfil del vendedor | Solo scraping | P2 |
| Mercari | ❌ | N/A | Anuncios, feedback del vendedor | Solo scraping | P2 |
| ThredUP | ❌ | N/A | Anuncios | Solo scraping | P2 |
| AliExpress | ✅ | API | Anuncios, feedback del vendedor | Varía | P1 |
| Alibaba | ✅ | API | Anuncios, info del vendedor | Varía | P1 |

---

## 14. Educación {#14-education}

### Plataformas de aprendizaje en línea

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | Partner API | Cursos, evaluaciones, discusiones, revisiones entre pares | Solo partners | P1 |
| edX | ⚠️ | Partner API | Cursos, discusiones, wiki | Solo partners | P1 |
| Udemy | ⚠️ | Instructor API | Cursos, reseñas, preguntas, respuestas | Solo instructores | P1 |
| Khan Academy | ✅ | API | Ejercicios, discusiones, progreso del usuario | Varía | P1 |
| Codecademy | ⚠️ | API | Cursos, ejercicios, posts de foro | Solo enterprise | P1 |
| Pluralsight | ⚠️ | API | Cursos, evaluaciones | Solo enterprise | P2 |
| LinkedIn Learning | ⚠️ | API | Cursos, Q&A | Solo enterprise | P1 |
| Skillshare | ❌ | N/A | Cursos, proyectos, discusiones | Solo scraping | P2 |
| Udacity | ⚠️ | API | Cursos, revisiones de proyectos | Solo partners | P2 |
| FutureLearn | ❌ | N/A | Cursos, discusiones | Solo scraping | P2 |
| MasterClass | ❌ | N/A | Cursos | Solo scraping | P2 |
| Domestika | ❌ | N/A | Cursos, proyectos, comentarios | Solo scraping | P2 |
| Brilliant | ❌ | N/A | Cursos, discusiones | Solo scraping | P2 |
| DataCamp | ⚠️ | API | Cursos, ejercicios, proyectos | Solo enterprise | P2 |
| Educative | ❌ | N/A | Cursos | Solo scraping | P2 |
| Frontend Masters | ❌ | N/A | Cursos, Q&A | Solo scraping | P2 |

### Foros de discusión de MOOCs

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | Partner API | Posts de discusión, revisiones entre pares | Solo partners | P1 |
| edX Forums | ⚠️ | Partner API | Hilos de discusión, comentarios | Solo partners | P1 |
| Udemy Q&A | ⚠️ | Instructor API | Preguntas del curso, respuestas | Solo instructores | P1 |
| Khan Academy | ✅ | API | Comentarios de vídeo, tips, preguntas | Varía | P1 |
| Codecademy Forums | ⚠️ | API | Posts de foro, respuestas | Solo enterprise | P2 |

### Comunidades educativas

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | Q&A, soluciones de libros de texto | Solo scraping | P1 |
| Quizlet | ⚠️ | API | Flashcards, sets de estudio, clases | Limitada | P2 |
| Course Hero | ❌ | N/A | Documentos de estudio, Q&A | Solo scraping | P2 |
| Brainly | ❌ | N/A | Q&A, explicaciones | Solo scraping | P1 |
| Bartleby | ❌ | N/A | Q&A, soluciones de libros de texto | Solo scraping | P2 |
| Numerade | ❌ | N/A | Explicaciones en vídeo, Q&A | Solo scraping | P2 |
| Wyzant | ❌ | N/A | Q&A | Solo scraping | P2 |
| SparkNotes | ❌ | N/A | Guías de estudio, foros | Solo scraping | P2 |

---

## 15. Plataformas de nicho y archivadas

### Plataformas sociales archivadas (datos históricos)

| Plataforma | Estado | Método de acceso | Tipos de datos | Prioridad |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | Archivo/scraping | Perfil, posts, mensajes, música | P2 |
| LiveJournal | ✅ | API | Entradas de diario, comentarios, intereses | P1 |
| GeoCities | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Angelfire | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Tripod | 🔄 | Internet Archive | Páginas web (estáticas) | P2 |
| Friendster | 🔄 | Archivo | Perfil, testimonios, mensajes | P2 |
| Orkut | 🔄 | Archivo | Perfil, scraps, comunidades | P2 |
| Google+ | 🔄 | Archivo (limitado) | Perfil, posts, comentarios | P2 |
| Vine | 🔄 | Archivo (limitado) | Vídeos, comentarios | P2 |
| Periscope | 🔄 | Archivo | Emisiones, comentarios | P2 |

### Plataformas de intereses de nicho

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Ravelry (tejido) | ❌ | N/A | Proyectos, patrones, posts de foro | Solo scraping | P2 |
| Wattpad (escritura) | ⚠️ | API | Historias, comentarios, listas de lectura | Limitada | P2 |
| Archive of Our Own | ❌ | N/A | Fanfiction, comentarios, kudos | Solo scraping | P2 |
| FanFiction.net | ❌ | N/A | Fanfiction, reseñas | Solo scraping | P2 |
| DeviantArt | ⚠️ | API | Deviations, comentarios, favoritos | Limitada | P2 |
| FurAffinity | ❌ | N/A | Arte, comentarios, favoritos | Solo scraping | P2 |
| Newgrounds | ⚠️ | API | Arte, juegos, películas, reseñas | Limitada | P2 |
| itch.io | ✅ | API | Juegos, comentarios, devlogs | Varía | P2 |
| RPGGeek | ✅ | API XML | Juegos, valoraciones, geeklists | Varía | P2 |
| BoardGameGeek | ✅ | API XML | Juegos, valoraciones, geeklists | Varía | P2 |
| VideoGameGeek | ✅ | API XML | Juegos, valoraciones | Varía | P2 |
| RPG.net | ❌ | N/A | Reseñas, posts de foro | Solo scraping | P2 |

### Comunidades especializadas

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | Posts de foro, hilos de conversación | Solo scraping | P2 |
| BabyCenter | ❌ | N/A | Posts de comunidad, clubes de nacimiento | Solo scraping | P2 |
| CafeMom | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| TripAdvisor Forums | ❌ | N/A | Posts de foro, respuestas | Solo scraping | P2 |
| CruiseCritic | ❌ | N/A | Posts de foro, reseñas | Solo scraping | P2 |
| FlyerTalk | ❌ | N/A | Posts de foro | Solo scraping | P2 |
| FatWallet | 🔄 | Archivada | Posts de foro | Solo archivo | P2 |
| Slickdeals | ✅ | API | Ofertas, comentarios, votos | Varía | P2 |
| DealNews | ❌ | N/A | Ofertas, comentarios | Solo scraping | P2 |
| Woot | ❌ | N/A | Ofertas, foros | Solo scraping | P2 |
| Kotaku (tips) | ✅ | Línea de tips | Noticias de juegos, tips | Envío por correo | P2 |
| Red Gawker | 🔄 | Archivada | Posts de blog, comentarios | Solo archivo | P2 |

### Política y activismo

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | Peticiones, firmas, razones | Varía | P1 |
| Avaaz | ❌ | N/A | Campañas, acciones, comentarios | Solo scraping | P2 |
| MoveOn | ❌ | N/A | Peticiones, comentarios | Solo scraping | P2 |
| Care2 | ❌ | N/A | Peticiones, comentarios | Solo scraping | P2 |
| Subreddits políticos de Reddit | ✅ | API | Posts, comentarios | 60/min | P0 |

### Comunidades de aficiones y manualidades

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | Proyectos, comentarios, favoritos | Varía | P2 |
| Hackster.io | ✅ | API | Proyectos, comentarios, logs | Varía | P2 |
| Hackaday | ❌ | N/A | Proyectos, comentarios | Solo scraping | P2 |
| Thingiverse | ✅ | API | Modelos 3D, comentarios, makes | Varía | P2 |
| Cults3D | ❌ | N/A | Modelos 3D, comentarios | Solo scraping | P2 |
| Printables | ❌ | N/A | Modelos 3D, comentarios | Solo scraping | P2 |
| Pinterest | ✅ | OAuth | Pines, tableros, comentarios | 1000/hora | P1 |
| Houzz | ❌ | N/A | Fotos, discusiones | Solo scraping | P2 |
| Apartment Therapy | ❌ | N/A | Visitas a casas, comentarios | Solo scraping | P2 |
| Comunidades de tiendas de segunda mano | ❌ | Varias | Hallazgos, discusiones | Solo scraping | P2 |

---

## 16. Plataformas regionales {#16-regional-platforms}

### China

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | API de mini-programas | Moments, mensajes, mini-programas | Solo China | P1 |
| Weibo | ✅ | API de Open Platform | Posts, comentarios, likes, reposts | Varía | P1 |
| Douyin (TikTok China) | ⚠️ | API | Vídeos, comentarios, likes | Solo China | P1 |
| Xiaohongshu (RED) | ❌ | N/A | Posts, comentarios, reseñas | Solo scraping | P1 |
| Kuaishou | ⚠️ | API | Vídeos, comentarios, likes | Solo China | P2 |
| Bilibili | ✅ | API | Vídeos, comentarios, danmaku | Varía | P1 |
| Zhihu | ⚠️ | API | Preguntas, respuestas, artículos | Limitada | P1 |
| Youku | ⚠️ | API | Vídeos, comentarios | Limitada | P2 |
| QQ | ⚠️ | API | Mensajes, posts de Qzone | Solo China | P1 |
| Douban | ✅ | API | Reseñas, discusiones, grupos | Varía | P1 |
| Baidu Tieba | ❌ | N/A | Posts de foro, comentarios | Solo scraping | P1 |
| Dianping | ⚠️ | API | Reseñas, fotos, tips | Solo China | P1 |

### Rusia

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| VKontakte (VK) | ✅ | OAuth | Posts, mensajes, grupos, comentarios | Varía | P1 |
| Odnoklassniki | ⚠️ | API | Posts, grupos, comentarios | Limitada | P2 |
| Yandex Zen | ❌ | N/A | Posts, comentarios, likes | Solo scraping | P2 |
| Telegram (Rusia) | ✅ | Bot API | Mensajes, canales, grupos | 30/1s | P0 |

### Japón

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | Messaging API | Mensajes, posts del timeline | Varía | P1 |
| Mixi | ✅ | Graph API | Entradas de diario, comentarios | Solo Japón | P2 |
| Ameblo | ❌ | N/A | Posts de blog, comentarios | Solo scraping | P2 |
| Peing | ❌ | N/A | Preguntas, respuestas | Solo scraping | P2 |

### Corea del Sur

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | Plus Friend API | Mensajes, perfil | Solo Corea | P1 |
| Naver | ✅ | API | Posts de blog, discusiones de Cafe | Varía | P1 |
| Naver Cafe | ✅ | API | Posts de foro, comentarios | Varía | P1 |
| Naver Band | ✅ | API | Posts de Band, comentarios | Varía | P2 |

### Sudeste Asiático

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Zalo (Vietnam) | ✅ | API | Mensajes, posts | Solo Vietnam | P2 |
| Shopee | ⚠️ | API | Anuncios, reseñas | Regional | P1 |
| Lazada | ⚠️ | API | Anuncios, reseñas | Regional | P1 |
| Tokopedia | ⚠️ | API | Anuncios, reseñas | Indonesia | P2 |
| Bukalapak | ❌ | N/A | Anuncios, reseñas | Indonesia | P2 |

### India

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Moj | ❌ | N/A | Vídeos, comentarios | Solo scraping | P2 |
| Chingari | ❌ | N/A | Vídeos, comentarios | Solo scraping | P2 |
| Koo | ⚠️ | API | Posts, comentarios | Limitada | P2 |

### Otras regionales

| Plataforma | Región | API | Tipos de datos | Prioridad |
|----------|--------|-----|------------|----------|
| Xing | DACH | ⚠️ | Perfil profesional, posts | P2 |
| Viadeo | Francia | ❌ | Perfil profesional | P2 |
| VK | Rusia | ✅ | Posts sociales, mensajes | P1 |
| Odnoklassniki | Rusia | ⚠️ | Posts, grupos | P2 |
| Skyrock | Francia | ❌ | Posts de blog, perfil | P2 |
| Netlog | Global (difunta) | 🔄 | Solo archivo | P2 |

---

## 17. Descentralizadas/Fediverso {#17-decentralizedfediverse}

### Plataformas ActivityPub

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | API REST | Toots, respuestas, boosts, favoritos, listas | Por instancia | P0 |
| Lemmy | ✅ | API | Posts, comentarios, comunidades, votos | Por instancia | P1 |
| PeerTube | ✅ | API | Vídeos, comentarios, canales, follows | Por instancia | P1 |
| Pixelfed | ✅ | API de Mastodon | Fotos, álbumes, comentarios, likes | Por instancia | P1 |
| Friendica | ✅ | API | Posts, comentarios, fotos | Por instancia | P1 |
| Pleroma | ✅ | API de Mastodon | Posts, reacciones, conversaciones | Por instancia | P1 |
| Misskey | ✅ | API | Posts, reacciones, drive | Por instancia | P1 |
| Funkwhale | ✅ | API REST | Tracks, playlists, favoritos | Por instancia | P2 |
| WriteFreely | ✅ | API | Posts de blog, comentarios | Por instancia | P2 |
| Plume | ✅ | API | Posts de blog, artículos, likes | Por instancia | P2 |
| Mobilizon | ✅ | API | Eventos, comentarios, grupos | Por instancia | P2 |
| BookWyrm | ✅ | API | Libros, reseñas, citas | Por instancia | P2 |
| Prismo | ✅ | API | Posts, comentarios, boosts | Por instancia | P2 |
| Hubzilla | ✅ | API | Posts, artículos, canales | Federación | P2 |
| Diaspora* | ⚠️ | API | Posts, comentarios, aspectos | Limitada | P2 |

### Otras descentralizadas

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | Mensajes, salas, presencia, reacciones | Federación | P0 |
| Scuttlebutt | ✅ | Protocolo | Mensajes, posts, follows | Red P2P | P2 |
| Solid | ✅ | PODs | Pods de datos, apps | Descentralizado | P2 |
| IPFS | ✅ | API | Contenido distribuido | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocolo | Mensajes sociales, feeds | P2P | P2 |
| Nostr | ✅ | Protocolo | Notas, reacciones, pagos zap | P2P | P1 |
| Bluesky | ✅ | AT Protocol | Posts, likes, follows | Federación | P0 |
| Farcaster | ✅ | Protocolo | Casts, reacciones, datos de usuario | Federación | P1 |

---

## 18. Otras categorías {#18-other-categories}

### Servicios de marcadores

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | Marcadores, colecciones, destacados | Varía | P1 |
| Pocket | ✅ | OAuth 2.0 | Elementos guardados, etiquetas, favoritos | Varía | P1 |
| Diigo | ✅ | Clave de API | Marcadores, destacados, anotaciones | Varía | P1 |
| Pinterest | ✅ | OAuth 2.0 | Pines, tableros, comentarios, secciones | 1000/hora | P1 |
| Delicious | 🔄 | Limitada | Marcadores, etiquetas | Solo archivo | P2 |
| Instapaper | ✅ | API | Marcadores, destacados, notas | Varía | P1 |
| Save to Notion | ⚠️ | No oficial | Marcadores vía Notion | Vía API de Notion | P1 |

### Agregadores de noticias

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | API oficial | Posts, comentarios, upvotes | API de Firebase | P0 |
| Reddit | ✅ | OAuth | Posts, comentarios, upvotes | 60/min | P0 |
| Digg | ⚠️ | API | Posts, comentarios | Limitada | P2 |
| Slashdot | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Fark | ❌ | N/A | Posts, comentarios | Solo scraping | P2 |
| Flipboard | ❌ | N/A | Revistas curadas, artículos | Solo scraping | P2 |
| Google News | ✅ | RSS/API | Noticias | RSS/API | P1 |
| Apple News | ❌ | N/A | Noticias | Solo scraping | P2 |
| Feedly | ✅ | API | Artículos guardados, etiquetas | Varía | P1 |
| Inoreader | ✅ | API | Artículos guardados, etiquetas | Varía | P1 |

### Salud y fitness

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | Actividades, sueño, ritmo cardíaco, registro de comida, social | Varía | P1 |
| Strava | ✅ | OAuth 2.0 | Actividades, comentarios, kudos, clubes | Varía | P1 |
| MyFitnessPal | ⚠️ | Partner API | Diario de comida, ejercicios, peso | Solo partners | P1 |
| Apple HealthKit | ✅ | API de iOS | Datos de salud, entrenamientos | Solo iOS | P1 |
| Google Fit | ⚠️ | Obsoleta en 2026 | Actividades, metas | Migrando a Health Connect | P1 |
| Health Connect (Android) | ✅ | API | Datos de salud, actividades | Solo Android | P1 |
| RunKeeper | ❌ | Solo partners | Actividades, social | Solo partners | P2 |
| MapMyFitness | ✅ | API | Entrenamientos, rutas, comentarios | Varía | P1 |
| Endomondo | 🔄 | Cerrada | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | Actividades, métricas de salud, social | Varía | P1 |
| Withings | ✅ | API | Métricas de salud, sueño | Varía | P2 |
| Whoop | ✅ | API | Recuperación, esfuerzo, sueño | Acceso de miembros | P2 |
| Oura Ring | ✅ | API | Sueño, actividad, datos de salud | Acceso de miembros | P2 |

### Viajes

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | Reseñas, posts de foro | Solo scraping | P1 |
| Airbnb | ⚠️ | API limitada | Anuncios, reseñas | Solo partners | P1 |
| Booking.com | ❌ | N/A | Anuncios, reseñas | Solo scraping | P1 |
| Expedia | ⚠️ | API | Anuncios, reseñas | Solo partners | P2 |
| Yelp | ✅ | Clave de API | Reseñas, tips, fotos, check-ins | 5000/día | P1 |
| Foursquare | ✅ | API | Tips de locales, fotos, likes | Varía | P2 |
| Lonely Planet | ❌ | N/A | Guías, posts de foro | Solo scraping | P2 |
| NomadList | ❌ | N/A | Reseñas de ciudades, foro | Solo scraping | P2 |
| Couchsurfing | ❌ | N/A | Perfil, referencias | Solo scraping | P2 |
| Trustpilot (viajes) | ⚠️ | API | Reseñas | Solo business | P2 |

### Bolsas de empleo y carrera

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | Publisher API | Ofertas de empleo, reseñas de empresas | Solo partners | P1 |
| LinkedIn | ✅ | OAuth 2.0 | Perfil de empleo, posts, artículos | Limitada | P0 |
| Glassdoor | 🔄 | Retirada | Reseñas de empresas, salarios | N/A | P2 |
| Monster | ⚠️ | API | Ofertas de empleo | Solo partners | P2 |
| ZipRecruiter | ⚠️ | API | Ofertas de empleo | Solo partners | P2 |
| CareerBuilder | ⚠️ | API | Ofertas de empleo | Solo partners | P2 |
| Dice | ⚠️ | API | Ofertas de empleo tecnológico | Solo partners | P2 |
| Hired | ⚠️ | API | Coincidencias de empleo | Solo partners | P2 |
| AngelList (Wellfound) | ⚠️ | API | Empleos en startups, perfiles | Limitada | P1 |
| Remote OK | ❌ | N/A | Ofertas de empleo remoto | Solo scraping | P2 |
| We Work Remotely | ❌ | N/A | Ofertas de empleo remoto | Solo scraping | P2 |
| Stack Overflow Jobs | 🔄 | Retirada | Empleos para desarrolladores | N/A | N/A |

### Inmobiliaria

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | Anuncios, reseñas | Solo scraping/agregadores de API | P1 |
| Redfin | ❌ | N/A | Anuncios, reseñas de agentes | Solo scraping/agregadores de API | P1 |
| Realtor.com | ❌ | N/A | Anuncios, reseñas de agentes | Solo scraping/agregadores de API | P1 |
| Trulia | ❌ | N/A | Anuncios, reseñas | Solo scraping/agregadores de API | P1 |
| Apartments.com | ❌ | N/A | Anuncios, reseñas | Solo scraping | P2 |
| HotPads | ❌ | N/A | Anuncios | Solo scraping | P2 |
| Zumper | ❌ | N/A | Anuncios, reseñas | Solo scraping | P2 |
| Rightmove | ❌ | N/A | Anuncios (Reino Unido) | Solo scraping | P2 |
| Zoopla | ❌ | N/A | Anuncios (Reino Unido) | Solo scraping | P2 |

### Finanzas y dinero

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | Cerrada | N/A | N/A | N/A |
| YNAB | ❌ | N/A | Categorías de presupuesto, transacciones | Solo toolkit | P2 |
| Personal Capital (Empower) | ❌ | N/A | Cartera de inversiones | Solo scraping | P2 |
| Credit Karma | ❌ | N/A | Perfil financiero | Solo scraping | P2 |
| Robinhood | ⚠️ | No oficial | Operaciones, watchlist | Ingeniería inversa | P2 |
| Public.com | ⚠️ | API | Operaciones, feed social | Limitada | P2 |
| eToro | ⚠️ | API | Operaciones, feed social | Limitada | P2 |
| Reddit r/personalfinance | ✅ | API | Posts, comentarios, consejos | 60/min | P1 |
| Reddit r/financialindependence | ✅ | API | Posts, comentarios | 60/min | P1 |

### Eventos y venta de entradas

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | Eventos, asistentes, pedidos | Varía | P1 |
| Meetup | ✅ | GraphQL | Eventos, RSVPs, perfiles de miembros | Varía | P1 |
| Ticketmaster | ✅ | API | Eventos, entradas | Varía | P1 |
| Facebook Events | ✅ | Graph API | Eventos, RSVPs, interesados | Varía | P1 |
| Discord Events | ✅ | Bot API | Eventos programados, RSVPs | Varía | P1 |
| TicketLeap | ⚠️ | API | Eventos, asistentes | Varía | P2 |
| Universe | ⚠️ | API | Eventos, asistentes | Varía | P2 |
| Brown Paper Tickets | ⚠️ | API | Eventos | Varía | P2 |

### Comida y restauración

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | Clave de API | Reseñas, fotos, tips, check-ins | 5000/día | P1 |
| Zomato | ✅ | API | Reseñas, fotos, valoraciones | Varía | P2 |
| OpenTable | ✅ | API | Info de restaurantes, reseñas | Varía | P2 |
| Foursquare | ✅ | API | Tips de locales, fotos | Varía | P2 |
| TripAdvisor | ❌ | N/A | Reseñas de restaurantes | Solo scraping | P1 |
| Google Places | ✅ | Places API | Reseñas, fotos | Basada en cuotas | P0 |
| UberEats | ❌ | N/A | Anuncios de restaurantes, reseñas | Solo scraping | P2 |
| DoorDash | ❌ | N/A | Anuncios de restaurantes, reseñas | Solo scraping | P2 |
| Grubhub | ❌ | N/A | Anuncios de restaurantes, reseñas | Solo scraping | P2 |

### Libros y lectura

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | Retirada en 2020 | Reseñas, valoraciones | N/A | P2 |
| Open Library | ✅ | API JSON | Datos de libros, reseñas, ediciones | Abierta | P1 |
| LibraryThing | ⚠️ | API | Libros, reseñas, valoraciones | Solo miembros | P2 |
| StoryGraph | ⚠️ | API | Libros, reseñas, valoraciones | Limitada | P1 |
| Amazon Books | ❌ | N/A | Reseñas, valoraciones | Scraping bloqueado | P1 |
| Google Books | ✅ | API | Libros, reseñas | Varía | P1 |
| WorldCat | ✅ | API | Fondos de bibliotecas, listas | Varía | P2 |
| OverDrive/Libby | ❌ | N/A | Libros prestados | Solo bibliotecas | P2 |

### Diseño y creatividad

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | Archivos, comentarios, reacciones | Varía | P1 |
| Canva | ✅ | Connect API | Diseños, comentarios, kits de marca | Varía | P1 |
| Adobe CC | ✅ | Library API | Recursos creativos | Varía | P2 |
| Sketch | ✅ | API de plugins | Documentos, comentarios | Solo Mac | P1 |
| Dribbble | ✅ | API v2 | Shots, proyectos, comentarios, likes | Varía | P1 |
| Behance | ⚠️ | API | Proyectos, comentarios, apreciaciones | Limitada | P1 |
| ArtStation | ❌ | N/A | Obras de arte, comentarios | Solo scraping | P2 |
| Sketchfab | ✅ | API | Modelos 3D, comentarios | Varía | P2 |

### Blockchain y cripto

| Plataforma | API | Auth | Tipos de datos | Límites de tasa | Prioridad |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NODO | Transacciones, smart contracts, mensajes | Varía | P1 |
| Bitcoin | ✅ | RPC/NODO | Transacciones, direcciones de wallet | Varía | P1 |
| Etherscan | ✅ | API | Transacciones, interacciones con contratos | Varía | P1 |
| Blockchain.com | ✅ | API | Transacciones de wallets, direcciones | Varía | P1 |
| BlockCypher | ✅ | API | Transacciones, direcciones | Varía | P2 |
| Chainalysis | ✅ | API | Análisis de transacciones, scoring de riesgo | Enterprise | P2 |
| Nansen | ✅ | API | Etiquetado de wallets, transacciones | De pago | P2 |
| Dune Analytics | ✅ | API | Resultados de consultas, dashboards | Varía | P2 |
| Lens Protocol | ✅ | GraphQL | Posts, comentarios, follows, perfiles | Varía | P1 |
| Farcaster | ✅ | Protocolo | Casts, reacciones, datos de usuario | Varía | P1 |

---

## Estadísticas resumen

**Total de servicios catalogados: 500+**

### Por categoría:

| Categoría | Cantidad |
|----------|-------|
| Redes sociales | 50+ |
| Plataformas de desarrolladores | 40+ |
| Plataformas de comunicación | 60+ |
| Foros y comunidades | 50+ |
| Creación de contenido | 40+ |
| Reseñas y opiniones | 30+ |
| Redes profesionales | 20+ |
| Gaming | 30+ |
| Música y entretenimiento | 20+ |
| Productividad y conocimiento | 40+ |
| Sitios de Q&A | 20+ |
| Apps de citas | 20+ |
| Clasificados y marketplaces | 20+ |
| Educación | 20+ |
| Plataformas de nicho y archivadas | 100+ |
| Plataformas regionales | 30+ |
| Descentralizadas/Fediverso | 20+ |
| Otras categorías | 30+ |

### Por disponibilidad de API:

| Estado | Cantidad | Porcentaje |
|--------|-------|------------|
| API completa (✅) | 200+ | ~40% |
| API limitada (⚠️) | 100+ | ~20% |
| Sin API oficial (❌) | 150+ | ~30% |
| Obsoleta/Cerrada (🔄) | 50+ | ~10% |

---

## Prioridades de implementación

### Prioridad 0 (implementar primero)

Estas plataformas tienen:
- APIs estables y bien documentadas
- Alto engagement de usuarios y contenido expresivo
- Límites de tasa razonables
- Métodos de autenticación claros

**Plataformas P0 principales:**
- Twitter/X, Reddit, GitHub, Stack Exchange, Discord, YouTube, Gmail, LinkedIn, Steam, Wikipedia, Medium, Telegram, Slack, Google Workspace, Mastodon

### Prioridad 1 (importante)

Estas plataformas tienen:
- APIs disponibles (con algunas restricciones)
- Buen contenido para la extracción de personalidad
- Complejidad de implementación moderada

### Prioridad 2 (deseable)

Estas plataformas:
- Tienen APIs oficiales limitadas o inexistentes
- Requieren scraping (posibles problemas legales/técnicos)
- Tienen bases de usuarios más pequeñas
- Están archivadas o son históricas

---

## Notas de implementación

1. **Métodos de autenticación:**
   - OAuth 2.0 es el estándar más común
   - Tokens de acceso personal para plataformas de desarrolladores
   - Claves de API para integraciones más sencillas
   - Algunas plataformas requieren aprobación de partner/aplicación

2. **Límites de tasa:**
   - Respeta siempre los límites de tasa
   - Implementa backoff exponencial para los reintentos
   - Cachea las respuestas donde sea posible
   - Considera límites por usuario frente a límites por aplicación

3. **Patrones de acceso a datos:**
   - El acceso a datos históricos varía significativamente
   - Consideraciones de acceso en tiempo real frente a por lotes
   - Algunas plataformas requieren consentimiento del usuario por tipo de dato
   - Los límites de tasa pueden afectar a los plazos de recopilación de datos

4. **Legal y ético:**
   - Revisa los términos de servicio de cada plataforma
   - Respeta la configuración de privacidad de los usuarios
   - Implementa políticas adecuadas de retención de datos
   - Considera el cumplimiento de GDPR/CCPA

5. **Consideraciones técnicas:**
   - Estabilidad de la API y versionado
   - Disponibilidad de webhooks para datos en tiempo real
   - Capacidades de exportación masiva
   - Estrategias de paginación para conjuntos de datos grandes

---

## Recursos de directorios de APIs

Para descubrir APIs adicionales:

- [API.guru](https://api.guru/) — La Wikipedia de las APIs
- [ProgrammableWeb](https://www.programmableweb.com/) — Directorio de APIs
- [RapidAPI](https://rapidapi.com/) — Marketplace de APIs
- [Public APIs](https://publicapis.dev/) — Lista curada de APIs públicas
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) — Repositorio de GitHub

---

## Contribuir

Este catálogo es un documento vivo. Para añadir nuevos servicios:

1. Incluye el nombre de la plataforma
2. Estado de disponibilidad de la API
3. Método de autenticación
4. Tipos de datos disponibles
5. Límites de tasa
6. Nivel de prioridad

Envía las adiciones mediante pull request o issue al repositorio de Idiomark.

---

*Versión del documento: 1.0*
*Última actualización: 2026-02-10*
*Total de servicios: 500+*

---

## Fuentes

### Fuentes de investigación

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

### Recursos adicionales

- Varios portales de desarrolladores y documentaciones específicas de cada plataforma
- Wrappers y librerías de APIs mantenidos por la comunidad
- Investigación académica sobre APIs de redes sociales y acceso a datos
- Informes del sector sobre disponibilidad y restricciones de APIs
