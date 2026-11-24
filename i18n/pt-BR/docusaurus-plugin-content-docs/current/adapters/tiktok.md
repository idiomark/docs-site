---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

Adaptador TikTok para extração pelo Idiomark (Personality from Content Protocol) usando web scraping.

## Visão Geral

O TikTok não fornece uma API pública para aplicações de terceiros. Este adaptador usa técnicas de web scraping para extrair dados da interface web do TikTok, com headers adequados, rate limiting e tratamento de erros para garantir operação confiável.

**Observação:** Devido ao rate limiting agressivo do TikTok e às medidas anti-scraping, este adaptador deve ser usado com moderação e pode exigir atualizações conforme o TikTok muda sua interface web.

## Recursos

- **Perfis de Usuário**: Busca informações do usuário, incluindo bio, contagem de seguidores, status de verificação
- **Vídeos**: Extrai conteúdo de vídeo, legendas, estatísticas (visualizações, curtidas, compartilhamentos, comentários)
- **Comentários**: Recupera comentários de vídeos para extração de sinais de personalidade
- **Música**: Rastreia escolhas musicais e uso de sons em vídeos
- **Hashtags**: Analisa padrões de hashtags e conteúdo em alta
- **Efeitos**: Extrai padrões de uso de filtros e efeitos
- **Sinais de Personalidade**: Análise abrangente incluindo:
  - Voz (uso de emojis, estilo de legendas, gírias)
  - Comunicação (frequência de posts, nível de interação)
  - Interesses (gêneros musicais, hashtags, tópicos)
  - Valores (criatividade, autenticidade, engajamento com a comunidade)
  - Humor (padrões de emojis, participação em tendências/desafios)
  - Comportamento (horários de postagem, frequência de duetos/stitches)

## Instalação

```bash
npm install @idiomark/adapter-tiktok
```

## Autenticação

A autenticação do TikTok requer um cookie de sessão obtido do seu navegador:

### Obtendo Seu Cookie de Sessão

1. Faça login no TikTok no seu navegador
2. Abra as Developer Tools (F12)
3. Vá para a aba Network
4. Atualize a página
5. Encontre qualquer requisição para tiktok.com
6. Copie o valor do header `Cookie`

### Usando o Adaptador

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Method 1: Using the class
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Method 2: Using the factory function
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## Referência da API

### TikTokAdapter

#### Construtor

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**Parâmetros:**
- `sessionCookie`: Obrigatório. Cookie de sessão da autenticação no navegador
- `username`: Nome de usuário alvo (sem @)
- `apiKey`: Opcional. Chave de API para alguns endpoints
- `csrfToken`: Opcional. Token CSRF para requisições POST

#### Métodos

##### `authenticate(): Promise<boolean>`

Valida a autenticação e busca o perfil do usuário.

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

Busca todo o conteúdo disponível do usuário alvo.

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

Busca vídeos do perfil do usuário.

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

Busca comentários dos vídeos do usuário.

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Retorna dados estruturados otimizados para análise de personalidade do Idiomark.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

Retorna o status atual do rate limiting.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## Sinais de Personalidade

O adaptador extrai os seguintes sinais de personalidade:

### Voz
- **Uso de Emojis**: Frequência e tipos de emojis usados
- **Frases Comuns**: Frases repetidas em legendas
- **Detecção de Gírias**: Padrões de gírias específicas do TikTok
- **Estilo de Legendas**: Categorização (humorística, inspiradora, informativa, etc.)

### Comunicação
- **Frequência de Postagem**: Média de posts por dia
- **Estilo de Comentários**: Padrões de engajamento em comentários
- **Nível de Interação**: Engajamento geral com a audiência

### Interesses
- **Gêneros Musicais**: Faixas de áudio e artistas usados
- **Padrões de Hashtags**: Hashtags mais frequentemente usadas
- **Uso de Efeitos**: Preferências de filtros e efeitos
- **Tópicos de Conteúdo**: Temas dominantes no conteúdo

### Valores
- **Pontuação de Criatividade**: Baseada no uso de efeitos e originalidade
- **Pontuação de Autenticidade**: Baseada em padrões de gírias e linguagem natural
- **Engajamento com a Comunidade**: Métricas de interação em comentários
- **Nível de Colaboração**: Participação em duetos e stitches

### Humor
- **Padrões de Emojis**: Uso de emojis relacionados a humor
- **Participação em Tendências**: Seguir tendências virais
- **Participação em Desafios**: Participação em desafios de hashtags
- **Padrões de Piadas**: Detecção de padrões de conteúdo humorístico

### Comportamento
- **Horário de Postagem**: Horários e dias de pico de postagem
- **Frequência de Duets**: Colaboração via duetos
- **Frequência de Stitches**: Conteúdo de resposta e reação
- **Tempo de Resposta**: Tempo para responder comentários
- **Uso de Efeitos**: Estatísticas de uso de filtros e efeitos
- **Pontuação de Consistência**: Regularidade do horário de postagem

## Rate Limiting

O TikTok é agressivo com rate limiting. O adaptador inclui rate limiting embutido:

- **Máximo de Requisições**: 30 por minuto (configuração conservadora)
- **Espera Automática**: Aguarda automaticamente quando o rate limit é atingido
- **Backoff Exponencial**: Para erros de rate limit

### Boas Práticas

1. **Agrupe Requisições**: Busque o máximo de dados possível em cada sessão
2. **Armazene Resultados em Cache**: Guarde os dados buscados localmente para evitar requisições repetidas
3. **Monitore Limites**: Use `getRateLimitStats()` para acompanhar o uso
4. **Trate Erros**: Sempre capture e trate `TikTokRateLimitError`

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## Tratamento de Erros

O adaptador fornece tipos de erro específicos:

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Tipos de Dados

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## Exemplos de Uso

### Análise Básica de Perfil

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### Análise de Tendências

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### Análise de Preferências Musicais

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## Limitações

1. **Sem API Oficial**: Depende de web scraping, que pode deixar de funcionar se o TikTok mudar sua interface
2. **Rate Limiting**: Rate limits agressivos exigem uso conservador
3. **Autenticação**: Cookies de sessão expiram e precisam ser renovados
4. **Contas Privadas**: Não é possível acessar conteúdo de contas privadas que você não segue
5. **Dados Históricos**: Acesso limitado a conteúdo mais antigo

## Contribuindo

Ao contribuir para este adaptador:

1. **Teste com moderação**: Use rate limits realistas
2. **Documente mudanças**: Atualize o README para quaisquer novos recursos
3. **Trate erros**: Sempre implemente tratamento de erros adequado
4. **Respeite a privacidade**: Não exponha credenciais de usuários

## Aviso Legal

Este adaptador é apenas para fins educacionais e de pesquisa. Os usuários são responsáveis por:
- Cumprir os Termos de Serviço do TikTok
- Respeitar a privacidade dos usuários e direitos autorais
- Usar os dados de forma ética e legal
- Obter as permissões necessárias para coleta de dados

## Licença

BUSL 1.1

## Suporte

Para issues e perguntas:
- GitHub Issues: [idiomark](https://github.com/idiomark/idiomarkengine)
- Documentação: Veja `/packages/adapters/tiktok/docs`

## Changelog

### v1.0.0
- Initial release
- Web scraping implementation
- Profile, video, and comment fetching
- Personality signal extraction
- Rate limiting and error handling
