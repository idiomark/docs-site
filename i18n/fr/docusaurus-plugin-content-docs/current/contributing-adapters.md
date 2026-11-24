# Guide de contribution d'adaptateurs

Merci de votre intérêt pour la contribution d'un adaptateur de plateforme à Idiomark ! Ce guide vous accompagne dans le processus de création, de test et de soumission d'un nouvel adaptateur.

## Table des matières

1. [Vue d'ensemble](#overview)
2. [Choisir un adaptateur à créer](#choosing-an-adapter-to-build)
3. [Utiliser la CLI de génération](#using-the-generator-cli)
4. [Structure d'un adaptateur](#adapter-structure)
5. [Recommandations d'implémentation](#implementation-guidelines)
6. [Tester votre adaptateur](#testing-your-adapter)
7. [Soumettre votre adaptateur](#submitting-your-adapter)
8. [Processus de revue de code](#code-review-process)
9. [Ce qui fait un « bon » adaptateur](#what-makes-a-good-adapter)

## Vue d'ensemble {#overview}

Les adaptateurs Idiomark connectent le protocole à diverses plateformes, permettant l'extraction de personnalité à partir de sources variées. En contribuant un adaptateur, vous rendez Idiomark plus utile pour tout le monde !

### Pourquoi contribuer ?

- **Reconnaissance** : votre nom dans le Temple de la renommée et le README de l'adaptateur
- **Récompenses de bounty** : gagnez des bounties pour les adaptateurs haute priorité (voir [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml))
- **Impact** : aidez des milliers d'utilisateurs à extraire leur personnalité depuis votre plateforme préférée
- **Apprentissage** : gagnez de l'expérience en TypeScript, intégration d'API et contribution open source

### Diagramme de flux de contribution

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## Choisir un adaptateur à créer {#choosing-an-adapter-to-build}

### Vérifier les adaptateurs existants

Avant de commencer, vérifiez si un adaptateur existe déjà :

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### Parcourir les demandes d'adaptateurs ouvertes

Voir les [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request) avec l'étiquette `adapter-request`.

### Vérifier les bounties

Les adaptateurs haute priorité avec bounties sont listés dans [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) :

```bash
# View available bounties
cat bounties.yaml
```

### Réclamer un adaptateur

Pour éviter le travail en double :

1. **Trouvez une issue ouverte** pour l'adaptateur que vous voulez créer
2. **Commentez `/claim`** pour vous l'attribuer
3. **Si aucune issue n'existe**, créez-en une avec le [template de demande d'adaptateur](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)

## Utiliser la CLI de génération {#using-the-generator-cli}

La façon la plus rapide de créer un nouvel adaptateur est d'utiliser notre CLI de génération :

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

Le générateur va :

- Créer la structure du paquet d'adaptateur
- Générer les types TypeScript pour l'API
- Implémenter l'interface `PlatformAdapter`
- Ajouter une limitation de débit de base
- Créer le scaffolding de tests
- Générer un template de README

## Structure d'un adaptateur {#adapter-structure}

Un adaptateur type a cette structure :

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Main adapter implementation
│   ├── types.ts           # Platform-specific TypeScript types
│   ├── api.ts             # API client wrapper
│   ├── auth.ts            # Authentication logic
│   ├── normalizer.ts      # Data normalization
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Example credentials (NEAR commit real keys!)
```

### Exemple de package.json

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## Recommandations d'implémentation {#implementation-guidelines}

### 1. Implémenter l'interface PlatformAdapter

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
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

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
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
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. Ajouter des types TypeScript appropriés

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. Gérer la limitation de débit

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. Ajouter la gestion des erreurs

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. Ajouter l'enrichissement des métadonnées

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## Tester votre adaptateur {#testing-your-adapter}

### Tests unitaires

Créez des tests unitaires complets :

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### Couverture de tests

Nous exigeons une **couverture de tests >80 %** pour tous les adaptateurs :

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### Tests d'intégration

Testez avec de vrais identifiants API (localement uniquement) :

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## Soumettre votre adaptateur {#submitting-your-adapter}

### Liste de contrôle pré-vol

Avant de soumettre, vérifiez :

- [ ] L'adaptateur implémente l'interface `PlatformAdapter`
- [ ] Tous les types TypeScript sont définis
- [ ] La limitation de débit est implémentée
- [ ] La gestion d'erreurs couvre tous les cas limites
- [ ] La couverture de tests est >80 %
- [ ] README avec documentation API et exemples
- [ ] Aucun identifiant codé en dur
- [ ] Compile sans avertissements
- [ ] Le linting passe
- [ ] Tous les tests passent

### Commande de validation

Exécutez le script de validation d'adaptateur :

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### Créer une pull request

1. **Créez une branche de fonctionnalité** :
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **Commitez vos changements** :
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **Poussez vers votre fork** :
   ```bash
   git push origin adapter/myplatform
   ```

4. **Créez une PR** avec le [template de PR d'adaptateur](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)

## Processus de revue de code {#code-review-process}

### Délais de revue

- **Revue initiale** : 2-3 jours ouvrés
- **Traitement des retours** : 1 semaine
- **Revue finale** : 2-3 jours ouvrés
- **Fusion** : après 2+ approbations de mainteneurs

### Critères de revue

Les mainteneurs vérifieront :

1. **Conformité à l'interface** : implémente-t-il correctement `PlatformAdapter` ?
2. **Sûreté des types** : tous les types sont-ils correctement définis ?
3. **Gestion des erreurs** : les cas limites sont-ils couverts ?
4. **Limitation de débit** : respecte-t-il les limites de l'API ?
5. **Couverture de tests** : la couverture est-elle >80 % ?
6. **Documentation** : le README est-il complet ?
7. **Sécurité** : les identifiants sont-ils traités de manière sûre ?

### Retours courants

| Problème | Solution |
|-------|----------|
| Gestion d'erreurs manquante | Ajoutez try/catch avec types d'erreurs spécifiques |
| Faible couverture de tests | Ajoutez des tests pour les cas limites et chemins d'erreur |
| Identifiants codés en dur | Utilisez des variables d'environnement ou fichiers de config |
| Types incomplets | Définissez tous les champs de réponse API |
| Problèmes de limitation de débit | Implémentez une classe de limiteur de débit appropriée |

## Ce qui fait un « bon » adaptateur {#what-makes-a-good-adapter}

### Qualités essentielles

- **Fiable** : fonctionne de manière cohérente sur différentes entrées
- **Performant** : minimise les appels API et utilise le cache
- **Résilient** : gère les erreurs avec souplesse et récupère
- **Bien documenté** : README clair avec exemples
- **Bien testé** : couverture de tests complète
- **Type-safe** : définitions TypeScript complètes

### Anti-patterns à éviter

- Codage en dur des identifiants
- Ignorer les limites de débit
- Avaler les erreurs en silence
- Faire des appels API inutiles
- Dupliquer le code (utilisez les utilitaires partagés)
- Conventions de nommage incohérentes

### Bonnes pratiques

1. **Utilisez le limiteur de débit partagé** de `@idiomark/core`
2. **Suivez la structure** du template d'adaptateur
3. **Ajoutez des commentaires JSDoc** pour toutes les méthodes publiques
4. **Fournissez un exemple de sortie** dans le README
5. **Incluez une section de dépannage** pour les problèmes courants
6. **Lie les docs API officielles** avec le guide d'authentification
7. **Spécifiez la politique de rétention des données** (ce qui est mis en cache)

### Exemples de bons adaptateurs

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0, pagination, types complets
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - Limitation de débit, gestion d'erreurs, cache

## Obtenir de l'aide {#getting-help}

### Ressources

- [adapters-guide.md](./adapters-guide.md) - Guide détaillé d'implémentation d'adaptateurs
- [adapter-quality.md](adapter-quality.md) - Liste de contrôle des standards de qualité
- [Types cœur Idiomark](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Définitions de types
- [Exemples d'adaptateurs](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - Implémentations de référence

### Communauté

- **GitHub Issues** : signalements de bugs et demandes de fonctionnalités
- **GitHub Discussions** : questions générales et idées
- **Discord** : (lien vers le serveur Discord)

### Contact

Pour les problèmes urgents ou les préoccupations de sécurité, écrivez à : security@idiomark.org

---

**Prêt à contribuer ? Consultez [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) et réclamez un adaptateur dès aujourd'hui !**
