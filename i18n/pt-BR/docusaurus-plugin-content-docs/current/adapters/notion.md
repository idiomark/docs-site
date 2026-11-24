---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Adaptador Notion para extração pelo Idiomark (Personality Compute Protocol).

## Recursos

- **Perfil do Usuário**: Informações básicas do usuário
- **Páginas**: Todas as páginas com títulos e conteúdo
- **Bancos de Dados**: Coleções de dados estruturados
- **Conteúdo de Páginas**: Conteúdo completo das páginas, incluindo texto, cabeçalhos, listas, todos, blocos de código
- **Itens de Bancos de Dados**: Itens armazenados em bancos de dados (diários, notas, etc.)
- **Conteúdo de Blocos**: Blocos de conteúdo individuais (parágrafos, cabeçalhos, listas, callouts, citações, código)

## Tipos de Dados

| Tipo de Dado | Descrição | Insights de Personalidade |
|-----------|-------------|---------------------|
| Páginas | Documentos com títulos e conteúdo | Estilo organizacional, tópicos de interesse |
| Conteúdo de Páginas | Texto e estrutura completa das páginas | Estilo de escrita, padrões de expressão |
| Bancos de Dados | Coleções de dados estruturados | Preferências de organização |
| Itens de Bancos de Dados | Entradas individuais de bancos de dados | Hábitos de diário, estilo de anotação |
| Blocos | Blocos de conteúdo (texto, listas, todos) | Estilo de comunicação, gerenciamento de tarefas |

## Autenticação

Este adaptador usa autenticação OAuth2 com a API do Notion.

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### Obtendo Tokens de Acesso

1. Crie uma integração em https://www.notion.so/my-integrations
2. Obtenha o access token (Internal Integration Token)
3. Compartilhe suas páginas/bancos de dados com a integração

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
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

O Notion impõe rate limits:
- **Limite de requisições**: 3 requisições por segundo

Este adaptador implementa rate limiting com repetições automáticas.

## Análise de Personalidade

O adaptador Notion fornece insights sobre:

- **Estilo de Escrita**: Padrões de linguagem, vocabulário, expressão
- **Organização**: Preferência de estrutura (páginas vs. bancos de dados, hierarquias)
- **Gerenciamento de Tarefas**: Uso de todos, padrões de checkboxes, conclusão de tarefas
- **Autorreflexão**: Frequência de diários, profundidade da reflexão
- **Planejamento**: Definição de metas, hábitos de planejamento de projetos
- **Criatividade**: Uso de diferentes tipos de conteúdo, expressão criativa
- **Anotação**: Organização de informações, estilo de gestão do conhecimento
- **Interesses**: Tópicos e temas em páginas e bancos de dados

## Cobertura da API

| Endpoint | Acesso | Tipo de Dado |
|----------|--------|-----------|
| `/users/me` | Perfil | Perfil do usuário |
| `/search` | Busca | Páginas e bancos de dados |
| `/blocks/{id}/children` | Conteúdo | Blocos de conteúdo de páginas |
| `/databases/{id}/query` | Banco de Dados | Itens de bancos de dados |

## Tipos de Conteúdo Suportados

O adaptador extrai texto de:

- **Blocos de Texto**: Parágrafos e texto plano
- **Cabeçalhos**: Títulos H1, H2, H3 (estrutura hierárquica)
- **Listas**: Listas com marcadores e numeradas
- **Todos**: Itens de checkbox (acompanhamento de tarefas)
- **Citações**: Citações em bloco
- **Callouts**: Caixas de destaque
- **Código**: Blocos de código com tags de linguagem
- **Toggles**: Seções de conteúdo colapsáveis
- **Divisores**: Separadores de página

## Limitações

- Acessa apenas conteúdo compartilhado com a integração
- A integração precisa ter acesso concedido explicitamente às páginas/bancos de dados
- Páginas privadas não compartilhadas com a integração não serão acessíveis
- O rate limiting exige uso cuidadoso em workspaces grandes
- Conteúdo aninhado complexo pode exigir múltiplas chamadas de API

## Licença

BUSL 1.1

## Links

- [Documentação da API do Notion](https://developers.notion.com/)
- [Documentação do Idiomark](https://docs.idiomark.org)
