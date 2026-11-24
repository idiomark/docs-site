---
title: Fortnite
sidebar_label: Fortnite
---

# Adaptateur Fortnite

Adaptateur Idiomark pour l'extraction des données de personnalité depuis les statistiques de joueur et l'historique de matchs Fortnite.

## Fonctionnalités

- 🎯 **Player statistics** - ratio K/D, taux de victoire, matchs joués
- 🏆 **Match history** - matchs récents avec classement et performance
- 📊 **Playstyle analysis** - agressif, stratégique, bâtisseur, etc.
- 🎮 **Mode preferences** - préférences Solo, Duo, Escouade
- ⏱️ **Time patterns** - quand et combien de temps le joueur joue
- 💡 **Personality insights** - travail d'équipe, persévérance, créativité, esprit de compétition

## Installation

```bash
npm install @idiomark/adapter-fortnite
```

## Utilisation

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### Utilisation avec la CLI

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## Authentification

### Clé d'API

L'adaptateur Fortnite utilise des API de trackers tierces, Epic Games ne fournissant pas d'API publique de statistiques.

Options populaires :

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. Inscrivez-vous pour obtenir une clé d'API auprès du tracker choisi
2. Utilisez la clé d'API lors de la création de l'adaptateur

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### Note de sécurité

**Avertissement** : traitez votre clé d'API Fortnite comme un mot de passe. Ne la commitez jamais dans un gestionnaire de versions.

## Signaux de personnalité extraits

### Analyse du style de jeu

| Style          | Plage K/D | Indicateurs                    |
| -------------- | --------- | ----------------------------- |
| **Aggressive** | 3.0+      | Kills élevés, temps de survie faible |
| **Strategic**  | &lt;1.5   | Classement élevé, peu de morts    |
| **Builder**    | 1.5-3.0   | Schémas de construction créatifs    |
| **Balanced**   | 1.5-3.0   | Mix de combat et de construction    |

### Analyse des valeurs

- **Competitiveness** - Basée sur le ratio K/D et le taux de victoire
- **Teamwork** - Taux de victoire Duo/Escouade vs Solo
- **Strategic Thinking** - Régularité des placements dans le top 10
- **Persistence** - Nombre total de matchs joués et d'heures enregistrées
- **Creativity** - Activité de construction/édition détectée

### Centres d'intérêt

- Modes de jeu favoris (Solo, Duo, Escouade)
- Préférences d'armes (AR, fusil à pompe, sniper, etc.)
- Préférences de cartes
- Centres d'intérêt de playlists

## Options de configuration

| Option            | Type    | Défaut   | Description                       |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | required  | Clé d'API du service de tracker      |
| `accountName`     | string  | required  | Nom d'utilisateur du joueur ou Epic ID        |
| `platform`        | string  | 'epic'    | 'epic', 'psn', 'xbl' ou 'switch' |
| `trackerUrl`      | string  | undefined | URL personnalisée de l'API de tracker            |
| `limit`           | number  | 100       | Nombre maximal de matchs à récupérer              |
| `includeMatches`  | boolean | false     | Inclure l'historique de matchs             |
| `includeSolo`     | boolean | true      | Inclure les stats du mode solo           |
| `includeDuo`      | boolean | true      | Inclure les stats du mode duo            |
| `includeSquad`    | boolean | true      | Inclure les stats du mode escouade          |
| `includeCreative` | boolean | false     | Inclure les stats du mode créatif       |
| `startDate`       | Date    | undefined | Filtrer les matchs à partir de cette date     |
| `endDate`         | Date    | undefined | Filtrer les matchs jusqu'à cette date    |

## Exemples

### Analyser la performance d'un joueur

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### Comparer le jeu solo vs en équipe

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## Limites de débit

- **60 requêtes par minute** (variable selon l'API du tracker)
- Nouvelle tentative automatique avec backoff exponentiel en cas de limitation

## Notes

- Epic Games ne fournit pas d'API publique pour les statistiques des joueurs
- Cet adaptateur utilise des API de trackers tierces qui peuvent avoir leurs propres limites de débit
- La disponibilité de l'historique de matchs dépend du service de tracker
- Certaines plateformes (PSN, XBL) peuvent avoir un accès aux données limité

## Licence

BUSL 1.1
