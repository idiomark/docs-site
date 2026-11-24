---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Adaptador Twitch para extração do Idiomark.

## Recursos

- **Streams**: Transmissões de vídeo ao vivo
- **VODs**: Conteúdo de vídeo sob demanda
- **Clips**: Momentos destacados das streams
- **Chat**: Chat em tempo real durante as streams
- **Canais**: Canais da comunidade

## Autenticação

Usa OAuth 2.0 com access token de usuário.

## Rate Limits

- **Requisições**: 800 por minuto
- **Documentação**: https://dev.twitch.tv/docs/api

## Uso

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `stream` | Transmissões de vídeo ao vivo |
| `vod` | Vídeo sob demanda |
| `clip` | Momentos destacados |
| `chat` | Mensagens em tempo real |
| `channel` | Posts de canais |

## Licença

BUSL 1.1
