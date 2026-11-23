---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: Viral personality minting tool for GitHub and Twitter
---

# Idiomark-Fun

Idiomark-Fun is a lightweight, stateless web application that generates personality profiles from public GitHub and Twitter data. It's designed as a **viral on-ramp** to the Idiomark ecosystem.

:::info Design vs Usage

- **Design docs:** [Idiomark-Fun Whitepaper](/docs/whitepaper/idiomark-fun-v0) explains the architecture and design decisions
- **Governance:** [PEP-0](/docs/whitepaper/peps/pep-0000) is the original proposal
- **This guide:** How to use Idiomark-Fun

:::

## Quick Start

### Web Interface

Visit [fun.idiomark.org](https://fun.idiomark.org) (or `http://localhost:3000/playground/idiomark-fun` locally):

1. Select source: **GitHub** or **Twitter**
2. Enter username/handle
3. Click **Mint Profile**
4. Download in your preferred format

### API

**Endpoint:** `POST /api/mint`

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

**Response:**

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

## Export Formats

### 1. Silly Tavern Card

Full V2/V3 spec compliance with Idiomark data in `extensions.idiomark`:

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

Paste directly into Cursor, VS Code, or any LLM interface:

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

### 3. Idiomark File

Standard Idiomark 1.0.0 format for future tools:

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

GitHub README compatible summary with emoji-styled sections.

## Fun Layer

The fun layer drives engagement through:

### Roasts

Pattern-based playful insults derived from personality traits:

| Trait | Roast Pattern |
|-------|---------------|
| Low formality (`<0.3`) | Casual/shorts jokes |
| High formality (`>0.7`) | Formal/stiff jokes |
| High emoji usage | "Is this a commit or a rave?" |
| High sarcasm (`>0.7`) | "Your commits have negative sincerity" |

### Fun Facts

Statistical anomaly detection:

- **Friday obsession**: "Commits 40% more on Fridays (TGIF?)"
- **Emoji addiction**: "Uses 🔥 52 times. It's fine."
- **Polyglot cred**: "Fluent in 9 languages. Jack of all trades?"

### Spiciness Meter

0-100 scale based on personality traits:

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## Privacy

**We DO NOT store:**
- ❌ Generated personality profiles
- ❌ User queries (what usernames were searched)
- ❌ IP addresses beyond rate limit window

**We DO store:**
- ✅ Rate limit counters (ephemeral, 5 min TTL)
- ✅ Share URL payloads (encrypted, 24-hour expiry)

## Rate Limits

- 10 requests per minute per IP
- Rate limit errors include `retry_after` seconds

## Local Development

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**Ports:**
- Web: `3000`
- Idiomark-Fun API: `3002`

## Related

- [Idiomark-Fun Whitepaper](/docs/whitepaper/idiomark-fun-v0) - Architecture and design
- [PEP-0](/docs/whitepaper/peps/pep-0000) - Original proposal
- [Silly Tavern](https://docs.sillytavern.app/) - Character card format
