# IdiomarkD v2 - Schémas d'évolution (travaux futurs)

**Statut :** Prévu - Non implémenté

Ce document décrit les fonctionnalités v2 prévues pour analyser l'**évolution** du code dans le temps via l'historique git.

---

## v1 vs v2

| Fonctionnalité | v1 (actuel) | v2 (prévu) |
|---------|--------------|-------------|
| **Entrée** | Fichiers de code statiques | Historique git, commits, PRs |
| **Analyse** | Comment vous écrivez le code | Comment vous modifiez le code |
| **Mesures** | Longueur des fonctions, nommage | Churn, taille des PR, temps de réponse |
| **Cas d'usage** | Profil comportemental | Schéma d'évolution |

---

## Fonctionnalités prévues

### 1. Détection des schémas de commits

Comment un développeur structure ses commits dans le temps.

**Mesures :**
- **Itératif vs Big-Bang** - Petits commits incrémentaux vs monolithiques
- **Fréquence des commits** - Commits par jour/semaine
- **Schémas horaires** - Quand committent-ils ?
- **Style des messages** - Messages de commit descriptifs ou brefs

**Exemples de schémas :**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. Analyse du churn

À quelle fréquence les développeurs modifient les fichiers.

**Mesures :**
- **Fichiers modifiés par commit** - Ciblé vs dispersé
- **Fréquence des revert** - À quelle fréquence ils annulent
- **Ré-édition le jour même** - Schémas du « je corrigerai plus tard »
- **Points chauds de fichiers** - Quels fichiers sont le plus touchés

**Exemples de schémas :**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. Style de collaboration PR/issue

Comment les développeurs interagissent dans la revue de code et le suivi des issues.

**Mesures :**
- **Taille des PR** - Lignes modifiées par PR
- **Réactivité aux revues** - Délai de réponse aux commentaires
- **Ratio d'auto-revue** - À quelle fréquence ils reviennent leurs propres PRs
- **Fréquence des PR en brouillon** - Travailler en public vs brouillon d'abord

**Exemples de schémas :**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. Délai de correction

À quelle vitesse les développeurs traitent les issues et bugs.

**Mesures :**
- **Temps de première réponse** - Vitesse de prise en charge
- **Temps de résolution** - Vitesse de correction complète
- **Taux de réouverture des bugs** - Qualité des corrections
- **Dérive des priorités** - Traitent-ils d'abord les problèmes à fort impact ?

**Exemples de schémas :**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. Évolution de la revue de code

Comment le style de revue évolue dans le temps.

**Mesures :**
- **Minutie des revues** - Commentaires par revue dans le temps
- **Évolution du ton** - De plus en plus strict, ou l'inverse ?
- **Nit Picks** - Problèmes récurrents soulevés
- **Reconnaissance de schémas** - Détectent-ils les problèmes récurrents ?

**Exemples de schémas :**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## Implémentation technique

### Dépendances requises

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### Nouvelle PEP : `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### Endpoint API

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## Sources de données

| Source | Méthode d'accès | Ce qu'elle fournit |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | Historique des commits, horodatages |
| **Git Diff** | `git show` | Modifications de fichiers par commit |
| **GitHub API** | `/repos/{owner}/{repo}/pulls` | Métadonnées des PR, revues |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | Activité des issues |

---

## Confidentialité et permissions

**Périmètre :** analyse uniquement de l'activité **publique** des dépôts publics.

**Ce qui n'est PAS analysé :**
- Dépôts privés (aucun accès sans authentification)
- Branches/PRs supprimées (limitation historique)
- Contenu des commits de contributeurs non publics
- Données sensibles dans les messages de commit (emails, tokens)

**Opt-out :** les utilisateurs peuvent exclure des dépôts ou des périodes spécifiques.

---

## Chemin de migration depuis la v1

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## Calendrier

**Cible :** après la livraison et la validation de la v1 (T2 2026)

**Prérequis :**
1. API v1 stable et en production
2. Retours utilisateurs sur l'exactitude comportementale de la v1
3. Stratégie de limite de débit de l'API GitHub validée
4. Décisions de stockage pour le cache de l'historique git

---

## À voir aussi

- [Documentation v1](./) - Fonctionnalités d'analyse statique actuelles
- [Référence API](/packages/idiomarkd/API_REFERENCE)
- Plan de recherche (en cours)
