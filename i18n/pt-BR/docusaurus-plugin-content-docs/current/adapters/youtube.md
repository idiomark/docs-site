---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

Adaptador YouTube para o Idiomark (Personality Compression Protocol). Extrai dados de personalidade do usuário do YouTube, incluindo vídeos, comentários, descrições e informações do canal.

## Recursos

- **Informações do Canal**: Contagem de inscritos, contagem de visualizações, descrição do canal
- **Vídeos**: Títulos, descrições, visualizações, curtidas, comentários
- **Comentários**: Discussões encadeadas com métricas de engajamento
- **Playlists**: Playlists do usuário e atividade

## Autenticação

Usa autenticação por API Key.

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## Rate Limits

O YouTube impõe limites de cota:
- **10.000 unidades de cota por dia**
- A maioria das chamadas de API custa ~100 unidades cada

O adaptador acompanha o uso de cota e avisa quando os limites estão próximos.

## Uso

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `channel` | Metadados e estatísticas do canal do YouTube |
| `video` | Vídeos com títulos, descrições e métricas |
| `comment` | Comentários com curtidas e respostas |

## Documentação da API

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Calculadora de Cota do YouTube](https://developers.google.com/youtube/v3/determine_quota_cost)

## Licença

BUSL 1.1
