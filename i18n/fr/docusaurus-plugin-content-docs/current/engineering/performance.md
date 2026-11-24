# Idiomark - Caractéristiques de performance

> **Dernière mise à jour** : 11/02/2026

:::note Planned tooling

La CLI opérationnelle `idiomark-ops` décrite sur cette page est **planifiée, pas encore publiée**. Les commandes ci-dessous documentent l'interface cible.

:::

> **Mainteneur** : Performance Team

## Table des matières

1. [Vue d'ensemble](#overview)
2. [Objectifs de performance](#performance-targets)
3. [Benchmarks](#benchmarks)
4. [Goulots d'étranglement](#bottlenecks)
5. [Stratégies d'optimisation](#optimization-strategies)
6. [Guide de profiling](#profiling-guide)
7. [Planification de capacité](#capacity-planning)

---

## Vue d'ensemble {#overview}

Ce document décrit les caractéristiques de performance du système Idiomark. Il s'adresse aux ingénieurs optimisant les performances et planifiant la capacité.

### Philosophie de performance

1. **Mesurer d'abord** - Ne jamais optimiser sans profiler
2. **Performance perçue par l'utilisateur** - Optimiser ce que les utilisateurs vivent
3. **Arbitrage coût-performance** - Équilibrer les coûts LLM avec la qualité
4. **Amélioration incrémentale** - De petits gains mesurables plutôt que de grandes réécritures

### Indicateurs clés de performance

| KPI | Objectif | Actuel | Statut |
|------|---------|----------|--------|
| **Temps d'extraction CLI (1000 éléments)** | &lt; 30 s | 18 s | ✅ |
| **Temps de réponse API (p95)** | &lt; 500 ms | 234 ms | ✅ |
| **Précision de l'analyse** | &gt; 0,8 de confiance | 0,85 | ✅ |
| **Taux de hits du cache** | &gt; 70 % | 87 % | ✅ |
| **Temps de récupération adapter** | &lt; 5 s/100 éléments | 2,3 s | ✅ |

---

## Objectifs de performance {#performance-targets}

### Objectifs de latence

Par composant :

| Composant | Objectif (p50) | Objectif (p95) | Objectif (p99) |
|-----------|----------------|----------------|----------------|
| **API - Extract** | 10 s | 25 s | 45 s |
| **API - Analyze** | 5 s | 12 s | 20 s |
| **API - Validate** | 100 ms | 300 ms | 500 ms |
| **CLI - Extract** | 15 s | 30 s | 60 s |
| **Récupération adapter** | 2 s | 4 s | 8 s |
| **Normalisation** | 50 ms | 100 ms | 200 ms |
| **Analyse LLM** | 3 s | 8 s | 15 s |
| **Lecture du cache** | 1 ms | 5 ms | 10 ms |
| **Écriture du cache** | 2 ms | 10 ms | 20 ms |

### Objectifs de débit

| Métrique | Objectif | Actuel | Statut |
|--------|---------|----------|--------|
| **Requêtes API/sec** | 1000 | 450 | ⚠️ |
| **Tâches workers/min** | 500 | 320 | ⚠️ |
| **Extractions simultanées** | 100 | 45 | ⚠️ |
| **Requêtes adapters/sec** | 5000 | 2800 | ⚠️ |

### Utilisation des ressources

| Ressource | Objectif | Seuil d'alerte |
|----------|---------|-----------------|
| **CPU serveur API** | &lt; 60 % | &gt; 80 % |
| **CPU workers** | &lt; 70 % | &gt; 90 % |
| **Mémoire** | &lt; 70 % | &gt; 85 % |
| **Connexions base de données** | &lt; 50 % | &gt; 80 % |
| **Mémoire du cache** | &lt; 60 % | &gt; 80 % |

---

## Benchmarks {#benchmarks}

### Performance d'extraction

#### Par taille d'échantillon

| Taille d'échantillon | Temps total | Temps de récupération | Temps d'analyse | Confiance |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3,2 s | 1,1 s | 2,1 s | 0,72 |
| 500 | 12,4 s | 4,2 s | 8,2 s | 0,84 |
| 1000 | 24,8 s | 8,5 s | 16,3 s | 0,87 |
| 2500 | 58,3 s | 21,2 s | 37,1 s | 0,89 |
| 5000 | 112,7 s | 42,5 s | 70,2 s | 0,91 |

**Commande de benchmark** :

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### Par plateforme

| Plateforme | 100 éléments | 500 éléments | 1000 éléments |
|----------|------------|------------|-------------|
| **GitHub** | 2,1 s | 8,4 s | 16,7 s |
| **Twitter** | 2,8 s | 11,2 s | 22,3 s |
| **Reddit** | 3,5 s | 14,1 s | 28,2 s |
| **Discord** | 2,5 s | 10,0 s | 20,0 s |

### Performance d'analyse

#### Par fournisseur

| Fournisseur | Modèle | 10k caractères | 50k caractères | 100k caractères | Coût |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4,2 s | 18,3 s | 37,1 s | 0,012 $ |
| **OpenAI** | GPT-4o | 3,8 s | 16,5 s | 33,2 s | 0,015 $ |
| **Mock** | - | &lt; 1 s | &lt; 1 s | &lt; 1 s | 0 $ |

#### Performance du chunking

| Taille du texte | Sans chunking | Avec chunking | Gain |
|-----------|-----------------|---------------|----------|
| 15k caractères | 4,2 s | 4,2 s | 1,0x |
| 50k caractères | 18,3 s | 21,1 s | 0,87x |
| 100k caractères | Timeout | 42,3 s | 2,0x+ |
| 250k caractères | Timeout | 98,2 s | 3,0x+ |

**Remarque** : le chunking ajoute de la surcharge mais permet de traiter de grands textes.

### Performance du cache

#### Taux de hits par charge de travail

| Charge de travail | Taux de hits | Taux de miss | Latence moyenne |
|----------|-----------|-----------|-------------|
| **Requêtes répétées** | 94 % | 6 % | 45 ms |
| **Nouvelles requêtes** | 12 % | 88 % | 2,1 s |
| **Mixte** | 67 % | 33 % | 723 ms |

#### Taille du cache vs taux de hits

| Taille du cache | Taux de hits | Mémoire utilisée |
|------------|-----------|-------------|
| 100 clés | 23 % | 12 Mo |
| 1 000 clés | 45 % | 120 Mo |
| 10 000 clés | 68 % | 1,2 Go |
| 100 000 clés | 87 % | 12 Go |

### Performance des adapters

#### Adapter GitHub

| Opération | 100 éléments | 500 éléments | 1000 éléments |
|-----------|------------|------------|-------------|
| **Fetch** | 1,1 s | 4,2 s | 8,5 s |
| **Normalize** | 45 ms | 180 ms | 350 ms |
| **Total** | 1,15 s | 4,4 s | 8,9 s |

**Comportement de limitation de débit** :

| Niveau | Limite | Temps de réinitialisation | Temps d'un lot complet |
|------|-------|------------|-----------------|
| Non authentifié | 60/h | 1 heure | 60+ heures |
| Authentifié | 5000/h | 1 heure | &lt; 1 heure |

#### Adapter Twitter

| Opération | Gratuit | Basic | Pro |
|-----------|-------|-------|------|
| **Limite de débit** | 15/15 min | 100/jour | 300/3 h |
| **100 éléments** | 100+ min | 15 min | 5 min |
| **1000 éléments** | 1000+ min | 150 min | 50 min |

---

## Goulots d'étranglement {#bottlenecks}

### Goulots d'étranglement actuels (par impact décroissant)

#### 1. Latence des API LLM (~60 % du temps d'extraction)

**Impact** : élevé
**Concerné** : toutes les extractions
**Cause racine** : les appels aux API LLM sont limités par le réseau et ont une latence variable

**Atténuation** :
- Utiliser des modèles plus rapides pour l'analyse initiale
- Implémenter l'analyse en streaming
- Mettre en cache les résultats intermédiaires
- Envisager des modèles locaux pour les patterns courants

#### 2. Limitation de débit des adapters (~25 % du temps d'extraction)

**Impact** : moyen-élevé
**Concerné** : les extractions volumineuses
**Cause racine** : limites de débit des API de plateformes

**Atténuation** :
- Un meilleur cache réduit les appels API
- Extraction parallèle entre les sources
- Ordonnancement conscient des limites de débit
- Implémenter des services proxy pour les besoins à haut volume

#### 3. Traitement séquentiel (~10 % du temps d'extraction)

**Impact** : moyen
**Concerné** : les extractions multi-sources
**Cause racine** : les sources sont traitées séquentiellement

**Atténuation** :
- Exécution parallèle des adapters
- Files de tâches indépendantes par source
- Parallélisation agressive des opérations indépendantes

#### 4. Utilisation mémoire pour les grands textes (~5 % d'impact)

**Impact** : faible-moyen
**Concerné** : les ensembles de contenu très volumineux
**Cause racine** : tout le contenu est chargé en mémoire

**Atténuation** :
- Traitement du contenu en streaming
- Traitement par chunks
- Fichiers mappés en mémoire pour les très grands jeux de données

### Goulots identifiés vs réels

Parfois le goulot d'étranglement n'est pas là où on l'attend :

| Goulot attendu | Goulot réel | Résolution |
|---------------------|-------------------|-------------|
| Analyse LLM | Récupération adapter | Mise en cache implémentée |
| E/S du cache | Latence réseau | Réduction des consultations du cache |
| Traitement | Garbage collection | Optimisation de l'allocation d'objets |

---

## Stratégies d'optimisation {#optimization-strategies}

### Optimisations à fort impact

#### 1. Extraction parallèle

**Avant** : traitement séquentiel des sources

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**Après** : traitement parallèle des sources

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**Impact** : 3 à 5x plus rapide pour plusieurs sources

#### 2. Mise en cache agressive

**Stratégie** : mettre en cache à plusieurs niveaux

```typescript
// L1: In-memory (process)
const l1 = inMemoryCache.get(key);
if (l1) return l1;

// L2: Redis (cross-process)
const l2 = await redis.get(key);
if (l2) {
  inMemoryCache.set(key, l2);
  return l2;
}

// L3: Compute and cache
const result = await compute();
await redis.set(key, result);
inMemoryCache.set(key, result);
return result;
```

**Impact** : taux de hits de 70 à 90 % pour les requêtes courantes

#### 3. Batching des requêtes adapters

**Avant** : un appel API par élément

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**Après** : appels API par lots

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**Impact** : 5 à 10x plus rapide pour les opérations en masse

### Optimisations à impact moyen

#### 4. Lazy loading

**Stratégie** : charger les adapters uniquement lorsque nécessaire

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**Impact** : démarrage du CLI 30 % plus rapide

#### 5. Analyse en streaming

**Stratégie** : traiter les chunks au fur et à mesure de leur arrivée

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**Impact** : meilleure UX, latence perçue 20 % plus faible

#### 6. Pooling de connexions

**Stratégie** : réutiliser les connexions HTTP

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**Impact** : 15 à 25 % plus rapide pour les requêtes répétées

### Optimisations à faible impact

#### 7. Optimisation des chaînes

**Avant** : concaténation de chaînes dans des boucles

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**Après** : jointure de tableau

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**Impact** : 5 à 10 % plus rapide pour les grands textes

#### 8. Réutilisation d'objets

**Stratégie** : réutiliser les objets plutôt que d'en créer de nouveaux

```typescript
// Object pool for frequent operations
const objectPool = new Map<string, NormalizedContent>();

function getOrCreate(id: string): NormalizedContent {
  if (!objectPool.has(id)) {
    objectPool.set(id, createNormalizedContent());
  }
  return objectPool.get(id)!;
}
```

**Impact** : 10 à 20 % de pression GC en moins

---

## Guide de profiling {#profiling-guide}

### Profiling intégré

#### Profiling du CLI

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### Profiling de l'API

```bash
# Enable profiling
idiomark-ops profile enable --service api

# Generate report
idiomark-ops profile report --last 1h

# Output:
# POST /extract: 234ms p95 (45% requests)
# POST /analyze: 5.6s p95 (30% requests)
# GET /health: 5ms p95 (25% requests)
```

### Profiling Node.js

#### Profiling CPU

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### Profiling du tas

```bash
# Take heap snapshot
node --heap-prof script.js

# Analyze heap
clinic heapprofiler -- script.js
```

#### Flame graphs

```bash
# Generate flame graph
0x -p $(pgrep node) --output flamegraph.svg

# Analyze hot paths
# Look for wide bars (most time spent)
# Look for deep stacks (many function calls)
```

### Profiling de la base de données

#### Requêtes lentes

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### Analyse de requêtes

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### Profiling du cache

#### Statistiques du cache

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### Analyse des clés du cache

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## Planification de capacité {#capacity-planning}

### Modèle de scalabilité

#### Croissance des requêtes

En supposant une croissance de 20 % d'un mois sur l'autre :

| Mois | Requêtes/jour | RPS en pointe | Nœuds nécessaires |
|-------|---------------|------------|--------------|
| Actuel | 100K | 50 | 5 |
| +1 mois | 120K | 60 | 6 |
| +3 mois | 173K | 86 | 9 |
| +6 mois | 299K | 150 | 15 |
| +12 mois | 891K | 445 | 45 |

#### Croissance du stockage

| Type de données | Par utilisateur | Taux de croissance | Projection à 12 mois |
|-----------|-----------|--------------|---------------------|
| Fichiers Idiomark | 50 Ko | 20 % MoM | 500 Go |
| Données de cache | 100 Ko | 30 % MoM | 2 To |
| Journaux | 10 Mo/jour | 10 % MoM | 4 To |

### Seuils de scalabilité

#### Déclencheurs de scalabilité horizontale

| Métrique | Déclencheur | Action |
|--------|----------|--------|
| **CPU** | &gt; 70 % soutenu | Ajouter des réplicas |
| **Mémoire** | &gt; 75 % soutenu | Ajouter des réplicas ou mettre à niveau |
| **Profondeur de file** | &gt; 1000 | Ajouter des workers |
| **Connexions** | &gt; 80 % du max | Scaler la base de données |

#### Déclencheurs de scalabilité verticale

| Métrique | Déclencheur | Action |
|--------|----------|--------|
| **CPU d'un seul nœud** | &gt; 90 % | Mettre à niveau le type d'instance |
| **Limité par les E/S** | Attente E/S élevée | Passer à un stockage optimisé SSD |
| **Mémoire par requête** | En croissance | Profiler pour détecter les fuites |

### Modélisation des coûts

#### Coût LLM par extraction

| Taille d'échantillon | Anthropic | OpenAI | Mixte |
|-------------|------------|---------|--------|
| 100 | 0,008 $ | 0,012 $ | 0,010 $ |
| 500 | 0,032 $ | 0,048 $ | 0,040 $ |
| 1000 | 0,064 $ | 0,096 $ | 0,080 $ |
| 5000 | 0,32 $ | 0,48 $ | 0,40 $ |

**Stratégies d'optimisation des coûts** :
- Utiliser des modèles plus petits pour l'analyse initiale
- Mettre en cache agressivement
- Regrouper les analyses lorsque possible
- Envisager des modèles locaux pour les besoins à haut volume

#### Décomposition des coûts d'infrastructure

| Composant | Coût mensuel | Par 1K requêtes |
|-----------|---------------|-------------------|
| **Serveurs API** | 1 200 $ | 0,24 $ |
| **Workers** | 800 $ | 0,16 $ |
| **Base de données** | 600 $ | 0,12 $ |
| **Cache** | 300 $ | 0,06 $ |
| **API LLM** | 2 000 $ | 0,40 $ |
| **Total** | 4 900 $ | 0,98 $ |

---

## Tests de performance

### Tests de charge

#### Configuration K6

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained
    { duration: '2m', target: 100 },  // Ramp up
    { duration: '5m', target: 100 },  // Sustained
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],     // <1% errors
  },
};

export default function() {
  const response = http.post(
    'https://api.idiomark.org/v1/analyze',
    JSON.stringify({
      texts: ['Sample text']
    }),
    { headers: { 'Content-Type': 'application/json' }}
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

**Exécuter le test de charge** :

```bash
k6 run load-test.js
```

### Tests de stress

#### Trouver le point de rupture

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### Tests d'endurance

#### Charge prolongée

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## Supervision des performances

### Supervision en temps réel

#### Tableau de bord des métriques

**URL** : https://grafana.idiomark.org/d/performance

**Panneaux clés** :
1. Carte de chaleur de la latence des requêtes
2. Taux d'erreur par point de terminaison
3. Tableau de bord de santé des adapters
4. Suivi des coûts LLM
5. Performance du cache

#### Alertes

| Métrique | Avertissement | Critique |
|---------|----------|----------|
| **Latence p95** | &gt; 500 ms | &gt; 1000 ms |
| **Taux d'erreur** | &gt; 0,5 % | &gt; 1 % |
| **Profondeur de file** | &gt; 1000 | &gt; 5000 |
| **Taux de hits du cache** | &lt; 60 % | &lt; 40 % |

### Détection des régressions de performance

#### Comparaison à la référence

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**Pour toute question sur les performances, contactez :** perf@idiomark.org
