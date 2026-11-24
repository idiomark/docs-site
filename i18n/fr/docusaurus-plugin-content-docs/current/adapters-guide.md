# Créer des adaptateurs de plateforme

Guide de création d'adaptateurs de plateforme Idiomark pour l'extraction de données.

## Vue d'ensemble {#overview}

Un **adaptateur Idiomark** récupère les données d'une plateforme et les normalise pour l'extraction de personnalité.

## Architecture d'un adaptateur

```
┌─────────────────────────────────────────────────────────────┐
│                    Platform Adapter                          │
├─────────────────────────────────────────────────────────────┤
│  1. OAuth authentication                                     │
│  2. Data fetching (posts, comments, reactions)              │
│  3. Normalization to intermediate format                    │
│  4. Metadata enrichment                                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark Core                                │
├─────────────────────────────────────────────────────────────┤
│  • Aggregates data from all adapters                        │
│  • Runs personality analysis                                │
│  • Generates .idiomark file                                      │
└─────────────────────────────────────────────────────────────┘
```

## Créer un adaptateur

### 1. Structure du paquet

```bash
mkdir -p packages/adapters/myplatform/src
cd packages/adapters/myplatform

# package.json
cat > package.json << 'EOF'
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "typescript": "^5.7.3",
    "tsup": "^8.4.0"
  }
}
EOF
```

### 2. Implémenter l'interface

```typescript
// src/index.ts
import type { PlatformAdapter, NormalizedContent } from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    // Valider les jetons d'authentification
    try {
      const response = await fetch('https://api.myplatform.com/verify', {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Récupérer publications, commentaires, réactions
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type, // 'post' | 'comment' | 'reply'
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw // Conserver l'original pour le débogage
    }
  }

  private async fetchPosts(limit: number, start?: Date, end?: Date) {
    // Appels API spécifiques à la plateforme
    const response = await fetch(
      `https://api.myplatform.com/users/${this.auth.userId}/posts?limit=${limit}`,
      {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      }
    )
    return response.json()
  }

  private async fetchComments(limit: number, start?: Date, end?: Date) {
    // Implémentation similaire
  }
}
```

### 3. Enregistrer auprès du core

```typescript
// Dans votre application ou CLI
import { IdiomarkExtractor } from '@idiomark/core'
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const extractor = new IdiomarkExtractor({
  sources: ['myplatform'],
  sampleSize: 1000
})

// Enregistrer l'adaptateur
extractor.registerAdapter('myplatform', new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
}))

const result = await extractor.extract()
```

## Interface d'adaptateur

```typescript
interface PlatformAdapter {
  readonly name: string

  // Authenticate with the platform
  authenticate(): Promise<boolean>

  // Fetch raw data from platform
  fetchData(options: FetchOptions): Promise<RawContent[]>

  // Normalize to Idiomark intermediate format
  normalize(raw: RawContent): NormalizedContent
}

interface FetchOptions {
  limit?: number
  startDate?: Date
  endDate?: Date
  includeReplies?: boolean
  includeReactions?: boolean
}

interface RawContent {
  id: string
  type: string
  text: string
  created_at: string
  author: {
    id: string
    username: string
    name: string
  }
  [key: string]: any
}

interface NormalizedContent {
  id: string
  platform: string
  type: 'post' | 'comment' | 'reply'
  text: string
  timestamp: string
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any
}
```

## Considérations spécifiques aux plateformes

### Twitter/X

```typescript
// API v2
const response = await fetch('https://api.twitter.com/2/users/:id/tweets', {
  headers: { 'Authorization': `Bearer ${token}` }
})

// Gérer les limites de débit : 300 requêtes par 3 heures
// Pagination : utiliser le `next_token` des métadonnées de la réponse
```

### GitHub

```typescript
// Les issues et PR incluent les discussions
const issues = await fetch('https://api.github.com/user/issues', {
  headers: { 'Authorization': `token ${token}` }
})

// Les commentaires se trouvent dans les fils d'issues
// Limite de débit : 5000 requêtes par heure
```

### Reddit

```typescript
// Utiliser l'API JSON (pas d'OAuth pour les données publiques)
const posts = await fetch('https://www.reddit.com/user/:username/posts.json')

// Gestion des limites de débit via l'en-tête `x-ratelimit-remaining`
```

### LinkedIn

```typescript
// Nécessite OAuth 2.0
const posts = await fetch('https://api.linkedin.com/v2/ugcPosts', {
  headers: { 'Authorization': `Bearer ${token}` }
})

// Limites de débit strictes : 100+ requêtes par jour
```

## Bonnes pratiques

### 1. Limitation de débit

```typescript
class MyPlatformAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 3 * 60 * 60 * 1000 // 3 hours
  })

  async fetchData(options: FetchOptions) {
    await this.rateLimiter.wait()
    return await this.fetchPosts(options)
  }
}
```

### 2. Gestion des erreurs

```typescript
async fetchData(options: FetchOptions) {
  try {
    const response = await this.fetchPosts(options)

    if (response.status === 429) {
      // Limite de débit atteinte - attendre et réessayer
      const retryAfter = response.headers.get('Retry-After')
      await sleep(parseInt(retryAfter) * 1000)
      return this.fetchData(options)
    }

    if (response.status === 401) {
      throw new AuthError('Token expired')
    }

    return response.json()
  } catch (error) {
    if (error instanceof AuthError) {
      // Se réauthentifier
    }
    throw error
  }
}
```

### 3. Filtrage des données

```typescript
async fetchData(options: FetchOptions) {
  let data = await this.fetchPosts(options)

  // Filtrer par plage de dates
  if (options.startDate || options.endDate) {
    data = data.filter(post => {
      const date = new Date(post.created_at)
      if (options.startDate && date < options.startDate) return false
      if (options.endDate && date > options.endDate) return false
      return true
    })
  }

  // Supprimer les reposts/partages
  data = data.filter(post => !post.retweeted_status)

  return data
}
```

### 4. Enrichissement des métadonnées

```typescript
normalize(raw: RawContent): NormalizedContent {
  return {
    // ... champs de base
    metadata: {
      // Métadonnées spécifiques à la plateforme
      language: raw.lang,
      is_reply: !!raw.in_reply_to_status_id,
      is_quote: !!raw.quoted_status_id,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text),
      mentions: raw.entities?.user_mentions?.map((m: any) => m.screen_name),
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url)
    }
  }
}
```

## Tests

```typescript
// src/__tests__/adapter.test.ts
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  it('should authenticate successfully', async () => {
    const adapter = new MyPlatformAdapter({
      accessToken: 'test-token',
      userId: 'test-user'
    })

    const isValid = await adapter.authenticate()
    expect(isValid).toBe(true)
  })

  it('should normalize content correctly', () => {
    const adapter = new MyPlatformAdapter(auth)

    const normalized = adapter.normalize({
      id: '123',
      type: 'post',
      text: 'Hello world',
      created_at: '2026-02-10T00:00:00Z',
      author: { id: '1', username: 'test', name: 'Test User' }
    })

    expect(normalized.platform).toBe('myplatform')
    expect(normalized.text).toBe('Hello world')
  })
})
```

## Publication

```bash
# Compiler
pnpm build

# Tester
pnpm test

# Publier sur npm (si publication sur le registre public)
npm publish --access public

# Ou installer localement
pnpm install
```

## Contribution

Pour contribuer un nouvel adaptateur à Idiomark :

1. Suivez la convention de nommage : `@idiomark/adapter-{platform}`
2. Incluez des tests et de la documentation
3. Gérez les limites de débit avec souplesse
4. Prenez en charge la récupération après erreur
5. Suivez le guide de style de code

Voir [contributing.md](./contributing.md) pour plus de détails.
