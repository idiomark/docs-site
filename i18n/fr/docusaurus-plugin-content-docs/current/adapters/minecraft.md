---
title: Minecraft
sidebar_label: Minecraft
---

# Adaptateur Minecraft

Adaptateur Idiomark pour l'extraction des données de personnalité depuis les journaux de serveur Minecraft et les interactions de joueurs.

## Fonctionnalités

- 🎮 **Prise en charge de plusieurs formats de logs** - Vanilla, Bukkit, Spigot, Paper, Forge
- 💬 **Chat analysis** - Extraction des messages de joueurs et des schémas de communication
- 🏆 **Achievement tracking** - Analyse des succès et des progrès (advancements)
- 📊 **Player statistics** - Analyse du style de jeu, des activités et des préférences
- 🌍 **World tracking** - Détection des mondes et dimensions préférés des joueurs
- 🎯 **Combat analysis** - Compréhension des tendances PvP vs PvE

## Installation

```bash
npm install @idiomark/adapter-minecraft
```

## Utilisation

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### Utilisation avec la CLI

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## Formats de logs pris en charge

### Minecraft Vanilla

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### Format Log4j moderne (1.14+)

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## Signaux de personnalité extraits

### Voix et communication
- Expressions courantes et usage d'argot
- Schémas d'usage des emojis
- Longueur moyenne des messages
- Fréquence d'usage des commandes

### Centres d'intérêt et activités
- Objets favoris (mentionnés dans le chat)
- Mobs/créatures favoris
- Focus construction vs minage vs PvP
- Préférences de mondes et dimensions

### Style de jeu
- Détection du style (bâtisseur, combattant, explorateur, redstoner, social)
- Moment de la journée préféré pour jouer
- Mondes les plus pratiqués
- Axes de focus des succès

### Valeurs
- **Cooperation** - Aider les autres, travail d'équipe
- **Leadership** - Guider les joueurs, commandes serveur
- **Creativity** - Construction, conception
- **Exploration** - Découverte de nouvelles zones
- **PvP Tendency** - Focus combat vs paisible

## Configuration

### Chemin des logs

L'adaptateur nécessite l'accès aux fichiers de logs Minecraft :

- **Logs serveur** : `logs/latest.log`
- **Logs joueur** : `logs/username.log` (si disponible)

### Options

| Option | Type | Défaut | Description |
|--------|------|----------|-------------|
| `logPath` | string | required | Chemin du fichier de logs |
| `username` | string | undefined | Filtrer par joueur spécifique |
| `serverType` | string | 'vanilla' | Détection du format de serveur |
| `limit` | number | 1000 | Messages maximum à analyser |
| `includeSystemMessages` | boolean | true | Inclure connexions, déconnexions, morts |
| `playerFilter` | string | undefined | N'inclure que les messages de ce joueur |

## Limites de débit

Aucune limite de débit API — traite uniquement des fichiers de logs locaux.

## Exemples

### Analyser le comportement d'un joueur

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### Comparer plusieurs joueurs

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## Licence

BUSL 1.1
