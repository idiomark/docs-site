# Idiomark-Fun V0: White Paper

**Datum:** 2026-02-14
**Version:** 0.1.0
**Status:** Published

---

## Executive Summary

Idiomark-Fun V0 ist eine schlanke, zustandslose Webanwendung, die Persönlichkeitsprofile aus öffentlichen GitHub- und Twitter-Daten generiert. Als viraler Einstiegspunkt in das Idiomark-Ökosystem konzipiert, liefert sie unmittelbaren Mehrwert durch Silly-Tavern-kompatible Charakterkarten-Exporte und zeigt zugleich die Leistungsfähigkeit der zugrunde liegenden Idiomark-Infrastruktur.

**Zentrale Merkmale:**

- **Minting-Tool, keine Plattform** - Nutzer erstellen Profile und gehen (keine Konten, keine Persistenz)
- **Nur öffentliche Daten** - Ethische Extraktion aus öffentlich verfügbaren Quellen
- **Multi-Format-Export** - Silly-Tavern-Karten, Idiomark-Dateien, System-Prompts, Markdown-Zusammenfassungen
- **Fun-Layer** - Spielerische „Roast me"-Insights und Persönlichkeits-Facts fördern die Interaktion
- **Zustandslose Architektur** - Keine Datenbank, ephemeres Rate Limiting, serverloses Deployment

---

## Problemstellung

### Die Herausforderung

Idiomark ist ein leistungsstarkes, erweiterbares Format zum Erfassen und Teilen von Persönlichkeitsprofilen. Dennoch gibt es mehrere Hürden für die Mainstream-Adoption:

1. **Empfundene Komplexität** - Technische Protokolle wirken auf Gelegenheitsnutzer einschüchternd
2. **Fehlender unmittelbarer Nutzen** - „Installiere dieses CLI-Tool" hat eine schwache virale Wirkung
3. **Kein Social Proof** - Nutzer können Ergebnisse nicht einfach mit Freunden teilen
4. **Fehlender Spaßfaktor** - Ernste Dokumentation erzeugt kein organisches Teilen

### Die Chance

KI-Enthusiasten und Tech-affine Nutzer genießen Persönlichkeitsanalyse-Tools (z. B. „Roast me"-Trends, virale Twitter-Threads). Ein schlankes, unterhaltsames Erlebnis, das:

- **Schnelle Extraktion** - Abgeschlossen in &lt;30 Sekunden
- **Menschenschreibbar** - Manuelle Bearbeitung möglich
- Sofort teilbare Ergebnisse liefert
- Sich in bestehende KI-Tools integriert (Silly Tavern, Cursor, VS Code)
- Kein Setup und keine Kontoerstellung erfordert

...würde als ideales **Einstiegsportal** zum breiteren Idiomark-Ökosystem dienen.

---

## Design-Philosophie

### Kernprinzipien

**1. Minten, nicht horten**

Wir bauen keine Plattform. Wir bauen eine **Minting-Maschine** für Idiomark-Dateien. Nutzer kommen an, generieren ein Profil, laden die Datei herunter und gehen. Keine Persistenz, keine Social-Features, kein Grund zurückzukehren – außer, um ein weiteres Profil zu minten.

**2. Nur öffentliche Daten**

Die gesamte Persönlichkeitsextraktion basiert auf öffentlich verfügbaren Daten:

- **GitHub:** Öffentliche Repositories, Commits, Issues, Pull Requests, Discussions
- **Twitter:** Öffentliche Tweets und Antworten

Auf private Daten wird nicht zugegriffen. Von Nutzern werden keine API-Keys benötigt. Zu jedem Zeitpunkt klare Offenlegung.

**3. Zustandslos per Default**

Die Anwendung kennt kein Konzept von Benutzerkonten:

- Keine Profildatenbank
- Keine Authentifizierung über das Rate Limiting hinaus
- Kein Session-Management
- Share-URLs laufen nach 24 Stunden ab (ausschließlich ephemere Speicherung)

**4. Spaß zuerst, Technik danach**

Der „Fun"-Layer ist kein Nachgedanke – er ist das primäre Produkt:

- Roasts sind muster-basiert, wirken aber personalisiert
- Fun Facts stammen aus echten statistischen Anomalien
- Ein „Spiciness-Meter" liefert eine sofortige Persönlichkeitseinschätzung
- Die Optik ist verspielt (Animationen, Emoji, Verläufe)

Dies erzeugt Viralität, während die technische Implementierung die Fähigkeiten von Idiomark demonstriert.

**5. Export-Portabilität**

Nutzer sollen nicht an unser Format gebunden sein. Jedes Exportformat ist darauf ausgelegt, anderweitig zu funktionieren:

- **Silly-Tavern-Karten** - Vollständige V2/V3-Spec-Konformität mit dem `extensions.idiomark`-Namespace
- **System-Prompts** - Einfügbar in Cursor, VS Code, jede LLM-Oberfläche
- **Idiomark-Dateien** - Standardprotokoll-Format für künftige Tools
- **Markdown** - GitHub-README-kompatibel, überall teilbar

---

## Technische Architektur

### Systemübersicht

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### Komponentenarchitektur

#### Frontend (`@idiomark/fun-web`)

**Framework:** Next.js 14 (App Router)
**Styling:** Tailwind CSS + shadcn/ui-Komponenten
**Animationen:** Framer Motion
**Deployment:** Vercel Edge (Region iad1)

**Komponenten:**

- `MintForm` - Quellauswahl (GitHub/Twitter) + Query-Eingabe
- `LoadingState` - Animierter Spinner mit rotierenden Meldungen
- `ResultDisplay` - Tab-basierte Export-Oberfläche mit Roast, Facts, Downloads
- `PersonalityRadar` - Canvas-basierte Radar-Chart-Visualisierung

**Datenfluss:**

1. Nutzer sendet Formular ab → POST an `/api/mint`
2. API liefert Persönlichkeitsdaten zurück → Speicherung in `localStorage`
3. Weiterleitung zu `/result/[id]` → Abruf aus dem localStorage
4. Anzeige der Ergebnisse mit Export-Optionen

Keine serverseitige Session-Speicherung. Ergebnisse leben ausschließlich im Browserspeicher.

#### Backend (`@idiomark/fun-api`)

**Framework:** Next.js Route Handlers
**Runtime:** Vercel Edge Functions
**Rate Limiting:** In-Memory-Map (Entwicklung), Upstash Redis (Produktion)
**LLM-Provider:** Mock (Entwicklung), Anthropic/OpenAI (Produktion)

**API-Endpunkt:** `POST /api/mint`

**Request-Schema:**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**Response-Schema:**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### Fun-Layer-Generatoren

**Roast-Generierung** (`lib/roasts.ts`)

Musterbasierendes Matching auf Persönlichkeitsmerkmalen:

- **Niedrige Formalität (&lt;0.3)** → Casual-/Kurz-Witze
- **Hohe Formalität (&gt;0.7)** → Formelle-/steife Witze
- **Hohe Emoji-Nutzung** → „Is this a commit or a rave?"
- **Hoher Sarkasmus (&gt;0.7)** → „Your commits have negative sincerity"
- **Übermäßige Großbuchstaben** → „YOUR CODE IS SO LOUD!!!"

Spiciness-Berechnung:

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**Fun-Facts-Generierung** (`lib/fun-facts.ts`)

Erkennung statistischer Anomalien:

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### Export-Formatter

**Silly-Tavern-Karte** (`lib/exporters/tavern-card.ts`)

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**Zentrale Design-Entscheidung:** Das `extensions`-Feld ist in der V2/V3-Spec verpflichtend und ausdrücklich für anwendungsspezifische Daten vorgesehen. Durch die Namespacing unter `idiomark` vermeiden wir Konflikte und stellen zugleich sicher, dass die vollständigen Idiomark-Daten mit der Karte wandern.

**System-Prompt** (`lib/exporters/system-prompt.ts`)

LLM-formatierte Persönlichkeitsinjektion:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

Dies ermöglicht es Nutzern, den Prompt in Cursor, VS-Code-Erweiterungen oder jede beliebige LLM-Oberfläche einzufügen und so „sich selbst als KI-Pair-Programmer" zu erhalten.

---

## Datenfluss & Datenschutz

### Extraktions-Pipeline

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### Rate-Limiting-Strategie

**In-Memory-Store** (Entwicklung):

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**Produktionsempfehlung:** Upstash Redis mit 5-Minuten-TTL pro IP-Adresse.

**Grenzwerte:**

- 10 Anfragen pro Minute pro IP
- Der Rate-Limit-Fehler enthält `retry_after` in Sekunden
- Keine Burst-Toleranz (verhindert Missbrauch)

### Datenschutzgarantien

**Wir speichern NICHT:**

- ❌ Generierte Persönlichkeitsprofile
- ❌ Nutzeranfragen (welche Benutzernamen gesucht wurden)
- ❌ IP-Adressen über das Rate-Limit-Fenster hinaus (5 Minuten TTL)
- ❌ Jegliche Korrelation zwischen Anfragen

**Wir speichern DOCH:**

- ✅ Rate-Limit-Zähler (ephemer, ausschließlich IP-basiert)
- ✅ Share-URL-Payloads (verschlüsselt, 24-Stunden-Ablauf)

**Offenlegung öffentlicher Daten:**
Klare Botschaften auf der Startseite:

- „Kein Konto"-Badge
- „Kein Tracking"-Badge
- „Nur öffentliche Daten"-Badge
- FAQ-Sektion mit Erläuterung der Datenquellen

---

## Integrationspunkte

### Silly Tavern

**Format:** Character Card V2/V3 via `extensions.idiomark`
**Kompatibilität:** 100 % - funktioniert in allen modernen Tavern-Clients
**Nutzerfluss:** Karte herunterladen → Karte importieren → Vollständige Idiomark-Daten im extensions-Feld
**Namespacing:** `extensions.idiomark.*` verhindert Konflikte

### Cursor-/VS-Code-Erweiterungen

**Format:** Text-basierter System-Prompt
**Kompatibilität:** Jede LLM-Oberfläche, die eigene Instructions akzeptiert
**Nutzerfluss:** Prompt kopieren → In die Einstellungen einfügen → Die KI modelliert deine Persönlichkeit
**Vorteil:** Unmittelbarer Nutzen ohne Dateiimport

### Künftige Idiomark-Tools

**Format:** Standard-Idiomark-1.0.0-JSON-Datei
**Kompatibilität:** Jedes künftige Tool, das die Idiomark-Spec implementiert
**Nutzerfluss:** Idiomark-Datei herunterladen → In das künftige Tool importieren
**Erweiterbarkeit:** Vollständiges Persönlichkeitsobjekt mit Metadaten

### Social Sharing

**Format:** Markdown-Zusammenfassung mit Emoji-gestylten Sektionen
**Kompatibilität:** GitHub-READMEs, soziale Medien, Foren
**Nutzerfluss:** Markdown kopieren → Überall einfügen → Visuelles Profil
**Virality:** Screenshots/Text lassen sich leicht für „Roast me"-Interaktion teilen

---

## Implementierungsstatus

### Abgeschlossen (V0)

✅ **Infrastruktur**

- Monorepo-Struktur (`@idiomark/fun-web`, `@idiomark/fun-api`)
- Next.js 14 mit App Router
- shadcn/ui-Komponentenbibliothek
- Framer-Motion-Animationen
- Vercel-Deployment-Konfiguration

✅ **API**

- `/api/mint`-Endpunkt mit Rate Limiting
- GitHub-Adapter-Integration
- PersonalityAnalyzer mit Mock-Provider
- Fun-Layer-Generatoren (6 Roast-Muster, 5 Fact-Generatoren)
- 4 Export-Formatter (Tavern, Idiomark, System-Prompt, Markdown)

✅ **Frontend**

- Mint-Formular (Quellauswahl GitHub/Twitter)
- Ladeanimationen mit rotierenden Meldungen
- Ergebnis-Anzeige mit Tab-basierten Exporten
- Personality-Radar-Chart-Visualisierung
- Framer-Motion-Einblendungsanimationen

✅ **Testing**

- 75+ Tests über API, Generatoren und Formatter hinweg
- Testabdeckung des Rate Limiters
- Roast-Muster-Abdeckung für alle Persönlichkeitstypen

### Zurückgestellt (V1+)

❌ **Twitter-Adapter** - Erfordert OAuth-Implementierung
❌ **Vergleichsfunktion** - Persönlichkeitsvergleich nebeneinander
❌ **Leaderboards** - Extremste Persönlichkeiten je Merkmal
❌ **Persistente Profile** - Benutzerkonten und Historie
❌ **Echte LLM-Integration** - Derzeit Mock-Provider
❌ **PNG-Metadaten** - Charakterdaten im Download eingebettet
❌ **Reddit-Quelle** - Extraktion öffentlicher Posts/Kommentare
❌ **„Roast my code"-Community** - Social-Features rund um den Fun-Layer

---

## Erfolgsmetriken

### V0-Ziele

| Metrik           | Ziel         | Messmethode                           |
| ---------------- | -------------- | -------------------------------------------- |
| Abschlussquote  | `>80%`         | (erfolgreiche Generierungen / totale API-Aufrufe)   |
| Share-Quote       | `>30%`         | (Exporte mit Downloads / totale Generierungen) |
| Tavern-Downloads | `>50%`         | (Tavern-Karten-Format / alle Downloads)         |
| Zeit zum Minten     | &lt;45 Sekunden | (durchschnittliche Extraktionszeit)                    |
| Wiederkehr-Besuche    | &gt;10%        | („Noch eins erstellen"-Klicks / totale Besuche)     |

### Virale Indikatoren

- Social-Media-Shares (Twitter, Reddit, Discord)
- „Roast me"-Threads mit Verweis auf Idiomark-Fun
- Community-Adoption in Silly Tavern
- GitHub-Stars für das Repository

---

## Zukünftige Roadmap

### V0.X (Iterative Verbesserungen)

**Kurzfristig** (nach dem Launch):

- A/B-Tests der Roast-Messages zur Qualitätssicherung
- Weitere Roast-Muster hinzufügen (aktuell: 6)
- Echte LLM-Aufrufe implementieren (Mock ersetzen)
- Von Nutzern gemeldete visuelle Bugs beheben
- PNG-Export mit eingebetteten Metadaten hinzufügen
- Mobile-Erlebnis optimieren

### V1 (Plattform-Features)

**Mittelfristig** (nachdem V0 den Nutzen bewiesen hat):

- Benutzerkonten mit Profilhistorie
- Vergleichstool („meine Persönlichkeit vs. deine")
- Leaderboards (am sarkastischsten, am formellsten usw.)
- Twitter-Quellen-Integration
- Reddit-Quellen-Integration
- Echtzeit-Fortschritt der Extraktion

### V2 (Ökosystem-Ausweitung)

**Langfristig** (wenn das Ökosystem reift):

- Native Mobile Apps (iOS/Android)
- Desktop-Apps (Electron/Tauri)
- Browser-Erweiterung (One-Click-Persönlichkeit vom GitHub-Profil)
- VS-Code-Erweiterung (personalisiertes Code Review)
- Cursor-Integration (nativ, nicht Copy-Paste)
- Idiomark-Protokoll-Verbesserungen (aus der Nutzung gelernt)

---

## Fazit

Idiomark-Fun V0 repräsentiert ein **Minimal Viable Product**, das darauf ausgelegt ist, die Idiomark-Adoptionsbarrieren zu adressieren durch:

1. **Reibung senken** - 30-Sekunden-Erlebnis, keine Konten
2. **Nutzen schaffen** - Mehrere Exportformate für unmittelbaren Nutzen
3. **Interaktion fördern** - Der Fun-Layer inspiriert zu organischem Teilen
4. **Technik zeigen** - Die Silly-Tavern-Integration demonstriert die Kraft von Idiomark

Indem wir **die Datei über den Dienst** stellen, bauen wir an einer Zukunft, in der Idiomark-Dateien frei zwischen Tools fließen, während V0 als freundlicher, zugänglicher Einstiegspunkt dient.

**Das Produkt ist die Idiomark-Datei. Wir sind nur die Mint.**

---

**Dokumentversion:** 0.1.0
**Zuletzt aktualisiert:** 2026-02-14
**Autoren:** Idiomark Contributors
**Lizenz:** BUSL 1.1
