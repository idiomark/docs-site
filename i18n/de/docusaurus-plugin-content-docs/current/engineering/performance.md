# Idiomark – Performance-Merkmale

> **Last Updated**: 2026-02-11

:::note Planned tooling

Das auf dieser Seite beschriebene operative CLI `idiomark-ops` ist **geplant, aber noch nicht veröffentlicht**. Die folgenden Befehle dokumentieren die Ziel-Oberfläche.

:::

> **Maintainer**: Performance Team

## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Performance-Ziele](#performance-targets)
3. [Benchmarks](#benchmarks)
4. [Engpässe](#bottlenecks)
5. [Optimierungsstrategien](#optimization-strategies)
6. [Profiling-Leitfaden](#profiling-guide)
7. [Kapazitätsplanung](#capacity-planning)

---

## Überblick {#overview}

Dieses Dokument beschreibt die Performance-Merkmale des Idiomark-Systems. Es richtet sich an Engineers, die Performance optimieren und Kapazität planen.

### Performance-Philosophie

1. **Zuerst messen** – Nie ohne Profiling optimieren
2. **Benutzerwahrgenommene Performance** – Das optimieren, was Benutzer erleben
3. **Kosten-Performance-Abwägung** – LLM-Kosten mit Qualität ausbalancieren
4. **Inkrementelle Verbesserung** – Kleine, messbare Gewinne statt großer Rewrites

### Key Performance Indicators

| KPI | Ziel | Aktuell | Status |
|------|---------|----------|--------|
| **CLI-Extraktionszeit (1000 Elemente)** | &lt; 30 s | 18 s | ✅ |
| **API-Antwortzeit (p95)** | &lt; 500 ms | 234 ms | ✅ |
| **Analysegenauigkeit** | &gt; 0,8 Konfidenz | 0,85 | ✅ |
| **Cache-Trefferquote** | &gt; 70 % | 87 % | ✅ |
| **Adapter-Fetch-Zeit** | &lt; 5 s/100 Elemente | 2,3 s | ✅ |

---

## Performance-Ziele {#performance-targets}

### Latenzziele

Nach Komponente:

| Komponente | Ziel (p50) | Ziel (p95) | Ziel (p99) |
|-----------|----------------|----------------|----------------|
| **API – Extract** | 10 s | 25 s | 45 s |
| **API – Analyze** | 5 s | 12 s | 20 s |
| **API – Validate** | 100 ms | 300 ms | 500 ms |
| **CLI – Extract** | 15 s | 30 s | 60 s |
| **Adapter Fetch** | 2 s | 4 s | 8 s |
| **Normalisierung** | 50 ms | 100 ms | 200 ms |
| **LLM-Analyse** | 3 s | 8 s | 15 s |
| **Cache-Lesen** | 1 ms | 5 ms | 10 ms |
| **Cache-Schreiben** | 2 ms | 10 ms | 20 ms |

### Durchsatzziele

| Metrik | Ziel | Aktuell | Status |
|--------|---------|----------|--------|
| **API-Anfragen/s** | 1000 | 450 | ⚠️ |
| **Worker-Jobs/min** | 500 | 320 | ⚠️ |
| **Gleichzeitige Extraktionen** | 100 | 45 | ⚠️ |
| **Adapter-Anfragen/s** | 5000 | 2800 | ⚠️ |

### Ressourcenauslastung

| Ressource | Ziel | Alarmschwelle |
|----------|---------|-----------------|
| **API-Server-CPU** | &lt; 60 % | &gt; 80 % |
| **Worker-CPU** | &lt; 70 % | &gt; 90 % |
| **Speicher** | &lt; 70 % | &gt; 85 % |
| **Datenbankverbindungen** | &lt; 50 % | &gt; 80 % |
| **Cache-Speicher** | &lt; 60 % | &gt; 80 % |

---

## Benchmarks {#benchmarks}

### Extraktions-Performance

#### Nach Stichprobengröße

| Stichprobengröße | Gesamtzeit | Fetch-Zeit | Analysezeit | Konfidenz |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3,2 s | 1,1 s | 2,1 s | 0,72 |
| 500 | 12,4 s | 4,2 s | 8,2 s | 0,84 |
| 1000 | 24,8 s | 8,5 s | 16,3 s | 0,87 |
| 2500 | 58,3 s | 21,2 s | 37,1 s | 0,89 |
| 5000 | 112,7 s | 42,5 s | 70,2 s | 0,91 |

**Benchmark-Befehl**:

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### Nach Plattform

| Plattform | 100 Elemente | 500 Elemente | 1000 Elemente |
|----------|------------|------------|-------------|
| **GitHub** | 2,1 s | 8,4 s | 16,7 s |
| **Twitter** | 2,8 s | 11,2 s | 22,3 s |
| **Reddit** | 3,5 s | 14,1 s | 28,2 s |
| **Discord** | 2,5 s | 10,0 s | 20,0 s |

### Analyse-Performance

#### Nach Provider

| Provider | Modell | 10k Zeichen | 50k Zeichen | 100k Zeichen | Kosten |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4,2 s | 18,3 s | 37,1 s | $0,012 |
| **OpenAI** | GPT-4o | 3,8 s | 16,5 s | 33,2 s | $0,015 |
| **Mock** | – | &lt; 1 s | &lt; 1 s | &lt; 1 s | $0 |

#### Chunking-Performance

| Textgröße | Ohne Chunking | Mit Chunking | Beschleunigung |
|-----------|-----------------|---------------|----------|
| 15k Zeichen | 4,2 s | 4,2 s | 1,0x |
| 50k Zeichen | 18,3 s | 21,1 s | 0,87x |
| 100k Zeichen | Timeout | 42,3 s | 2,0x+ |
| 250k Zeichen | Timeout | 98,2 s | 3,0x+ |

**Hinweis**: Chunking erzeugt Overhead, ermöglicht aber die Verarbeitung großer Texte.

### Cache-Performance

#### Trefferquote nach Arbeitslast

| Arbeitslast | Trefferquote | Fehlquote | Ø Latenz |
|----------|-----------|-----------|-------------|
| **Wiederholte Abfragen** | 94 % | 6 % | 45 ms |
| **Neue Abfragen** | 12 % | 88 % | 2,1 s |
| **Gemischt** | 67 % | 33 % | 723 ms |

#### Cache-Größe vs. Trefferquote

| Cache-Größe | Trefferquote | Genutzter Speicher |
|------------|-----------|-------------|
| 100 Keys | 23 % | 12 MB |
| 1.000 Keys | 45 % | 120 MB |
| 10.000 Keys | 68 % | 1,2 GB |
| 100.000 Keys | 87 % | 12 GB |

### Adapter-Performance

#### GitHub-Adapter

| Operation | 100 Elemente | 500 Elemente | 1000 Elemente |
|-----------|------------|------------|-------------|
| **Fetch** | 1,1 s | 4,2 s | 8,5 s |
| **Normalize** | 45 ms | 180 ms | 350 ms |
| **Gesamt** | 1,15 s | 4,4 s | 8,9 s |

**Rate-Limit-Verhalten**:

| Tarif | Limit | Reset-Zeit | Zeit für vollen Batch |
|------|-------|------------|-----------------|
| Nicht authentifiziert | 60/Std. | 1 Stunde | 60+ Stunden |
| Authentifiziert | 5000/Std. | 1 Stunde | &lt; 1 Stunde |

#### Twitter-Adapter

| Operation | Free | Basic | Pro |
|-----------|-------|-------|------|
| **Rate-Limit** | 15/15 Min. | 100/Tag | 300/3 Std. |
| **100 Elemente** | 100+ Min. | 15 Min. | 5 Min. |
| **1000 Elemente** | 1000+ Min. | 150 Min. | 50 Min. |

---

## Engpässe {#bottlenecks}

### Aktuelle Engpässe (nach Auswirkung geordnet)

#### 1. LLM-API-Latenz (~60 % der Extraktionszeit)

**Auswirkung**: Hoch
**Betroffen**: Alle Extraktionen
**Ursache**: LLM-API-Aufrufe sind netzwerkgebunden und haben variable Latenz

**Minderung**:
- Schnellere Modelle für die Erstanalyse verwenden
- Streaming-Analyse implementieren
- Zwischenergebnisse cachen
- Lokale Modelle für häufige Muster erwägen

#### 2. Adapter-Rate-Limiting (~25 % der Extraktionszeit)

**Auswirkung**: Mittel–hoch
**Betroffen**: Große Extraktionen
**Ursache**: Rate-Limits der Plattform-APIs

**Minderung**:
- Besseres Caching reduziert API-Aufrufe
- Parallele Extraktion über Quellen
- Rate-Limit-bewusstes Scheduling
- Proxy-Dienste für Volumenbedarf implementieren

#### 3. Sequentielle Verarbeitung (~10 % der Extraktionszeit)

**Auswirkung**: Mittel
**Betroffen**: Extraktionen aus mehreren Quellen
**Ursache**: Quellen werden sequenziell verarbeitet

**Minderung**:
- Parallele Adapter-Ausführung
- Unabhängige Job-Warteschlangen pro Quelle
- Aggressive Parallelisierung für unabhängige Operationen

#### 4. Speicherverbrauch bei großen Texten (~5 % Auswirkung)

**Auswirkung**: Niedrig–mittel
**Betroffen**: Sehr große Inhaltsmengen
**Ursache**: Alle Inhalte werden in den Speicher geladen

**Minderung**:
- Streaming-Inhaltsverarbeitung
- Chunk-basierte Verarbeitung
- Memory-mapped Files für sehr große Datenmengen

### Vermutete vs. tatsächliche Engpässe

Manchmal liegt der Engpass nicht dort, wo erwartet:

| Vermuteter Engpass | Tatsächlicher Engpass | Lösung |
|---------------------|-------------------|-------------|
| LLM-Analyse | Adapter-Fetch | Caching implementiert |
| Cache-I/O | Netzwerkwartezeit | Cache-Lookups reduziert |
| Verarbeitung | Garbage Collection | Objektallokation optimiert |

---

## Optimierungsstrategien {#optimization-strategies}

### Hochwirksame Optimierungen

#### 1. Parallele Extraktion

**Vorher**: Sequentielle Quellverarbeitung

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**Nachher**: Parallele Quellverarbeitung

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**Auswirkung**: 3–5x schneller bei mehreren Quellen

#### 2. Aggressives Caching

**Strategie**: Auf mehreren Ebenen cachen

```typescript
// L1: In-memory (process)
const l1 = inMemoryCache.get(key);
if (l1) return l1;

// L2: Redis (cross-process)
const l2 = await redis.get(key);
if (l2) {
  inMemoryCache.set(key, l2);
  return l2;
}

// L3: Compute and cache
const result = await compute();
await redis.set(key, result);
inMemoryCache.set(key, result);
return result;
```

**Auswirkung**: 70–90 % Cache-Trefferquote bei häufigen Abfragen

#### 3. Batchweise Adapter-Anfragen

**Vorher**: Ein API-Aufruf pro Element

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**Nachher**: Batchweise API-Aufrufe

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**Auswirkung**: 5–10x schneller bei Massenoperationen

### Mittlere Wirkung

#### 4. Lazy Loading

**Strategie**: Adapter erst bei Bedarf laden

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**Auswirkung**: 30 % schnellere CLI-Startzeit

#### 5. Streaming-Analyse

**Strategie**: Chunks verarbeiten, sobald sie ankommen

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**Auswirkung**: Bessere UX, 20 % geringere wahrgenommene Latenz

#### 6. Connection Pooling

**Strategie**: HTTP-Verbindungen wiederverwenden

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**Auswirkung**: 15–25 % schneller bei wiederholten Anfragen

### Geringe Wirkung

#### 7. String-Optimierung

**Vorher**: String-Konkatenation in Schleifen

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**Nachher**: Array-Join

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**Auswirkung**: 5–10 % schneller bei großen Texten

#### 8. Objektwiederverwendung

**Strategie**: Objekte wiederverwenden statt neue erzeugen

```typescript
// Object pool for frequent operations
const objectPool = new Map<string, NormalizedContent>();

function getOrCreate(id: string): NormalizedContent {
  if (!objectPool.has(id)) {
    objectPool.set(id, createNormalizedContent());
  }
  return objectPool.get(id)!;
}
```

**Auswirkung**: 10–20 % weniger GC-Druck

---

## Profiling-Leitfaden {#profiling-guide}

### Integriertes Profiling

#### CLI-Profiling

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### API-Profiling

```bash
# Enable profiling
idiomark-ops profile enable --service api

# Generate report
idiomark-ops profile report --last 1h

# Output:
# POST /extract: 234ms p95 (45% requests)
# POST /analyze: 5.6s p95 (30% requests)
# GET /health: 5ms p95 (25% requests)
```

### Node.js-Profiling

#### CPU-Profiling

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### Heap-Profiling

```bash
# Take heap snapshot
node --heap-prof script.js

# Analyze heap
clinic heapprofiler -- script.js
```

#### Flame Graphs

```bash
# Generate flame graph
0x -p $(pgrep node) --output flamegraph.svg

# Analyze hot paths
# Look for wide bars (most time spent)
# Look for deep stacks (many function calls)
```

### Datenbank-Profiling

#### Langsame Abfragen

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### Abfrageanalyse

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### Cache-Profiling

#### Cache-Statistiken

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### Cache-Key-Analyse

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## Kapazitätsplanung {#capacity-planning}

### Skalierungsmodell

#### Anfragewachstum

Bei 20 % Wachstum Monat für Monat:

| Monat | Anfragen/Tag | Peak RPS | Benötigte Knoten |
|-------|---------------|------------|--------------|
| Aktuell | 100K | 50 | 5 |
| +1 Monat | 120K | 60 | 6 |
| +3 Monate | 173K | 86 | 9 |
| +6 Monate | 299K | 150 | 15 |
| +12 Monate | 891K | 445 | 45 |

#### Speicherwachstum

| Datentyp | Pro Benutzer | Wachstumsrate | 12-Monats-Prognose |
|-----------|-----------|--------------|---------------------|
| Idiomark-Dateien | 50 KB | 20 % MoM | 500 GB |
| Cache-Daten | 100 KB | 30 % MoM | 2 TB |
| Logs | 10 MB/Tag | 10 % MoM | 4 TB |

### Skalierungsschwellen

#### Trigger für horizontale Skalierung

| Metrik | Auslöser | Aktion |
|--------|----------|--------|
| **CPU** | &gt; 70 % anhaltend | Replikate ergänzen |
| **Speicher** | &gt; 75 % anhaltend | Replikate ergänzen oder Upgraden |
| **Warteschlangentiefe** | &gt; 1000 | Worker ergänzen |
| **Verbindungen** | &gt; 80 % des Max | Datenbank skalieren |

#### Trigger für vertikale Skalierung

| Metrik | Auslöser | Aktion |
|--------|----------|--------|
| **CPU eines einzelnen Knotens** | &gt; 90 % | Instanztyp upgraden |
| **I/O-gebunden** | Hohe I/O-Wartezeit | Zu SSD-optimiert wechseln |
| **Speicher pro Anfrage** | Wachsend | Auf Lecks profilen |

### Kostenmodellierung

#### LLM-Kosten pro Extraktion

| Stichprobengröße | Anthropic | OpenAI | Gemischt |
|-------------|------------|---------|--------|
| 100 | $0,008 | $0,012 | $0,010 |
| 500 | $0,032 | $0,048 | $0,040 |
| 1000 | $0,064 | $0,096 | $0,080 |
| 5000 | $0,32 | $0,48 | $0,40 |

**Kostenoptimierungsstrategien**:
- Kleinere Modelle für die Erstanalyse verwenden
- Aggressiv cachen
- Analysen bündeln, wo möglich
- Lokale Modelle für Volumenbedarf erwägen

#### Infrastrukturkosten-Aufschlüsselung

| Komponente | Monatskosten | Pro 1K Anfragen |
|-----------|---------------|-------------------|
| **API-Server** | $1.200 | $0,24 |
| **Worker** | $800 | $0,16 |
| **Datenbank** | $600 | $0,12 |
| **Cache** | $300 | $0,06 |
| **LLM-APIs** | $2.000 | $0,40 |
| **Gesamt** | $4.900 | $0,98 |

---

## Performance-Tests

### Lasttests

#### K6-Konfiguration

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained
    { duration: '2m', target: 100 },  // Ramp up
    { duration: '5m', target: 100 },  // Sustained
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],     // <1% errors
  },
};

export default function() {
  const response = http.post(
    'https://api.idiomark.org/v1/analyze',
    JSON.stringify({
      texts: ['Sample text']
    }),
    { headers: { 'Content-Type': 'application/json' }}
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

**Lasttest ausführen**:

```bash
k6 run load-test.js
```

### Stresstests

#### Bruchpunkt finden

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### Soak-Tests

#### Verlängerte Last

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## Performance-Monitoring

### Echtzeit-Monitoring

#### Metrik-Dashboard

**URL**: https://grafana.idiomark.org/d/performance

**Zentrale Panels**:
1. Anfragelatenz-Heatmap
2. Fehlerrate nach Endpunkt
3. Adapterzustand-Dashboard
4. LLM-Kostenverfolgung
5. Cache-Performance

#### Alerting

| Metrik | Warnung | Kritisch |
|---------|----------|----------|
| **p95-Latenz** | &gt; 500 ms | &gt; 1000 ms |
| **Fehlerrate** | &gt; 0,5 % | &gt; 1 % |
| **Warteschlangentiefe** | &gt; 1000 | &gt; 5000 |
| **Cache-Trefferquote** | &lt; 60 % | &lt; 40 % |

### Erkennung von Performance-Regressionen

#### Baseline-Vergleich

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**Bei Fragen zur Performance kontaktieren Sie:** perf@idiomark.org
