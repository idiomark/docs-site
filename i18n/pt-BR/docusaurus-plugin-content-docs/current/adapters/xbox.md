---
title: Xbox
sidebar_label: Xbox
---

# Adaptador Xbox para o Idiomark

Busca biblioteca de jogos, conquistas, clips e dados de perfil da Xbox Live API para análise de personalidade.

## Recursos

- ✅ Perfil com gamerscore e tempo de casa
- ✅ Biblioteca de jogos com dados de conquistas
- ✅ Acompanhamento de progresso de conquistas
- ✅ Game clips (sinais de criação de conteúdo)
- ✅ Feed de atividades
- ✅ Lista de amigos e conexões sociais
- ✅ Rate limiting (200 requisições/minuto)
- ✅ Autenticação OAuth 2.0 via Microsoft Identity Platform

## Autenticação

Requer access token **Microsoft OAuth 2.0**:

1. Registre seu app no [Azure Portal](https://portal.azure.com/)
2. Configure o fluxo de redirecionamento OAuth 2.0
3. O usuário autoriza e você recebe um access token
4. Use o token com este adaptador

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## Sinais de Personalidade Extraídos

| Tipo de Sinal | Descrição |
|-------------|-------------|
| **Estilo de Jogo** | achievement-focused, social, competitive, casual, ou creator |
| **Preferências de Gênero** | Gêneros de jogos mais jogados |
| **Dedicação** | Baseada no gamerscore por dia |
| **Criatividade** | Frequência de criação de clips |
| **Jogo Social** | Foco em multiplayer, atividade em parties |
| **Valores** | dedication, creativity, social engagement, competitiveness |

## Endpoints da API Utilizados

| Endpoint | Propósito |
|----------|---------|
| Achievements API | Conquistas do usuário |
| Profile API | Perfil do usuário e gamerscore |
| Titles API | Biblioteca de jogos |
| Activity API | Feed de atividades |
| Clips API | Game clips |
| People/Social API | Lista de amigos |

## Rate Limits

- **200 requisições por minuto** (limite conservador)
- Throttling automático embutido

## Tipos de Dados

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## Fluxo de Autenticação

O adaptador Xbox requer um access token OAuth 2.0. Para uso em produção:

1. **Registre o App** no Azure Portal
2. **Redirecione o Usuário** para o login da Microsoft
3. **Receba o Callback** com o código de autorização
4. **Troque o Código** por um access token
5. **Obtenha o XUID** do serviço de perfil Xbox

## Licença

BUSL 1.1
