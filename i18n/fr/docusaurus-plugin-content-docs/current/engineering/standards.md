# Idiomark - Standards d'ingénierie

> **Dernière mise à jour** : 11/02/2026
> **Mainteneur** : Core Engineering Team
> **Statut** : Actif

## Table des matières

1. [Philosophie d'ingénierie](#engineering-philosophy)
2. [Standards de qualité de code](#code-quality-standards)
3. [Exigences de test](#testing-requirements)
4. [Processus de revue de code](#code-review-process)
5. [Exigences de documentation](#documentation-requirements)
6. [Standards de performance](#performance-standards)
7. [Standards de sécurité](#security-standards)
8. [Processus de release](#release-process)

---

## Philosophie d'ingénierie {#engineering-philosophy}

### Principes fondamentaux

Notre culture d'ingénierie repose sur ces convictions fondatrices :

1. **Ouvert par défaut** - Chaque outil interne devrait être conçu en vue d'un usage public
2. **Itérer vite sur une infra stable** - Itération rapide sur des fondations fiables
3. **Opinions fortes, tenues brièvement** - Nous avons des valeurs par défaut fermes mais accueillons les meilleures idées
4. **Livrer est une fonctionnalité** - Du code non poli en production n'aide personne
5. **Progrès mesuré** - Ce qu'on ne peut pas mesurer, on ne peut pas l'améliorer

### Le « pourquoi » de nos standards

Ces standards existent pour minimiser la charge cognitive des ingénieurs travaillant sur l'ensemble du codebase. Lorsque vous ouvrez n'importe quel fichier de ce monorepo, vous devriez pouvoir :

- Comprendre les patterns architecturaux en 5 minutes
- Savoir où se trouvent les tests et comment les exécuter
- Trouver la documentation des API publiques
- Comprendre la stratégie de gestion des erreurs

---

## Standards de qualité de code {#code-quality-standards}

### Versions de référence des langages et runtimes

| Composant | Justification de version |
|-----------|-------------------|
| **Node.js** | 18+ LTS - Cache async, fetch natif, ESM stable |
| **TypeScript** | 5.7+ - Dernier narrowing de types, support des décorateurs |
| **pnpm** | 9+ - Monorepo efficace, peer deps strictes |
| **Vitest** | 2+ - ESM natif, compatible Jest, exécutions plus rapides |

### Standards TypeScript

#### Configuration du mode strict

Tous les paquets DOIVENT utiliser une configuration TypeScript stricte :

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Justification** : `noUncheckedIndexedAccess` prévient les bugs d'accès à undefined qui représentent ~15 % des erreurs runtime dans les codebases TypeScript.

#### Imports de types

**UTILISEZ** des imports de types uniquement (type-only) pour les types :

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**Pourquoi** : permet un meilleur tree-shaking et évite l'usage runtime accidentel d'imports de types.

#### Interface vs Type

| Utiliser Interface | Utiliser Type |
|---------------|----------|
| API publiques extensibles | Types union, types mappés |
| Contrats de classes | Signatures de fonctions, tuples |
| Formes d'objets extensibles | Transformations de types complexes |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### Conventions de nommage

| Catégorie | Convention | Exemple |
|----------|------------|---------|
| **Interfaces** | PascalCase, sans préfixe | `PlatformAdapter`, `IdiomarkFile` |
| **Types** | PascalCase, sans préfixe | `FetchOptions`, `AuthConfig` |
| **Classes** | PascalCase | `IdiomarkExtractor`, `RateLimiter` |
| **Fonctions/Méthodes** | camelCase | `fetchContent()`, `normalize()` |
| **Constantes** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT` |
| **Membres privés** | camelCase avec # | `#cache`, `#authManager` |
| **Noms de fichiers** | kebab-case | `platform-adapter.ts`, `rate-limiter.ts` |

**Exception** : les paramètres de types génériques utilisent une lettre majuscule unique `T`, `K`, `V` ou un descriptif `TConfig`, `TOptions`.

### Organisation du code

#### Structure de fichiers par paquet

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel exports

Les API publiques DOIVENT être exportées via un fichier barrel (`src/index.ts`) :

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**Pourquoi** : fournit un point d'import unique aux consommateurs et permet une surface d'API publique explicite.

### Gestion des erreurs

#### Hiérarchie d'erreurs

Tous les paquets DOIVENT définir et lever des erreurs typées :

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### Pattern de gestion des erreurs

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### Patterns asynchrones

#### Toujours utiliser async/await

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### Promise.all pour les opérations parallèles

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### Promise.allSettled pour le best-effort

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### Commentaires et documentation

#### Quand commenter

| Type de commentaire | Quand l'utiliser |
|--------------|-------------|
| **JSDoc** | Toutes les API publiques |
| **En ligne** | Algorithmes complexes, logique non évidente |
| **TODO** | Contournements temporaires problématiques |
| **FIXME** | Bugs connus avec issues |
| **NOTE** | Décisions architecturales nécessitant du contexte |

#### Format JSDoc

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## Exigences de test {#testing-requirements}

### Objectifs de couverture

| Type de paquet | Objectif de couverture | Chemins critiques |
|--------------|-----------------|----------------|
| **Core** | 90 %+ | 100 % sur extraction, validation |
| **Adapters** | 80 %+ | 100 % sur normalize(), mocking de fetch() |
| **CLI** | 70 %+ | 100 % sur l'analyse des commandes |
| **Web** | 60 %+ | 100 % sur les routes API |

**Remarque** : la couverture est un plancher, pas un plafond. Une couverture élevée avec de mauvais tests est pire qu'une couverture plus faible avec d'excellents tests.

### Organisation des tests

#### Structure de fichiers

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### Catégories de tests

#### Tests unitaires

**Objectif** : tester des fonctions/classes individuelles de manière isolée

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### Tests d'intégration

**Objectif** : tester les interactions entre composants

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### Fixtures de test

#### Gestion des fixtures

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### Stratégie de mocking

#### Mocking HTTP

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### Mocking des adapters

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

#### Nommage des tests

Utilisez des noms de tests descriptifs qui décrivent le comportement :

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## Processus de revue de code {#code-review-process}

### Flux de revue

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### Vérifications automatiques (requises avant revue)

Toutes les PRs DOIVENT passer :

1. **Pipeline CI** - Tous les tests passent sur toutes les cibles OS
2. **Vérification de types** - `pnpm -r type-check` avec zéro erreur
3. **Lint** - `pnpm -r lint` avec zéro avertissement (ou exceptions documentées)
4. **Build** - `pnpm -r build` produit des artefacts valides
5. **Couverture** - La couverture ne diminue pas (les exceptions requièrent une justification)

### Critères de revue

#### Indispensable (bloquant)

- **Exactitude** : le code fait ce qu'il prétend faire
- **Sécurité de types** : aucun type `any` sans justification documentée
- **Gestion des erreurs** : gestion d'erreurs correcte pour tous les chemins d'échec
- **Tests** : les tests couvrent les nouvelles fonctionnalités
- **Documentation** : les API publiques ont des commentaires JSDoc

#### Souhaitable (non bloquant)

- **Performance** : aucune régression de performance évidente
- **Cohérence** : respecte les patterns existants du codebase
- **Lisibilité** : le code est facile à comprendre
- **Maintenabilité** : facile à modifier à l'avenir

### SLA de réponse aux revues

| Demandeur | SLA du relecteur | SLA de suivi |
|-----------|--------------|---------------|
| Core Team | 24 heures | 8 heures après correction |
| Communauté | 48 heures | 24 heures après correction |
| Urgent (Hotfix) | 2 heures | 1 heure après correction |

### Format de revue

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## Exigences de documentation {#documentation-requirements}

### Types de documentation

| Type | Emplacement | Fréquence de mise à jour | Responsable |
|------|----------|------------------|-------|
| **Documentation API publique** | `packages/*/README.md` | À chaque changement d'API | Propriétaire du paquet |
| **Documentation d'architecture** | `docs/engineering/` | Par décision | Core team |
| **Runbooks** | `docs/operations/` | Par incident | Ops team |
| **Guide de contribution** | `contributing.md` | Trimestriel | Core team |
| **Changelog** | `CHANGELOG.md` | Par release | Release manager |

### Standards de documentation

#### Structure des README

Chaque paquet DOIT avoir un README contenant :

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### Standards de documentation API

Toutes les API publiques DOIVENT documenter :

1. **Objectif** - Ce que fait l'API
2. **Paramètres** - Avec types et descriptions
3. **Valeur de retour** - Avec type et description
4. **Erreurs levées** - Types d'erreurs et conditions
5. **Exemple** - Extrait de code d'usage
6. **Performance** - Complexité temps/espace lorsque pertinent

#### Architecture Decision Records

Les ADRs DOIVENT suivre le modèle :

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## Standards de performance {#performance-standards}

### Objectifs de performance

| Composant | Objectif | Mesure | Seuil d'alerte |
|-----------|--------|-------------|----------------|
| **Extraction CLI** | &lt; 30 s pour 1000 éléments | Temps de bout en bout | &gt; 60 s |
| **Récupération adapter** | &lt; 5 s par 100 éléments | Durée de la requête | &gt; 10 s |
| **Normalisation** | &lt; 100 ms par élément | Temps CPU | &gt; 200 ms |
| **Analyse** | &lt; 60 s par 10k caractères | LLM + traitement | &gt; 120 s |
| **Réponse web** | &lt; 200 ms p95 | Temps de réponse API | &gt; 500 ms |
| **Démarrage à froid** | &lt; 3 s | Initialisation serveur | &gt; 5 s |

### Profiling des performances

#### Avant d'optimiser

1. **Mesurer d'abord** : utilisez le profiling intégré pour confirmer le goulot d'étranglement
2. **Vérifier l'impact** : l'optimisation affectera-t-elle plus de 5 % des utilisateurs ?
3. **Considérer la complexité** : l'optimisation vaut-elle son coût de maintenance ?

#### Outils de profiling

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### Bonnes pratiques de performance

#### Streaming pour les gros volumes

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### Batching pour les petites requêtes

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### Stratégie de cache

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## Standards de sécurité {#security-standards}

### Principes de sécurité

1. **Zero Trust** - Vérifier toutes les entrées, même celles des services internes
2. **Défense en profondeur** - Plusieurs couches de contrôles de sécurité
3. **Sécurisé par défaut** - Configurations sécurisées dès l'installation
4. **Moindre privilège** - Accès minimal requis pour la fonctionnalité

### Gestion des tokens

#### Ne jamais journaliser les tokens

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### Stockage des tokens

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token = 'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### Validation des entrées

#### Valider toutes les entrées externes

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### Gestion des dépendances

#### Audit des dépendances

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### Critères d'acceptation des dépendances

| Type de dépendance | Critères |
|-----------------|----------|
| **Production** | Maintenance active, licence compatible, politique de sécurité |
| **Développement** | Bien établie, dépendances minimales |
| **Peer** | Plage de versions requise documentée |

### Liste de contrôle sécurité

Avant de livrer, vérifiez :

- [ ] Aucun secret codé en dur dans le code
- [ ] Toutes les entrées utilisateur sont validées
- [ ] Les dépendances sont auditées et à jour
- [ ] L'authentification est correctement implémentée
- [ ] La limitation de débit est configurée
- [ ] Les messages d'erreur ne fuient pas d'informations sensibles
- [ ] CORS est correctement configuré pour les applications web
- [ ] Les dépendances acceptent les PRs Snyk/Dependabot

---

## Processus de release {#release-process}

### Versionnage

Nous suivons le **Semantic Versioning 2.0.0** :

- **MAJOR** - Breaking changes
- **MINOR** - Nouvelles fonctionnalités, compatibles ascendantes
- **PATCH** - Corrections de bugs, compatibles ascendantes

### Liste de vérification de release

#### Avant la release

- [ ] Tous les tests passent
- [ ] Objectifs de couverture atteints
- [ ] Documentation mise à jour
- [ ] CHANGELOG.md mis à jour
- [ ] Version incrémentée dans tous les paquets
- [ ] Audit de sécurité réussi

#### Release

- [ ] Tag git créé : `v{version}`
- [ ] GitHub release publiée
- [ ] Paquets publiés sur npm
- [ ] Registre mis à jour
- [ ] Annonces publiées

#### Après la release

- [ ] Surveiller les régressions (24 heures)
- [ ] Suivre les taux d'erreur
- [ ] Recueillir les retours utilisateurs
- [ ] Documenter tout problème

### Processus de hotfix

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

Les hotfixes contournent les SLA de revue normaux mais requièrent toujours :

- [ ] Tests ajoutés/mis à jour
- [ ] Au moins une approbation
- [ ] CHANGELOG mis à jour

### Plan de rollback

Chaque release doit disposer d'une procédure de rollback documentée :

1. **npm deprecate** - Marquer la version défectueuse
2. **Revert du commit** - Si possible, annuler le breaking change
3. **Hotfix** - Corriger en avançant si le revert n'est pas possible
4. **Communiquer** - Notifier les utilisateurs du contournement

---

## Annexe : référence rapide

### Commandes courantes

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### Configuration de l'éditeur

#### Paramètres VS Code (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### Extensions recommandées

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**Pour toute question sur ces standards, veuillez ouvrir une discussion ou contacter la core team.**
