---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Adaptador Whoop para extração pelo Idiomark (Personality Compute Protocol).

## Recursos

- **Perfil do Usuário**: Informações básicas e demografia do usuário
- **Ciclos Diários**: Pontuações de strain, recuperação e sono para cada dia
- **Dados de Sono**: Estágios detalhados do sono (REM, profundo, leve), frequência respiratória, ciclos de sono
- **Treinos**: Sessões de exercício com pontuações de strain, zonas de frequência cardíaca e gasto energético
- **Entradas de Diário**: Registros do usuário sobre fadiga, estresse, dor e comportamentos
- **Métricas Corporais**: Peso, percentual de gordura, massa magra, acompanhamento de IMC

## Tipos de Dados

| Tipo de Dado | Descrição | Insights de Personalidade |
|-----------|-------------|---------------------|
| Ciclos | Pontuações diárias de strain/recuperação | Gerenciamento de estresse, padrões de recuperação |
| Sono | Estágios do sono, eficiência, HRV | Disciplina de sono, autoconsciência |
| Treinos | Strain de atividade, frequência cardíaca, energia | Orientação a metas, disciplina de fitness |
| Diário | Fadiga, estresse e dor autorreportados | Autorreflexão, consciência emocional |
| Corpo | Tendências de peso e composição corporal | Consciência sobre saúde, imagem corporal |

## Autenticação

Este adaptador usa autenticação OAuth2 com a Whoop API.

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### Obtendo Tokens de Acesso

1. Registre sua aplicação no Whoop Developer Portal
2. Conclua o fluxo OAuth2 para obter um access token
3. O token inclui o user_id para requisições à API

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
  limit: 90,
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

O Whoop impõe rate limits:
- **Limite de requisições**: Aproximadamente 1.000 requisições por 15 minutos

Este adaptador implementa rate limiting e aguarda quando os limites estão próximos de ser atingidos.

## Análise de Personalidade

O adaptador Whoop fornece insights sobre:

- **Disciplina de Recuperação**: Pontuações de recuperação consistentes, ouvir o corpo
- **Gerenciamento de Estresse**: Como o usuário responde a períodos de alto strain
- **Orientação a Metas**: Consistência de treinos, alvos de strain
- **Autoconsciência**: Uso do diário, relatos precisos de fadiga/estresse
- **Consciência sobre Saúde**: Otimização do sono, acompanhamento corporal
- **Foco em Performance**: Gerenciamento de strain, equilíbrio de carga de treino
- **Regulação Emocional**: Padrões de rastreamento de estresse e dor

## Cobertura da API

| Endpoint | Acesso | Tipo de Dado |
|----------|--------|-----------|
| `/users/profile/basic` | Perfil | Dados do perfil do usuário |
| `/cycles/users/{id}/cycles` | Ciclos | Strain/recuperação/sono diários |
| `/activities/sleep/users/{id}/sleeps` | Sono | Dados detalhados de sono |
| `/activities/workouts/users/{id}/workouts` | Treinos | Sessões de exercício |
| `/metrics/body/users/{id}/body` | Corpo | Composição corporal |
| `/journal-service/journal/users/{id}/journalEntries` | Diário | Entradas de diário do usuário |

## Limitações

- Acessa apenas dados do usuário autenticado
- Requer assinatura Whoop ativa
- A disponibilidade de dados históricos depende da idade da conta
- Algumas métricas podem não estar disponíveis para todos os usuários (ex.: composição corporal)

## Licença

BUSL 1.1

## Links

- [Documentação da Whoop API](https://developer.whoop.com/)
- [Documentação do Idiomark](https://docs.idiomark.org)
