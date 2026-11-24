---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Adaptador Oura Ring para extração pelo Idiomark (Personality Compute Protocol).

## Recursos

- **Informações Pessoais**: Perfil básico do usuário e dados demográficos
- **Dados de Sono**: Pontuações diárias de sono, estágios (REM, profundo, leve), eficiência
- **Dados de Atividade**: Pontuações diárias de atividade, passos, calorias, horas em pé
- **Readiness**: Pontuações diárias de prontidão baseadas em sono e recuperação
- **Frequência Cardíaca**: FC em repouso, HRV e padrões diários de frequência cardíaca
- **Sessões de Sono**: Dados detalhados de sessões de sono com métricas de HRV
- **Treinos**: Detecção de treinos automática e manual
- **Tags**: Notas do usuário e tags associadas a eventos de saúde

## Tipos de Dados

| Tipo de Dado | Descrição | Insights de Personalidade |
|-----------|-------------|---------------------|
| Sono Diário | Pontuação de sono, eficiência, estágios | Autodisciplina, padrões de sono |
| Atividade Diária | Passos, calorias, movimento | Níveis de energia, padrões de atividade |
| Readiness | Pontuação de recuperação e prontidão | Autoconsciência, gerenciamento de estresse |
| Frequência Cardíaca | FC em repouso, HRV, padrões | Consciência sobre saúde física |
| Treinos | Sessões de exercício | Orientação a metas, disciplina de fitness |
| Tags | Notas do usuário | Padrões de autorreflexão |

## Autenticação

Este adaptador usa autenticação por personal access token OAuth2 com a Oura API v3.

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### Obtendo Tokens de Acesso

1. Crie um app Oura em https://cloud.ouraring.com/oauth/applications
2. Conclua o fluxo OAuth para obter um access token
3. Os tokens expiram; implemente lógica de refresh token

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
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

A Oura impõe rate limits baseados no nível de assinatura:
- **Nível Gratuito**: Requisições limitadas por dia
- **Nível Membership**: Limites maiores baseados no nível de assinatura

Este adaptador implementa rate limiting e aguarda quando os limites estão próximos de ser atingidos.

## Análise de Personalidade

O adaptador Oura fornece insights sobre:

- **Consciência sobre Saúde**: Acompanhamento do sono, monitoramento de HRV, metas de atividade
- **Autodisciplina**: Horários de sono consistentes, rotinas de treino
- **Padrões de Estresse**: Pontuações de readiness, tendências de HRV ao longo do tempo
- **Ritmo Circadiano**: Consistência do horário de dormir, padrões de despertar
- **Consciência de Recuperação**: Como o usuário responde ao estresse físico
- **Definição de Metas**: Alvos de atividade, metas de sono
- **Automonitoramento**: Uso de tags, comportamento de acompanhamento da saúde

## Cobertura da API

| Endpoint | Acesso | Tipo de Dado |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Perfil | Dados do perfil do usuário |
| `/usercollection/daily_sleep` | Sono | Pontuações diárias de sono |
| `/usercollection/daily_activity` | Atividade | Pontuações diárias de atividade |
| `/usercollection/daily_readiness` | Readiness | Pontuações diárias de prontidão |
| `/usercollection/heartrate` | Frequência Cardíaca | Dados diários de HRV e FC |
| `/usercollection/workout` | Treinos | Sessões de treino |
| `/usercollection/tag` | Tags | Notas/tags do usuário |

## Limitações

- Acessa apenas dados do usuário autenticado
- Requer dispositivo Oura Ring e conta ativa
- Alguns dados podem ser limitados conforme o nível de assinatura
- A disponibilidade de dados históricos depende do tempo de posse do dispositivo
- A Oura API v3 é obrigatória; este adaptador usa a versão mais recente

## Licença

BUSL 1.1

## Links

- [Documentação da API da Oura](https://cloud.ouraring.com/docs/authentication)
- [Documentação do Idiomark](https://docs.idiomark.org)
