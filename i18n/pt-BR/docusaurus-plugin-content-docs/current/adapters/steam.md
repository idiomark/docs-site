---
title: Steam
sidebar_label: Steam
---

# Adaptador Steam para o Idiomark

Busca biblioteca de jogos, conquistas, avaliações e dados de perfil da Steam Web API para análise de personalidade.

## Recursos

- ✅ Biblioteca de jogos com estatísticas de tempo de jogo
- ✅ Dados de conquistas (padrões de completionist)
- ✅ Avaliações do usuário (conteúdo de texto rico para personalidade)
- ✅ Contribuições à Workshop (sinais de criatividade)
- ✅ Lista de amigos (conexões sociais)
- ✅ Informações de perfil
- ✅ Rate limiting (300 requisições/minuto)
- ✅ Resolução automática de Steam ID a partir de vanity URLs

## Autenticação

Requer uma **Steam Web API Key**:

1. Obtenha sua chave de API em [steamcommunity.com/dev](https://steamcommunity.com/dev)
2. Registre-se com sua conta Steam
3. Use a chave com este adaptador

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## Sinais de Personalidade Extraídos

| Tipo de Sinal | Descrição |
|-------------|-------------|
| **Estilo de Jogo** | completionist, explorer, competitive, social, ou casual |
| **Preferências de Gênero** | Gêneros de jogos mais jogados |
| **Dedicação** | low, medium, high, ou extreme (baseado no tempo de jogo) |
| **Taxa de Conquistas** | Percentual de conquistas desbloqueadas |
| **Jogo Social** | Análise de tempo de jogo cooperativo vs. competitivo |
| **Comunicação** | Análise do texto das avaliações (sentimento, vocabulário) |
| **Criatividade** | Contribuições à Workshop e mods |

## Endpoints da API Utilizados

| Endpoint | Propósito |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | Dados do perfil |
| `IPlayerService/GetOwnedGames` | Biblioteca de jogos |
| `ISteamUserStats/GetPlayerAchievements` | Conquistas |
| `ISteamUser/GetReviews` | Avaliações do usuário |
| `ISteamRemoteStorage/GetPublishedFileDetails` | Itens da Workshop |
| `ISteamUser/GetFriendList` | Lista de amigos |
| `ISteamUser/ResolveVanityURL` | Nome de usuário para Steam ID |

## Rate Limits

- **300 requisições por minuto** (limite conservador)
- ~100.000 chamadas por dia (limite real da Steam)
- Throttling automático embutido

## Tipos de Dados

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## Licença

BUSL 1.1
