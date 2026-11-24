---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Adaptador Pinterest para extração pelo Idiomark (Personality & Communication Protocol).

## Recursos

- **Pins**: Bookmarks visuais com descrições, links e metadados
- **Boards**: Coleções organizadas que mostram interesses e padrões organizacionais
- **Seções de Boards**: Subcoleções dentro dos boards
- **Comentários**: Discussões em pins
- **Perfil do Usuário**: Informações e estatísticas da conta
- **Sinais de Personalidade**: Análise de preferências estéticas, interesses e padrões de comunicação

## Autenticação

Usa OAuth 2.0 com access token da Pinterest API v5.

### Obtendo um Access Token

1. Crie uma conta de desenvolvedor do Pinterest em https://developers.pinterest.com/
2. Crie um novo app no portal Pinterest Developers
3. Use o fluxo OAuth 2.0 para obter um access token
4. Passe o access token para o adaptador

## Rate Limits

A Pinterest v5 API permite:
- **1000 requisições por hora** para requisições autenticadas
- O rate limiter trata automaticamente a espera quando os limites estão próximos
- Use `getRateLimitStats()` para verificar o status atual do rate limit

Documentação: https://developers.pinterest.com/docs/api/v5/

## Uso

### Uso Básico

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### Usando a Função de Fábrica

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### Busca Rápida de Dados

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## Métodos

### `authenticate(): Promise<boolean>`

Autentica com a Pinterest API e busca o perfil do usuário.

### `fetchData(options): Promise<RawContent[]>`

Busca todos os dados relevantes para análise de personalidade.

**Opções:**
- `limit`: Número máximo de itens a buscar (padrão: 100)
- `startDate`: Filtra conteúdo criado após esta data
- `endDate`: Filtra conteúdo criado antes desta data
- `includeComments`: Inclui comentários em pins (padrão: false)
- `includeLikes`: Inclui pins curtidos (padrão: false)
- `includeBoards`: Inclui boards do usuário (padrão: true)
- `maxPins`: Número máximo de pins a buscar
- `maxBoards`: Número máximo de boards a buscar
- `maxComments`: Número máximo de comentários a buscar
- `maxLikes`: Número máximo de curtidas a buscar

### `fetchPins(options): Promise<PinterestPin[]>`

Busca pins do perfil do usuário com suporte a paginação.

### `fetchBoards(options): Promise<PinterestBoard[]>`

Busca boards do perfil do usuário com suporte a paginação.

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

Busca seções dentro de um board específico.

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

Busca pins de um board específico.

### `fetchComments(options): Promise<PinterestComment[]>`

Busca comentários nos pins do usuário.

### `fetchLikes(options): Promise<PinterestLike[]>`

Busca pins curtidos/salvos pelo usuário.

### `fetchUser(): Promise<PinterestUser>`

Busca informações do perfil do usuário.

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

Busca os dados e retorna uma saída estruturada com sinais de personalidade.

### `getRateLimitStats()`

Retorna as estatísticas atuais de rate limit:
- `requestsMade`: Número de requisições feitas na janela atual
- `maxRequests`: Máximo de requisições permitidas por janela
- `remaining`: Requisições restantes na janela atual
- `resetsAt`: Quando a janela de rate limit é reiniciada

### `normalize(raw): NormalizedContent`

Normaliza o conteúdo bruto do Pinterest para o formato padrão do Idiomark.

## Tipos de Dados

### Pin

Representa um bookmark visual com:
- `id`: Identificador único
- `title`: Título do pin
- `description`: Descrição do pin
- `link`: URL de origem
- `media`: Informações de mídia (imagens, vídeo)
- `created_at`: Timestamp de criação
- `metrics`: Métricas de engajamento (salvamentos, comentários)

### Board

Representa uma coleção curada com:
- `id`: Identificador único
- `name`: Nome do board
- `description`: Descrição do board
- `category`: Categoria do board
- `pin_count`: Número de pins no board
- `follower_count`: Número de seguidores
- `privacy`: Configuração de privacidade (PUBLIC, SECRET, etc.)

### Comment

Representa uma discussão em um pin com:
- `id`: Identificador único
- `text`: Texto do comentário
- `created_at`: Timestamp de criação
- `likes`: Número de curtidas
- `reply_count`: Número de respostas

### Sinais de Personalidade

O adaptador extrai sinais de personalidade incluindo:

- **Voz**: Frases comuns, tamanho das descrições, categorias
- **Interesses**: Nomes de boards, domínios dos pins, categorias
- **Estética**: Contagens de pins/boards, uso de mídia rica, cores favoritas
- **Comunicação**: Padrões de comentários, análise de sentimento

## Tratamento de Erros

O adaptador fornece tipos de erro específicos:

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## Licença

BUSL 1.1
