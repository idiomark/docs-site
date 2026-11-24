---
title: Roblox
sidebar_label: Roblox
---

# Adaptateur Roblox

Adaptateur Idiomark pour l'extraction des données de personnalité depuis les profils utilisateur, jeux et activité Roblox.

## Fonctionnalités

- 🎮 **User profiles** - Extraction des descriptions utilisateur et informations de bio
- 🕹️ **Game history** - Analyse des jeux pratiqués et du temps de jeu
- 👥 **Friend activity** - Suivi des interactions avec les amis
- 📊 **Playstyle analysis** - détection du profil : bâtisseur, combattant, explorateur, joueur social
- 🏆 **Achievement tracking** - compréhension des préférences et objectifs de jeu

## Installation

```bash
npm install @idiomark/adapter-roblox
```

## Utilisation

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Utilisation avec la CLI

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## Authentification

### Cookie (.ROBLOSECURITY)

1. Connectez-vous à Roblox dans votre navigateur
2. Ouvrez les Developer Tools → Application → Cookies
3. Repérez le cookie `.ROBLOSECURITY`
4. Copiez la valeur du cookie

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### Note de sécurité

**Avertissement** : traitez votre cookie `.ROBLOSECURITY` comme un mot de passe. Ne le commitez jamais dans un gestionnaire de versions.

## Signaux de personnalité extraits

### Analyse du style de jeu

| Style | Indicateurs |
|--------|-------------|
| **Builder** | Jeux de tycoon, de construction, de ville |
| **Fighter** | Jeux de bataille, de guerre, de tir |
| **Explorer** | Jeux d'aventure, de survie |
| **Social** | Jeux de roleplay, de rencontre, de chat |
| **Creator** | Jeux de studio, de design, de création |

### Analyse des valeurs

- **Sociability** - Basée sur le nombre d'amis et l'activité
- **Creativity** - Jeux de construction, de design et de création
- **Leadership** - Jeux de clan, militaires et d'équipe
- **Competitiveness** - Jeux PvP et à classement
- **Exploration** - Tendances d'aventure et de survie

### Centres d'intérêt

- Genres de jeux favoris (p. ex. Adventure, Obby, Tycoon)
- Jeux les plus pratiqués
- Créateurs/développeurs favoris
- Adhésions à des groupes

## Options de configuration

| Option | Type | Défaut | Description |
|--------|------|----------|-------------|
| `cookie` | string | required | Jeton de cookie `.ROBLOSECURITY` |
| `apiKey` | string | undefined | Clé d'API optionnelle |
| `limit` | number | 100 | Activités maximales à récupérer |
| `includeGames` | boolean | true | Inclure l'historique de jeux |
| `includeFriends` | boolean | false | Inclure l'activité des amis |
| `includeChat` | boolean | false | Inclure l'historique de chat |
| `startDate` | Date | undefined | Filtrer les activités à partir de cette date |
| `endDate` | Date | undefined | Filtrer les activités jusqu'à cette date |

## Exemples

### Analyser les préférences de jeu

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### Comparer le jeu social vs solo

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Limites de débit

- **60 requêtes par minute**
- Nouvelle tentative automatique avec backoff exponentiel en cas de limitation

## Licence

BUSL 1.1
