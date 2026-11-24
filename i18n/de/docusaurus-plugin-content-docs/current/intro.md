---
title: Idiomark | Persönlichkeitscharakterisierung für KI
description: Ein standardisiertes Format zum Erfassen, Speichern und Verwenden menschlicher Persönlichkeitsmerkmale für die KI-Generierung. Konsistente, portable KI-Persönlichkeiten schaffen.
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — Persönlichkeitscharakterisierung für KI

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**Der fehlende Standard für KI-Persönlichkeit.** Deine Stimme aus einer beliebigen Plattform extrahieren, eine einzige `.idiomark`-Datei generieren und mit jedem KI-System verwenden.

---

## Was ist Idiomark?

**Idiomark** ist ein JSON-basiertes Dateiformat, das Folgendes einer Person beschreibt:

- 🗣️ **Stimme & Ton** - Wie die Person kommuniziert
- 📝 **Schreibmuster** - Satzstruktur, Emoji-Nutzung, Interpunktion
- 🧠 **Fachwissen** - Expertisegebiete und technische Tiefe
- 💭 **Werte & Überzeugungen** - Worum es der Person geht
- 🧠 **Kognitiver Stil** - Wie die Person denkt und Probleme löst
- 🎭 **Kommunikationsstil** - Soziale Dynamik und Interaktionsmuster
- 🌊 **Big-Five-Merkmale** - Offenheit, Gewissenhaftigkeit, Extraversion, Verträglichkeit, Neurotizismus

### Warum Idiomark?

KI-Modelle generieren standardmäßig generische Antworten. Idiomark-Dateien geben der KI **dauerhafte, portable Persönlichkeitsprofile**, die:

- ✅ Konsistente, wiedererkennbare Antworten erzeugen
- ✅ Subtile Persönlichkeitsnuancen erfassen (Absicherungen, absolutistische Sprache, soziale Dynamik)
- ✅ Persönlichkeitsportabilität über verschiedene KI-Systeme hinweg ermöglichen
- ✅ Versionierung und Experimente ohne Kompatibilitätsbruch erlauben

---

## Schnellstart

:::tip Neu hier?
Starte mit dem [Schnellstart-Leitfaden](quickstart.md), um in unter 5 Minuten dein erstes Persönlichkeitsprofil zu erstellen - keine Vorerfahrung nötig!
:::

### Installation

```bash
# Install CLI
npm install -g @idiomark/cli

# Or use with a project
npm install @idiomark/core
```

### Grundlegende Verwendung

```bash
# 1. Extract a personality from text
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. View the personality profile
idiomark info my-personality.idiomark.json

# 3. Chat with the personality
idiomark chat my-personality.idiomark.json

# 4. Start an inference server
idiomark serve my-personality.idiomark.json -p 3000
```

---

## Dokumentation

| Dokument                      | Beschreibung                          |
| ----------------------------- | ------------------------------------ |
| [Schnellstart](quickstart.md)  | In 5 Minuten einsatzbereit      |
| [Spezifikation](spec.md)      | Vollständige Idiomark-Dateiformat-Spezifikation   |
| [CLI-Referenz](cli.md)       | Dokumentation der Kommandozeilen-Schnittstelle |
| [SDK-Leitfaden](sdk.md)           | Programmatische Verwendung                   |
| [Adapter](adapters/index.md) | Eigene Plattform-Adapter bauen    |

---

## Idiomark-Dateistruktur {#the-idiomark-file-format}

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## Versionierungsstrategie: V1 Core + V2 Beta

:::info Paralleles Entwicklungsmodell
Idiomark folgt **Meta-Style-Parallelentwicklung** - stabiler Kern und experimentelle Features laufen gleichzeitig. Das bedeutet: Du kannst dich auf stabile V1-Features verlassen und optional die modernsten V2-Fähigkeiten erkunden.
:::

| Version      | Status        | Features                                                                             |
| ------------ | ------------- | ------------------------------------------------------------------------------------ |
| `1.x.x`      | **Stabil**    | V1-Core-Persönlichkeitsdimensionen (voice, patterns, domains, values, knowledge)         |
| `2.x.x-beta` | **Beta**      | V1-Core + experimentelle Dimensionen (Big Five, linguistische Marker, kognitive Muster) |
| `1.1.x`      | **Abgeschlossen** | Bewährte V2-Features, die in den Core befördert wurden                                                  |

**Leitprinzip:** Kompatibilität niemals brechen. V2-Features sind **optional** und **abwärtskompatibel**.

Siehe den [V2-Usage-Guide](v2-usage.md) für die vollständige Dokumentation der experimentellen Features.

---

## Links

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [Der Community beitreten](https://discord.gg/idiomark)

---

<div align="center">

**Gebaut mit 🤍 von Menschen, die finden, dass KI klingen sollte wie du**

</div>
