# IdiomarkG - Idiomark pour le jeu vidéo

Infrastructure d'identité de jeu portable pour Idiomark.

## Aperçu

IdiomarkG (PEP-4) étend Idiomark avec des types dédiés au jeu vidéo pour créer des identités de jeu portables et multiplateformes. Il permet :

- **Identité multiplateforme** - Profil unifié sur Steam, Xbox, PlayStation, Epic, etc.
- **Personnalisation des PNJ** - Des jeux qui s'adaptent à la personnalité du joueur
- **Meilleur matchmaking** - Correspondance fondée sur la personnalité et la compétence
- **Découverte sociale** - Des joueurs d'esprit semblable qui se trouvent entre eux

## Documentation

| Document | Description |
|----------|-------------|
| [Guide de démarrage](./GETTING_STARTED.md) | Guide de démarrage rapide et exemples |
| [Référence API](./API_REFERENCE.md) | Documentation API complète |
| [Guide de test](./TESTING.md) | Comment tester les intégrations IdiomarkG |
| [Spécification PEP-4](/whitepaper/peps/pep-0004) | Spécification du protocole |

## Exemple rapide

```typescript
import { IdiomarkGNormalizer, validateIdiomarkGFile } from '@idiomark/core'

const normalizer = new IdiomarkGNormalizer()

// Normalize raw gaming data
const profile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] }
      ]
    }
  ]
})

// Result includes inferred play style
console.log(profile.play_style.archetype) // ['fighter']
console.log(profile.play_style.competition) // 0.85+
```

## Types principaux

| Type | Description |
|------|-------------|
| `PlayStyle` | Votre approche des jeux (archétype, compétition, coopération) |
| `PlatformPresence` | Où vous jouez (Steam, Xbox, PS, Epic, etc.) |
| `AchievementRecord` | Vos accomplissements (succès notables, statistiques) |
| `SocialGraph` | Avec qui vous jouez (amis, guildes, clans) |
| `SkillProfile` | Votre niveau (classements, MMR, performance) |

## Architecture

```
Raw Platform Data (Steam, Xbox, Riot, etc.)
         ↓
    IdiomarkG Normalizer
         ↓
   IdiomarkG Gaming Profile
         ↓
    Consumer Apps
  (NPCs, Matchmaking, Social)
```

## Plateformes prises en charge

| Plateforme | État de l'API | Priorité |
|----------|------------|----------|
| Steam | Excellente | P0 |
| Xbox | Bonne | P0 |
| PlayStation | Non officielle | P0 |
| Epic Games | Bonne | P0 |
| Riot Games | Officielle | P0 |
| Discord | Bonne | P1 |
| Nintendo | Médiocre | P1 |
| Roblox | Limitée | P2 |

## À voir aussi

- Idiomark Core - Implémentation du protocole de base
- [Système PEP](/whitepaper/peps) - Propositions d'extension du protocole
- [Article sur l'identité de jeu](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - Pourquoi l'identité de jeu compte

## Licence

BUSL 1.1
