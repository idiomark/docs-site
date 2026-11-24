# Guide de démarrage d'IdiomarkG

Guide de démarrage rapide pour utiliser IdiomarkG (Idiomark for Gaming) afin de créer des profils d'identité de jeu portables.

## Qu'est-ce qu'IdiomarkG ?

IdiomarkG étend Idiomark spécifiquement pour le jeu vidéo. Il capture :

- **Style de jeu** : votre approche des jeux (archétype, compétition, coopération, exploration)
- **Présence sur les plateformes** : où vous jouez (Steam, Xbox, PlayStation, Epic, etc.)
- **Palmarès** : vos accomplissements (succès rares notables, statistiques)
- **Graphe social** : avec qui vous jouez (métadonnées d'amis, guildes, clans)
- **Profil de compétence** : votre niveau (classements, MMR, statistiques de performance)

## Pourquoi IdiomarkG ?

Les joueurs sont confrontés à la fragmentation de leur identité :

1. **Enfermement propriétaire** : les succès Steam n'apparaissent pas sur Xbox
2. **Pas de portabilité de la personnalité** : les PNJ ne peuvent pas s'adapter à votre style de jeu
3. **Matchmaking limité** : fondé sur la compétence uniquement, pas sur la personnalité
4. **Silos sociaux** : listes d'amis piégées sur chaque plateforme

IdiomarkG résout ces problèmes en fournissant une **infrastructure d'identité de jeu portable** que plateformes, jeux et services peuvent consommer.

## Démarrage rapide

### Option 1 : Utilisation programmatique

```typescript
import {
  IdiomarkGNormalizer,
  createEmptyPlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Create normalizer instance
const normalizer = new IdiomarkGNormalizer()

// Normalize raw platform data
const gamingProfile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] },
        { app_id: '1172470', name: 'Apex Legends', playtime_minutes: 3000, genres: ['battle_royale'] }
      ],
      stats: {
        total_achievements: 150,
        total_games: 25,
        total_playtime_minutes: 15000
      }
    }
  ]
})

console.log(gamingProfile.play_style.archetype) // ['fighter']
console.log(gamingProfile.play_style.competition) // 0.85+ (high competition)
```

### Option 2 : Créer un profil IdiomarkG manuellement

```typescript
import {
  createEmptyPlayStyle,
  createEmptyPlatformPresence,
  createEmptyAchievementRecord,
  createEmptySocialGraph,
  createEmptySkillProfile,
  validateIdiomarkGFile
} from '@idiomark/core'

// Build profile piece by piece
const playStyle = {
  ...createEmptyPlayStyle(),
  archetype: ['explorer', 'social'],
  competition: 0.3,
  cooperation: 0.8,
  exploration: 0.9
}

const profile = {
  idiomark: '1.0.0',
  personality: {},
  extensions: {
    idiomarkg: {
      version: '1.0.0',
      gaming: {
        play_style: playStyle,
        platforms: createEmptyPlatformPresence(),
        achievements: createEmptyAchievementRecord(),
        social: createEmptySocialGraph(),
        skill_profile: createEmptySkillProfile()
      }
    }
  }
}

// Validate
const result = validateIdiomarkGFile(profile)
if (result.valid) {
  console.log('Valid IdiomarkG profile!')
}
```

### Option 3 : Utiliser les fonctions utilitaires

```typescript
import {
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Convert MMR to skill level
const skill = mmrToSkillLevel(2500) // 'advanced'

// Calculate win rate
const winRate = calculateWinRate(60, 40) // 0.6 (60%)
```

## Concepts clés

### Archétypes de style de jeu

| Archétype | Description | Jeux typiques |
|-----------|-------------|---------------|
| **Builder** | Crée, construit, conçoit | Minecraft, Cities: Skylines |
| **Fighter** | Compétitif, orienté combat | CS2, Valorant, Street Fighter |
| **Explorer** | Découvre, investigate | Zelda, Skyrim, No Man's Sky |
| **Social** | Multijoueur, porté par la communauté | MMOs, Among Us |
| **Creator** | Produit du contenu, des mods | Roblox, Dreams |

### Plateformes de jeu

| Plateforme | État de l'API | Données disponibles |
|----------|------------|----------------|
| **Steam** | Excellente | Jeux, succès, temps de jeu |
| **Xbox** | Bonne | Succès, amis |
| **PlayStation** | Non officielle | Trophées, jeux |
| **Epic Games** | Bonne | Stats Fortnite, compte |
| **Riot Games** | Officielle | Classé LoL/Valorant, MMR |
| **Discord** | Bonne | Connexions, activité |

### Genres de jeux

- `fps` - Jeux de tir à la première personne
- `moba` - Arènes de bataille en ligne multijoueur
- `rpg` - Jeux de rôle
- `strategy` - RTS, stratégie au tour par tour
- `sports` - Simulations de sport
- `racing` - Jeux de course
- `puzzle` - Jeux de réflexion
- `sandbox` - Créatif / monde ouvert
- `mmo` - Multijoueur massif
- `battle_royale` - Jeux de type battle royale

## Cas d'usage

### 1. Personnalisation des PNJ

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. Amélioration du matchmaking

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. Découverte sociale

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## Validation

Tous les types IdiomarkG incluent des schémas Zod pour la validation à l'exécution :

```typescript
import { validatePlayStyle, validateSkillProfile } from '@idiomark/core'

const result = validatePlayStyle({
  archetype: ['invalid'], // Will fail
  competition: 0.5,
  cooperation: 0.5,
  exploration: 0.5,
  preferred_modes: [],
  session: {
    avg_duration_minutes: 60,
    preferred_time: 'evening',
    frequency: 'daily'
  }
})

if (!result.valid) {
  console.log('Errors:', result.errors)
  // { "archetype.0": "Invalid enum value..." }
}
```

## Prochaines étapes

- [Référence API](./API_REFERENCE.md) - Documentation API complète
- [Guide de test](./TESTING.md) - Comment tester les intégrations IdiomarkG
- [Spécification PEP-4](/whitepaper/peps/pep-0004) - Spécification du protocole
