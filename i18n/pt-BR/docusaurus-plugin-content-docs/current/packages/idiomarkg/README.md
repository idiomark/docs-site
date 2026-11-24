# IdiomarkG - Idiomark para Gaming

Infraestrutura portável de identidade gaming para o Idiomark.

## Visão geral

O IdiomarkG (PEP-4) estende o Idiomark com tipos específicos de gaming para criar identidades gaming portáveis e multiplataforma. Ele permite:

- **Identidade Multiplataforma** - Perfil unificado entre Steam, Xbox, PlayStation, Epic, etc.
- **Personalização de NPCs** - Jogos que se adaptam à personalidade do jogador
- **Melhor Matchmaking** - Pareamento baseado em personalidade + habilidade
- **Descoberta Social** - Gamers com afinidades se encontrando

## Documentação

| Documento | Descrição |
|----------|-------------|
| [Primeiros Passos](./GETTING_STARTED.md) | Guia de início rápido e exemplos |
| [Referência da API](./API_REFERENCE.md) | Documentação completa da API |
| [Guia de Testes](./TESTING.md) | Como testar integrações IdiomarkG |
| [Especificação PEP-4](/whitepaper/peps/pep-0004) | Especificação do protocolo |

## Exemplo rápido

```typescript
import { IdiomarkGNormalizer, validateIdiomarkGFile } from '@idiomark/core'

const normalizer = new IdiomarkGNormalizer()

// Normaliza dados brutos de gaming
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

// O resultado inclui estilo de jogo inferido
console.log(profile.play_style.archetype) // ['fighter']
console.log(profile.play_style.competition) // 0.85+
```

## Tipos principais

| Tipo | Descrição |
|------|-------------|
| `PlayStyle` | Como você aborda os jogos (arquétipo, competição, cooperação) |
| `PlatformPresence` | Onde você joga (Steam, Xbox, PS, Epic, etc.) |
| `AchievementRecord` | O que você já conquistou (conquistas notáveis, estatísticas) |
| `SocialGraph` | Com quem você joga (amigos, guildas, clãs) |
| `SkillProfile` | O quão bom você é (rankings, MMR, desempenho) |

## Arquitetura

```
Dados Brutos de Plataformas (Steam, Xbox, Riot, etc.)
         ↓
    IdiomarkG Normalizer
         ↓
   Perfil Gaming IdiomarkG
         ↓
    Aplicativos Consumidores
  (NPCs, Matchmaking, Social)
```

## Plataformas suportadas

| Plataforma | Status da API | Prioridade |
|----------|------------|----------|
| Steam | Excelente | P0 |
| Xbox | Boa | P0 |
| PlayStation | Não oficial | P0 |
| Epic Games | Boa | P0 |
| Riot Games | Oficial | P0 |
| Discord | Boa | P1 |
| Nintendo | Ruim | P1 |
| Roblox | Limitada | P2 |

## Relacionados

- Idiomark Core - Implementação do protocolo central
- [Sistema de PEPs](/whitepaper/peps) - Protocol Extension Proposals
- [Blog sobre Identidade Gaming](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - Por que a identidade gaming importa

## Licença

BUSL 1.1
