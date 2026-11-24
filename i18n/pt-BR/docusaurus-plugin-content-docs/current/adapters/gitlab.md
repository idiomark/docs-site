---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

Adaptador GitLab para extração do Idiomark.

## Recursos

- **Perfil do Usuário**: Busca informações do perfil, incluindo bio, localização, organização, cargo
- **Commits**: Histórico de commits dos projetos do usuário
- **Issues**: Issues criadas pelo usuário
- **Merge Requests**: Merge requests (PRs) criados pelo usuário
- **Comentários**: Notas e comentários em issues e merge requests
- **Snippets**: Snippets de código criados pelo usuário

## Autenticação

Usa autenticação por Bearer token com um personal access token.

### Obtendo um Personal Access Token do GitLab

1. Vá em GitLab Settings -> Access Tokens
2. Crie um token com os escopos `read_user`, `read_api`, `read_repository`
3. Use o token no construtor do adaptador

## Rate Limits

- **Requisições**: 2000 por minuto para usuários autenticados
- **Documentação**: https://docs.gitlab.com/ee/api/rest/

O adaptador trata o rate limiting automaticamente:
- Acompanhando a contagem de requisições em uma janela deslizante
- Aguardando o reset ao se aproximar do limite (limiar de 90%)
- Reiniciando os contadores após cada janela de um minuto

## Uso

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Opcional, o padrão é gitlab.com
})

// Authenticate
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Informações do perfil do usuário |
| `commit` | Commits Git com mensagens |
| `issue` | Issues com descrições e labels |
| `merge_request` | Merge requests com discussões |
| `comment` | Notas e comentários em issues/MRs |
| `snippet` | Snippets de código |

## Instâncias GitLab Self-Hosted

Para instâncias GitLab self-hosted, informe a URL da instância:

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## Métodos da API

- `authenticate()` - Autentica e busca o perfil do usuário
- `fetchData(options)` - Busca todos os dados relevantes para análise de personalidade
- `fetchUserProfile()` - Busca informações do perfil do usuário
- `fetchCommits(options)` - Busca commits dos projetos do usuário
- `fetchIssues(options)` - Busca issues criadas pelo usuário
- `fetchMergeRequests(options)` - Busca merge requests criados pelo usuário
- `fetchComments(options)` - Busca comentários em issues e MRs
- `fetchSnippets(options)` - Busca snippets de código
- `extractRawText(options)` - Extrai conteúdo de texto bruto para análise
- `healthCheck()` - Verifica a saúde do adaptador e a latência
- `reset()` - Limpa os dados em cache
- `dispose()` - Libera os recursos

## Licença

BUSL 1.1
