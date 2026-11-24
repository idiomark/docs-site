# IdiomarkG-Einführungshandbuch

Schnellstart-Anleitung zur Verwendung von IdiomarkG (Idiomark for Gaming), um portable Gaming-Identitätsprofile zu erstellen.

## Was ist IdiomarkG?

IdiomarkG erweitert Idiomark speziell für Gaming. Es erfasst:

- **Play Style**: Wie du an Spiele herangehst (Archetyp, Wettbewerb, Kooperation, Erkundung)
- **Platform Presence**: Wo du spielst (Steam, Xbox, PlayStation, Epic usw.)
- **Achievement Record**: Was du erreicht hast (bemerkenswerte seltene Achievements, Statistiken)
- **Social Graph**: Mit wem du spielst (Freundes-Metadaten, Gilden, Clans)
- **Skill Profile**: Wie gut du bist (Ranglisten, MMR, Leistungsstatistiken)

## Warum IdiomarkG?

Gamer sehen sich mit Identitätsfragmentierung konfrontiert:

1. **Plattform-Lock-in**: Steam-Achievements werden auf Xbox nicht angezeigt
2. **Keine Persönlichkeits-Portabilität**: NPCs können sich nicht an deinen Spielstil anpassen
3. **Eingeschränktes Matchmaking**: Nur fähigkeitsbasiert, nicht persönlichkeitsbasiert
4. **Soziale Silos**: Freundeslisten auf jeder Plattform gefangen

IdiomarkG löst diese Probleme durch **portable Gaming-Identitätsinfrastruktur**, die Plattformen, Spiele und Dienste konsumieren können.

## Schnellstart

### Option 1: Programmatische Nutzung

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

### Option 2: Ein IdiomarkG-Profil manuell erstellen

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

### Option 3: Hilfsfunktionen verwenden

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

## Kernkonzepte

### Play-Style-Archetypen

| Archetyp | Beschreibung | Typische Spiele |
|-----------|-------------|---------------|
| **Builder** | Erschafft, konstruiert, entwirft | Minecraft, Cities: Skylines |
| **Fighter** | Wettbewerbsorientiert, kampffokussiert | CS2, Valorant, Street Fighter |
| **Explorer** | Entdeckt, untersucht | Zelda, Skyrim, No Man's Sky |
| **Social** | Multiplayer, community-getrieben | MMOs, Among Us |
| **Creator** | Erstellt Inhalte und Mods | Roblox, Dreams |

### Gaming-Plattformen

| Plattform | API-Status | Verfügbare Daten |
|----------|------------|----------------|
| **Steam** | Ausgezeichnet | Spiele, Achievements, Spielzeit |
| **Xbox** | Gut | Achievements, Freunde |
| **PlayStation** | Inoffiziell | Trophäen, Spiele |
| **Epic Games** | Gut | Fortnite-Statistiken, Konto |
| **Riot Games** | Offiziell | LoL/Valorant Ranked, MMR |
| **Discord** | Gut | Verbindungen, Aktivität |

### Spielgenres

- `fps` - Ego-Shooter
- `moba` - Multiplayer Online Battle Arenas
- `rpg` - Rollenspiele
- `strategy` - RTS, rundenbasierte Strategie
- `sports` - Sport-Simulationen
- `racing` - Rennspiele
- `puzzle` - Puzzlespiele
- `sandbox` - Kreativ/Open-World
- `mmo` - Massively Multiplayer
- `battle_royale` - Battle-Royale-Spiele

## Anwendungsfälle

### 1. NPC-Personalisierung

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. Matchmaking-Verbesserung

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. Soziale Entdeckung

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## Validierung

Alle IdiomarkG-Typen enthalten Zod-Schemata zur Laufzeitvalidierung:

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

## Nächste Schritte

- [API-Referenz](./API_REFERENCE.md) - Vollständige API-Dokumentation
- [Testhandbuch](./TESTING.md) - Wie man IdiomarkG-Integrationen testet
- [PEP-4-Spezifikation](/whitepaper/peps/pep-0004) - Protokollspezifikation
