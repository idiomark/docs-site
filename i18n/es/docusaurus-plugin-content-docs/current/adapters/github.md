---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

Adaptador de GitHub para el sistema Idiomark (Personality Compression Protocol). Este adaptador extrae datos relevantes para la personalidad de los perfiles de GitHub, incluyendo commits, issues, pull requests, comentarios y discusiones.

## Instalación

```bash
npm install @idiomark/adapter-github
```

## Autenticación

Necesitarás un Personal Access Token de GitHub para usar este adaptador. Crea uno en: https://github.com/settings/tokens

**Scopes requeridos:**
- `public_repo` - Para acceso a repositorios públicos
- `read:org` - Si accedes a repositorios de organizaciones

## Uso

### Uso básico

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### Uso avanzado

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: will be fetched from token
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### Obtener tipos de datos concretos

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## Fuentes de datos

El adaptador extrae señales de personalidad de múltiples fuentes:

### 1. Perfil de usuario
- Bio y ubicación
- Empresa y blog
- Fecha de creación de la cuenta
- Estadísticas de actividad pública (seguidores, repos, etc.)

### 2. Commits
- Mensajes de commit (revelan el estilo de comunicación)
- Frecuencia de commits
- Contexto del repositorio (lenguaje, dominio)
- Patrones de revisión de código (vía comentarios de commit)

### 3. Issues
- Títulos y descripciones de issues
- Cómo plantean los problemas los usuarios
- Lenguaje técnico utilizado
- Patrones de colaboración (etiquetas, reacciones)

### 4. Pull Requests
- Descripciones de PRs
- Enfoque de revisión de código
- Toma de decisiones técnicas
- Estilo de colaboración

### 5. Comentarios
- Comunicación en revisiones de código
- Explicaciones técnicas
- Tono y estilo en discusiones
- Patrones de interacción

### 6. Discussions (si están disponibles)
- Participación en la comunidad
- Patrones de liderazgo
- Compartición de conocimiento

## Señales de personalidad detectadas

El adaptador captura estas señales relevantes para la personalidad:

### Estilo de comunicación
- Lenguaje técnico frente a informal
- Franqueza en los comentarios de revisión de código
- Uso de emojis en los mensajes
- Patrones de preguntas frente a afirmaciones

### Dominios técnicos
- Lenguajes de programación (de los repositorios)
- Frameworks y herramientas (del código/commits)
- Áreas de especialización (de issues/PRs)

### Patrones de colaboración
- Cómo dan feedback
- Respuesta a las críticas
- Liderazgo en discusiones
- Comportamiento de mentoría

### Patrones de trabajo
- Frecuencia y horario de los commits
- Nivel de detalle en las descripciones de PRs
- Estilo de reporte de issues
- Preferencias de organización del código

## Límites de tasa

El adaptador gestiona automáticamente los límites de tasa de la API de GitHub:

**Sin autenticación:**
- API principal: 60 peticiones/hora
- API de búsqueda: 10 peticiones/minuto

**Con autenticación:**
- API principal: 5.000 peticiones/hora
- API de búsqueda: 30 peticiones/minuto

El adaptador esperará automáticamente a que se restablezcan los límites de tasa cuando sea necesario. Considera usar un token para obtener mejores límites.

## Gestión de errores

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### Perfiles privados

Si un usuario tiene un perfil privado o el token no tiene permisos suficientes, el adaptador:
- Devolverá `null` para los datos del perfil
- Omitirá los repositorios privados
- Continuará obteniendo los datos públicos

## Formato de salida

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## Limitaciones de la API

1. **Historial de commits**: limitado a los repositorios accesibles del usuario. Los repos privados requieren los scopes de token apropiados.

2. **Discussions**: solo disponible si los repositorios tienen GitHub Discussions habilitado.

3. **API de búsqueda**: algunas consultas de búsqueda avanzadas pueden no devolver todos los resultados debido al ranking de búsqueda de GitHub.

4. **Perfiles privados**: datos limitados para usuarios con ajustes de privacidad estrictos.

5. **Datos históricos**: los commits o actividad muy antiguos pueden no ser accesibles a través de la API.

## Ejemplos

### Extraer el perfil de personalidad completo

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### Comparar estilos de desarrolladores

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## Contribuir

¡Las contribuciones son bienvenidas! Consulta el repositorio principal de Idiomark para ver las directrices.

## Licencia

BUSL 1.1

## Enlaces

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Documentación de la GitHub REST API](https://docs.github.com/en/rest)
