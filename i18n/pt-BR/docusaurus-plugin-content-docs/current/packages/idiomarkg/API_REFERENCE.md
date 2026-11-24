# Referência da API do IdiomarkG

Documentação completa da API para tipos e utilitários do IdiomarkG (Idiomark para Gaming).

## Índice

- [Tipos](#types)
- [Schemas](#schemas)
- [Funções de Validação](#validation-functions)
- [Funções Auxiliares](#helper-functions)
- [Normalizador](#normalizer)

---

## Tipos {#types}

### GamingPlatform

```typescript
type GamingPlatform =
  | 'steam'
  | 'xbox'
  | 'playstation'
  | 'epic'
  | 'nintendo'
  | 'discord'
  | 'roblox'
  | 'mobile'
  | 'riot'
  | 'battlenet'
```

### GameGenre

```typescript
type GameGenre =
  | 'fps'
  | 'moba'
  | 'rpg'
  | 'strategy'
  | 'sports'
  | 'racing'
  | 'puzzle'
  | 'sandbox'
  | 'mmo'
  | 'battle_royale'
```

### PlayStyleArchetype

```typescript
type PlayStyleArchetype =
  | 'builder'
  | 'fighter'
  | 'explorer'
  | 'social'
  | 'creator'
```

### GameMode

```typescript
type GameMode =
  | 'competitive'
  | 'cooperative'
  | 'solo'
  | 'casual'
```

### SkillLevel

```typescript
type SkillLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert'
  | 'professional'
```

### PlayStyle

Como um gamer aborda os jogos.

```typescript
interface PlayStyle {
  archetype: PlayStyleArchetype[]
  competition: number        // 0-1
  cooperation: number        // 0-1
  exploration: number        // 0-1
  preferred_modes: GameMode[]
  session: {
    avg_duration_minutes: number
    preferred_time: 'morning' | 'afternoon' | 'evening' | 'night' | 'variable'
    frequency: 'daily' | 'weekly' | 'casual'
  }
}
```

### PlatformPresence

Onde um gamer joga.

```typescript
interface PlatformPresence {
  linked: LinkedPlatform[]
  primary: string
  aggregate: {
    total_playtime_hours: number
    total_games_owned: number
    total_achievements: number
  }
}

interface LinkedPlatform {
  platform: GamingPlatform
  account_id: string
  display_name: string
  verified: boolean
  last_sync: string  // data e hora ISO 8601
}
```

### AchievementRecord

O que um gamer já conquistou.

```typescript
interface AchievementRecord {
  notable: NotableAchievement[]
  stats: AchievementStats[]
  trophy_summary?: TrophySummary
}

interface NotableAchievement {
  platform: string
  game: string
  achievement_id: string
  name: string
  description: string
  rarity: number        // 0-1 (0.01 = 1% dos jogadores)
  unlocked_at: string   // data e hora ISO 8601
}

interface AchievementStats {
  platform: string
  total: number
  unlocked: number
  completion_rate: number  // 0-1
}

interface TrophySummary {
  bronze: number
  silver: number
  gold: number
  platinum: number
}
```

### SocialGraph

Com quem um gamer joga.

```typescript
interface SocialGraph {
  friends: FriendsMetadata[]
  affiliations: Affiliation[]
  preferences: SocialPreferences
}

interface FriendsMetadata {
  platform: string
  friend_count: number
}

interface Affiliation {
  name: string
  platform: string
  game?: string
  role: 'member' | 'officer' | 'leader'
  joined_at: string  // data e hora ISO 8601
}

interface SocialPreferences {
  play_with_friends: number     // 0-1
  open_to_group_invites: boolean
  voice_chat: 'always' | 'sometimes' | 'never'
}
```

### SkillProfile

O quão bom um gamer é.

```typescript
interface SkillProfile {
  by_genre: GenreSkill[]
  rankings: GameRanking[]
  performance: PerformanceStats
}

interface GenreSkill {
  genre: GameGenre[]
  estimated_mmr?: number
  skill_level: SkillLevel
  hours_played: number
}

interface GameRanking {
  platform: string
  game: string
  rank?: string
  tier?: string
  percentile?: number  // 0-100
}

interface PerformanceStats {
  total_matches: number
  win_rate: number     // 0-1
  kda_ratio?: number
}
```

### IdiomarkGGaming

Dados de gaming combinados.

```typescript
interface IdiomarkGGaming {
  play_style: PlayStyle
  platforms: PlatformPresence
  achievements: AchievementRecord
  social: SocialGraph
  skill_profile: SkillProfile
}
```

### IdiomarkGExtension

Wrapper de extensão com versão.

```typescript
interface IdiomarkGExtension {
  version: '1.0.0'
  gaming: IdiomarkGGaming
}
```

### IdiomarkGFile

Estrutura completa de um arquivo IdiomarkG.

```typescript
interface IdiomarkGFile {
  idiomark: '1.0.0'
  personality: Record<string, unknown>
  extensions: {
    idiomarkg: IdiomarkGExtension
  }
}
```

---

## Schemas {#schemas}

Todos os tipos possuem schemas Zod correspondentes para validação:

| Tipo | Schema |
|------|--------|
| `GamingPlatform` | `GamingPlatformSchema` |
| `GameGenre` | `GameGenreSchema` |
| `PlayStyle` | `PlayStyleSchema` |
| `PlatformPresence` | `PlatformPresenceSchema` |
| `AchievementRecord` | `AchievementRecordSchema` |
| `SocialGraph` | `SocialGraphSchema` |
| `SkillProfile` | `SkillProfileSchema` |
| `IdiomarkGGaming` | `IdiomarkGGamingSchema` |
| `IdiomarkGExtension` | `IdiomarkGExtensionSchema` |
| `IdiomarkGFile` | `IdiomarkGFileSchema` |

### ValidationResult

```typescript
interface ValidationResult {
  valid: boolean
  errors?: Record<string, string>
}
```

---

## Funções de Validação {#validation-functions}

### validatePlayStyle

Valida um objeto PlayStyle.

```typescript
function validatePlayStyle(data: unknown): ValidationResult
```

**Exemplo:**
```typescript
const result = validatePlayStyle({
  archetype: ['fighter'],
  competition: 0.8,
  cooperation: 0.3,
  exploration: 0.2,
  preferred_modes: ['competitive'],
  session: {
    avg_duration_minutes: 120,
    preferred_time: 'evening',
    frequency: 'daily'
  }
})
// { valid: true }
```

### validatePlatformPresence

Valida um objeto PlatformPresence.

```typescript
function validatePlatformPresence(data: unknown): ValidationResult
```

### validateAchievementRecord

Valida um objeto AchievementRecord.

```typescript
function validateAchievementRecord(data: unknown): ValidationResult
```

### validateSocialGraph

Valida um objeto SocialGraph.

```typescript
function validateSocialGraph(data: unknown): ValidationResult
```

### validateSkillProfile

Valida um objeto SkillProfile.

```typescript
function validateSkillProfile(data: unknown): ValidationResult
```

### validateIdiomarkGFile

Valida um IdiomarkGFile completo.

```typescript
function validateIdiomarkGFile(data: unknown): ValidationResult
```

---

## Funções Auxiliares {#helper-functions}

### createEmptyPlayStyle

Cria um PlayStyle com valores padrão sensatos.

```typescript
function createEmptyPlayStyle(): PlayStyle
```

**Retorna:**
```typescript
{
  archetype: [],
  competition: 0.5,
  cooperation: 0.5,
  exploration: 0.5,
  preferred_modes: [],
  session: {
    avg_duration_minutes: 60,
    preferred_time: 'variable',
    frequency: 'casual'
  }
}
```

### createEmptyPlatformPresence

Cria um PlatformPresence vazio.

```typescript
function createEmptyPlatformPresence(): PlatformPresence
```

### createEmptyAchievementRecord

Cria um AchievementRecord vazio.

```typescript
function createEmptyAchievementRecord(): AchievementRecord
```

### createEmptySocialGraph

Cria um SocialGraph vazio.

```typescript
function createEmptySocialGraph(): SocialGraph
```

### createEmptySkillProfile

Cria um SkillProfile vazio.

```typescript
function createEmptySkillProfile(): SkillProfile
```

### mmrToSkillLevel

Converte MMR (Matchmaking Rating) em um nível de habilidade.

```typescript
function mmrToSkillLevel(mmr: number): SkillLevel
```

**Limites:**
| Faixa de MMR | Nível de Habilidade |
|-----------|-------------|
| 0-999 | `beginner` |
| 1000-1999 | `intermediate` |
| 2000-2999 | `advanced` |
| 3000-3999 | `expert` |
| 4000+ | `professional` |

**Exemplo:**
```typescript
mmrToSkillLevel(500)  // 'beginner'
mmrToSkillLevel(1500) // 'intermediate'
mmrToSkillLevel(2500) // 'advanced'
mmrToSkillLevel(3500) // 'expert'
mmrToSkillLevel(4500) // 'professional'
```

### calculateWinRate

Calcula a taxa de vitória a partir de vitórias e derrotas.

```typescript
function calculateWinRate(wins: number, losses: number): number
```

**Retorna:** Taxa de vitória como decimal entre 0 e 1

**Exemplo:**
```typescript
calculateWinRate(60, 40) // 0.6 (taxa de vitória de 60%)
calculateWinRate(50, 50) // 0.5 (taxa de vitória de 50%)
calculateWinRate(0, 0)   // 0 (nenhum jogo jogado)
```

---

## Normalizador {#normalizer}

### IdiomarkGNormalizer

Transforma dados brutos de plataformas no schema unificado do IdiomarkG.

```typescript
import { IdiomarkGNormalizer, idiomarkgNormalizer } from '@idiomark/core'

// Usa o singleton
const gaming = idiomarkgNormalizer.normalize(aggregatedData)

// Ou cria uma instância
const normalizer = new IdiomarkGNormalizer()
```

#### RawPlatformData

Estrutura de dados de entrada para uma única plataforma.

```typescript
interface RawPlatformData {
  platform: GamingPlatform
  account_id: string
  display_name: string
  verified: boolean

  // Opcional: biblioteca de jogos
  games?: {
    app_id: string
    name: string
    playtime_minutes: number
    genres?: string[]
  }[]

  // Opcional: conquistas
  achievements?: {
    app_id: string
    achievement_id: string
    name: string
    description?: string
    rarity?: number
    unlocked_at?: string
  }[]

  // Opcional: estatísticas
  stats?: {
    total_achievements: number
    total_games: number
    total_playtime_minutes: number
    trophy_counts?: {
      bronze: number
      silver: number
      gold: number
      platinum: number
    }
  }

  // Opcional: metadados de amigos
  friends?: {
    count: number
  }

  // Opcional: rankings competitivos
  rankings?: {
    game: string
    rank?: string
    tier?: string
    mmr?: number
    percentile?: number
  }[]

  // Opcional: estatísticas de desempenho
  performance?: {
    wins?: number
    losses?: number
    kills?: number
    deaths?: number
    assists?: number
  }
}
```

#### AggregatedPlatformData

Contêiner para múltiplas fontes de dados de plataformas.

```typescript
interface AggregatedPlatformData {
  platforms: RawPlatformData[]
}
```

#### Métodos

##### normalize()

Transforma os dados agregados em IdiomarkGGaming.

```typescript
normalize(aggregated: AggregatedPlatformData): IdiomarkGGaming
```

**Exemplo:**
```typescript
const gaming = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer',
      verified: true,
      games: [
        { app_id: '730', name: 'CS2', playtime_minutes: 5000, genres: ['fps'] }
      ]
    }
  ]
})

// gaming.play_style.archetype => ['fighter']
// gaming.play_style.competition => 0.9+
```

##### createIdiomarkGFile()

Cria um IdiomarkGFile completo a partir de dados agregados.

```typescript
createIdiomarkGFile(
  aggregated: AggregatedPlatformData,
  personality?: Record<string, unknown>
): IdiomarkGFile
```

**Exemplo:**
```typescript
const file = normalizer.createIdiomarkGFile(
  { platforms: [steamData, riotData] },
  { voice: { tone: 'casual' } }
)

// file.idiomark => '1.0.0'
// file.extensions.idiomarkg.version => '1.0.0'
// file.extensions.idiomarkg.gaming => { ... }
```

---

## Importação

```typescript
// Importa tudo
import * as IdiomarkG from '@idiomark/core'

// Importa tipos específicos
import type {
  PlayStyle,
  PlatformPresence,
  IdiomarkGFile
} from '@idiomark/core'

// Importa schemas
import {
  PlayStyleSchema,
  IdiomarkGFileSchema
} from '@idiomark/core'

// Importa funções de validação
import {
  validatePlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Importa helpers
import {
  createEmptyPlayStyle,
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Importa o normalizador
import {
  IdiomarkGNormalizer,
  idiomarkgNormalizer,
  type RawPlatformData,
  type AggregatedPlatformData
} from '@idiomark/core'
```
