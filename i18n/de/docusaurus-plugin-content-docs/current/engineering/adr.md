# Architecture Decision Records (ADRs)

> **Repository**: Idiomark
> **Maintainer**: Core Architecture Team
> **Last Updated**: 2026-02-11

---

## Was sind ADRs?

Architecture Decision Records (ADRs) dokumentieren bedeutende Architekturentscheidungen in einem Projekt. Jeder ADR erfasst:

1. **Kontext** – Das zu lösende Problem
2. **Entscheidung** – Was wir zu tun beschlossen haben
3. **Konsequenzen** – Ergebnisse der Entscheidung (positive und negative)
4. **Alternativen** – Was wir sonst noch erwogen haben

**Warum ADRs wichtig sind**: Künftige Maintainer (einschließlich Ihres zukünftigen Ichs) müssen verstehen, warum etwas auf eine bestimmte Weise gebaut wurde. ADRs verhindern „Archäologie" – das Durchwühlen der Git-History, um die Absicht zu verstehen.

---

## Inhaltsverzeichnis

| ADR | Titel | Status | Datum |
|-----|-------|--------|------|
| [001](#adr-001) | Monorepo mit pnpm Workspaces | Akzeptiert | 2025-01-15 |
| [002](#adr-002) | TypeScript Strict Mode für alle Pakete | Akzeptiert | 2025-01-15 |
| [003](#adr-003) | Basis-Adapterklasse mit integrierter Infrastruktur | Akzeptiert | 2025-01-20 |
| [004](#adr-004) | Token-Bucket-Rate-Limiting | Akzeptiert | 2025-01-20 |
| [005](#adr-005) | Mehrstufige Caching-Strategie | Akzeptiert | 2025-01-22 |
| [006](#adr-006) | Zod für Laufzeitvalidierung | Akzeptiert | 2025-01-25 |
| [007](#adr-007) | Chunks für große Textanalysen | Akzeptiert | 2025-02-01 |
| [008](#adr-008) | In-Memory-Cache mit TTL | Akzeptiert | 2025-02-01 |
| [009](#adr-009) | Adapter-Registry-Muster | Akzeptiert | 2025-02-05 |
| [010](#adr-010) | Idiomark-Dateiformat mit digitalen Signaturen | Akzeptiert | 2025-02-10 |
| [011](#adr-011) | Reproduzierbare Builds | ✅ Akzeptiert | 2026-02-17 |
| [012](#adr-012) | Forward Secrecy (Double Ratchet) | ✅ Akzeptiert | 2026-02-17 |

---

## ADR-001: Monorepo mit pnpm Workspaces {#adr-001}

**Status**: Akzeptiert
**Datum**: 2025-01-15
**Autoren**: @idiomark-core-team
**Entscheider**: Core Team

### Kontext

Das Idiomark-Projekt besteht aus mehreren zusammengehörigen Paketen:
- Kernextraktionslogik
- Plattform-Adapter (potenziell 50+)
- CLI-Werkzeuge
- Weboberfläche
- SDKs für mehrere Sprachen

**Problem**: Wie sollten wir diese Pakete organisieren?

### Entscheidung

Wir verwenden ein **pnpm-Monorepo** mit folgender Struktur:

```
idiomark/
├── packages/
│   ├── core/           # Core extraction library
│   ├── cli/            # Command-line interface
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # Individual adapter packages
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # Inference integration
│   └── web/            # Next.js web app
├── pnpm-workspace.yaml
└── package.json
```

**Zentrale Konfiguration**:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### Konsequenzen

#### Positiv

- **Single Source of Truth**: Der gesamte Code in einem Repository
- **Gemeinsame Werkzeuge**: Eine ESLint-Konfiguration, eine TypeScript-Konfiguration
- **Atomare Commits**: Core + Adapter in einem PR ändern
- **Einfacherer Einstieg**: Ein Repository klonen, um alles zu bekommen
- **Lokale Entwicklung**: Adapter gegen das lokale Core testen
- **Effizientes CI**: Turbo kann Builds optimieren

#### Negativ

- **Längerer initialer Klon**: Das vollständige Repository wird benötigt, auch für reinen Adapter-Arbeit
- **Gekoppelte Releases**: Breaking Changes erfordern koordinierte Versionsbumps
- **CI-Komplexität**: Tests müssen nur für betroffene Pakete laufen

### Berücksichtigte Alternativen

#### Multi-Repo (jedes Paket separat)

**Vorteile**:
- Unabhängige Versionierung
- Schnellere Klone bei Arbeit an einem einzelnen Paket
- Klarere Besitzgrenzen

**Nachteile**:
- Duplizierung der Werkzeuge (15+ package.json-Dateien, Konfigurationen)
- Paketübergreifende Änderungen erfordern mehrere PRs
- Schwierige lokale Entwicklung (npm link nötig)
- Höherer CI/CD-Aufwand

**Warum nicht abgelehnt**: Wird tatsächlich für separate Projekte verwendet (z. B. wenn wir eine völlig eigenständige Werkzeugbibliothek auslagern), aber für eng gekoppelte Pakete zu schwerfällig.

#### Einzelpaket

**Vorteile**:
- Einfachste Struktur
- Eine Abhängigkeit zum Installieren

**Nachteile**:
- Adapter können nicht einzeln installiert werden
- Kein Tree-Shaking-Vorteil
- Alles-oder-nichts-Abhängigkeit

**Abgelehnt**: Benutzer sollten nur die Adapter installieren können, die sie benötigen.

#### Lerna / Nx

**Vorteile**:
- Ausgereifte Monorepo-Werkzeuge
- Reichhaltiger Funktionsumfang

**Nachteile**:
- Zusätzliche Abhängigkeit
- Steilere Lernkurve
- pnpm Workspaces bieten dieselbe Funktionalität

**Abgelehnt**: pnpm Workspaces sind nativ, einfacher und alles, was wir brauchen.

### Zugehörige Entscheidungen

- [ADR-012](#adr-012): Turbo für die Build-Orchestrierung
- ADR-013: Changesets für die Versionierung (noch nicht geschrieben)

### Referenzen

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: TypeScript Strict Mode für alle Pakete {#adr-002}

**Status**: Akzeptiert
**Datum**: 2025-01-15
**Autoren**: @idiomark-core-team

### Kontext

TypeScript bietet mehrere Strengegrade. Mehr Strenge bedeutet, mehr Fehler zur Compile-Zeit zu erkennen, aber potenziell ausführlicheren Code.

### Entscheidung

Alle Pakete MÜSSEN den **stricten TypeScript-Modus** mit zusätzlichen stricten Optionen verwenden:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### Konsequenzen

#### Positiv

- **Erkennt Null-/Undefined-Fehler**: `noUncheckedIndexedAccess` verhindert Array-Zugriff auf undefined
- **Bessere IDE-Unterstützung**: Mehr Typen bedeuten bessere Autovervollständigung
- **Selbstdokumentierend**: Typen dienen als Inline-Dokumentation
- **Sicheres Refactoring**: Änderungen mit Vertrauen, da der Compiler Probleme erkennt
- **Bessere Fehlermeldungen**: Spezifischere Typen führen zu hilfreicheren Fehlern

#### Negativ

- **Anfängliche Lernkurve**: Neue Beitragende finden den stricten Modus vielleicht herausfordernd
- **Ausführlichere Typen**: Manchmal sind explizite Typannotationen nötig
- **Längere Compile-Zeiten**: Zusätzliche Typprüfung erzeugt Overhead
- **Mehr Typtests**: Möglicherweise Tests für Typverhalten erforderlich

### Berücksichtigte Alternativen

#### Loose TypeScript (non-strict)

**Vorteile**:
- Anfangs schneller zu schreiben
- Weniger Kampf mit dem Compiler

**Nachteile**:
- Laufzeitfehler durch null/undefined häufig
- Weniger zuverlässiges Refactoring
- Falsches Sicherheitsgefühl (man hat Typen, aber sie sind schwach)

**Abgelehnt**: Die Sicherheitsgewinne sind die anfängliche Reibung wert.

#### JSDoc ohne TS-Build-Schritt

**Vorteile**:
- Kein Build-Schritt nötig
- Funktioniert mit reinem JS

**Nachteile**:
- Eingeschränkte Typprüfung
- Schlechte Werkzeugunterstützung
- Keine Programmierung auf Typebene

**Abgelehnt**: Wir wollen volle Typsicherheit, nicht nur Typhinweise.

---

## ADR-003: Basis-Adapterklasse mit integrierter Infrastruktur {#adr-003}

**Status**: Akzeptiert
**Datum**: 2025-01-20
**Autoren**: @idiomark-core-team

### Kontext

Wir erwarten die Unterstützung von 50+ Plattform-Adaptern. Gemeinsame Anliegen über alle Adapter hinweg:
- Rate Limiting
- Caching
- Retry-Logik
- Authentifizierung
- Fehlerbehandlung
- Metrikerfassung

**Problem**: Wie vermeiden wir die 50-fache Duplizierung dieser Logik?

### Entscheidung

Wir erstellen eine abstrakte Klasse **BaseAdapter**, die die gesamte gemeinsame Infrastruktur bereitstellt:

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // High-level extract method with all infrastructure built-in
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // Abstract methods - platform-specific
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**Adapter-Autoren implementieren nur 2 Methoden**:
- `fetchContent()` – Plattformspezifisches Datenabfragen
- `normalize()` – Plattformdaten in `NormalizedContent` transformieren

### Konsequenzen

#### Positiv

- **Enorme Code-Reduktion**: ~5000 Zeilen Infrastruktur, einmal implementiert
- **Konsistenz**: Alle Adapter verhalten sich identisch
- **Niedrigere Beitragsbarriere**: Neue Adapter dauern Stunden, nicht Tage
- **Einfache Upgrades**: Basisklasse aktualisieren, alle Adapter erben die Verbesserungen
- **Testbarkeit**: Infrastruktur wird einmal getestet, nicht 50-mal

#### Negativ

- **Komplexität der Basisklasse**: Die Basisklasse ist groß (~2700 Zeilen)
- **Lernkurve**: Die Architektur der Basisklasse muss verstanden werden
- **Starrheit**: Verhalten, das die Basisklasse nicht unterstützt, ist schwer anzupassen
- **God-Object-Risiko**: Die Basisklasse könnte zu monolithisch werden

**Minderung**: Umfangreiche Dokumentation und Beispiele für Adapter-Autoren.

### Berücksichtigte Alternativen

#### Komposition (Adapter hat RateLimiter, erweitert nicht die Basisklasse)

**Vorteile**:
- Flexibler (Komponenten austauschbar)
- Kleinere Klassen
- Einfacher isoliert zu testen

**Nachteile**:
- Mehr Boilerplate in jedem Adapter
- Inkonsistente Implementierungen (manche vergessen das Retry)
- Schwerer zu aktualisieren (Änderungen erfordern Anfassen aller Adapter)

**Abgelehnt**: Komposition ist flexibler, führt aber zu inkonsistenten Implementierungen. Bei Adaptern schätzen wir Konsistenz höher als Flexibilität.

#### Mixins

**Vorteile**:
- Komponierbare Features
- Fähigkeiten frei kombinierbar

**Nachteile**:
- TypeScript-Mixin-Unterstützung ist umständlich
- Kontrollfluss schwerer nachvollziehbar
- Namenskollisionsprobleme

**Abgelehnt**: Mixins erhöhen die Komplexität ohne klare Vorteile gegenüber dem Basisklassenansatz.

#### Framework-Codegenerierung

**Vorteile**:
- Gesamter Code im Adapter-Repository sichtbar
- Keine Vererbungshierarchie

**Nachteile**:
- Generierter Code schwer anzupassen
- Upgrades erfordern Regenerierung
- Duplikation in der Git-History

**Abgelehnt**: Echte Code-Wiederverwendung ist uns lieber als Generierung.

### Zugehörige Entscheidungen

- [ADR-004](#adr-004): Token-Bucket-Rate-Limiting
- [ADR-005](#adr-005): Mehrstufiges Caching

### Referenzen

- [Adapter-Framework-Dokumentation](../adapter-framework.md)

---

## ADR-004: Token-Bucket-Rate-Limiting {#adr-004}

**Status**: Akzeptiert
**Datum**: 2025-01-20
**Autoren**: @idiomark-core-team

### Kontext

Verschiedene Plattformen haben unterschiedliche Rate-Limits:
- GitHub: 5000 Anfragen/Stunde (authentifiziert)
- Twitter: je nach Tarif (15/15 Min. kostenlos, 300/3 Std. Pro)
- Reddit: 600 Anfragen/Minute

**Problem**: Wie respektieren wir Rate-Limits und maximieren gleichzeitig den Durchsatz?

### Entscheidung

Implementierung des **Token-Bucket-Algorithmus** für Rate Limiting:

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // Calculate wait time
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**Zentrale Merkmale**:
1. **Limits pro Endpunkt**: Unterschiedliche Limits für unterschiedliche Endpunkte
2. **Dynamische Anpassung**: Rate-Limit-Header lesen, um Limits anzupassen
3. **Wartezeit-Vorhersage**: Dem Aufrufer exakt mitteilen, wie lange gewartet werden muss
4. **Burst-Toleranz**: Kurze Bursts bis zur maximalen Tokenzahl erlauben

### Konsequenzen

#### Positiv

- **Faire Zuteilung**: Alle Anfragen erhalten faire Zugangsmöglichkeiten
- **Burst-Abwicklung**: Kurze Bursts ohne Blockierung möglich
- **Vorhersagbar**: Wartezeiten sind im Voraus bekannt
- **Standardalgorithmus**: Gut dokumentiert, praxiserprobt
- **Kein Thundering Herd**: Verteilt Anfragen gleichmäßig

#### Negativ

- **Erfordert Rate-Limit-Kenntnis**: Die Limits der Plattform müssen bekannt sein
- **Verschwendete Kapazität**: Ungenutzte Tokens verfallen (nicht unbegrenzt anrechenbar)
- **Uhr-Abhängigkeit**: Verlässt sich auf die Systemuhr

**Minderung**:
- Limits automatisch aus Headern ermitteln
- Konservative Standardwerte für unbekannte Plattformen

### Berücksichtigte Alternativen

#### Fixed Window (Reset an der Stundengrenze)

**Vorteile**:
- Einfach zu implementieren
- Leicht verständlich

**Nachteile**:
- Spiky-Verhalten: Bursts am Fenstaranfang, Dürre am Ende
- Unfair: Die letzte Anfrage vor dem Reset verschwendet das ganze Fenster

**Abgelehnt**: Token Bucket bietet ein gleichmäßigeres Erlebnis.

#### Sliding Window Log

**Vorteile**:
- Genaureres Rate Limiting
- Keine Bursts

**Nachteile**:
- Höherer Speicherverbrauch: Alle Anfragezeitstempel müssen gespeichert werden
- Höhere CPU-Last: Alte Zeitstempel müssen beschnitten werden

**Abgelehnt**: Token Bucket ist einfacher und für unseren Anwendungsfall gut genug.

#### Leaky Bucket

**Vorteile**:
- Glättet die Anfragerate

**Nachteile**:
- Weniger intuitiv: Warteschlangenbasiert statt tokenbasiert
- Weniger flexibel: Burst-Toleranz schwerer konfigurierbar

**Abgelehnt**: Token Bucket ist für API-Rate-Limiting intuitiver.

---

## ADR-005: Mehrstufige Caching-Strategie {#adr-005}

**Status**: Akzeptiert
**Datum**: 2025-01-22
**Autoren**: @idiomark-core-team

### Kontext

Adapter-Fetch-Operationen sind teuer:
- API-Aufrufe unterliegen Rate-Limits
- Netzwerk-Roundtrips sind langsam
- Manche Plattformen berechnen pro Anfrage

**Problem**: Wie minimieren wir redundante API-Aufrufe?

### Entscheidung

Implementierung eines **zweistufigen Caches** (L1 + L2):

```typescript
class CacheManager {
  // L1: In-memory LRU cache (fastest)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: Persistent cache (slower but survives restarts)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // Check L1 first
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // Fall back to L2
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // Promote to L1
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**Cache-Key-Strategie**: Deterministischer Hash der Fetch-Optionen

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**Standard-TTL**: 1 Stunde (pro Adapter konfigurierbar)

### Konsequenzen

#### Positiv

- **Dramatische Beschleunigung**: Cache-Treffer sind sofort im Vergleich zum API-Aufruf
- **Geringerer Rate-Limit-Druck**: Weniger echte API-Aufrufe
- **Kosteneinsparungen**: Weniger API-Aufrufe bei Bezahlplattformen
- **Bessere UX**: Schnellere Antworten bei wiederholten Abfragen
- **Graceful Degradation**: L1 funktioniert auch, wenn L2 nicht verfügbar ist

#### Negativ

- **Risiko veralteter Daten**: Gecachte Daten können veraltet sein
- **Speicherverbrauch**: Der L1-Cache belegt Speicher
- **Komplexität**: Cache-Invalidierung muss verwaltet werden
- **Kaltstart**: Die erste Anfrage bleibt langsam

**Minderung**:
- Konfigurierbare TTL
- Manuelle Cache-Invalidierungs-API
- Cache-Warming für häufige Abfragen

### Berücksichtigte Alternativen

#### Einstufiger In-Memory-Cache

**Vorteile**:
- Einfachere Implementierung
- Schneller (kein L2-Lookup)

**Nachteile**:
- Bei Neustart verloren
- Keine Prozessübergreifende gemeinsame Nutzung

**Abgelehnt**: L2 bietet Persistenz und prozessübergreifende gemeinsame Nutzung, was die Komplexität wert ist.

#### Einstufiger persistenter Cache

**Vorteile**:
- Einfachere Implementierung
- Daten überleben Neustarts

**Nachteile**:
- Langsamer als im Speicher
- Höhere Latenz

**Abgelehnt**: L1 bietet für heiße Daten eine deutliche Beschleunigung.

#### Kein Caching

**Vorteile**:
- Immer frische Daten
- Einfacher

**Nachteile**:
- Deutlich langsamer
- Verschwendet Rate-Limits
- Schlechte UX bei wiederholten Abfragen

**Abgelehnt**: Die Vorteile von Caching sind zu bedeutend, um sie zu ignorieren.

### Zugehörige Entscheidungen

- [ADR-008](#adr-008): In-Memory-Cache mit TTL
- [ADR-003](#adr-003): Basis-Adapter mit integriertem Caching

---

## ADR-006: Zod für Laufzeitvalidierung {#adr-006}

**Status**: Akzeptiert
**Datum**: 2025-01-25
**Autoren**: @idiomark-core-team

### Kontext

Idiomark-Dateien sind externe Daten und müssen validiert werden:
- Dateien können fehlerhaft sein
- Externe APIs können unerwartete Daten liefern
- LLM-Antworten entsprechen möglicherweise nicht dem erwarteten Schema

**Problem**: Wie validieren wir Daten zur Laufzeit?

### Entscheidung

Wir verwenden **Zod** für die gesamte Laufzeitvalidierung:

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// Type inference
export type Voice = z.infer<typeof VoiceSchema>;

// Validation
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**Durchgängige Verwendung**:

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### Konsequenzen

#### Positiv

- **Typsicherheit**: Laufzeitvalidierung + TypeScript-Typen aus derselben Quelle
- **Detaillierte Fehler**: Zod liefert klare Fehlermeldungen
- **Komponierbar**: Schemas lassen sich kombinieren
- **Inferenz**: TypeScript-Typen aus Schemas ableiten
- **Keine Abhängigkeiten**: Zod ist leichtgewichtig

#### Negativ

- **Schema-Duplizierung**: Zod-Schema und potenziell TypeScript-Interfaces müssen gepflegt werden
- **Laufzeit-Overhead**: Validierung kostet CPU-Zeit
- **Lernkurve**: Die Zod-API muss gelernt werden

**Minderung**:
- Typinferenz nutzen, um Typen aus Schemas abzuleiten
- Validierungsergebnisse cachen, wo Performance zählt

### Berücksichtigte Alternativen

#### Manuelle Validierung

**Vorteile**:
- Keine Abhängigkeit
- Volle Kontrolle

**Nachteile**:
- Boilerplate-lastig
- Fehleranfällig
- Inkonsistente Fehlermeldungen

**Abgelehnt**: Zods Vorteile überwiegen die Abhängigkeit.

#### io-ts

**Vorteile**:
- Funktionaler Programmierstil
- Ausgereifter

**Nachteile**:
- Komplexere API
- Schlechtere Fehlermeldungen
- Weniger verbreitet

**Abgelehnt**: Zod hat bessere Ergonomie und Fehlermeldungen.

#### class-validator

**Vorteile**:
- Decorator-basiert
- Funktioniert mit Klassen

**Nachteile**:
- Erfordert class-transformer
- Schwergewichtig bei Decorators
- Nicht type-first

**Abgelehnt**: Zods Schema-first-Ansatz ist sauberer.

#### Keine Laufzeitvalidierung

**Vorteile**:
- Am schnellsten
- Am einfachsten

**Nachteile**:
- Laufzeitabstürze bei fehlerhaften Daten
- Stille Datenkorruption möglich

**Abgelehnt**: Externe Daten MÜSSEN validiert werden.

---

## ADR-007: Chunking für große Textanalysen {#adr-007}

**Status**: Akzeptiert
**Datum**: 2025-02-01
**Autoren**: @idiomark-core-team

### Kontext

LLMs haben Kontextfenstergrenzen:
- Claude 3: ~200k Tokens (~750k Zeichen)
- GPT-4: ~128k Tokens (~500k Zeichen)
- Große Benutzerhistorien können die Grenzen überschreiten

**Problem**: Wie analysieren wir Inhalte, die größer als das LLM-Kontextfenster sind?

### Entscheidung

Implementierung von **intelligentem Chunking** an Satzgrenzen:

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // Find break point at sentence boundary
    let breakPoint = CHUNK_SIZE;

    // Look for sentence ending within last 500 chars
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**Analysestrategie**:
1. Text an Satzgrenzen in Chunks teilen
2. Jeden Chunk unabhängig analysieren
3. Ergebnisse mit Konfidenzgewichtung zusammenführen
4. Überlappende Bereiche durch Mittelung behandeln

### Konsequenzen

#### Positiv

- **Bewältigt beliebige Größen**: Text jeder Größe analysierbar
- **Erhält Kontext**: Überlappung verhindert Randartefakte
- **Parallelisierbar**: Chunks können parallel analysiert werden
- **Qualität**: Satzgrenzen bewahren die Bedeutung

#### Negativ

- **Komplexes Zusammenführen**: Ergebnisse müssen intelligent kombiniert werden
- **Überlappungsduplikation**: Einige Inhalte werden doppelt analysiert
- **Kosten**: Mehr Chunks = mehr API-Aufrufe
- **Randeffekte**: Chunks können satzübergreifenden Kontext verlieren

**Minderung**:
- Konfigurierbare Chunk-Größe
- Intelligentes Zusammenführen der Ergebnisse mit Konfidenzgewichtung
- Zusammenfassungsanalyse nach der Chunk-Analyse

### Berücksichtigte Alternativen

#### Truncation

**Vorteile**:
- Einfach
- Kein Zusammenführen nötig

**Nachteile**:
- Datenverlust
- Unvollständige Analyse

**Abgelehnt**: Besser, alle Daten zu analysieren, als zu kürzen.

#### Streaming-Analyse

**Vorteile**:
- Kein Chunking nötig
- Echtzeitergebnisse

**Nachteile**:
- Von den meisten LLMs nicht unterstützt
- Komplexes Zustandsmanagement

**Abgelehnt**: LLMs unterstützen Streaming-Eingaben noch nicht.

#### Sampling

**Vorteile**:
- Schneller als die Vollanalyse
- Weniger API-Aufrufe

**Nachteile**:
- Wichtige Muster können übersehen werden
- Unvollständiges Bild

**Abgelehnt**: Bei der Persönlichkeitsanalyse zählt Vollständigkeit mehr als Geschwindigkeit.

---

## ADR-008: In-Memory-Cache mit TTL {#adr-008}

**Status**: Akzeptiert
**Datum**: 2025-02-01
**Autoren**: @idiomark-core-team

### Kontext

LLM-Analysen sind teuer:
- API-Kosten pro Anfrage
- Rate-Limits bei LLM-Providern
- Derselbe Inhalt kann mehrfach analysiert werden

**Problem**: Wie cachen wir LLM-Analyseergebnisse?

### Entscheidung

Implementierung eines **In-Memory-LRU-Cache mit TTL** für den `PersonalityAnalyzer`:

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // Check cache
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // Not in cache or expired, analyze
    const result = await this.performAnalysis(text, options);

    // Store in cache
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // Prune old entries
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**Cache-Key-Strategie**: Hash aus Text + Optionen

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### Konsequenzen

#### Positiv

- **Dramatische Kostenersparnis**: Wiederholte Abfragen sind kostenlos
- **Schnellere Antworten**: Cache-Treffer sind sofort
- **Geringerer Rate-Limit-Druck**: Weniger LLM-API-Aufrufe
- **Einfache Implementierung**: Keine externen Abhängigkeiten

#### Negativ

- **Speicherverbrauch**: Der Cache wächst mit der Nutzung
- **Veraltete Ergebnisse**: Derselbe Text kann über Zeit unterschiedliche Ergebnisse liefern
- **Prozessgebunden**: Keine prozessübergreifende gemeinsame Nutzung
- **Bei Neustart verloren**: Der Cache wird nicht persistiert

**Minderung**:
- TTL stellt eventual freshness sicher
- Manuelle Invalidierungs-API
- Konfigurierbare Cache-Größenlimits

### Berücksichtigte Alternativen

#### Redis-Cache

**Vorteile**:
- Persistiert über Neustarts hinweg
- Prozessübergreifende gemeinsame Nutzung
- LRU-Verdrängung eingebaut

**Nachteile**:
- Externe Abhängigkeit
- Netzwerkwartezeit
- Infrastrukturkosten

**Abgelehnt**: Overkill für eine Single-Process-CLI. Kann bei Bedarf später ergänzt werden.

#### Kein Caching

**Vorteile**:
- Immer frische Ergebnisse
- Einfacher

**Nachteile**:
- Teuer (LLM-Kosten)
- Langsam
- Verschwendet Rate-Limits

**Abgelehnt**: Die Kosten- und Performancevorteile sind erheblich.

#### Dateibasierter Cache

**Vorteile**:
- Persistiert über Neustarts hinweg
- Keine externen Abhängigkeiten

**Nachteile**:
- Langsamer als im Speicher
- I/O-Overhead
- Probleme bei gleichzeitigem Zugriff

**Abgelehnt**: In-Memory reicht für den aktuellen Anwendungsfall.

---

## ADR-009: Adapter-Registry-Muster {#adr-009}

**Status**: Akzeptiert
**Datum**: 2025-02-05
**Autoren**: @idiomark-core-team

### Kontext

Bei 50+ geplanten Adaptern brauchen wir:
- Discovery-Mechanismus
- Health-Monitoring
- Metrikaggregation
- Dynamisches Laden

**Problem**: Wie verwalten wir das Adapter-Ökosystem?

### Entscheidung

Implementierung einer zentralen **AdapterRegistry**-Klasse:

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Check if already instantiated
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // Get adapter info
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // Dynamic import
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // Create instance with auth
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**Registry-JSON**:

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### Konsequenzen

#### Positiv

- **Zentrale Discovery**: Ein Ort, um alle Adapter zu finden
- **Health-Monitoring**: Adapterzustand prüfbar
- **Dynamisches Laden**: Adapter bei Bedarf laden
- **Metrikaggregation**: Metriken über alle Adapter hinweg erfassen
- **Einfaches Testen**: Registry in Tests mockbar

#### Negativ

- **Zentraler Fehlerpunkt**: Registry-Probleme betreffen alle Adapter
- **Zusätzliche Komplexität**: Die Registry muss gepflegt werden
- **Synchronisation**: Registry-JSON muss mit dem Code synchron bleiben

**Minderung**:
- Registry-Generierung aus dem Code
- CLI-Befehle für das Registry-Management
- Validierung beim Laden

### Berücksichtigte Alternativen

#### Direkter Import

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**Vorteile**:
- Einfach
- Direkte Abhängigkeit

**Nachteile**:
- Keine Discovery
- Kein Health-Monitoring
- In Tests schwer zu mocken

**Abgelehnt**: Die Registry stellt essenzielle Infrastruktur bereit.

#### Plugin-System

**Vorteile**:
- Dynamische Discovery
- Selbstregistrierend

**Nachteile**:
- Komplexer
- Sicherheitsbedenken (willkürlicher Code)

**Abgelehnt**: Overkill für den Adapter-Anwendungsfall.

---

## ADR-010: Idiomark-Dateiformat mit digitalen Signaturen {#adr-010}

**Status**: Akzeptiert
**Datum**: 2025-02-10
**Autoren**: @idiomark-core-team

### Kontext

Idiomark-Dateien repräsentieren Persönlichkeitsprofile. Benutzer können:
- Idiomark-Dateien öffentlich teilen
- Die Authentizität von Profilen verifizieren
- Manipulation erkennen

**Problem**: Wie stellen wir Integrität und Authentizität der Idiomark-Datei sicher?

### Entscheidung

Optionales Feld für **digitale Signaturen** im Idiomark-Dateiformat ergänzen:

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**Signaturprozess**:

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // Create canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // Create same canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**Signaturfeld optional**: Idiomark-Dateien funktionieren auch ohne Signaturen, aber signierte Dateien bieten Authentizitätsgarantien.

### Konsequenzen

#### Positiv

- **Authentizität**: Benutzer können den Profilersteller verifizieren
- **Integrität**: Jede Manipulation des Profils ist erkennbar
- **Vertrauen**: Ermöglicht vertrauenswürdiges Teilen von Profilen
- **Optional**: Bricht den bestehenden Workflow nicht
- **Standard**: Verwendet etablierte Kryptostandards

#### Negativ

- **Schlüsselverwaltung**: Benutzer müssen Schlüssel verwalten
- **Komplexität**: Zusätzliche Krypto-Infrastruktur
- **Lernkurve**: Signieren muss verstanden werden
- **Wiederherstellung**: Verlorene Schlüssel bedeuten, dass keine neuen Dateien signiert werden können

**Minderung**:
- Optionales Feature (nicht erforderlich)
- Werkzeugunterstützung (CLI-Signierbefehle)
- Dokumentation zur Schlüsselverwaltung

### Berücksichtigte Alternativen

#### Nur Hash

```typescript
hash: string; // SHA256 of content
```

**Vorteile**:
- Erkennt Manipulation
- Einfacher
- Keine Schlüsselverwaltung

**Nachteile**:
- Verifiziert keine Authentizität
- Jeder kann den Hash nachberechnen

**Abgelehnt**: Die Signatur bietet Authentizitätsgarantien.

#### Kein Integritätsmechanismus

**Vorteile**:
- Einfacher

**Nachteile**:
- Keine Integritätsgarantie
- Profile leicht manipulierbar

**Abgelehnt**: Integrität ist für vertrauenswürdige Profile wichtig.

#### Blockchain-Verifizierung

**Vorteile**:
- Unveränderlich
- Dezentral

**Nachteile**:
- Overkill
- Kostenintensiv
- Komplex

**Abgelehnt**: Traditionelle Kryptografie reicht aus.

---

## ADR-011: Reproduzierbare Builds {#adr-011}

**Status**: ✅ Akzeptiert
**Datum**: 2026-02-17
**Autoren**: @idiomark-core-team

### Kontext

Idiomark ist Open Source, aber Benutzer können nicht verifizieren, dass die veröffentlichten npm-Pakete dem Quellcode entsprechen. Das schafft eine Vertrauenslücke für die Sicherheitskette (Supply Chain).

### Entscheidung

Implementierung reproduzierbarer Builds mit deterministischer Konfiguration und kryptografischer Verifizierung:

1. Deterministische `tsup`- und TypeScript-Konfiguration
2. Build-Manifest mit SHA-256-Hashes aller Artefakte
3. SLSA-Attestations über GitHub Actions
4. CLI-Verifizierungsbefehl (`idiomark verify @idiomark/core`)

### Implementierung

- `tsup.config.base.ts` – Deterministische Build-Konfiguration
- `scripts/verify-build.mjs` – Build-Verifizierung und Manifest-Generierung
- Siehe [ADR-011-Vollspezifikation](#adr-011)

### Konsequenzen

#### Positiv

- Supply-Chain-Sicherheit: Benutzer können die Paketintegrität verifizieren
- Vertrauen per Voreinstellung: Veröffentlichte Pakete entsprechen exakt dem Quellcode
- Audit-Trail: Jedes Release hat einen kryptografischen Nachweis

#### Negativ

- Keine Minifizierung: Größere Bundle-Größen
- Build-Komplexität: Zusätzliche Skripte erforderlich
- Strikte Reihenfolge: Builds müssen in konsistenter Umgebung erfolgen

### Vollständige Spezifikation

Siehe [ADR-011-Vollspezifikation](#adr-011)

---

## ADR-012: Forward Secrecy (Double Ratchet) {#adr-012}

**Status**: ✅ Akzeptiert
**Datum**: 2026-02-17
**Autoren**: @idiomark-core-team

### Kontext

Die aktuelle symmetrische Verschlüsselung mit statischen Schlüsseln bedeutet, dass eine Kompromittierung aller historischen und zukünftigen Daten offenlegt. Für ein Identitätsprotokoll, das sensible Persönlichkeitsprofile verarbeitet, ist Forward Secrecy essenziell.

### Entscheidung

Implementierung des Double-Ratchet-Algorithmus (Signal Protocol) für sitzungsbasierte Verschlüsselung:

1. X25519-Diffie-Hellman-Schlüsselaustausch
2. Schlüsselableitung pro Nachricht mit automatischer Löschung
3. Hierarchie aus Root-Key, Chain-Key und Message-Key
4. Unterstützung für ungeordnete Zustellung von Nachrichten

### Implementierung

- `packages/core/src/crypto/ratchet.ts` – Double-Ratchet-Implementierung (16 Tests ✅)
- `packages/sync/src/secure-sync.ts` – SecureSyncSession-Wrapper (17 Tests ✅)
- `@noble/curves`-Abhängigkeit für X25519
- Siehe [ADR-012-Vollspezifikation](#adr-012)

### Konsequenzen

#### Positiv

- Forward Secrecy: Kompromittierte Schlüssel legen historische Nachrichten nicht offen
- Post-Compromise Security: Die Sicherheit kann sich nach einer Kompromittierung erholen
- Standardalgorithmus: Basiert auf dem erprobten Signal Protocol

#### Negativ

- Komplexität: Deutlich komplexer als symmetrische Verschlüsselung
- Zustandsmanagement: Der Ratchet-Zustand muss persistiert und geschützt werden
- Performance-Overhead: DH-Operationen bei jedem Ratchet-Schritt

### Vollständige Spezifikation

Siehe [ADR-012-Vollspezifikation](#adr-012)

---

## ADR-Vorlage

Verwenden Sie beim Anlegen eines neuen ADRs diese Vorlage:

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## ADR-Pflege

### Statuswechsel

ADRs können den Status wechseln:

- **Proposed** → **Accepted**: Entscheidung genehmigt
- **Accepted** → **Deprecated**: Entscheidung nicht mehr empfohlen, aber weiterhin gültig
- **Accepted** → **Superseded**: Ersetzt durch einen neuen ADR (neuen ADR referenzieren)

### ADRs aktualisieren

Weicht eine Implementierung von einem ADR ab:
1. Den ADR aktualisieren, damit er die Realität widerspiegelt
2. Eine Notiz ergänzen, die die Abweichung erklärt
3. Bei erheblicher Abweichung einen neuen ADR anlegen

### ADRs in den Ruhestand schicken

ADRs werden niemals gelöscht. Beim Ruhestand:
1. Status auf **Deprecated** oder **Superseded** setzen
2. Notiz über den Nachfolger ergänzen
3. Für historische Referenz behalten

---

**Bei Fragen zu diesen Entscheidungen eröffnen Sie bitte ein Issue oder eine Diskussion.**
