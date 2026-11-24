# Limitaciones de acceso a datos de los adaptadores de Idiomark

## Comprobación crítica de la realidad

**Los adaptadores de Idiomark no pueden acceder mágicamente a los datos privados de nadie.** Este documento explica a qué puede acceder realmente cada adaptador, dadas las restricciones de cada plataforma.

---

## La verdad fundamental

La mayoría de las plataformas sociales **NO** ofrecen APIs públicas que permitan obtener datos arbitrarios de los usuarios. Los tokens de OAuth solo conceden acceso a **los datos del propio usuario autenticado** (y a veces a los de sus amigos/seguidores).

**Qué significa esto:**
- No puedes simplemente escribir "@elonmusk" y obtener sus datos de Twitter
- No puedes escribir "@defunkt" y obtener sus repos privados de GitHub
- Idiomark **NO es una herramienta de vigilancia**
- Idiomark **NO es un servicio de verificación de antecedentes**

---

## Patrones de acceso de los adaptadores

### Patrón 1: OAuth - "Solo mis datos"

Estos adaptadores usan tokens de OAuth que conceden acceso **únicamente a los datos del propio usuario autenticado**.

| Adaptador | A qué puedes acceder | A qué NO puedes acceder |
|---------|---------------------|----------------------|
| **GitHub** | Tu perfil público, commits, issues, PRs, comentarios. Tus repos privados SI el token tiene scope repo. | Los datos privados de nadie más. Datos de cualquiera sin su token. |
| **Twitter/X** | Tus propios tweets, respuestas, likes, retweets. Información del perfil. | Los tweets privados o DMs de otros. Datos arbitrarios de usuarios vía API. |
| **Reddit** | Tus posts, comentarios, upvotes, subreddits suscritos. | Los subreddits privados, posts guardados o actividad oculta de otros. |
| **Mastodon** | Tus propios toots, boosts, favoritos. | Los toots privados/solo-seguidores de otros. |
| **Bluesky** | Tus propios posts, likes, follows. | Los posts privados de otros. |
| **LinkedIn** | Tu propio perfil, posts, comentarios (limitado por la API). | Los mensajes privados o datos de perfil de otros. |
| **Instagram** | Tus propios posts, stories, comentarios (limitado). | Los mensajes privados o la lista de mejores amigos de otros. |
| **Threads** | Tus propios posts y respuestas. | Las interacciones privadas de otros. |
| **Pinterest** | Tus propios pins, tableros, likes. | Los tableros privados de otros. |
| **Medium** | Tus propios posts públicos (RSS/API). | El contenido exclusivo para miembros de otros. |
| **Flickr** | Tus propias fotos públicas, favoritos. | Los photosets privados de otros. |
| **Tumblr** | Tus propios posts del blog, likes. | Los posts privados de otros blogs. |
| **SoundCloud** | Tus propias pistas, playlists, likes. | Las pistas privadas de otros. |
| **Spotify** | Tus propias playlists, pistas guardadas (limitado). | El historial de escucha privado de otros. |
| **Vimeo** | Tus propios vídeos, comentarios, likes. | Los vídeos privados de otros. |
| **YouTube** | Tus propios vídeos públicos, comentarios. | Los vídeos privados/sin listar o el historial de visualización de otros. |
| **Twitch** | Tus propios streams, clips, información del canal. | Los streams privados o recuentos de suscriptores de otros. |
| **Stack Exchange** | Tus propias preguntas, respuestas, comentarios. | La actividad privada o patrones de voto de otros. |
| **GitLab** | Tus propios proyectos, issues, MRs (con token). | Los proyectos privados de otros sin su token. |
| **Bitbucket** | Tus propios repos, PRs, issues (con autenticación). | Los datos privados de otros. |
| **Codeberg** | Tus propios repositorios y actividad públicos. | Los datos privados de otros. |

**Autenticación requerida:** Flujo OAuth 2.0 - el usuario debe autorizar tu aplicación.

---

### Patrón 2: Token de bot - "Donde el bot tiene acceso"

Estos adaptadores usan tokens de bot que conceden acceso a **los servidores/canales donde el bot está instalado**.

| Adaptador | A qué puedes acceder | A qué NO puedes acceder |
|---------|---------------------|----------------------|
| **Discord** | Mensajes de los servidores donde TU bot está invitado. Datos de perfil del usuario de esos servidores. | Servidores sin tu bot. DMs con usuarios que no han interactuado con el bot. |
| **Slack** | Mensajes de los workspaces donde TU bot está instalado. Canales a los que el bot tiene acceso. | Otros workspaces. DMs privados. |
| **Telegram** | Mensajes de los grupos donde TU bot está añadido. | Chats privados sin el bot. Grupos sin el bot. |

**Autenticación requerida:** Token de bot creado a través del portal de desarrolladores.

**Limitación:** Los usuarios deben invitar a TU bot a sus servidores. No puedes usar TU bot para acceder a SUS servidores sin invitación.

---

### Patrón 3: Importación de archivos locales - "Datos privados, exportación manual"

Estos adaptadores leen **archivos de datos exportados localmente**. Esta es la ÚNICA forma de acceder a comunicaciones verdaderamente privadas.

| Adaptador | A qué puedes acceder | Fuente |
|---------|---------------------|---------|
| **Signal** | TODOS los mensajes (directos + grupos), reacciones, adjuntos, contactos. Metadatos de conversación. | Base de datos SQLite local de Signal Desktop. |
| **WhatsApp** | TODOS los mensajes, chats de grupo, metadatos de multimedia. | Archivo de chat de WhatsApp exportado (.txt o .zip). |
| **Minecraft** | Logs de chat, estadísticas de jugadores, logros de los logs del servidor local. | Archivos de log del servidor (debes ser admin del servidor o tener acceso). |

**Autenticación requerida:** Ruta de archivo local o archivo subido.

**Honestidad:** Esto requiere que los usuarios exporten/importen archivos manualmente. Idiomark no puede obtener estos datos mágicamente.

---

### Patrón 4: Web scraping - "Solo público, frágil"

Estos adaptadores intentan extraer datos públicamente disponibles. Son frágiles, pueden violar los ToS y solo pueden acceder a perfiles públicos.

| Adaptador | A qué puedes acceder | Fiabilidad |
|---------|---------------------|--------------|
| **TikTok** | Vídeos públicos, comentarios, likes (vía scraping). | Baja - TikTok bloquea activamente los scrapers. |
| **Behance** | Proyectos públicos, comentarios, seguidores (vía scraping). | Baja - Sin API pública oficial. |
| **Roblox** | Perfil público, juegos, amigos. | Media - Datos públicos limitados. |
| **VRChat** | Información de perfil público, lista de amigos, fechas de registro. | Media - API limitada. |
| **Fortnite** | Estadísticas públicas de jugadores (vía rastreadores de terceros). | Baja - Sin API oficial. |
| **Snapchat** | Stories públicas + memories (vía scraping de la app móvil). | Muy baja - Requiere sesión activa. |

**Autenticación requerida:** Cookies de sesión, API keys o scrapers.

**Riesgo:** Estos métodos pueden violar los Términos de Servicio de las plataformas. Úsalos bajo tu propio riesgo.

---

### Patrón 5: API key - "Público o privado limitado"

| Adaptador | A qué puedes acceder | Notas |
|---------|---------------------|-------|
| **Steam** | Perfil público, juegos, logros, tiempo de juego. | Sin mensajes privados ni lista de amigos. |
| **Xbox** | Perfil público, logros, clips, actividad. | Limitado por la API de Xbox Live. |
| **Gmail** | TUS correos (con scope de OAuth). | No puede acceder al correo de otros. |
| **Outlook** | TUS correos y calendario (con scope de OAuth). | No puede acceder al correo de otros. |

---

## Qué significa esto para la web UI

### Problemas del flujo actual

El flujo actual de la página `/extract` es **engañoso**:

1. **Paso 1 - Plataformas:** El usuario selecciona plataformas ✅ (honesto)
2. **Paso 2 - Handles:** La UI pide "username" ⚠️ **ENGAÑOSO**
3. **Paso 3 - Opciones:** Configurar la extracción ✅ (honesto)

### Por qué el paso "Handles" es engañoso

Para los adaptadores OAuth (GitHub, Twitter, etc.), introducir el username de otra persona no funciona. El token de OAuth está vinculado a **TU cuenta**, no a la suya.

**Lo que ocurre realmente:**
1. El usuario introduce "elonmusk" para Twitter
2. El adaptador usa SU PROPIO token de OAuth
3. El adaptador obtiene SUS PROPIOS tweets, no los de Elon
4. Resultado: el perfil de personalidad es erróneo, pero se procesa igualmente

### El comportamiento honesto de la UI debería ser

En lugar de pedir "handles", la UI debería:

1. **Para adaptadores OAuth:** Mostrar un botón "Conectar [Plataforma]" → Abre OAuth → Token almacenado → Obtener TUS datos
2. **Para adaptadores de importación local:** Mostrar un campo de subida de archivo para los datos exportados
3. **Para adaptadores con token de bot:** Mostrar un campo de token de bot + instrucciones para invitar al bot
4. **Para adaptadores solo públicos:** Mostrar un campo de username + aviso "Solo hay datos públicos disponibles"

---

## Limitaciones específicas por plataforma

### GitHub
- ✅ Puede acceder: Tus commits, issues, PRs, comentarios, discusiones (con los scopes de OAuth adecuados)
- ❌ No puede acceder: Repos privados sin el scope `repo` explícito, datos privados de otros
- ⚠️ Límites de peticiones: 5.000 peticiones/hora autenticado, 60/hora sin autenticar

### Twitter/X
- ✅ Puede acceder: Tus tweets, respuestas, likes (los últimos 3200 tweets)
- ❌ No puede acceder: DMs, tweets protegidos, datos privados de otros
- ⚠️ Límites de peticiones: Varían por tier (Free: 15 req/15min, Basic: 100/día, Pro: 300/3h)

### Discord
- ✅ Puede acceder: Mensajes de los servidores donde está TU bot
- ❌ No puede acceder: Servidores sin tu bot, DMs de otros
- ⚠️ El bot debe ser invitado primero a los servidores

### Signal
- ✅ Puede acceder: TODOS los mensajes, grupos, contactos (desde la BD local)
- ⚠️ Requiere: Que el usuario localice/señale manualmente la base de datos SQLite de Signal Desktop
- ⚠️ Sin acceso por API - esta es la única vía

### Reddit
- ✅ Puede acceder: Tus posts, comentarios, upvotes, subreddits suscritos
- ❌ No puede acceder: Los subreddits privados, posts guardados u actividad oculta de otros
- ⚠️ Límites de peticiones: 60 peticiones/minuto

### Instagram
- ✅ Puede acceder: Tus posts, stories, comentarios (limitado)
- ❌ No puede acceder: Los mensajes privados o listas de mejores amigos de otros
- ⚠️ La API de Instagram está muy restringida

---

## Declaración de privacidad y ética

### Para qué está diseñado Idiomark

Idiomark está diseñado para la **autosoberanía** - permitir a las personas:
1. Extraer SU PROPIA huella digital
2. Crear perfiles de personalidad portables
3. Usar ese perfil en distintos sistemas de IA

### Para qué NO está diseñado Idiomark

- ❌ Acoso o vigilancia
- ❌ Verificaciones de antecedentes de personas
- ❌ Recopilación de inteligencia competitiva
- ❌ Hostigamiento o doxxing
- ❌ Acceder a los datos privados de otros sin consentimiento

### Uso ético

Los usuarios solo deberían extraer datos de:
- ✅ Sus propias cuentas (vía OAuth)
- ✅ Cuentas a las que tienen permiso explícito para acceder
- ✅ Información públicamente disponible únicamente

### Consideraciones legales

- Respeta los Términos de Servicio de las plataformas
- Cumple las leyes de protección de datos (GDPR, CCPA)
- Obtén consentimiento antes de acceder a datos de otros (si aplica)
- Respeta los límites de peticiones y las directrices de las APIs

---

## Preguntas frecuentes

### P: ¿Puedo extraer la personalidad de otra persona sin su permiso?
**R:** No. Los tokens de OAuth solo conceden acceso a tus propios datos. El scraping público está limitado y puede violar los ToS.

### P: ¿Por qué la UI pide "handles" si se requiere OAuth?
**R:** Es un problema conocido. La UI debería actualizarse para ser más clara sobre los requisitos de autenticación.

### P: ¿Y si quiero analizar la huella digital de mi hijo/familiar?
**R:** Tendría que autorizar tu aplicación él mismo (OAuth) o proporcionarte sus archivos de datos exportados (para plataformas como Signal/WhatsApp).

### P: ¿Puede Idiomark acceder a mensajes privados?
**R:** Solo para los adaptadores de importación local (Signal, WhatsApp), donde el usuario proporciona los datos exportados. Las APIs de OAuth no conceden acceso a mensajes privados.

### P: ¿Esto es legal?
**R:** Usar tus propios datos vía OAuth autorizado es legal y está dentro de los ToS de las plataformas. El scraping de datos públicos vive en una zona gris. Respeta siempre los ToS y las leyes de privacidad.

---

## Recomendaciones

### Para usuarios

1. **Entiende qué estás extrayendo:** OAuth = tus datos. Importación local = datos privados (tuyos o proporcionados).
2. **Revisa los permisos:** Concede solo los scopes de OAuth necesarios.
3. **Respeta la privacidad:** No intentes acceder a datos de otros sin consentimiento.
4. **Verifica los ToS de la plataforma:** Algunos métodos de extracción (scraping) pueden violar los términos.

### Para desarrolladores

1. **Arregla la UI:** Actualiza `/extract` para que coincida con la realidad de la autenticación.
2. **Documenta por adaptador:** Cada adaptador debería declarar claramente a qué puede y no puede acceder.
3. **Añade avisos:** Advierte a los usuarios cuando los métodos de scraping puedan violar los ToS.
4. **Ofrece alternativas:** Prioriza las APIs oficiales frente al scraping.

---

## Conclusión

Idiomark es una herramienta de **autosoberanía digital**, no de vigilancia. Sé honesto sobre qué datos pueden accederse y de dónde provienen.

**La UI actual engaña a los usuarios** haciéndoles creer que pueden extraer la personalidad pública de cualquiera simplemente introduciendo un username. Esto es fundamentalmente falso para la mayoría de las plataformas.

**Arréglalo.**

---

*Última actualización: 2025-02-12*
