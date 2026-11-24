---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Behance-Adapter für die Idiomark-Extraktion mittels Web-Scraping.

## Wichtiger Hinweis

**Behance bietet keine öffentliche API.** Dieser Adapter verwendet Web-Scraping, um persönlichkeitsrelevante Signale aus öffentlichen Behance-Profilen zu extrahieren. Der Adapter:

- verwendet eine konservative Ratenbegrenzung, um Blockierungen zu vermeiden
- implementiert intelligentes Caching, um Anfragen zu minimieren
- verarbeitet HTML-Parsing mit Fallbacks bei Strukturänderungen
- respektiert robots.txt und Best Practices

Nutzen Sie den Adapter verantwortungsvoll und beachten Sie, dass Scraping gegen die Nutzungsbedingungen von Behance verstoßen kann. Dieser Adapter ist ausschließlich für Schulungs- und Forschungszwecke gedacht.

## Funktionen

- **Benutzerprofil**: Anzeigename, Bio, Standort, Skills, Beschäftigungsinformationen
- **Projekte**: Kreative Arbeiten mit Beschreibungen, Tags, Tools, Bereichen und Stilen
- **Kommentare**: Feedback und Diskussionen zu Projekten
- **Sammlungen**: kuratierte Projektsammlungen mit Themen
- **Engagement-Metriken**: Aufrufe, Appreciations, Kommentare, Follower
- **Kreative Signale**: Farbpräferenzen, Tool-Nutzung, Stil-Muster
- **Kollaborationsdaten**: Analyse von Teamprojekten gegenüber Solowerken

## Authentifizierung

Der Behance-Adapter verwendet nutzernamenbasierte Authentifizierung (nur öffentliche Profile).

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie für authentifizierte Anfragen
})
```

## Rate Limits

Da Behance keine offizielle API besitzt, implementiert der Adapter eine konservative Ratenbegrenzung:

- **Standard**: 30 Anfragen pro Minute
- **Konfigurierbar**: Anpassung über die Option `requestsPerMinute`
- **Automatisches Warten**: Pausiert bei Annäherung an die Limits
- **Respektiert 429-Antworten**: Wartet und wiederholt bei Rate-Limit-Fehlern

**Warnung**: Aggressives Scraping kann zu IP-Sperren oder Kontobeschränkungen führen. Verwenden Sie stets die minimal notwendige Rate.

## Verwendung

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Konservatives Limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authentifizieren (prüft, ob das Profil existiert)
const authenticated = await adapter.authenticate()

// Daten abrufen
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Rohtext für die Analyse extrahieren
const result = await adapter.extractRawText({ limit: 100 })

// Persönlichkeitssignale speziell aus Behance-Daten extrahieren
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## Konfigurationsoptionen

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Standard: 3
  retryDelay?: number        // Standard: 1000ms
  requestTimeout?: number    // Standard: 30000ms
  userAgent?: string        // Benutzerdefinierter User Agent
  respectRateLimit?: boolean // Standard: true
  requestsPerMinute?: number // Standard: 30
  cacheEnabled?: boolean     // Standard: true
}
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `profile` | Profilinformationen, Bio und Skills des Nutzers |
| `project` | Kreative Projekte mit Beschreibungen und Metadaten |
| `comment` | Kommentare und Diskussionen zu Projekten |
| `collection` | kuratierte Projektsammlungen |

## Persönlichkeitssignale

Der Adapter extrahiert spezifische Persönlichkeitssignale, die für Kreative relevant sind:

### Kreativitätsindikatoren
- **Tags & Bereiche**: Domänen der Expertise (UI/UX, Illustration, Branding usw.)
- **Tools**: Software-Kenntnisse (Photoshop, Illustrator, Figma usw.)
- **Stile**: visuelle Stilpräferenzen
- **Farbpräferenzen**: dominante Farben im Werk

### Arbeitsstil
- **Freelance vs. Unternehmen**: Beschäftigungspräferenz
- **Kollaborationsquote**: Teamprojekte gegenüber Soloprojekten
- **Projektvolumen**: Frequenz des Outputs
- **Engagement**: wie das Publikum auf Arbeiten reagiert

### Skills-Analyse
- **Primäre Skills**: wichtigste Domänen der Expertise
- **Tool-Kompetenz**: Software-Expertise
- **Kreative Domänen**: Branchenspezialisierungen

### Soziale Präsenz
- **Follower-Zahl**: Größe des Publikums
- **Engagement-Rate**: Aufrufe/Appreciations pro Projekt
- **Kommentaraktivität**: Community-Interaktion

## API-Methoden

### Kernmethoden
- `authenticate()` – prüft, ob das Profil existiert und zugänglich ist
- `fetchData(options)` – ruft alle relevanten Daten für die Persönlichkeitsanalyse ab
- `normalize(raw)` – normalisiert Rohinhalte in das Standardformat

### Datenabruf
- `fetchUserProfile()` – ruft Profilinformationen des Nutzers ab
- `fetchProjects(options)` – ruft die kreativen Projekte des Nutzers ab
- `fetchProjectComments(options)` – ruft Kommentare zu Projekten ab
- `fetchCollections(options)` – ruft kuratierte Sammlungen ab
- `extractPersonalitySignals()` – extrahiert Behance-spezifische Persönlichkeitsdaten

### Hilfsmethoden
- `extractRawText(options)` – extrahiert Rohtext für die Analyse
- `healthCheck()` – prüft, ob das Profil zugänglich ist
- `reset()` – leert den Cache und setzt den Zustand zurück
- `getMetrics()` – liefert Anfrage-/Cache-Statistiken
- `dispose()` – gibt Ressourcen frei

## Einschränkungen

1. **Keine offizielle API**: Alle Daten werden von öffentlichen Seiten gescraped
2. **Ratenempfindlich**: Kann bei aggressiver Nutzung blockiert werden
3. **Strukturänderungen**: Änderungen der HTML-Struktur können das Scraping brechen
4. **Authentifizierter Inhalt**: Private/Altersbeschränkte Inhalte sind nicht zugänglich
5. **Dynamische Inhalte**: Einige Inhalte laden per JavaScript und können übersehen werden

## Best Practices

1. **Konservative Limits verwenden**: Beginnen Sie mit 10–20 Anfragen pro Minute
2. **Caching aktivieren**: Reduziert doppelte Anfragen
3. **Fehler elegant behandeln**: Profile können privat oder gelöscht sein
4. **Auf Blockierungen achten**: Achten Sie auf 429- oder 403-Antworten
5. **Privatsphäre respektieren**: Nur öffentliche Profile scrapen
6. **Verzögerungen einbauen**: Anfragen über die Zeit verteilen

## Rechtlicher Hinweis

Web-Scraping kann gegen die Nutzungsbedingungen von Behance verstoßen. Dieser Adapter wird bereitgestellt für:

- Schulungszwecke
- Forschung an öffentlich verfügbaren Daten
- persönliche Nutzung am eigenen Profil

**Immer:**
- die Nutzungsbedingungen von Behance vor der Nutzung prüfen
- robots.txt respektieren
- die minimal notwendigen Rate Limits verwenden
- offizielle APIs in Betracht ziehen, wenn verfügbar

## Beispiel: Kompletter Workflow

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Zugänglichkeit prüfen
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Persönlichkeitssignale extrahieren
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Kreativen Stil analysieren
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Detaillierte Inhalte abrufen
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Text für die NLP-Analyse extrahieren
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## Datenschutz

Dieser Adapter greift nur auf Folgendes zu:
- öffentliche Profilinformationen
- öffentlich geteilte Projekte
- öffentliche Kommentare und Diskussionen

Auf private oder authentifizierte Inhalte wird nicht zugegriffen.

## Fehlerbehebung

### Profil nicht gefunden
- Prüfen Sie, ob der Nutzername korrekt ist
- Prüfen Sie, ob das Profil öffentlich ist
- Bestätigen Sie, dass das Konto aktiv ist

### Ratenbegrenzung
- `requestsPerMinute` reduzieren
- Caching aktivieren
- Verzögerungen zwischen Batches einbauen

### Fehlende Daten
- Einige Inhalte laden dynamisch (JavaScript)
- Altersbeschränkte/private Inhalte sind nicht zugänglich
- Die HTML-Struktur kann sich geändert haben

### Build-Probleme
```bash
cd packages/adapters/behance
npm install
npm run build
```

## Lizenz

BUSL 1.1

## Mitwirken

Bei Änderungen an diesem Adapter:

1. Testen Sie das Verhalten der Ratenbegrenzung
2. Verifizieren Sie das HTML-Parsing mit mehreren Profilen
3. Fügen Sie Fallbacks für Strukturänderungen hinzu
4. Aktualisieren Sie die Dokumentation für neue Features
5. Testen Sie mit aktiven und inaktiven Profilen

## Ressourcen

- [Behance](https://www.behance.net/)
- [Adobe Behance Terms](https://www.behance.net/terms)
- [Idiomark-Dokumentation](/)

## Verwandte Adapter

- `@idiomark/adapter-dribbble` – ähnliche kreative Plattform
- `@idiomark/adapter-github` – für Entwickler-Portfolios
- `@idiomark/adapter-linkedin` – für professionelle Profile
