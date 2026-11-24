# Idiomark v1.0 Architecture

**Aktuell**: Produktion | **Version**: 1.0.0 | **Status**: Stabil

---

## Systemarchitektur-Übersicht

Idiomark v1.0 besteht aus **7 Kernpaketen**, die zusammenarbeiten, um Persönlichkeit zu extrahieren, zu speichern und zu injizieren:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## Verantwortlichkeiten der Komponenten

| Komponente | Verantwortlichkeit |
|-----------|---------------|
| **@idiomark/core** | Idiomark-Dateiformat, Extraktionslogik, Validierungsschema |
| **@idiomark/adapters** | Plattformintegrationen (Twitter, GitHub, Reddit usw.) |
| **@idiomark/cli** | Kommandozeilenschnittstelle für alle Operationen |
| **@idiomark/sdk** | TypeScript-SDK für programmatischen Zugriff |
| **@idiomark/web** | Demo-Website und Results-Viewer |

---

## Datenfluss

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### Schritt für Schritt

1. **Nutzer führt aus**: `idiomark extract --twitter --github`
2. **CLI initialisiert** Adapter mit OAuth-Credentials
3. **Adapter holen** aktuelle Inhalte (Posts, Kommentare, Commits)
4. **Analyzer verarbeitet** Inhalte mit NLP- + LLM-Analyse
5. **Idiomark-Datei generiert** mit Persönlichkeitsdimensionen
6. **Nutzer validiert**: `idiomark validate personality.idiomark.json`

---

## Paketinteraktionen

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Idiomark Contributors**

**Lizenz**: MIT
EOFMK'
echo "v1/architecture.md created"
