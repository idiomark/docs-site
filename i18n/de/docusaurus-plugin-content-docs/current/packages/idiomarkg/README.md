# IdiomarkG - Idiomark for Gaming

Portable Gaming-Identitätsinfrastruktur für Idiomark.

## Überblick

IdiomarkG (PEP-4) erweitert Idiomark um gamingspezifische Typen zur Erstellung portabler, plattformübergreifender Gaming-Identitäten. Es ermöglicht:

- **Plattformübergreifende Identität** - Einheitliches Profil über Steam, Xbox, PlayStation, Epic usw.
- **NPC-Personalisierung** - Spiele, die sich an die Persönlichkeit des Spielers anpassen
- **Besseres Matchmaking** - Matching auf Basis von Persönlichkeit + Können
- **Soziale Entdeckung** - Gleichgesinnte Gamer finden einander

## Dokumentation

| Dokument | Beschreibung |
|----------|-------------|
| [Einführung](./GETTING_STARTED.md) | Schnellstart-Anleitung und Beispiele |
| [API-Referenz](./API_REFERENCE.md) | Vollständige API-Dokumentation |
| [Testhandbuch](./TESTING.md) | Wie man IdiomarkG-Integrationen testet |
| [PEP-4-Spezifikation](/whitepaper/peps/pep-0004) | Protokollspezifikation |

## Kurzes Beispiel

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

## Kerntypen

| Typ | Beschreibung |
|------|-------------|
| `PlayStyle` | Wie du an Spiele herangehst (Archetyp, Wettbewerb, Kooperation) |
| `PlatformPresence` | Wo du spielst (Steam, Xbox, PS, Epic usw.) |
| `AchievementRecord` | Was du erreicht hast (bemerkenswerte Achievements, Statistiken) |
| `SocialGraph` | Mit wem du spielst (Freunde, Gilden, Clans) |
| `SkillProfile` | Wie gut du bist (Ranglisten, MMR, Leistung) |

## Architektur

```
Rohdaten der Plattform (Steam, Xbox, Riot usw.)
         ↓
    IdiomarkG Normalisierer
         ↓
   IdiomarkG Gaming-Profil
         ↓
    Consumer-Apps
  (NPCs, Matchmaking, Social)
```

## Unterstützte Plattformen

| Plattform | API-Status | Priorität |
|----------|------------|----------|
| Steam | Ausgezeichnet | P0 |
| Xbox | Gut | P0 |
| PlayStation | Inoffiziell | P0 |
| Epic Games | Gut | P0 |
| Riot Games | Offiziell | P0 |
| Discord | Gut | P1 |
| Nintendo | Schwach | P1 |
| Roblox | Begrenzt | P2 |

## Verwandt

- Idiomark Core - Kernprotokoll-Implementierung
- [PEP-System](/whitepaper/peps) - Protocol Extension Proposals
- [Gaming-Identity-Blog](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - Warum Gaming-Identität wichtig ist

## Lizenz

BUSL 1.1
