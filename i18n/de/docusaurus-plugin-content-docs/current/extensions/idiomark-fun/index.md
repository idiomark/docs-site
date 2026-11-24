---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: Virales Persönlichkeits-Minting-Tool für GitHub und Twitter
---

# Idiomark-Fun

Idiomark-Fun ist eine schlanke, zustandslose Webanwendung, die Persönlichkeitsprofile aus öffentlichen GitHub- und Twitter-Daten generiert. Sie ist als **viraler Einstiegspunkt** in das Idiomark-Ökosystem konzipiert.

:::info Design vs. Nutzung

- **Design-Dokumente:** Das [Idiomark-Fun-Whitepaper](/whitepaper/idiomark-fun-v0) erklärt die Architektur und Designentscheidungen
- **Governance:** [PEP-0](/whitepaper/peps/pep-0000) ist der ursprüngliche Vorschlag
- **Dieses Handbuch:** Wie man Idiomark-Fun verwendet

:::

## Schnellstart

### Weboberfläche

Besuche [fun.idiomark.org](https://fun.idiomark.org) (oder lokal `http://localhost:3000/playground/idiomark-fun`):

1. Quelle wählen: **GitHub** oder **Twitter**
2. Benutzernamen/Handle eingeben
3. Auf **Mint Profile** klicken
4. In deinem bevorzugten Format herunterladen

### API

**Endpunkt:** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**Antwort:**

```json
{
  "success": true,
  "data": {
    "personality": { /* Idiomark personality object */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* Silly Tavern V2 card */ },
      "idiomark_file": { /* Standard Idiomark file */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## Export-Formate

### 1. Silly-Tavern-Karte

Vollständige V2/V3-Spec-Konformität mit Idiomark-Daten in `extensions.idiomark`:

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* Full Idiomark object */ }
      }
    }
  }
}
```

### 2. System Prompt

Direkt in Cursor, VS Code oder jede LLM-Oberfläche einfügen:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Idiomark-Datei

Standard-Idiomark-1.0.0-Format für zukünftige Tools:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

GitHub-README-kompatible Zusammenfassung mit Emoji-gestylten Abschnitten.

## Fun-Layer

Der Fun-Layer steigert das Engagement durch:

### Roasts

Musterbasierte, spielerische Sticheleien, abgeleitet aus Persönlichkeitsmerkmalen:

| Merkmal | Roast-Muster |
|-------|---------------|
| Geringe Formalität (`<0.3`) | Lässige/kurze Witze |
| Hohe Formalität (`>0.7`) | Formelle/steife Witze |
| Hohe Emoji-Nutzung | "Is this a commit or a rave?" |
| Hoher Sarkasmus (`>0.7`) | "Your commits have negative sincerity" |

### Fun Facts

Erkennung statistischer Anomalien:

- **Freitags-Besessenheit**: "Commits 40% more on Fridays (TGIF?)"
- **Emoji-Sucht**: "Uses 🔥 52 times. It's fine."
- **Polyglott-Guthaben**: "Fluent in 9 languages. Jack of all trades?"

### Spiciness-Meter

Skala von 0-100 basierend auf Persönlichkeitsmerkmalen:

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## Datenschutz

**Wir speichern NICHT:**
- ❌ Generierte Persönlichkeitsprofile
- ❌ Benutzeranfragen (welche Benutzernamen gesucht wurden)
- ❌ IP-Adressen über das Rate-Limit-Fenster hinaus

**Wir speichern DOCH:**
- ✅ Rate-Limit-Zähler (ephemer, 5 Min. TTL)
- ✅ Share-URL-Payloads (verschlüsselt, 24-Stunden-Ablauf)

## Rate Limits

- 10 Anfragen pro Minute pro IP
- Rate-Limit-Fehler enthalten `retry_after` in Sekunden

## Lokale Entwicklung

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**Ports:**
- Web: `3000`
- Idiomark-Fun-API: `3002`

## Verwandt

- [Idiomark-Fun-Whitepaper](/whitepaper/idiomark-fun-v0) - Architektur und Design
- [PEP-0](/whitepaper/peps/pep-0000) - Ursprünglicher Vorschlag
- [Silly Tavern](https://docs.sillytavern.app/) - Character-Card-Format
