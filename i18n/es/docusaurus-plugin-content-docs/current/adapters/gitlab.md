---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

Adaptador de GitLab para la extracción de Idiomark.

## Características

- **Perfil de usuario**: obtiene la información del perfil del usuario, incluida la bio, ubicación, organización y puesto de trabajo
- **Commits**: historial de commits de los proyectos del usuario
- **Issues**: issues creadas por el usuario
- **Merge Requests**: merge requests (PRs) creados por el usuario
- **Comentarios**: notas y comentarios en issues y merge requests
- **Snippets**: fragmentos de código creados por el usuario

## Autenticación

Usa autenticación con token Bearer mediante un personal access token.

### Obtener un personal access token de GitLab

1. Ve a GitLab Settings -> Access Tokens
2. Crea un token con los scopes `read_user`, `read_api`, `read_repository`
3. Usa el token en el constructor del adaptador

## Límites de tasa

- **Peticiones**: 2000 por minuto para usuarios autenticados
- **Documentación**: https://docs.gitlab.com/ee/api/rest/

El adaptador gestiona automáticamente los límites de tasa mediante:
- El seguimiento del número de peticiones en una ventana deslizante
- La espera del reinicio al acercarse al límite (umbral del 90 %)
- El reinicio de los contadores tras cada ventana de un minuto

## Uso

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Optional, defaults to gitlab.com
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

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Información del perfil de usuario |
| `commit` | Commits de Git con sus mensajes |
| `issue` | Issues con descripciones y etiquetas |
| `merge_request` | Merge requests con discusiones |
| `comment` | Notas y comentarios en issues/MRs |
| `snippet` | Fragmentos de código |

## Instancias de GitLab autoalojadas

Para instancias de GitLab autoalojadas, proporciona la URL de la instancia:

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## Métodos de la API

- `authenticate()` - Authenticate and fetch user profile
- `fetchData(options)` - Fetch all relevant data for personality analysis
- `fetchUserProfile()` - Fetch user profile information
- `fetchCommits(options)` - Fetch commits from user's projects
- `fetchIssues(options)` - Fetch issues created by user
- `fetchMergeRequests(options)` - Fetch merge requests created by user
- `fetchComments(options)` - Fetch comments on issues and MRs
- `fetchSnippets(options)` - Fetch code snippets
- `extractRawText(options)` - Extract raw text content for analysis
- `healthCheck()` - Check adapter health and latency
- `reset()` - Reset cached data
- `dispose()` - Dispose of resources

## Licencia

BUSL 1.1
