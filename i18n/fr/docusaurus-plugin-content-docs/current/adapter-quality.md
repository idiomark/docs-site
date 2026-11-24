# Standards de qualité des adaptateurs

Ce document définit les critères de qualité que tous les adaptateurs Idiomark doivent remplir pour être acceptés dans le dépôt officiel.

## Vue d'ensemble {#overview}

Les adaptateurs Idiomark doivent respecter des standards de qualité stricts pour garantir fiabilité, sécurité et maintenabilité. Ces standards sont appliqués via des vérifications CI/CD automatisées et une revue de code manuelle.

## Liste de contrôle qualité

### 1. Implémentation de l'interface

- [ ] **Implémente l'interface BaseAdapter**
  - La propriété `name` est un identifiant chaîne unique
  - La méthode `authenticate()` renvoie `Promise<boolean>`
  - La méthode `fetchData()` renvoie `Promise<RawContent[]>`
  - La méthode `normalize()` renvoie `NormalizedContent`

```typescript
// Required interface implementation
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. Types TypeScript

- [ ] **Définitions de types complètes**
  - Tous les types de réponse API sont définis dans `types.ts`
  - Aucun type `any` utilisé (sauf pour le champ de données `raw`)
  - Mode strict activé dans `tsconfig.json`
  - Toutes les fonctions exportées ont des annotations de type
  - Les types génériques sont correctement contraints

```typescript
// Good: Properly typed
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Bad: Using any
interface APIResponse {
  data: any[]
}
```

- [ ] **Couverture de types** : 100 % (tout le code est typé)

### 3. Limitation de débit

- [ ] **La limitation de débit est implémentée**
  - Respecte les limites de débit documentées de la plateforme
  - Utilise un limiteur de débit configurable
  - Traite les en-têtes `Retry-After` lorsqu'ils sont présents
  - Implémente un backoff exponentiel pour les réessais

```typescript
// Required rate limiting
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutes
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Always rate limit
    // ... fetch data
  }
}
```

### 4. Gestion des erreurs

- [ ] **Gestion d'erreurs complète**
  - Tous les appels API encapsulés dans try/catch
  - Types d'erreurs spécifiques pour les différents modes de défaillance
  - Les erreurs d'authentification sont distinguées des erreurs de limite de débit
  - Les erreurs réseau sont journalisées et retentées le cas échéant
  - L'utilisateur reçoit des messages d'erreur clairs

```typescript
// Required error types
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **Liste de contrôle de gestion des erreurs** :
  - [ ] 401 Unauthorized -> `AuthError` avec message clair
  - [ ] 403 Forbidden -> `AuthError` avec détails de permission
  - [ ] 429 Too Many Requests -> `RateLimitError` avec délai de réessai
  - [ ] Erreurs serveur 5xx -> `NetworkError` (réessayable)
  - [ ] Échecs réseau -> `NetworkError` (réessayable)
  - [ ] Réponses malformées -> erreur de validation avec détails

### 5. Couverture de tests

- [ ] **Couverture de tests > 80 %**
  - Tests unitaires pour toutes les méthodes publiques
  - Tests d'intégration pour les appels API (quand possible)
  - Tests des chemins d'erreur
  - Couverture des cas limites

```bash
# Required test commands
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **Exigences de tests** :
  - [ ] Toutes les méthodes ont des tests unitaires
  - [ ] Le flux d'authentification est testé
  - [ ] La normalisation des données est testée avec diverses entrées
  - [ ] Les cas d'erreur sont testés (401, 429, 500, erreurs réseau)
  - [ ] La limitation de débit est testée
  - [ ] Les cas limites sont testés (réponses vides, données malformées, etc.)

### 6. Documentation

- [ ] **README.md complet**
  - Nom de l'adaptateur et brève description
  - Types de données supportés (publications, commentaires, etc.)
  - Instructions de configuration de l'authentification
  - Lien vers la documentation API
  - Informations de limite de débit
  - Exemple de code d'usage
  - Référence des variables d'environnement
  - Section dépannage

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **Commentaires de code**
  - Toutes les méthodes publiques ont des commentaires JSDoc
  - La logique complexe est expliquée en commentaires
  - Les appels API externes sont documentés avec les URLs sources

### 7. Sécurité

- [ ] **Aucun identifiant codé en dur**
  - Pas de clés API, jetons ou mots de passe dans le code source
  - Utilisez des variables d'environnement pour tous les identifiants
  - Le fichier `.env.example` montre les variables requises

```typescript
// Good: Use environment variables
const token = process.env.MYPLATFORM_TOKEN

// Bad: Hardcoded credentials
const token = 'sk_live_abc123...'
```

- [ ] **Scan des secrets**
  - Toutes les PR sont analysées pour les secrets divulgués
  - Utilisez `gitleaks` ou un outil similaire
  - Ne commitez jamais de fichiers `.env`

- [ ] **Traitement des identifiants**
  - [ ] Les identifiants sont passés via le constructeur/la configuration
  - [ ] Les identifiants ne sont jamais journalisés
  - [ ] Les jetons sont validés avant usage
  - [ ] Les données sensibles sont masquées dans les messages d'erreur

### 8. Qualité de build

- [ ] **Compile sans avertissements**
  - La compilation TypeScript réussit avec `strict: true`
  - Aucun avertissement ESLint
  - Aucune dépendance inutilisée
  - Le package.json a les champs corrects

```bash
# Required build commands - all must succeed
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. Style de code

- [ ] **Suit les conventions du projet**
  - Nommage cohérent (camelCase pour les variables, PascalCase pour les types)
  - Indentation de 2 espaces
  - Points-virgules requis
  - Guillemets doubles pour les chaînes
  - Longueur de ligne max : 100 caractères

```typescript
// Good style
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Bad style
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. Performance

- [ ] **Récupération de données efficace**
  - Minimise les appels API
  - Utilise la pagination pour les grands jeux de données
  - Implémente le cache le cas échéant
  - Évite les récupérations de données redondantes

```typescript
// Good: Batch requests when possible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Bad: Sequential requests
for (const post of posts) {
  await this.fetchComments(post.id) // Slow!
}
```

- [ ] **Efficace en mémoire**
  - Stream les grandes réponses quand possible
  - Libère les ressources après usage
  - Évite les fuites mémoire (event listeners, timers)

### 11. Qualité des données

- [ ] **Normalisation des données appropriée**
  - Tous les champs requis sont renseignés
  - Les dates sont des chaînes ISO 8601
  - Le contenu textuel est nettoyé (HTML retiré, etc.)
  - Les métriques sont des nombres, pas des chaînes
  - Les informations d'auteur sont complètes

```typescript
// Required normalization format
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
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
  raw: any                        // Preserve original data
}
```

### 12. Métadonnées

- [ ] **Métadonnées du paquet**
  - Le `package.json` a tous les champs requis
  - La version suit semver
  - La description est claire et exacte
  - Les mots-clés incluent 'idiomark', 'adapter', le nom de la plateforme
  - Le champ repository pointe vers le dépôt Idiomark

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## Vérifications automatisées

### Pipeline CI/CD

Tous les adaptateurs sont automatiquement vérifiés en CI :

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### Script de validation

À exécuter avant de soumettre :

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## Critères de revue manuelle

### Liste de contrôle de revue de code

Les mainteneurs vérifieront manuellement :

1. **Architecture**
   - Séparation claire des responsabilités
   - Utilisation appropriée de l'injection de dépendances
   - Pas de duplication de code
   - Suit le template d'adaptateur

2. **Sécurité**
   - Validation des entrées
   - Encodage des sorties
   - Traitement sécurisé des identifiants
   - Pas de données sensibles dans les logs

3. **Documentation**
   - README clair avec exemples
   - Commentaires en ligne pour la logique complexe
   - Documentation API exacte
   - Guide de dépannage utile

4. **Tests**
   - Les tests couvrent les chemins nominaux
   - Les tests couvrent les chemins d'erreur
   - Les tests sont maintenables
   - Les données fictives sont réalistes

## Raisons de rejet courantes

| Problème | Pourquoi c'est important | Comment corriger |
|-------|----------------|------------|
| Identifiants codés en dur | Risque de sécurité | Utilisez des variables d'environnement |
| Gestion d'erreurs manquante | L'adaptateur plantera | Ajoutez try/catch avec erreurs spécifiques |
| Pas de limitation de débit | Dépassera les limites API | Implémentez un limiteur de débit |
| Faible couverture de tests | Les bugs atteindront les utilisateurs | Ajoutez davantage de tests |
| Types manquants | Erreurs à l'exécution | Ajoutez des types TypeScript |
| Pas de documentation | Les autres ne peuvent pas l'utiliser | Écrivez un README complet |
| Compile avec avertissements | Problèmes de qualité | Corrigez tous les avertissements |

## Template pour les nouveaux adaptateurs

Utilisez le template officiel d'adaptateur :

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

Le template inclut :

- Configuration TypeScript préconfigurée
- Exemples d'implémentation
- Scaffolding de tests
- Template de README
- Configuration CI/CD

## Ressources {#resources}

- [Guide d'implémentation d'adaptateurs](./contributing-adapters.md)
- [Interface PlatformAdapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [Exemples d'adaptateurs](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [Script de validation](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**Rappelez-vous** : les standards de qualité existent pour garantir que les adaptateurs Idiomark soient fiables, sécurisés et maintenables. En cas de doute, posez la question dans une GitHub Discussion ou une PR !
