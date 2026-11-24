---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

Adaptador LinkedIn para extração do Idiomark.

## Recursos

- **Perfil do Usuário**: Headline profissional, resumo, especialidades, cargos, experiência
- **Posts**: Conteúdo longo com anexos de mídia
- **Comentários**: Discussões encadeadas
- **Conexões**: Contatos da rede profissional

## Autenticação

Usa OAuth 2.0 com access token.

## Rate Limits

- **Requisições**: 500 por dia (varia por endpoint)
- **Janela**: Dia
- **Documentação**: https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## Uso

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Perfil do usuário com informações profissionais |
| `post` | Posts do LinkedIn com conteúdo rico |
| `comment` | Comentários e discussões |

## Licença

BUSL 1.1
