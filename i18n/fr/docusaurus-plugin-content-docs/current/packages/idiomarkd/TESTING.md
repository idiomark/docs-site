# Guide de test d'IdiomarkD

Approche de test complète pour l'implémentation d'IdiomarkD (Idiomark for Developers).

## Stratégie de test

### Tests unitaires

**Emplacement** : `packages/core/src/__tests__/`

| Suite de tests | Objectif | Statut |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Compatibilité ascendante Idiomark → IdiomarkD | ✅ |
| extraction-idiomarkd.test.ts | Analyse comportementale à partir d'échantillons de code | ✅ |
| integration-idiomarkd.test.ts | Intégration indépendante de la plateforme | ✅ |
| scenarios-idiomarkd.test.ts | Validation de scénarios comportementaux | ✅ |

### Exécution des tests

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## Tests d'intégration

### Tests de l'API HTTP

Le serveur API IdiomarkD fonctionne sur le port 4000.

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**Vérification de l'état de santé :**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Endpoint analyze :**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**Réponse attendue :**

- Statut : 200
- Corps contenant `behavioral`, `confidence`, `sampleCount`, `meta`

**Cas d'erreur :**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### Tests du playground web

1. Démarrez tous les services :
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. Rendez-vous sur [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Cas de test :
   - [ ] Une entrée vide affiche une erreur de validation
   - [ ] Un fichier unique s'analyse correctement
   - [ ] Plusieurs fichiers fonctionnent
   - [ ] Les résultats s'affichent dans tous les onglets
   - [ ] Le bouton d'export fonctionne
   - [ ] Les états de chargement s'affichent correctement

### Liste de vérification manuelle

#### 1. Extraction d'échantillons de code

- [ ] Extraction depuis un dépôt public
- [ ] Extraction depuis un dépôt privé
- [ ] Extraction avec une taille d'échantillon personnalisée
- [ ] Extraction avec des extensions de fichiers spécifiques
- [ ] Extraction en excluant les fichiers de test
- [ ] Vérifier la gestion des erreurs pour les dépôts manquants

#### 2. Analyse comportementale

- [ ] Vérifier la détection du style cognitif
- [ ] Contrôler le calcul de la structure du code
- [ ] Valider l'extraction des conventions de nommage
- [ ] Examiner les schémas de gestion des erreurs
- [ ] Analyser l'approche des tests
- [ ] Contrôler le style de revue de code

#### 3. Validation du profil

- [ ] Valider par rapport au schéma IdiomarkD
- [ ] Vérifier la présence des champs obligatoires
- [ ] Vérifier les scores de confiance entre 0 et 1
- [ ] Contrôler la validité des valeurs d'énumération
- [ ] Valider l'exhaustivité de la couche comportementale

#### 4. Intégrations éditeur

- [ ] **VS Code** : charger un profil, vérifier la barre d'état, appliquer une transformation
- [ ] **Cursor** : charger un profil, vérifier l'injection dans les prompts
- [ ] **Copilot** : vérifier l'injection de configuration (API limitée)

## Tests de scénarios

### Styles cognitifs

| Style | Code attendu | Cas de test |
|--------|--------------|----------|
| iterative_refinement | Boucles avec raffinement progressif | ✅ |
| divide_conquer | Fonctions modulaires | ✅ |
| mvp_first | Implémentation simple d'abord | ✅ |
| spike_first | Prototypes expérimentaux | ⏳ |

### Structures de code

| Préférence | Schéma attendu | Cas de test |
|-----------|----------------|----------|
| Fonctionnel élevé (0.7+) | `.map()`, `.filter()` | ✅ |
| Fonctionnel faible (0.3-) | Boucles for | ✅ |
| Fonctions courtes (`<20`) | Fonctions à usage unique | ✅ |

### Conventions de nommage

| Convention | Variables | Types | Constantes |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### Gestion des erreurs

| Philosophie | Schéma | Cas de test |
|-----------|---------|----------|
| graceful_degradation | try-catch avec retours | ✅ |
| fail_fast | Validations précoces qui lèvent | ✅ |
| defensive | Vérifications de null partout | ⏳ |

### Approches des tests

| Tempérament | Schéma attendu | Cas de test |
|------------|----------------|----------|
| pragmatic_not_zealous | Tests du chemin principal | ✅ |
| tdd_zealot | Couverture complète avec mocks | ✅ |
| exploratory | Tests pendant le développement | ⏳ |

## Critères de validation

### Test réussi

- ✅ Tous les tests passent
- ✅ Les scores de confiance sont raisonnables (&gt; 0.5)
- ✅ Les dimensions comportementales correspondent à l'inspection manuelle
- ✅ Le profil se valide sans erreur

### À investiguer

- ⚠️ Confiance faible (`&lt; 0.5`)
- ⚠️ Schémas incohérents entre les échantillons
- ⚠️ Échecs de tests avec des profils valides

## Validation par de vrais développeurs

### Préparation

1. **Créer un plan de test**
   - Définir les scénarios de test
   - Préparer les dépôts de test
   - Fixer les critères de succès

2. **Recruter des testeurs**
   - Viser 3 à 5 développeurs
   - Varier les niveaux d'expérience
   - Inclure différentes spécialités

3. **Générer les profils initiaux**
   - Extraire depuis du code public
   - Créer les fichiers IdiomarkD
   - Documenter les niveaux de confiance

4. **Mener l'étude**
   - Période de test de 2 semaines
   - Mécanisme de retour quotidien
   - Points d'étape hebdomadaires

5. **Analyser les résultats**
   - Comparer généré et attendu
   - Recueillir les retours qualitatifs
   - Documenter les écarts

### Indicateurs de succès

- ✅ Code généré « qui sonne comme le mien » &gt; 80 %
- ✅ Préférences comportementales exactes &gt; 70 %
- ✅ Utilisation en production envisagée &gt; 60 %
- ✅ Satisfaction globale &gt; 3,5/5

## Suivi des problèmes

Documenter les problèmes découverts pendant les tests :

| Problème | Gravité | Description | Résolution |
|-------|----------|-------------|----------|
| Confiance faible | Élevée | Trop peu d'échantillons | Augmenter la taille de l'échantillon |
| Schémas erronés | Moyenne | Erreur d'analyse | Vérifier l'algorithme |
| Erreurs de validation | Faible | Non-conformité au schéma | Mettre à jour le validateur |
| Performance | Élevée | Extraction lente | Optimiser l'AST |

## Données de test

### Dépôts d'exemple

À utiliser pour les tests :

**Dépôts publics** :
- https://github.com/torvalds/linux - C, taille modérée
- https://github.com/torvalds/typescript - TypeScript, volumineux
- https://github.com/vitejs/vite - Schémas modernes
- https://github.com/facebook/react - Framework populaire

**Compte de test** :
- Créer un compte GitHub dédié aux tests
- Utiliser des dépôts de test pour éviter les conflits

## Intégration continue

À ajouter au pipeline CI/CD :

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
