# Guia de Primeiros Passos do IdiomarkG

Guia de início rápido para usar o IdiomarkG (Idiomark para Gaming) para criar perfis portáveis de identidade gaming.

## O que é o IdiomarkG?

O IdiomarkG estende o Idiomark especificamente para gaming. Ele captura:

- **Estilo de Jogo**: Como você aborda os jogos (arquétipo, competição, cooperação, exploração)
- **Presença em Plataformas**: Onde você joga (Steam, Xbox, PlayStation, Epic, etc.)
- **Registro de Conquistas**: O que você já conquistou (conquistas raras notáveis, estatísticas)
- **Grafo Social**: Com quem você joga (metadados de amigos, guildas, clãs)
- **Perfil de Habilidade**: O quão bom você é (rankings, MMR, estatísticas de desempenho)

## Por que o IdiomarkG?

Gamers enfrentam fragmentação de identidade:

1. **Lock-in de Plataforma**: Conquistas da Steam não aparecem no Xbox
2. **Sem Portabilidade de Personalidade**: NPCs não conseguem se adaptar ao seu estilo de jogo
3. **Matchmaking Limitado**: Apenas baseado em habilidade, não em personalidade
4. **Silos Sociais**: Listas de amigos presas em cada plataforma

O IdiomarkG resolve isso fornecendo **infraestrutura portável de identidade gaming** que plataformas, jogos e serviços podem consumir.

## Início rápido

### Opção 1: Uso programático

```typescript
import {
  IdiomarkGNormalizer,
  createEmptyPlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Cria uma instância do normalizador
const normalizer = new IdiomarkGNormalizer()

// Normaliza dados brutos de plataformas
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
console.log(gamingProfile.play_style.competition) // 0.85+ (competição alta)
```

### Opção 2: Criar um perfil IdiomarkG manualmente

```typescript
import {
  createEmptyPlayStyle,
  createEmptyPlatformPresence,
  createEmptyAchievementRecord,
  createEmptySocialGraph,
  createEmptySkillProfile,
  validateIdiomarkGFile
} from '@idiomark/core'

// Constrói o perfil peça por peça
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

// Valida
const result = validateIdiomarkGFile(profile)
if (result.valid) {
  console.log('Valid IdiomarkG profile!')
}
```

### Opção 3: Usar funções auxiliares

```typescript
import {
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Converte MMR em nível de habilidade
const skill = mmrToSkillLevel(2500) // 'advanced'

// Calcula a taxa de vitória
const winRate = calculateWinRate(60, 40) // 0.6 (60%)
```

## Conceitos principais

### Arquétipos de estilo de jogo

| Arquétipo | Descrição | Jogos típicos |
|-----------|-------------|---------------|
| **Builder** | Cria, constrói, projeta | Minecraft, Cities: Skylines |
| **Fighter** | Competitivo, focado em combate | CS2, Valorant, Street Fighter |
| **Explorer** | Descobre, investiga | Zelda, Skyrim, No Man's Sky |
| **Social** | Multijogador, orientado a comunidade | MMOs, Among Us |
| **Creator** | Faz conteúdo, mods | Roblox, Dreams |

### Plataformas de gaming

| Plataforma | Status da API | Dados disponíveis |
|----------|------------|----------------|
| **Steam** | Excelente | Jogos, conquistas, tempo de jogo |
| **Xbox** | Boa | Conquistas, amigos |
| **PlayStation** | Não oficial | Troféus, jogos |
| **Epic Games** | Boa | Estatísticas de Fortnite, conta |
| **Riot Games** | Oficial | Ranqueado de LoL/Valorant, MMR |
| **Discord** | Boa | Conexões, atividade |

### Gêneros de jogo

- `fps` - Jogos de tiro em primeira pessoa
- `moba` - Arenas de batalha online multijogador
- `rpg` - Jogos de interpretação de papéis
- `strategy` - RTS, estratégia por turnos
- `sports` - Simulações esportivas
- `racing` - Jogos de corrida
- `puzzle` - Jogos de quebra-cabeça
- `sandbox` - Criativo/mundo aberto
- `mmo` - Multijogador massivo
- `battle_royale` - Jogos battle royale

## Casos de uso

### 1. Personalização de NPCs

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. Aprimoramento de matchmaking

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. Descoberta social

```typescript
// Encontra gamers parecidos
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## Validação

Todos os tipos do IdiomarkG incluem schemas Zod para validação em tempo de execução:

```typescript
import { validatePlayStyle, validateSkillProfile } from '@idiomark/core'

const result = validatePlayStyle({
  archetype: ['invalid'], // Vai falhar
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

## Próximos passos

- [Referência da API](./API_REFERENCE.md) - Documentação completa da API
- [Guia de Testes](./TESTING.md) - Como testar integrações IdiomarkG
- [Especificação PEP-4](/whitepaper/peps/pep-0004) - Especificação do protocolo
