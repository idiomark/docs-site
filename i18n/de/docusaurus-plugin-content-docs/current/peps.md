# PEPs – Idiomark-Erweiterungsprotokolle

PEPs sind Erweiterungsprotokolle, die den Idiomark-Kern für spezifische Anwendungsfälle erweitern.

## Was ist ein PEP?

Ein PEP (Idiomark Enhancement Proposal) ist ein spezialisiertes Modul, das:
- Idiomark für eine bestimmte Domäne oder einen bestimmten Anwendungsfall erweitert
- Einen eigenen API-Server besitzt (zur Isolation)
- Das Kernpaket `@idiomark/core` verwendet
- Unabhängig aktiviert/deaktiviert werden kann

## Aktuelle PEPs

| PEP | Port | Zweck | Status |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | Persönlichkeits-Roasts für Social Media | ✅ Live |
| **IdiomarkD** | 4000 | Code-Analyse für Entwickler | ✅ Live |

## Idiomark-Fun

**Zweck:** Unterhaltsame Persönlichkeits-Roasts aus Social-Media-Daten generieren.

**Zugriff:**
- Web: [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API: `http://localhost:3002`

**Beispiel:**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**Dokumentation:** [Idiomark-Fun Whitepaper](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**Zweck:** Verhaltensmuster von Entwicklern anhand von Codebeispielen analysieren.

**Zugriff:**
- Web: [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API: `http://localhost:4000`

**Beispiel:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**Dokumentation:** [IdiomarkD-Dokumentation](/idiomarkd)

## Architektur

```
┌─────────────────────────────────────────────────────────────────┐
│                        Idiomark Ecosystem                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Next.js Frontend (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## Warum separate Server?

| Aspekt | Isolationsvorteil |
|--------|-------------------|
| **Fehlerisolation** | Ein PEP-Absturz beeinträchtigt die Haupt-API nicht |
| **Rate Limits** | Externe API-Limits sind isoliert |
| **Workload** | CPU-intensive Aufgaben blockieren die Haupt-API nicht |
| **Rollback** | PEPs lassen sich deaktivieren, ohne Nutzer zu beeinträchtigen |
| **Skalierung** | PEPs lassen sich unabhängig skalieren |

## Alle PEPs starten

```bash
# Terminal 1: Main web app
cd web && pnpm dev

# Terminal 2: Main API (optional if using web app only)
cd packages/api && pnpm dev

# Terminal 3: Idiomark-Fun
cd packages/api && pnpm dev  # or dedicated Idiomark-Fun server

# Terminal 4: IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## Einen neuen PEP erstellen

1. Paket in `packages/your-pep/` anlegen
2. Zum Workspace in der `package.json` im Stammverzeichnis hinzufügen
3. `@idiomark/core` für gemeinsame Funktionalität verwenden
4. API-Server mit Hono erstellen
5. Frontend-Seite in `web/app/playground/your-pep/` hinzufügen
6. Navigationslink in `web/components/navigation.tsx` ergänzen
7. In `docs-site/docs/` dokumentieren

## PEP-Spezifikation

Alle PEPs sollten:

1. **Das Hono-Framework verwenden** – aus Konsistenzgründen
2. **Einen `/health`-Endpunkt** für Monitoring enthalten
3. **Rate Limiting implementieren** – zum Schutz
4. **CORS unterstützen** – für Web-Zugriff
5. **JSON-Fehler zurückgeben** mit `{ error: string, statusCode: number }`
6. **Semantic Versioning** in API-Antworten verwenden

Beispiel-PEP-Server:

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // Process data
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## Verwandtes

- [Service-Katalog](service-catalog.md)
- [API-Referenz](api-reference.md)
- [Engineering-Standards](engineering/standards.md)
