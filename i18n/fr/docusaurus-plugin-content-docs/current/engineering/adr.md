# Architecture Decision Records (ADRs)

> **Dépôt** : Idiomark
> **Mainteneur** : Core Architecture Team
> **Dernière mise à jour** : 11/02/2026

---

## Qu'est-ce qu'un ADR ?

Les Architecture Decision Records (ADRs) documentent les décisions architecturales importantes d'un projet. Chaque ADR capture :

1. **Le contexte** - Le problème à résoudre
2. **La décision** - Ce que nous avons décidé de faire
3. **Les conséquences** - Résultats de la décision (positifs et négatifs)
4. **Les alternatives** - Ce que nous avons également envisagé

**Pourquoi les ADR sont importants** : les futurs mainteneurs (y compris votre futur vous) doivent comprendre pourquoi les choses ont été construites d'une certaine manière. Les ADR évitent l'« archéologie » — fouiller l'historique git pour comprendre l'intention.

---

## Table des matières

| ADR | Titre | Statut | Date |
|-----|-------|--------|------|
| [001](#adr-001) | Monorepo avec workspaces pnpm | Accepté | 15/01/2025 |
| [002](#adr-002) | Mode strict TypeScript pour tous les paquets | Accepté | 15/01/2025 |
| [003](#adr-003) | Classe de base Adapter avec infrastructure intégrée | Accepté | 20/01/2025 |
| [004](#adr-004) | Limitation de débit par token bucket | Accepté | 20/01/2025 |
| [005](#adr-005) | Stratégie de cache multi-niveaux | Accepté | 22/01/2025 |
| [006](#adr-006) | Zod pour la validation à l'exécution | Accepté | 25/01/2025 |
| [007](#adr-007) | Chunks pour l'analyse de textes volumineux | Accepté | 01/02/2025 |
| [008](#adr-008) | Cache en mémoire avec TTL | Accepté | 01/02/2025 |
| [009](#adr-009) | Pattern de registre d'adapters | Accepté | 05/02/2025 |
| [010](#adr-010) | Format de fichier Idiomark avec signatures numériques | Accepté | 10/02/2025 |
| [011](#adr-011) | Builds reproductibles | ✅ Accepté | 17/02/2026 |
| [012](#adr-012) | Confidentialité persistante (Double Ratchet) | ✅ Accepté | 17/02/2026 |

---

## ADR-001: Monorepo avec workspaces pnpm {#adr-001}

**Statut** : Accepté
**Date** : 15/01/2025
**Auteurs** : @idiomark-core-team
**Décideurs** : Core Team

### Contexte

Le projet Idiomark se compose de plusieurs paquets liés :
- Logique d'extraction centrale
- Adapters de plateformes (potentiellement 50+)
- Outillage CLI
- Interface web
- SDKs pour plusieurs langages

**Problème** : comment organiser ces paquets ?

### Décision

Utiliser un **monorepo pnpm** avec la structure suivante :

```
idiomark/
├── packages/
│   ├── core/           # Core extraction library
│   ├── cli/            # Command-line interface
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # Individual adapter packages
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # Inference integration
│   └── web/            # Next.js web app
├── pnpm-workspace.yaml
└── package.json
```

**Configuration clé** :

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### Conséquences

#### Positives

- **Source de vérité unique** : tout le code dans un seul dépôt
- **Outillage partagé** : une seule configuration ESLint, une seule configuration TypeScript
- **Commits atomiques** : modifier le core + les adapters dans une seule PR
- **Intégration plus facile** : cloner un seul dépôt pour tout obtenir
- **Développement local** : tester les adapters contre un core local
- **CI efficace** : Turbo peut optimiser les builds

#### Négatives

- **Clone initial plus long** : le dépôt complet est nécessaire même pour un travail limité aux adapters
- **Releases couplées** : les breaking changes nécessitent des bumps de version coordonnés
- **Complexité CI** : il faut n'exécuter les tests que pour les paquets concernés

### Alternatives envisagées

#### Multi-dépôts (chaque paquet séparé)

**Avantages** :
- Versionnage indépendant
- Clones plus rapides pour un travail sur un seul paquet
- Frontières de responsabilité plus claires

**Inconvénients** :
- Duplication de l'outillage (15+ fichiers package.json, configurations)
- Les changements inter-paquets nécessitent plusieurs PRs
- Développement local difficile (npm link nécessaire)
- Surcharge CI/CD plus élevée

**Pourquoi pas rejeté** : en réalité utilisé pour des projets séparés (par exemple si nous extrayons une bibliothèque d'outillage totalement indépendante), mais trop lourd pour des paquets fortement couplés.

#### Paquet unique

**Avantages** :
- Structure la plus simple
- Une seule dépendance à installer

**Inconvénients** :
- Impossible d'installer les adapters individuellement
- Pas de bénéfice de tree-shaking
- Dépendance tout-ou-rien

**Rejeté** : les utilisateurs devraient pouvoir installer uniquement les adapters dont ils ont besoin.

#### Lerna / Nx

**Avantages** :
- Outils monorepo matures
- Ensemble de fonctionnalités riche

**Inconvénients** :
- Dépendance supplémentaire
- Courbe d'apprentissage plus raide
- Les workspaces pnpm offrent les mêmes fonctionnalités

**Rejeté** : les workspaces pnpm sont natifs, plus simples, et suffisent.

### Décisions associées

- [ADR-012](#adr-012) : Turbo pour l'orchestration des builds
- ADR-013 : Changesets pour le versionnage (pas encore rédigé)

### Références

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: Mode strict TypeScript pour tous les paquets {#adr-002}

**Statut** : Accepté
**Date** : 15/01/2025
**Auteurs** : @idiomark-core-team

### Contexte

TypeScript propose plusieurs niveaux de strictesse. Plus de strictesse signifie intercepter plus de bugs à la compilation, mais potentiellement du code plus verbeux.

### Décision

Tous les paquets DOIVENT utiliser le **mode strict TypeScript** avec des options strictes supplémentaires :

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### Conséquences

#### Positives

- **Intercepte les bugs null/undefined** : `noUncheckedIndexedAccess` empêche l'accès à un tableau sur undefined
- **Meilleur support IDE** : plus de types signifie une meilleure autocomplétion
- **Auto-documentation** : les types servent de documentation en ligne
- **Refactoring serein** : modifier en confiance, sachant que le compilateur interceptera les problèmes
- **Meilleurs messages d'erreur** : des types plus précis mènent à des erreurs plus utiles

#### Négatives

- **Courbe d'apprentissage initiale** : les nouveaux contributeurs peuvent trouver le mode strict difficile
- **Types plus verbeux** : il faut parfois des annotations de type explicites
- **Temps de compilation plus longs** : la vérification de types supplémentaire ajoute de la surcharge
- **Plus de tests de types** : des tests sur le comportement au niveau des types peuvent être nécessaires

### Alternatives envisagées

#### TypeScript permissif (non strict)

**Avantages** :
- Plus rapide à écrire au début
- Moins de luttes avec le compilateur

**Inconvénients** :
- Erreurs runtime null/undefined fréquentes
- Refactoring moins fiable
- Faux sentiment de sécurité (vous avez des types, mais ils sont faibles)

**Rejeté** : les gains de sécurité valent la friction initiale.

#### JSDoc sans étape de build TS

**Avantages** :
- Aucune étape de build nécessaire
- Fonctionne avec du JS pur

**Inconvénients** :
- Vérification de types limitée
- Support outil médiocre
- Pas de programmation au niveau des types

**Rejeté** : nous voulons une sécurité de types complète, pas de simples indications de type.

---

## ADR-003: Classe de base Adapter avec infrastructure intégrée {#adr-003}

**Statut** : Accepté
**Date** : 20/01/2025
**Auteurs** : @idiomark-core-team

### Contexte

Nous prévoyons de supporter 50+ adapters de plateformes. Préoccupations communes à tous les adapters :
- Limitation de débit
- Cache
- Logique de retry
- Authentification
- Gestion des erreurs
- Collecte de métriques

**Problème** : comment éviter de dupliquer cette logique 50+ fois ?

### Décision

Créer une classe abstraite **BaseAdapter** qui fournit toute l'infrastructure commune :

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // High-level extract method with all infrastructure built-in
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // Abstract methods - platform-specific
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**Les auteurs d'adapters n'implémentent que 2 méthodes** :
- `fetchContent()` - Récupération des données spécifique à la plateforme
- `normalize()` - Transformation des données de la plateforme en `NormalizedContent`

### Conséquences

#### Positives

- **Réduction massive de code** : ~5000 lignes d'infrastructure implémentées une seule fois
- **Cohérence** : tous les adapters se comportent de manière identique
- **Barrière de contribution plus basse** : un nouvel adapter prend des heures, pas des jours
- **Mises à niveau faciles** : mettre à jour la classe de base, tous les adapters héritent des améliorations
- **Testabilité** : infrastructure testée une fois, pas 50 fois

#### Négatives

- **Complexité de la classe de base** : la classe de base est volumineuse (~2700 lignes)
- **Courbe d'apprentissage** : il faut comprendre l'architecture de la classe de base
- **Rigidité** : difficile de personnaliser un comportement non supporté par la classe de base
- **Risque d'objet divin** : la classe de base pourrait devenir trop monolithique

**Atténuation** : documentation et exemples approfondis pour les auteurs d'adapters.

### Alternatives envisagées

#### Composition (l'adapter possède un RateLimiter, n'étend pas la base)

**Avantages** :
- Plus flexible (les composants peuvent être échangés)
- Classes plus petites
- Plus facile à tester isolément

**Inconvénients** :
- Plus de boilerplate dans chaque adapter
- Implémentations incohérentes (certains peuvent oublier le retry)
- Mises à niveau plus difficiles (les changements touchent tous les adapters)

**Rejeté** : la composition est plus flexible mais mène à des implémentations incohérentes. Nous privilégions la cohérence à la flexibilité pour les adapters.

#### Mixins

**Avantages** :
- Fonctionnalités composables
- Possibilité de mélanger les capacités

**Inconvénients** :
- Le support des mixins TypeScript est maladroit
- Flux de contrôle plus difficile à comprendre
- Problèmes de collisions de noms

**Rejeté** : les mixins ajoutent de la complexité sans bénéfices clairs par rapport à l'approche par classe de base.

#### Génération de code par framework

**Avantages** :
- Tout le code visible dans le dépôt de l'adapter
- Pas de hiérarchie d'héritage

**Inconvénients** :
- Code généré difficile à personnaliser
- Les mises à niveau nécessitent une régénération
- Duplication dans l'historique git

**Rejeté** : nous préférons la réutilisation réelle du code à la génération.

### Décisions associées

- [ADR-004](#adr-004) : Limitation de débit par token bucket
- [ADR-005](#adr-005) : Cache multi-niveaux

### Références

- [Documentation du framework d'adapters](../adapter-framework.md)

---

## ADR-004: Limitation de débit par token bucket {#adr-004}

**Statut** : Accepté
**Date** : 20/01/2025
**Auteurs** : @idiomark-core-team

### Contexte

Les plateformes ont des limites de débit différentes :
- GitHub : 5000 requêtes/heure (authentifié)
- Twitter : variable selon le niveau (15/15 min gratuit, 300/3 h Pro)
- Reddit : 600 requêtes/min

**Problème** : comment respecter les limites de débit tout en maximisant le débit utile ?

### Décision

Implémenter l'algorithme **Token Bucket** pour la limitation de débit :

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // Calculate wait time
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**Caractéristiques clés** :
1. **Limites par point de terminaison** : limites différentes selon les endpoints
2. **Ajustement dynamique** : lecture des en-têtes de limite de débit pour ajuster les limites
3. **Prédiction d'attente** : indiquer à l'appelant exactement combien de temps attendre
4. **Tolérance aux rafales** : autoriser de courtes rafales jusqu'au maximum de tokens

### Conséquences

#### Positives

- **Allocation équitable** : toutes les requêtes obtiennent un accès équitable
- **Gestion des rafales** : peut gérer de courtes rafales sans blocage
- **Prévisible** : les temps d'attente sont connus à l'avance
- **Algorithme standard** : bien documenté, éprouvé
- **Pas d'effet troupeau tonitruant** : répartit les requêtes uniformément

#### Négatives

- **Nécessite la connaissance des limites** : il faut connaître les limites de la plateforme
- **Gaspillage de capacité** : les tokens non utilisés sont perdus (non cumulables indéfiniment)
- **Dépendance à l'horloge** : repose sur l'horloge système

**Atténuation** :
- Découverte automatique des limites depuis les en-têtes
- Valeurs par défaut conservatrices pour les plateformes inconnues

### Alternatives envisagées

#### Fenêtre fixe (réinitialisation à l'heure pile)

**Avantages** :
- Simple à implémenter
- Facile à comprendre

**Inconvénients** :
- Comportement en pics : rafales en début de fenêtre, pénurie en fin
- Inéquitable : la dernière requête avant réinitialisation gaspille toute la fenêtre

**Rejeté** : le token bucket offre une expérience plus fluide.

#### Journal à fenêtre glissante

**Avantages** :
- Limitation de débit plus précise
- Pas de rafales

**Inconvénients** :
- Mémoire plus élevée : il faut stocker tous les horodatages des requêtes
- CPU plus élevé : il faut purger les anciens horodatages

**Rejeté** : le token bucket est plus simple et suffisant pour notre cas d'usage.

#### Leaky Bucket

**Avantages** :
- Lisse le taux de requêtes

**Inconvénients** :
- Moins intuitif : basé sur une file plutôt que sur des tokens
- Moins flexible : plus difficile de configurer la tolérance aux rafales

**Rejeté** : le token bucket est plus intuitif pour la limitation de débit des API.

---

## ADR-005: Stratégie de cache multi-niveaux {#adr-005}

**Statut** : Accepté
**Date** : 22/01/2025
**Auteurs** : @idiomark-core-team

### Contexte

Les opérations de récupération des adapters sont coûteuses :
- Les appels API sont soumis à des limites de débit
- Les allers-retours réseau sont lents
- Certaines plateformes facturent par requête

**Problème** : comment minimiser les appels API redondants ?

### Décision

Implémenter un **cache à deux niveaux** (L1 + L2) :

```typescript
class CacheManager {
  // L1: In-memory LRU cache (fastest)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: Persistent cache (slower but survives restarts)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // Check L1 first
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // Fall back to L2
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // Promote to L1
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**Stratégie de clé de cache** : hachage déterministe des options de récupération

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**TTL par défaut** : 1 heure (configurable par adapter)

### Conséquences

#### Positives

- **Accélération spectaculaire** : les hits de cache sont instantanés face à un appel API
- **Pression réduite sur les limites de débit** : moins d'appels API réels
- **Économies** : moins d'appels API pour les plateformes payantes
- **Meilleure UX** : réponses plus rapides pour les requêtes répétées
- **Dégradation gracieuse** : L1 fonctionne même si L2 est indisponible

#### Négatives

- **Risque de données périmées** : les données en cache peuvent être obsolètes
- **Utilisation mémoire** : le cache L1 consomme de la mémoire
- **Complexité** : il faut gérer l'invalidation du cache
- **Démarrage à froid** : la première requête reste lente

**Atténuation** :
- TTL configurable
- API d'invalidation manuelle du cache
- Préchauffage du cache pour les requêtes courantes

### Alternatives envisagées

#### Cache en mémoire à un seul niveau

**Avantages** :
- Implémentation plus simple
- Plus rapide (pas de consultation L2)

**Inconvénients** :
- Perdu au redémarrage
- Pas de partage entre processus

**Rejeté** : L2 apporte la persistance et le partage inter-processus, ce qui vaut la complexité.

#### Cache persistant à un seul niveau

**Avantages** :
- Implémentation plus simple
- Les données survivent aux redémarrages

**Inconvénients** :
- Plus lent qu'en mémoire
- Latence plus élevée

**Rejeté** : L1 apporte un gain de vitesse significatif pour les données chaudes.

#### Pas de cache

**Avantages** :
- Données toujours fraîches
- Plus simple

**Inconvénients** :
- Beaucoup plus lent
- Gaspille les limites de débit
- UX médiocre pour les requêtes répétées

**Rejeté** : les bénéfices du cache sont trop importants pour être ignorés.

### Décisions associées

- [ADR-008](#adr-008) : Cache en mémoire avec TTL
- [ADR-003](#adr-003) : Adapter de base avec cache intégré

---

## ADR-006: Zod pour la validation à l'exécution {#adr-006}

**Statut** : Accepté
**Date** : 25/01/2025
**Auteurs** : @idiomark-core-team

### Contexte

Les fichiers Idiomark sont des données externes qui doivent être validées :
- Les fichiers peuvent être mal formés
- Les API externes peuvent renvoyer des données inattendues
- Les réponses des LLM peuvent ne pas correspondre au schéma attendu

**Problème** : comment valider les données à l'exécution ?

### Décision

Utiliser **Zod** pour toute validation à l'exécution :

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// Type inference
export type Voice = z.infer<typeof VoiceSchema>;

// Validation
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**Utilisation partout** :

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### Conséquences

#### Positives

- **Sécurité de types** : validation à l'exécution + types TypeScript depuis la même source
- **Erreurs détaillées** : Zod fournit des messages d'erreur clairs
- **Composable** : les schémas peuvent être combinés
- **Inférence** : dériver les types TypeScript à partir des schémas
- **Zéro dépendance** : Zod est léger

#### Négatives

- **Duplication de schémas** : il faut maintenir à la fois le schéma Zod et potentiellement les interfaces TypeScript
- **Surcharge à l'exécution** : la validation ajoute du temps CPU
- **Courbe d'apprentissage** : il faut apprendre l'API Zod

**Atténuation** :
- Utiliser l'inférence de types pour dériver les types des schémas
- Mettre en cache les résultats de validation là où les performances comptent

### Alternatives envisagées

#### Validation manuelle

**Avantages** :
- Pas de dépendance
- Contrôle total

**Inconvénients** :
- Beaucoup de boilerplate
- Source d'erreurs
- Messages d'erreur incohérents

**Rejeté** : les bénéfices de Zod l'emportent sur la dépendance.

#### io-ts

**Avantages** :
- Style de programmation fonctionnelle
- Plus mature

**Inconvénients** :
- API plus complexe
- Messages d'erreur moins bons
- Moins populaire

**Rejeté** : Zod a une meilleure ergonomie et de meilleurs messages d'erreur.

#### class-validator

**Avantages** :
- Basé sur les décorateurs
- Fonctionne avec les classes

**Inconvénients** :
- Nécessite class-transformer
- Lourd en décorateurs
- Pas type-first

**Rejeté** : l'approche schema-first de Zod est plus propre.

#### Pas de validation à l'exécution

**Avantages** :
- Le plus rapide
- Le plus simple

**Inconvénients** :
- Crashs runtime sur données mal formées
- Corruption silencieuse des données possible

**Rejeté** : les données externes DOIVENT être validées.

---

## ADR-007: Découpage en chunks pour l'analyse de textes volumineux {#adr-007}

**Statut** : Accepté
**Date** : 01/02/2025
**Auteurs** : @idiomark-core-team

### Contexte

Les LLM ont des limites de fenêtre de contexte :
- Claude 3 : ~200k tokens (~750k caractères)
- GPT-4 : ~128k tokens (~500k caractères)
- Les historiques utilisateurs volumineux peuvent dépasser ces limites

**Problème** : comment analyser un contenu plus grand que la fenêtre de contexte des LLM ?

### Décision

Implémenter un **découpage intelligent** aux frontières de phrases :

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // Find break point at sentence boundary
    let breakPoint = CHUNK_SIZE;

    // Look for sentence ending within last 500 chars
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**Stratégie d'analyse** :
1. Découper le texte aux frontières de phrases
2. Analyser chaque chunk indépendamment
3. Fusionner les résultats avec pondération par confiance
4. Gérer les zones de chevauchement par moyennage

### Conséquences

#### Positives

- **Gère toute taille** : peut analyser un texte de n'importe quelle taille
- **Préserve le contexte** : le chevauchement évite les artefacts de frontière
- **Parallélisable** : les chunks peuvent être analysés en parallèle
- **Qualité** : les frontières de phrases préservent le sens

#### Négatives

- **Fusion complexe** : il faut combiner les résultats intelligemment
- **Duplication par chevauchement** : certains contenus analysés deux fois
- **Coût** : plus de chunks = plus d'appels API
- **Effets de frontière** : les chunks peuvent perdre le contexte inter-phrases

**Atténuation** :
- Taille de chunk configurable
- Fusion intelligente des résultats avec pondération par confiance
- Analyse de synthèse après l'analyse par chunks

### Alternatives envisagées

#### Troncature

**Avantages** :
- Simple
- Pas de fusion nécessaire

**Inconvénients** :
- Perte de données
- Analyse incomplète

**Rejeté** : mieux vaut analyser toutes les données que tronquer.

#### Analyse en streaming

**Avantages** :
- Pas de découpage nécessaire
- Résultats en temps réel

**Inconvénients** :
- Non supporté par la plupart des LLM
- Gestion d'état complexe

**Rejeté** : les LLM ne supportent pas encore l'entrée en streaming.

#### Échantillonnage

**Avantages** :
- Plus rapide que l'analyse complète
- Moins d'appels API

**Inconvénients** :
- Peut manquer des patterns importants
- Image incomplète

**Rejeté** : pour l'analyse de personnalité, l'exhaustivité compte plus que la vitesse.

---

## ADR-008: Cache en mémoire avec TTL {#adr-008}

**Statut** : Accepté
**Date** : 01/02/2025
**Auteurs** : @idiomark-core-team

### Contexte

L'analyse par LLM est coûteuse :
- Coûts API par requête
- Limites de débit des fournisseurs de LLM
- Un même contenu peut être analysé plusieurs fois

**Problème** : comment mettre en cache les résultats d'analyse LLM ?

### Décision

Implémenter un **cache LRU en mémoire avec TTL** pour le `PersonalityAnalyzer` :

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // Check cache
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // Not in cache or expired, analyze
    const result = await this.performAnalysis(text, options);

    // Store in cache
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // Prune old entries
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**Stratégie de clé de cache** : hachage du texte + des options

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### Conséquences

#### Positives

- **Économies spectaculaires** : les requêtes répétées sont gratuites
- **Réponses plus rapides** : les hits de cache sont instantanés
- **Pression réduite sur les limites de débit** : moins d'appels API aux LLM
- **Implémentation simple** : aucune dépendance externe

#### Négatives

- **Utilisation mémoire** : le cache grandit avec l'usage
- **Résultats périmés** : un même texte peut produire des résultats différents au fil du temps
- **Lié au processus** : pas de partage entre processus
- **Perdu au redémarrage** : le cache n'est pas persisté

**Atténuation** :
- Le TTL garantit un rafraîchissement éventuel
- API d'invalidation manuelle
- Limites de taille de cache configurables

### Alternatives envisagées

#### Cache Redis

**Avantages** :
- Persiste entre les redémarrages
- Partagé entre processus
- Éviction LRU intégrée

**Inconvénients** :
- Dépendance externe
- Latence réseau
- Coût d'infrastructure

**Rejeté** : excessif pour un CLI mono-processus. Peut être ajouté plus tard si nécessaire.

#### Pas de cache

**Avantages** :
- Résultats toujours frais
- Plus simple

**Inconvénients** :
- Coûteux (coûts LLM)
- Lent
- Gaspille les limites de débit

**Rejeté** : les bénéfices en coût et en performance sont significatifs.

#### Cache basé sur des fichiers

**Avantages** :
- Persiste entre les redémarrages
- Pas de dépendance externe

**Inconvénients** :
- Plus lent qu'en mémoire
- Surcharge d'E/S
- Problèmes d'accès concurrent

**Rejeté** : le cache en mémoire suffit pour le cas d'usage actuel.

---

## ADR-009: Pattern de registre d'adapters {#adr-009}

**Statut** : Accepté
**Date** : 05/02/2025
**Auteurs** : @idiomark-core-team

### Contexte

Avec 50+ adapters prévus, nous avons besoin de :
- Un mécanisme de découverte
- Une supervision de santé
- Une agrégation de métriques
- Un chargement dynamique

**Problème** : comment gérer l'écosystème d'adapters ?

### Décision

Implémenter une classe **AdapterRegistry** centrale :

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Check if already instantiated
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // Get adapter info
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // Dynamic import
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // Create instance with auth
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**JSON du registre** :

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### Conséquences

#### Positives

- **Découverte centralisée** : un seul endroit pour trouver tous les adapters
- **Supervision de santé** : possibilité de vérifier la santé des adapters
- **Chargement dynamique** : charger les adapters à la demande
- **Agrégation de métriques** : collecter les métriques de tous les adapters
- **Tests faciles** : possibilité de mocker le registre dans les tests

#### Négatives

- **Point de défaillance central** : les problèmes du registre affectent tous les adapters
- **Complexité supplémentaire** : le registre doit être maintenu
- **Synchronisation** : le JSON du registre doit rester synchronisé avec le code

**Atténuation** :
- Génération du registre à partir du code
- Commandes CLI pour la gestion du registre
- Validation au chargement

### Alternatives envisagées

#### Import direct

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**Avantages** :
- Simple
- Dépendance directe

**Inconvénients** :
- Pas de découverte
- Pas de supervision de santé
- Difficile à mocker dans les tests

**Rejeté** : le registre fournit une infrastructure essentielle.

#### Système de plugins

**Avantages** :
- Découverte dynamique
- Auto-enregistrement

**Inconvénients** :
- Plus complexe
- Préoccupations de sécurité (code arbitraire)

**Rejeté** : excessif pour le cas d'usage des adapters.

---

## ADR-010: Format de fichier Idiomark avec signatures numériques {#adr-010}

**Statut** : Accepté
**Date** : 10/02/2025
**Auteurs** : @idiomark-core-team

### Contexte

Les fichiers Idiomark représentent des profils de personnalité. Les utilisateurs peuvent :
- Partager des fichiers Idiomark publiquement
- Vérifier l'authenticité des profils
- Détecter la falsification

**Problème** : comment garantir l'intégrité et l'authenticité des fichiers Idiomark ?

### Décision

Ajouter un champ optionnel de **signature numérique** au format de fichier Idiomark :

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**Processus de signature** :

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // Create canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // Create same canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**Champ de signature optionnel** : les fichiers Idiomark fonctionnent sans signatures, mais les fichiers signés apportent des garanties d'authenticité.

### Conséquences

#### Positives

- **Authenticité** : les utilisateurs peuvent vérifier le créateur du profil
- **Intégrité** : détecte toute falsification du profil
- **Confiance** : permet un partage de profils de confiance
- **Optionnel** : ne casse pas le flux de travail existant
- **Standard** : utilise des standards cryptographiques établis

#### Négatives

- **Gestion des clés** : les utilisateurs doivent gérer leurs clés
- **Complexité** : infrastructure cryptographique supplémentaire
- **Courbe d'apprentissage** : il faut comprendre la signature
- **Récupération** : des clés perdues signifient l'impossibilité de signer de nouveaux fichiers

**Atténuation** :
- Fonctionnalité optionnelle (non requise)
- Support outil (commandes de signature CLI)
- Documentation sur la gestion des clés

### Alternatives envisagées

#### Hachage seul

```typescript
hash: string; // SHA256 of content
```

**Avantages** :
- Détecte la falsification
- Plus simple
- Pas de gestion de clés

**Inconvénients** :
- Ne vérifie pas l'authenticité
- N'importe qui peut recalculer le hachage

**Rejeté** : la signature apporte des garanties d'authenticité.

#### Aucun mécanisme d'intégrité

**Avantages** :
- Plus simple

**Inconvénients** :
- Aucune garantie d'intégrité
- Falsification facile des profils

**Rejeté** : l'intégrité est importante pour des profils de confiance.

#### Vérification par blockchain

**Avantages** :
- Immuable
- Décentralisé

**Inconvénients** :
- Excessif
- Coûteux
- Complexe

**Rejeté** : la cryptographie traditionnelle suffit.

---

## ADR-011: Builds reproductibles {#adr-011}

**Statut** : ✅ Accepté
**Date** : 17/02/2026
**Auteurs** : @idiomark-core-team

### Contexte

Idiomark est open source, mais les utilisateurs ne peuvent pas vérifier que les paquets npm publiés correspondent au code source. Cela crée un déficit de confiance pour la sécurité de la chaîne d'approvisionnement.

### Décision

Implémenter des builds reproductibles avec une configuration déterministe et une vérification cryptographique :

1. Configuration `tsup` et TypeScript déterministe
2. Manifest de build avec hachages SHA-256 de tous les artefacts
3. Attestations SLSA via GitHub Actions
4. Commande de vérification CLI (`idiomark verify @idiomark/core`)

### Implémentation

- `tsup.config.base.ts` - Configuration de build déterministe
- `scripts/verify-build.mjs` - Vérification du build et génération du manifest
- Voir [la spécification complète de l'ADR-011](#adr-011)

### Conséquences

#### Positives

- Sécurité de la chaîne d'approvisionnement : les utilisateurs peuvent vérifier l'intégrité des paquets
- Confiance par défaut : les paquets publiés correspondent exactement au code source
- Piste d'audit : chaque release dispose d'une preuve cryptographique

#### Négatives

- Pas de minification : tailles de bundles plus importantes
- Complexité de build : scripts supplémentaires requis
- Ordre strict : les builds doivent s'exécuter dans un environnement cohérent

### Spécification complète

Voir [la spécification complète de l'ADR-011](#adr-011)

---

## ADR-012: Confidentialité persistante (Double Ratchet) {#adr-012}

**Statut** : ✅ Accepté
**Date** : 17/02/2026
**Auteurs** : @idiomark-core-team

### Contexte

Le chiffrement symétrique actuel avec des clés statiques signifie qu'une compromission de clé expose toutes les données passées et futures. Pour un protocole d'identité manipulant des profils de personnalité sensibles, la confidentialité persistante (forward secrecy) est essentielle.

### Décision

Implémenter l'algorithme Double Ratchet (Signal Protocol) pour un chiffrement basé sur des sessions :

1. Échange de clés Diffie-Hellman X25519
2. Dérivation de clé par message avec suppression automatique
3. Hiérarchie clé racine, clé de chaîne, clé de message
4. Support de la livraison de messages dans le désordre

### Implémentation

- `packages/core/src/crypto/ratchet.ts` - Implémentation Double Ratchet (16 tests ✅)
- `packages/sync/src/secure-sync.ts` - Wrapper SecureSyncSession (17 tests ✅)
- Dépendance `@noble/curves` pour X25519
- Voir [la spécification complète de l'ADR-012](#adr-012)

### Conséquences

#### Positives

- Confidentialité persistante : des clés compromises n'exposent pas les messages historiques
- Sécurité post-compromission : la sécurité peut se rétablir après une compromission
- Algorithme standard : basé sur le Signal Protocol éprouvé

#### Négatives

- Complexité : nettement plus complexe que le chiffrement symétrique
- Gestion d'état : l'état du ratchet doit être persisté et protégé
- Surcharge de performance : opérations DH à chaque étape du ratchet

### Spécification complète

Voir [la spécification complète de l'ADR-012](#adr-012)

---

## Modèle d'ADR

Pour créer un nouvel ADR, utilisez ce modèle :

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## Maintenance des ADR

### Changements de statut

Les ADR peuvent changer de statut :

- **Proposed** → **Accepted** : décision approuvée
- **Accepted** → **Deprecated** : décision plus recommandée mais toujours valide
- **Accepted** → **Superseded** : remplacée par un nouvel ADR (référencer le nouvel ADR)

### Mise à jour des ADR

Si une implémentation diffère d'un ADR :
1. Mettre à jour l'ADR pour refléter la réalité
2. Ajouter une note expliquant l'écart
3. Si l'écart est significatif, créer un nouvel ADR

### Retrait des ADR

Les ADR ne sont jamais supprimés. Lors du retrait :
1. Marquer le statut comme **Deprecated** ou **Superseded**
2. Ajouter une note sur le remplacement
3. Conserver pour référence historique

---

**Pour toute question sur ces décisions, veuillez ouvrir une issue ou une discussion.**
