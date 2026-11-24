---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Adaptador Strava para extração pelo Idiomark (Personality Compute Protocol).

## Recursos

- **Perfil do Usuário**: Busca dados do perfil do atleta, incluindo nome, localização, clubes e equipamentos
- **Atividades**: Recupera atividades de corrida, ciclismo, natação e outros esportes com métricas detalhadas
- **Rotas**: Acessa rotas GPS e dados de percursos criados pelo usuário
- **Comentários**: Busca comentários feitos em atividades
- **Estatísticas**: Obtém estatísticas abrangentes de toda a vida e atividades recentes

## Tipos de Dados

| Tipo de Dado | Descrição | Insights de Personalidade |
|-----------|-------------|---------------------|
| Atividades | Corridas, pedaladas, natações com distância, tempo, elevação | Orientação a metas, persistência, disciplina |
| Rotas | Rotas GPS e percursos planejados | Comportamento de planejamento, padrões de exploração |
| Comentários | Comentários e kudos em atividades | Engajamento social, estilo de incentivo |
| Estatísticas | Estatísticas vitalícias e do ano | Compromisso de longo prazo, foco em conquistas |

## Autenticação

Este adaptador usa autenticação OAuth2 com o Strava.

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### Obtendo Tokens de Acesso

1. Crie um app Strava em https://www.strava.com/settings/api
2. Conclua o fluxo OAuth para obter um access token
3. Os tokens expiram após 6 horas; use o refresh token para obter novos

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Rate Limits

O Strava impõe os seguintes rate limits:
- **Curto prazo**: 100 requisições por 15 minutos
- **Longo prazo**: 1.000 requisições por dia

Este adaptador trata o rate limiting automaticamente e aguarda quando os limites estão próximos de ser atingidos.

## Análise de Personalidade

O adaptador Strava fornece insights sobre:

- **Orientação a Metas**: Frequência de atividades, comportamento de definição de metas
- **Persistência**: Consistência ao longo do tempo, sequências, desafios concluídos
- **Engajamento Social**: Kudos dados/recebidos, participação em clubes
- **Foco em Conquistas**: Acompanhamento de PRs, competição em segmentos, desafios
- **Disciplina**: Treinos de madrugada, consistência de treinamento
- **Propensão a Riscos**: Mountain bike, rotas técnicas, esportes extremos

## Cobertura da API

| Endpoint | Acesso | Tipo de Dado |
|----------|--------|-----------|
| `/athlete` | Perfil | Dados do perfil do usuário |
| `/athlete/activities` | Atividades | Lista de atividades |
| `/athlete/routes` | Rotas | Rotas criadas |
| `/activities/{id}/comments` | Comentários | Comentários em atividades |
| `/athletes/{id}/stats` | Estatísticas | Estatísticas vitalícias |

## Limitações

- Acessa apenas dados do usuário autenticado
- Atividades privadas são incluídas, mas não acessíveis de outros usuários
- Alguns recursos premium podem exigir assinatura do Strava
- O acesso a dados históricos depende da idade da conta Strava do usuário

## Licença

BUSL 1.1

## Links

- [Documentação da API do Strava](https://developers.strava.com/docs/reference/)
- [Documentação do Idiomark](https://docs.idiomark.org)
