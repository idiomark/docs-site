# Guía de inicio de IdiomarkG

Guía de inicio rápido para usar IdiomarkG (Idiomark para Gaming) con el fin de crear perfiles de identidad gaming portables.

## ¿Qué es IdiomarkG?

IdiomarkG extiende Idiomark específicamente para el gaming. Captura:

- **Estilo de juego**: Cómo abordas los juegos (arquetipo, competición, cooperación, exploración)
- **Presencia en plataformas**: Dónde juegas (Steam, Xbox, PlayStation, Epic, etc.)
- **Registro de logros**: Qué has logrado (logros raros destacados, estadísticas)
- **Grafo social**: Con quién juegas (metadatos de amigos, guilds, clanes)
- **Perfil de habilidad**: Qué tan bueno eres (rankings, MMR, estadísticas de rendimiento)

## ¿Por qué IdiomarkG?

Los gamers enfrentan fragmentación de identidad:

1. **Encierro por plataforma**: Los logros de Steam no aparecen en Xbox
2. **Sin portabilidad de personalidad**: Los NPCs no pueden adaptarse a tu estilo de juego
3. **Matchmaking limitado**: Solo por habilidad, no por personalidad
4. **Silos sociales**: Las listas de amigos atrapadas en cada plataforma

IdiomarkG resuelve esto proporcionando **infraestructura de identidad gaming portable** que plataformas, juegos y servicios pueden consumir.

## Inicio rápido

### Opción 1: Uso programático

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

### Opción 2: Crear un perfil IdiomarkG manualmente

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

### Opción 3: Usar funciones auxiliares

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

## Conceptos clave

### Arquetipos de estilo de juego

| Arquetipo | Descripción | Juegos típicos |
|-----------|-------------|---------------|
| **Builder** | Crea, construye, diseña | Minecraft, Cities: Skylines |
| **Fighter** | Competitivo, enfocado en el combate | CS2, Valorant, Street Fighter |
| **Explorer** | Descubre, investiga | Zelda, Skyrim, No Man's Sky |
| **Social** | Multijugador, impulsado por la comunidad | MMOs, Among Us |
| **Creator** | Genera contenido, mods | Roblox, Dreams |

### Plataformas de gaming

| Plataforma | Estado de la API | Datos disponibles |
|----------|------------|----------------|
| **Steam** | Excelente | Juegos, logros, tiempo de juego |
| **Xbox** | Buena | Logros, amigos |
| **PlayStation** | No oficial | Trofeos, juegos |
| **Epic Games** | Buena | Estadísticas de Fortnite, cuenta |
| **Riot Games** | Oficial | Ranked de LoL/Valorant, MMR |
| **Discord** | Buena | Conexiones, actividad |

### Géneros de juegos

- `fps` - Disparos en primera persona
- `moba` - Arenas de batalla en línea multijugador
- `rpg` - Juegos de rol
- `strategy` - Estrategia por turnos y RTS
- `sports` - Simuladores de deportes
- `racing` - Juegos de carreras
- `puzzle` - Juegos de rompecabezas
- `sandbox` - Creativo / mundo abierto
- `mmo` - Multijugador masivo
- `battle_royale` - Juegos battle royale

## Casos de uso

### 1. Personalización de NPCs

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. Mejora del matchmaking

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. Descubrimiento social

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## Validación

Todos los tipos de IdiomarkG incluyen esquemas Zod para validación en tiempo de ejecución:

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

## Próximos pasos

- [Referencia de API](./API_REFERENCE.md) - Documentación completa de la API
- [Guía de pruebas](./TESTING.md) - Cómo probar las integraciones de IdiomarkG
- [Especificación PEP-4](/whitepaper/peps/pep-0004) - Especificación del protocolo
