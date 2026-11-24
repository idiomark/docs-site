# IdiomarkG - Idiomark para Gaming

Infraestructura de identidad gaming portable para Idiomark.

## Descripción general

IdiomarkG (PEP-4) extiende Idiomark con tipos específicos de gaming para crear identidades gaming portables y multiplataforma. Permite:

- **Identidad multiplataforma** - Perfil unificado a través de Steam, Xbox, PlayStation, Epic, etc.
- **Personalización de NPCs** - Juegos que se adaptan a la personalidad del jugador
- **Mejor matchmaking** - Emparejamiento basado en personalidad + habilidad
- **Descubrimiento social** - Gamers con afinidades encontrándose entre sí

## Documentación

| Documento | Descripción |
|----------|-------------|
| [Guía de inicio](./GETTING_STARTED.md) | Guía de inicio rápido y ejemplos |
| [Referencia de API](./API_REFERENCE.md) | Documentación completa de la API |
| [Guía de pruebas](./TESTING.md) | Cómo probar las integraciones de IdiomarkG |
| [Especificación PEP-4](/whitepaper/peps/pep-0004) | Especificación del protocolo |

## Ejemplo rápido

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

## Tipos principales

| Tipo | Descripción |
|------|-------------|
| `PlayStyle` | Cómo abordas los juegos (arquetipo, competición, cooperación) |
| `PlatformPresence` | Dónde juegas (Steam, Xbox, PS, Epic, etc.) |
| `AchievementRecord` | Qué has logrado (logros destacados, estadísticas) |
| `SocialGraph` | Con quién juegas (amigos, guilds, clanes) |
| `SkillProfile` | Qué tan bueno eres (rankings, MMR, rendimiento) |

## Arquitectura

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

## Plataformas soportadas

| Plataforma | Estado de la API | Prioridad |
|----------|------------|----------|
| Steam | Excelente | P0 |
| Xbox | Buena | P0 |
| PlayStation | No oficial | P0 |
| Epic Games | Buena | P0 |
| Riot Games | Oficial | P0 |
| Discord | Buena | P1 |
| Nintendo | Pobre | P1 |
| Roblox | Limitada | P2 |

## Relacionado

- Idiomark Core - Implementación del protocolo central
- [Sistema PEP](/whitepaper/peps) - Propuestas de extensión del protocolo
- [Blog de identidad gaming](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - Por qué importa la identidad gaming

## Licencia

BUSL 1.1
