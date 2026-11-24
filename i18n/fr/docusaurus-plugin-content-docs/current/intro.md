---
title: Idiomark | Caractérisation de personnalité pour l'IA
description: Un format standardisé pour capturer, stocker et utiliser les traits de personnalité humaine pour la génération par IA. Créez des personnalités IA cohérentes et portables.
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — Caractérisation de personnalité pour l'IA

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

**La norme manquante pour la personnalité des IA.** Extrayez votre voix depuis n'importe quelle plateforme, générez un unique fichier `.idiomark`, et utilisez-le avec n'importe quel système d'IA.

---

## Qu'est-ce qu'Idiomark ?

**Idiomark** est un format de fichier basé sur JSON qui décrit :

- 🗣️ **La voix et le ton** d'une personne — sa façon de communiquer
- 📝 **Ses schémas d'écriture** — structure des phrases, usage des emojis, ponctuation
- 🧠 **Ses connaissances de domaine** — domaines d'expertise et profondeur technique
- 💭 **Ses valeurs et convictions** — ce qui compte pour elle
- 🧠 **Son style cognitif** — sa façon de penser et de résoudre des problèmes
- 🎭 **Son style de communication** — dynamiques sociales et schémas d'interaction
- 🌊 **Ses traits Big Five** — Ouverture, Conscienciosité, Extraversion, Agréabilité, Névrosisme

### Pourquoi Idiomark ?

Par défaut, les modèles d'IA génèrent des réponses génériques. Les fichiers Idiomark donnent aux IA des **profils de personnalité durables et portables** qui :

- ✅ Produisent des réponses cohérentes et reconnaissables
- ✅ Capturent les nuances subtiles de personnalité (prudence, langage absolutiste, dynamiques sociales)
- ✅ Permettent la portabilité de la personnalité entre différents systèmes d'IA
- ✅ Autorisent le versionnage et l'expérimentation sans casser la compatibilité

---

## Démarrage rapide

:::tip Nouveau ici ?
Commencez par le [Guide de démarrage rapide](quickstart.md) pour créer votre premier profil de personnalité en moins de 5 minutes — aucune expérience préalable requise !
:::

### Installation

```bash
# Install CLI
npm install -g @idiomark/cli

# Or use with a project
npm install @idiomark/core
```

### Usage de base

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

## Documentation

| Document                      | Description                          |
| ----------------------------- | ------------------------------------ |
| [Démarrage rapide](quickstart.md)  | Opérationnel en 5 minutes      |
| [Spécification](spec.md)      | Spécification complète du format de fichier Idiomark   |
| [Référence CLI](cli.md)       | Documentation de l'interface en ligne de commande |
| [Guide SDK](sdk.md)           | Usage programmatique                   |
| [Adaptateurs](adapters/index.md) | Créer des adaptateurs de plateforme personnalisés    |

---

## Structure d'un fichier Idiomark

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

## Stratégie de versionnage : V1 Core + V2 Beta

:::info Modèle de développement parallèle
Idiomark suit un **développement parallèle à la Meta** — le cœur stable et les fonctionnalités expérimentales évoluent simultanément. Cela signifie que vous pouvez compter sur les fonctionnalités stables de la V1 tout en explorant éventuellement les capacités de pointe de la V2.
:::

| Version      | Statut        | Fonctionnalités                                                                             |
| ------------ | ------------- | ------------------------------------------------------------------------------------ |
| `1.x.x`      | **Stable**    | Dimensions de personnalité du cœur V1 (voix, schémas, domaines, valeurs, connaissances)         |
| `2.x.x-beta` | **Beta**      | Cœur V1 + dimensions expérimentales (Big Five, marqueurs linguistiques, schémas cognitifs) |
| `1.1.x`      | **Promues** | Fonctionnalités V2 éprouvées promues au cœur                                                  |

**Principe clé :** ne jamais casser la compatibilité. Les fonctionnalités V2 sont **optionnelles** et **rétrocompatibles**.

Voir le [Guide d'usage V2](v2-usage.md) pour la documentation complète des fonctionnalités expérimentales.

---

## Liens

- **npm** : [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub** : [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord** : [Rejoindre la communauté](https://discord.gg/idiomark)

---

<div align="center">

**Conçu avec 🤍 par des gens qui pensent que l'IA devrait sonner comme vous**

</div>
