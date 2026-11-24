---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Adaptador Fitbit para extração pelo Idiomark (Personality Compute Protocol).

## Recursos

- **Perfil do Usuário**: Informações básicas e demografia do usuário
- **Resumos de Atividade**: Passos diários, calorias, andares, minutos ativos
- **Registros de Atividade**: Logs detalhados de treinos com GPS, zonas de frequência cardíaca
- **Dados de Sono**: Eficiência do sono, estágios (REM, profundo, leve), consistência do sono
- **Frequência Cardíaca**: Frequência cardíaca em repouso, zonas cardíacas, tendências diárias
- **Peso**: Peso corporal, IMC, acompanhamento de percentual de gordura
- **Emblemas**: Emblemas de conquistas e metas concluídas
- **Amigos**: Conexões sociais e comparação de atividades

## Tipos de Dados

| Tipo de Dado | Descrição | Insights de Personalidade |
|-----------|-------------|---------------------|
| Resumo de Atividade | Passos, calorias e distância diários | Orientação a metas, consistência |
| Registros de Atividade | Treinos individuais | Disciplina de exercício, preferências esportivas |
| Sono | Estágios e eficiência do sono | Padrões de sono, autocuidado |
| Frequência Cardíaca | FC em repouso, zonas | Consciência sobre saúde física |
| Peso | Tendências de peso e IMC | Consciência sobre saúde |
| Emblemas | Conquistas obtidas | Conclusão de metas, competitividade |

## Autenticação

Este adaptador usa autenticação OAuth2 com a Fitbit Web API.

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### Obtendo Tokens de Acesso

1. Crie um app Fitbit em https://dev.fitbit.com/apps
2. Conclua o fluxo OAuth2 para obter um access token
3. Os tokens tipicamente expiram após 8 horas (implemente lógica de refresh)

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activity logs
const activities = await adapter.fetchActivityLogs({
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

O Fitbit impõe rate limits:
- **Limite de requisições**: 150 requisições por hora

Este adaptador implementa rate limiting e aguarda quando os limites estão próximos de ser atingidos.

## Análise de Personalidade

O adaptador Fitbit fornece insights sobre:

- **Consciência sobre Saúde**: Metas de passos, acompanhamento de peso, otimização do sono
- **Orientação a Metas**: Consistência em atingir metas diárias, emblemas conquistados
- **Disciplina**: Regularidade de treinos, padrões de atividade ao longo do tempo
- **Automonitoramento**: Registros detalhados, acompanhamento abrangente
- **Motivação Social**: Atividade de amigos, desafios, engajamento em rankings
- **Consciência do Sono**: Acompanhamento do sono, horários de dormir e acordar
- **Foco em Conquistas**: Coleção de emblemas, marcos de metas

## Cobertura da API

| Endpoint | Acesso | Tipo de Dado |
|----------|--------|-----------|
| `/user/-/profile.json` | Perfil | Dados do perfil do usuário |
| `/user/-/activities/date/{date}/1d.json` | Atividade | Resumo diário |
| `/user/-/activities/list.json` | Treinos | Registros de atividade |
| `/user/-/sleep/list.json` | Sono | Logs de sono |
| `/user/-/activities/heart/date/{date}/1d.json` | Frequência Cardíaca | Dados diários de FC |
| `/user/-/body/log/weight/list.json` | Peso | Registros de peso |
| `/user/-/badges.json` | Emblemas | Conquistas do usuário |
| `/user/-/friends.json` | Social | Lista de amigos |

## Limitações

- Acessa apenas dados do usuário autenticado
- Requer dispositivo e conta Fitbit ativos
- Dados históricos dependem do tempo de posse do dispositivo
- Alguns recursos podem exigir assinatura Fitbit Premium
- Dados intradiários (nível de minuto) podem ter rate limits adicionais

## Licença

BUSL 1.1

## Links

- [Documentação da API do Fitbit](https://dev.fitbit.com/build/reference/web-api/)
- [Documentação do Idiomark](https://docs.idiomark.org)
