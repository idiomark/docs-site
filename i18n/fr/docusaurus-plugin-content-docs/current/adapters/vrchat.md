---
title: Vrchat
sidebar_label: Vrchat
---

# Adaptateur VRChat

Adaptateur Idiomark pour l'extraction des données de personnalité depuis les profils utilisateur, mondes et interactions sociales VRChat.

## Fonctionnalités

- 🥽 **User profiles** - Extraction de la bio et des informations de profil
- 🌍 **World history** - Analyse des mondes visités et des préférences
- 💬 **Chat analysis** - Traitement des messages de chat et des schémas de communication
- 👥 **Friend activity** - Suivi des connexions sociales
- 🎭 **Avatar interests** - Compréhension de l'expression créative à travers les avatars
- 📊 **Personality insights** - style de jeu, social vs solo, créativité

## Installation

```bash
npm install @idiomark/adapter-vrchat
```

## Utilisation

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Utilisation avec la CLI

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## Authentification

### Auth Token

1. Connectez-vous à VRChat dans votre navigateur
2. Ouvrez les Developer Tools → Application → Local Storage
3. Repérez la valeur `authToken`
4. Copiez la valeur du jeton

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### Note de sécurité

**Avertissement** : traitez votre auth token VRChat comme un mot de passe. Ne le commitez jamais dans un gestionnaire de versions.

## Signaux de personnalité extraits

### Analyse du style de jeu

| Style | Indicateurs |
|--------|-------------|
| **Social** | Mondes sociaux, instances de rencontre |
| **Gamer** | Mondes de jeu, instances compétitives |
| **Explorer** | Grande diversité de mondes, exploration |
| **Avatar Enthusiast** | Changements fréquents d'avatar, mondes d'avatars |

### Analyse des valeurs

- **Sociability** - Basée sur le nombre d'amis et les visites de mondes sociaux
- **Creativity** - Personnalisation d'avatars et création de mondes
- **Leadership** - Organisation communautaire, événements
- **Exploration** - Diversité des mondes et découverte
- **Technical Gaming** - Matériel VR et discussions techniques

### Centres d'intérêt

- Genres de mondes favoris
- Mondes les plus visités
- Préférences d'avatars
- Connexions sociales

## Options de configuration

| Option | Type | Défaut | Description |
|--------|------|----------|-------------|
| `authToken` | string | required | Auth token de l'API VRChat |
| `apiKey` | string | undefined | Clé d'API optionnelle |
| `limit` | number | 100 | Activités maximales à récupérer |
| `includeWorlds` | boolean | true | Inclure l'historique des visites de mondes |
| `includeFriends` | boolean | false | Inclure l'activité des amis |
| `includeChat` | boolean | false | Inclure l'historique de chat |
| `startDate` | Date | undefined | Filtrer les activités à partir de cette date |
| `endDate` | Date | undefined | Filtrer les activités jusqu'à cette date |

## Exemples

### Analyser les préférences de mondes

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### Comprendre le jeu social vs solo

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Limites de débit

- **100 requêtes par minute**
- Nouvelle tentative automatique avec backoff exponentiel en cas de limitation

## Licence

BUSL 1.1
