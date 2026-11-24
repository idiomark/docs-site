---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: Outil viral de frappe de profils de personnalité pour GitHub et Twitter
---

# Idiomark-Fun

Idiomark-Fun est une application web légère et sans état qui génère des profils de personnalité à partir de données publiques GitHub et Twitter. Elle est conçue comme une **rampe d'accès virale** vers l'écosystème Idiomark.

:::info Conception vs Utilisation

- **Docs de conception :** le [livre blanc Idiomark-Fun](/whitepaper/idiomark-fun-v0) explique l'architecture et les décisions de conception
- **Gouvernance :** [PEP-0](/whitepaper/peps/pep-0000) est la proposition d'origine
- **Ce guide :** comment utiliser Idiomark-Fun

:::

## Démarrage rapide

### Interface web

Rendez-vous sur [fun.idiomark.org](https://fun.idiomark.org) (ou `http://localhost:3000/playground/idiomark-fun` en local) :

1. Sélectionnez la source : **GitHub** ou **Twitter**
2. Saisissez le nom d'utilisateur/le handle
3. Cliquez sur **Mint Profile**
4. Téléchargez dans votre format préféré

### API

**Endpoint :** `POST /api/mint`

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

**Réponse :**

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

## Formats d'export

### 1. Carte Silly Tavern

Conformité complète aux spécifications V2/V3 avec les données Idiomark dans `extensions.idiomark` :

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

À coller directement dans Cursor, VS Code ou toute interface de LLM :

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

### 3. Fichier Idiomark

Format standard Idiomark 1.0.0 pour les outils à venir :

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

Résumé compatible avec les README GitHub, avec des sections agrémentées d'émojis.

## Couche Fun

La couche fun stimule l'engagement grâce à :

### Roasts

Moqueries ludiques fondées sur des schémas, dérivées des traits de personnalité :

| Trait | Schéma de roast |
|-------|---------------|
| Faible formalité (`&lt;0.3`) | Blagues décontractées/courtes |
| Formalité élevée (`&gt;0.7`) | Blagues formelles/raides |
| Usage d'émojis élevé | « Is this a commit or a rave? » |
| Sarcasme élevé (`&gt;0.7`) | « Your commits have negative sincerity » |

### Faits amusants

Détection d'anomalies statistiques :

- **Obsession du vendredi** : « Commits 40% more on Fridays (TGIF?) »
- **Addiction aux émojis** : « Uses 🔥 52 times. It's fine. »
- **Crédit polyglotte** : « Fluent in 9 languages. Jack of all trades? »

### Thermomètre de provocation

Échelle 0-100 fondée sur les traits de personnalité :

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## Confidentialité

**Nous ne stockons PAS :**
- ❌ Les profils de personnalité générés
- ❌ Les requêtes des utilisateurs (quels noms d'utilisateur ont été recherchés)
- ❌ Les adresses IP au-delà de la fenêtre de limite de débit

**Nous stockons :**
- ✅ Les compteurs de limite de débit (éphémères, TTL de 5 min)
- ✅ Les charges utiles des URL de partage (chiffrées, expiration après 24 heures)

## Limites de débit

- 10 requêtes par minute et par IP
- Les erreurs de limite de débit incluent les secondes `retry_after`

## Développement local

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**Ports :**
- Web : `3000`
- API Idiomark-Fun : `3002`

## À voir aussi

- [Livre blanc Idiomark-Fun](/whitepaper/idiomark-fun-v0) - Architecture et conception
- [PEP-0](/whitepaper/peps/pep-0000) - Proposition d'origine
- [Silly Tavern](https://docs.sillytavern.app/) - Format de carte de personnage
