# Idiomark Adapter – Einschränkungen beim Datenzugriff

## Kritische Realitätsprüfung

**Idiomark-Adapter können nicht wie durch Magie auf die privaten Daten anderer zugreifen.** Dieses Dokument erklärt, auf welche Daten jeder Adapter angesichts der Plattform-Beschränkungen tatsächlich zugreifen kann.

---

## Die grundlegende Wahrheit

Die meisten sozialen Plattformen bieten **keine** öffentlichen APIs, die das Abrufen beliebiger Nutzerdaten erlauben. OAuth-Tokens gewähren nur Zugriff auf **die eigenen Daten des authentifizierten Nutzers** (und manchmal deren Freunde/Follower).

**Das bedeutet:**
- Du kannst nicht einfach "@elonmusk" eingeben und dessen Twitter-Daten erhalten
- Du kannst nicht "@defunkt" eingeben und dessen private GitHub-Repos erhalten
- Idiomark ist **kein Überwachungswerkzeug**
- Idiomark ist **kein Background-Check-Dienst**

---

## Adapter-Zugriffsmuster

### Muster 1: OAuth - "Nur meine Daten"

Diese Adapter verwenden OAuth-Tokens, die nur Zugriff auf **die eigenen Daten des authentifizierten Nutzers** gewähren.

| Adapter | Worauf du zugreifen kannst | Worauf du NICHT zugreifen kannst |
|---------|---------------------|----------------------|
| **GitHub** | Dein öffentliches Profil, Commits, Issues, PRs, Kommentare. Deine privaten Repos, WENN der Token den repo-Scope hat. | Private Daten anderer. Daten beliebiger Nutzer ohne deren Token. |
| **Twitter/X** | Deine eigenen Tweets, Antworten, Likes, Retweets. Profilinfo. | Private Tweets oder DMs anderer. Beliebige Nutzerdaten über die API. |
| **Reddit** | Deine Posts, Kommentare, Upvotes, abonnierte Subreddits. | Private Subreddite, gespeicherte Posts oder versteckte Aktivitäten anderer. |
| **Mastodon** | Deine eigenen Toots, Boosts, Favoriten. | Private/Follower-only-Toots anderer. |
| **Bluesky** | Deine eigenen Posts, Likes, Follows. | Private Posts anderer. |
| **LinkedIn** | Dein eigenes Profil, Posts, Kommentare (durch API begrenzt). | Private Nachrichten oder Profildaten anderer. |
| **Instagram** | Deine eigenen Posts, Stories, Kommentare (begrenzt). | Private Nachrichten oder Close-Friends-Listen anderer. |
| **Threads** | Deine eigenen Posts und Antworten. | Private Interaktionen anderer. |
| **Pinterest** | Deine eigenen Pins, Boards, Likes. | Private Boards anderer. |
| **Medium** | Deine eigenen öffentlichen Posts (RSS/API). | Member-only-Inhalte anderer. |
| **Flickr** | Deine eigenen öffentlichen Fotos, Favoriten. | Private Fotosets anderer. |
| **Tumblr** | Deine eigenen Blogposts, Likes. | Private Blogposts anderer. |
| **SoundCloud** | Deine eigenen Tracks, Playlists, Likes. | Private Tracks anderer. |
| **Spotify** | Deine eigenen Playlists, gespeicherten Tracks (begrenzt). | Der private Hörverlauf anderer. |
| **Vimeo** | Deine eigenen Videos, Kommentare, Likes. | Private Videos anderer. |
| **YouTube** | Deine eigenen öffentlichen Videos, Kommentare. | Private/nicht gelistete Videos oder der Wiedergabeverlauf anderer. |
| **Twitch** | Deine eigenen Streams, Clips, Kanalinfos. | Private Streams oder Abonnentenzahlen anderer. |
| **Stack Exchange** | Deine eigenen Fragen, Antworten, Kommentare. | Private Aktivitäten oder Voting-Muster anderer. |
| **GitLab** | Deine eigenen Projekte, Issues, MRs (mit Token). | Private Projekte anderer ohne deren Token. |
| **Bitbucket** | Deine eigenen Repos, PRs, Issues (mit Auth). | Private Daten anderer. |
| **Codeberg** | Deine eigenen öffentlichen Repositories und Aktivitäten. | Private Daten anderer. |

**Authentifizierung erforderlich:** OAuth-2.0-Flow - der Nutzer muss deine App autorisieren.

---

### Muster 2: Bot-Token - "Wo der Bot Zugriff hat"

Diese Adapter verwenden Bot-Tokens, die Zugriff auf **Server/Kanäle gewähren, in denen der Bot installiert ist**.

| Adapter | Worauf du zugreifen kannst | Worauf du NICHT zugreifen kannst |
|---------|---------------------|----------------------|
| **Discord** | Nachrichten aus Servern, auf die DEIN Bot eingeladen wurde. Profildaten des Nutzers aus diesen Servern. | Server ohne deinen Bot. DMs mit Nutzern, die nicht mit dem Bot interagiert haben. |
| **Slack** | Nachrichten aus Workspaces, in denen DEIN Bot installiert ist. Kanäle, auf die der Bot Zugriff hat. | Andere Workspaces. Private DMs. |
| **Telegram** | Nachrichten aus Gruppen, in denen DEIN Bot hinzugefügt wurde. | Private Chats ohne Bot. Gruppen ohne Bot. |

**Authentifizierung erforderlich:** Bot-Token, erstellt über das Entwicklerportal.

**Einschränkung:** Nutzer müssen DEINEN Bot zu ihren Servern einladen. Du kannst DEINEN Bot nicht nutzen, um ohne Einladung auf IHRE Server zuzugreifen.

---

### Muster 3: Lokaler Datei-Import - "Private Daten, manueller Export"

Diese Adapter lesen **lokal exportierte Datendateien**. Dies ist der EINZIGE Weg, um an wirklich private Kommunikation zu gelangen.

| Adapter | Worauf du zugreifen kannst | Quelle |
|---------|---------------------|---------|
| **Signal** | ALLE Nachrichten (direkt + Gruppe), Reaktionen, Anhänge, Kontakte. Konversationsmetadaten. | Lokale SQLite-Datenbank von Signal Desktop. |
| **WhatsApp** | ALLE Nachrichten, Gruppenchats, Medienmetadaten. | Exportiertes WhatsApp-Chat-Archiv (.txt oder .zip). |
| **Minecraft** | Chat-Logs, Spielerstatistiken, Erfolge aus lokalen Server-Logs. | Server-Logdateien (Server-Admin oder Zugriff erforderlich). |

**Authentifizierung erforderlich:** Lokaler Dateipfad oder hochgeladene Datei.

**Ehrlichkeit:** Das erfordert, dass Nutzer Dateien manuell exportieren/importieren. Idiomark kann diese Daten nicht wie durch Magie abrufen.

---

### Muster 4: Web Scraping - "Nur öffentlich, fragil"

Diese Adapter versuchen, öffentlich verfügbare Daten zu scrapen. Sie sind fragil, können gegen die Nutzungsbedingungen verstoßen und greifen nur auf öffentliche Profile zu.

| Adapter | Worauf du zugreifen kannst | Zuverlässigkeit |
|---------|---------------------|--------------|
| **TikTok** | Öffentliche Videos, Kommentare, Likes (per Scraping). | Niedrig - TikTok blockt Scraper aktiv. |
| **Behance** | Öffentliche Projekte, Kommentare, Follower (per Scraping). | Niedrig - Keine offizielle öffentliche API. |
| **Roblox** | Öffentliches Profil, Spiele, Freunde. | Mittel - Begrenzte öffentliche Daten. |
| **VRChat** | Öffentliche Profilinfos, Freundesliste, Beitrittsdaten. | Mittel - Begrenzte API. |
| **Fortnite** | Öffentliche Spielerstatistiken (über Third-Party-Tracker). | Niedrig - Keine offizielle API. |
| **Snapchat** | Öffentliche Stories + Memories (per Mobile-App-Scraping). | Sehr niedrig - Aktive Session erforderlich. |

**Authentifizierung erforderlich:** Session-Cookies, API-Keys oder Scraper.

**Risiko:** Diese Methoden können gegen die Nutzungsbedingungen der Plattform verstoßen. Nutzung auf eigenes Risiko.

---

### Muster 5: API-Key - "Öffentlich oder begrenzt privat"

| Adapter | Worauf du zugreifen kannst | Hinweise |
|---------|---------------------|-------|
| **Steam** | Öffentliches Profil, Spiele, Erfolge, Spielzeit. | Keine privaten Nachrichten oder Freundeslisten. |
| **Xbox** | Öffentliches Profil, Erfolge, Clips, Aktivität. | Durch die Xbox-Live-API begrenzt. |
| **Gmail** | DEINE E-Mails (mit OAuth-Scope). | Kein Zugriff auf E-Mails anderer. |
| **Outlook** | DEINE E-Mails und dein Kalender (mit OAuth-Scope). | Kein Zugriff auf E-Mails anderer. |

---

## Was das für die Web-UI bedeutet

### Probleme im aktuellen Workflow

Der aktuelle Ablauf der `/extract`-Seite ist **irreführend**:

1. **Schritt 1 - Plattformen:** Nutzer wählt Plattformen ✅ (ehrlich)
2. **Schritt 2 - Handles:** Die UI fragt nach "username" ⚠️ **IRREFÜHREND**
3. **Schritt 3 - Optionen:** Extraktion konfigurieren ✅ (ehrlich)

### Warum der "Handles"-Schritt irreführend ist

Bei OAuth-Adaptern (GitHub, Twitter usw.) funktioniert die Eingabe des Benutzernamens einer anderen Person nicht. Der OAuth-Token ist an **DEIN Konto** gebunden, nicht an ihres.

**Was tatsächlich passiert:**
1. Nutzer gibt "elonmusk" für Twitter ein
2. Der Adapter verwendet den EIGENEN OAuth-Token
3. Der Adapter ruft die EIGENEN Tweets ab, nicht die von Elon
4. Ergebnis: Das Persönlichkeitsprofil ist falsch, wird aber trotzdem verarbeitet

### Wie sich eine ehrliche UI verhalten sollte

Statt nach "Handles" zu fragen, sollte die UI:

1. **Für OAuth-Adapter:** "Connect [Plattform]"-Button zeigen → OAuth öffnen → Token speichern → DEINE Daten abrufen
2. **Für lokale Import-Adapter:** Datei-Upload-Eingabe für exportierte Daten zeigen
3. **Für Bot-Token-Adapter:** Bot-Token-Eingabe + Anleitung zum Einladen des Bots zeigen
4. **Für Public-only-Adapter:** Benutzernamen-Eingabe + Hinweis "Nur öffentliche Daten verfügbar" zeigen

---

## Plattformspezifische Einschränkungen

### GitHub
- ✅ Kann zugreifen auf: Deine Commits, Issues, PRs, Kommentare, Discussions (mit passenden OAuth-Scopes)
- ❌ Kann nicht zugreifen auf: Private Repos ohne expliziten `repo`-Scope, private Daten anderer
- ⚠️ Rate-Limits: 5.000 Anfragen/Stunde authentifiziert, 60/Stunde unauthentifiziert

### Twitter/X
- ✅ Kann zugreifen auf: Deine Tweets, Antworten, Likes (letzte 3200 Tweets)
- ❌ Kann nicht zugreifen auf: DMs, geschützte Tweets, private Daten anderer
- ⚠️ Rate-Limits: Je nach Tarif (Free: 15 Req/15 Min., Basic: 100/Tag, Pro: 300/3 Std.)

### Discord
- ✅ Kann zugreifen auf: Nachrichten aus Servern, auf denen DEIN Bot ist
- ❌ Kann nicht zugreifen auf: Server ohne deinen Bot, DMs anderer
- ⚠️ Der Bot muss zuerst zu den Servern eingeladen werden

### Signal
- ✅ Kann zugreifen auf: ALLE Nachrichten, Gruppen, Kontakte (aus der lokalen DB)
- ⚠️ Erfordert: Dass der Nutzer die Signal-Desktop-SQLite-Datenbank manuell findet/angibt
- ⚠️ Kein API-Zugriff - das ist der einzige Weg

### Reddit
- ✅ Kann zugreifen auf: Deine Posts, Kommentare, Upvotes, abonnierte Subreddits
- ❌ Kann nicht zugreifen auf: Private Subreddite, gespeicherte Posts, versteckte Aktivitäten anderer
- ⚠️ Rate-Limits: 60 Anfragen/Minute

### Instagram
- ✅ Kann zugreifen auf: Deine Posts, Stories, Kommentare (begrenzt)
- ❌ Kann nicht zugreifen auf: Private Nachrichten, Close-Friends-Listen anderer
- ⚠️ Die Instagram-API ist stark eingeschränkt

---

## Datenschutz- und Ethik-Erklärung

### Wofür Idiomark gedacht ist

Idiomark ist für **digitale Selbstbestimmung** konzipiert - es ermöglicht Einzelpersonen:
1. Ihren EIGENEN digitalen Fußabdruck zu extrahieren
2. Tragbare Persönlichkeitsprofile zu erstellen
3. Dieses Profil über verschiedene KI-Systeme hinweg zu nutzen

### Wofür Idiomark NICHT gedacht ist

- ❌ Stalking oder Überwachung
- ❌ Background-Checks über Einzelpersonen
- ❌ Sammeln von Wettbewerbsinformationen
- ❌ Belästigung oder Doxxing
- ❌ Zugriff auf private Daten anderer ohne Einwilligung

### Ethische Nutzung

Nutzer sollten Daten nur extrahieren aus:
- ✅ Ihren eigenen Konten (via OAuth)
- ✅ Konten, für die sie eine ausdrückliche Zugriffsberechtigung haben
- ✅ Nur öffentlich verfügbaren Informationen

### Rechtliche Aspekte

- Nutzungsbedingungen der Plattform respektieren
- Datenschutzgesetze einhalten (DSGVO, CCPA)
- Vor dem Zugriff auf Daten anderer die Einwilligung einholen (falls zutreffend)
- Rate-Limits und API-Richtlinien respektieren

---

## Häufig gestellte Fragen

### F: Kann ich die Persönlichkeit einer anderen Person ohne deren Erlaubnis extrahieren?
**A:** Nein. OAuth-Tokens gewähren nur Zugriff auf deine eigenen Daten. Öffentliches Scraping ist begrenzt und kann gegen die Nutzungsbedingungen verstoßen.

### F: Warum fragt die UI nach "Handles", wenn OAuth erforderlich ist?
**A:** Das ist ein bekanntes Problem. Die UI sollte aktualisiert werden, um die Authentifizierungsanforderungen klarer zu machen.

### F: Was, wenn ich den digitalen Fußabdruck meines Kindes/familienangehörigen analysieren möchte?
**A:** Die Person müsste deine App selbst autorisieren (OAuth) oder dir ihre exportierten Datendateien zur Verfügung stellen (für Plattformen wie Signal/WhatsApp).

### F: Kann Idiomark auf private Nachrichten zugreifen?
**A:** Nur bei lokalen Import-Adaptern (Signal, WhatsApp), bei denen der Nutzer die exportierten Daten bereitstellt. OAuth-APIs gewähren keinen Zugriff auf private Nachrichten.

### F: Ist das legal?
**A:** Die Nutzung der eigenen Daten über autorisiertes OAuth ist legal und konform mit den Nutzungsbedingungen der Plattform. Das Scrapen öffentlicher Daten liegt in einer Grauzone. Respektiere immer die Nutzungsbedingungen und Datenschutzgesetze.

---

## Empfehlungen

### Für Nutzer

1. **Verstehe, was du extrahierst:** OAuth = deine Daten. Lokaler Import = private Daten (deine oder bereitgestellte).
2. **Prüfe Berechtigungen:** Gewähre nur die notwendigen OAuth-Scopes.
3. **Respektiere die Privatsphäre:** Versuche nicht, ohne Einwilligung auf Daten anderer zuzugreifen.
4. **Prüfe die Nutzungsbedingungen der Plattform:** Einige Extraktionsmethoden (Scraping) können gegen die Bedingungen verstoßen.

### Für Entwickler

1. **UI korrigieren:** `/extract` an die Authentifizierungsrealität anpassen.
2. **Pro Adapter dokumentieren:** Jeder Adapter sollte klar angeben, worauf er zugreifen kann/nicht kann.
3. **Warnungen ergänzen:** Nutzer warnen, wenn Scraping-Methoden gegen die Nutzungsbedingungen verstoßen können.
4. **Alternativen anbieten:** Offizielle APIs gegenüber Scraping bevorzugen.

---

## Fazit

Idiomark ist ein Werkzeug für **digitale Selbstbestimmung**, nicht für Überwachung. Sei ehrlich darüber, welche Daten zugreifbar sind und woher sie stammen.

**Die aktuelle UI täuscht Nutzer** dahingehend, dass sie glauben, die öffentliche Persönlichkeit einer beliebigen Person extrahieren zu können, indem sie einfach einen Benutzernamen eingeben. Für die meisten Plattformen ist das fundamental falsch.

**Korrigiert das.**

---

*Zuletzt aktualisiert: 2025-02-12*
