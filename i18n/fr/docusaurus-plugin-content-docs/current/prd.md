# Idiomark — Document d'exigences produit

**Version** : 1.0.0
**Statut** : Brouillon
**Dernière mise à jour** : 2026-02-11
**Product Owner** : Équipe Idiomark

---

## Résumé exécutif

**Idiomark** est un protocole ouvert pour extraire, structurer et standardiser la personnalité et le style de communication humains pour les applications d'IA. Il se positionne comme « le standard manquant » de la couche personnalité post-inférence — un manque sur le marché à mesure que l'inférence IA devient une commodité.

### Énoncé de vision

> Devenir le standard de facto pour la représentation de la personnalité dans les applications d'IA, permettant aux systèmes d'IA de communiquer avec une voix authentique et personnalisée plutôt qu'avec des réponses d'entreprise génériques.

### Opportunité de marché

```
Current State:                          With Idiomark:
User → AI Model → Generic Response       User → AI Model → Idiomark Layer → "You-like" Response
```

**Intuition clé** : l'inférence IA devient rapidement une commodité (OpenRouter, etc.). La **couche personnalité post-inférence** est un marché ouvert sans standard établi.

---

## Table des matières

1. [Énoncé du problème](#problem-statement)
2. [Aperçu du produit](#product-overview)
3. [Public cible](#target-audience)
4. [Exigences produit](#product-requirements)
5. [Architecture technique](#technical-architecture)
6. [Stratégie de mise sur le marché](#go-to-market-strategy)
7. [Modèle économique](#business-model)
8. [Métriques de succès](#success-metrics)
9. [Feuille de route](#roadmap)
10. [Risques et atténuations](#risks--mitigations)

---

## Énoncé du problème {#problem-statement}

### Points douloureux actuels du marché

| Point douloureux | Description | Impact |
|------------|-------------|--------|
| **Réponses IA génériques** | Tous les assistants IA sonnent pareil — corporate, neutres, sans personnalité | Expérience utilisateur médiocre, manque de personnalisation |
| **Pas de standard de personnalité** | Chaque application construit son propre système de personnalité | Marché fragmenté, pas d'interopérabilité |
| **Intégration difficile** | Ajouter de la personnalité à l'IA exige un gros travail d'ingénierie de prompts | Coût de développement élevé |
| **Pas de portabilité** | Les personnalités ne peuvent pas passer d'une application/modèle à l'autre | Enfermement propriétaire |
| **Préoccupations de confidentialité** | Données utilisateurs éparpillées entre plateformes, sans contrôle | Risques de sécurité et de conformité |

### Solution proposée

**Idiomark** — un standard ouvert qui :
1. **Extrait** la personnalité des empreintes numériques existantes (Twitter, GitHub, Reddit, etc.)
2. **Standardise** la personnalité dans un format de fichier portable `.idiomark`
3. **S'intègre** à n'importe quel modèle d'IA via une simple injection de prompt
4. **Protège** la confidentialité des utilisateurs avec une extraction locale d'abord et un stockage chiffré facultatif

---

## Aperçu du produit {#product-overview}

### Proposition de valeur fondamentale

**« Votre personnalité, portable. Une IA qui sonne comme vous. »**

### Positionnement du produit

| Dimension | Positionnement |
|-----------|-------------|
| **Catégorie** | Infrastructure IA / Outil développeur |
| **Analogie principale** | « OAuth pour la personnalité » / « RSS pour les flux de personnalité » |
| **Stratégie open source** | Le jeu Red Hat + Docker — protocole ouvert, infrastructure propriétaire |
| **Fossé concurrentiel** | Effets de réseau issus de l'adoption du standard |

### Différenciateurs clés

| Fonctionnalité | Idiomark | Concurrents |
|---------|-----|-------------|
| Protocole ouvert | ✅ | ❌ |
| Extraction multi-plateformes | ✅ | Limité |
| Agnostique au modèle | ✅ | Propriétaire |
| Format portable | ✅ | ❌ |
| Confidentialité d'abord | ✅ | Variable |
| Adaptateurs communautaires | ✅ | ❌ |

---

## Public cible {#target-audience}

### Segments principaux

#### 1. Développeurs individuels (40 %)
- **Persona** : indie hackers, fondateurs solo, passionnés d'IA
- **Besoins** : intégration facile, outils gratuits/bon marché
- **Cas d'usage** : assistants IA personnels, projets parallèles, expérimentation

#### 2. PME (35 %)
- **Persona** : startups, petites entreprises tech, agences marketing
- **Besoins** : cohérence de la voix de marque, IA de support client
- **Cas d'usage** : extraction de personnalité de marque, bots de service client, génération de contenu

#### 3. Grandes entreprises (20 %)
- **Persona** : grandes entreprises, agences, plateformes
- **Besoins** : conformité, sécurité, passage à l'échelle, options marque blanche
- **Cas d'usage** : bases de connaissances d'entreprise, veille de marque, expérience client

#### 4. Contributeurs d'adaptateurs (5 %)
- **Persona** : développeurs open source, chasseurs de primes
- **Besoins** : documentation claire, rémunération équitable
- **Cas d'usage** : construire des adaptateurs de plateforme, contribuer au protocole

### Personas utilisateurs

#### Persona 1 : « Alex, le développeur indie »
- Âge : 28 ans
- Rôle : fondateur solo construisant des applications IA
- Objectifs : ajouter rapidement de la personnalité à ses apps, configuration minimale
- Points douloureux : ressources limitées, besoin de gains rapides
- Solution Idiomark : outil CLI + offre gratuite

#### Persona 2 : « Sarah, la responsable marketing »
- Âge : 34 ans
- Rôle : marketing dans une entreprise SaaS de taille moyenne
- Objectifs : garantir une voix de marque cohérente sur tous les points de contact IA
- Points douloureux : plusieurs outils IA aux sorties incohérentes
- Solution Idiomark : extraction de personnalité de marque + tableau de bord web

#### Persona 3 : « Jordan, l'ingénieur plateforme »
- Âge : 41 ans
- Rôle : responsable d'ingénierie en grande entreprise
- Objectifs : intégrer la personnalité à l'infrastructure IA existante
- Points douloureux : sécurité, conformité, échelle
- Solution Idiomark : option auto-hébergée + SLA entreprise

---

## Exigences produit {#product-requirements}

### Exigences fonctionnelles

#### FR1 : Extraction de personnalité
| ID | Exigence | Priorité | Statut |
|----|-------------|----------|--------|
| FR1.1 | Extraire de Twitter (tweets, réponses) | P0 | Planifié |
| FR1.2 | Extraire de GitHub (issues, PRs, commentaires) | P0 | Planifié |
| FR1.3 | Extraire de Reddit (posts, commentaires) | P0 | Planifié |
| FR1.4 | Authentification OAuth pour toutes les plateformes | P0 | Planifié |
| FR1.5 | Taille d'échantillon configurable (500-10 000+ mots) | P1 | Planifié |
| FR1.6 | Extraction incrémentale (mise à jour d'un Idiomark existant) | P2 | Planifié |
| FR1.7 | Prise en charge de saisie/téléversement manuels | P2 | Feuille de route |

#### FR2 : Analyse de personnalité
| ID | Exigence | Priorité | Statut |
|----|-------------|----------|--------|
| FR2.1 | Analyse de la voix (ton, formalité, humour, sarcasme) | P0 | Planifié |
| FR2.2 | Extraction de schémas (longueur des phrases, usage des emojis) | P0 | Planifié |
| FR2.3 | Détection de domaines d'expertise | P0 | Planifié |
| FR2.4 | Inférence de valeurs/croyances | P1 | Planifié |
| FR2.5 | Extraction de base de connaissances (entités, sujets) | P1 | Planifié |
| FR2.6 | Score de confiance pour toutes les métriques | P1 | Planifié |

#### FR3 : Format de fichier et stockage
| ID | Exigence | Priorité | Statut |
|----|-------------|----------|--------|
| FR3.1 | Format de fichier .idiomark basé sur JSON | P0 | Spécification terminée |
| FR3.2 | Gestion des versions et compatibilité ascendante | P0 | Spécification terminée |
| FR3.3 | Signature numérique pour l'intégrité | P1 | Planifié |
| FR3.4 | Prise en charge du chiffrement pour les profils sensibles | P1 | Feuille de route |
| FR3.5 | Outillage de validation | P1 | Planifié |

#### FR4 : Intégration à l'inférence
| ID | Exigence | Priorité | Statut |
|----|-------------|----------|--------|
| FR4.1 | Outil CLI pour l'inférence locale | P0 | Planifié |
| FR4.2 | SDK (JavaScript, Python) | P0 | Planifié |
| FR4.3 | Génération de prompt système | P0 | Spécification terminée |
| FR4.4 | Compatibilité agnostique au modèle | P0 | Spécification terminée |
| FR4.5 | Métriques de qualité des réponses | P2 | Feuille de route |
| FR4.6 | Prise en charge de l'inférence en streaming | P2 | Feuille de route |

#### FR5 : Expérience développeur
| ID | Exigence | Priorité | Statut |
|----|-------------|----------|--------|
| FR5.1 | CLI avec commandes extract/validate/serve | P0 | Planifié |
| FR5.2 | Tableau de bord web (extraction sans code) | P1 | En cours |
| FR5.3 | Framework d'adaptateurs pour les contributeurs | P0 | Spécification terminée |
| FR5.4 | Documentation complète | P0 | En cours |
| FR5.5 | Profils et cas d'usage d'exemple | P1 | Planifié |

### Exigences non fonctionnelles

#### NFR1 : Performance
| Exigence | Cible | Mesure |
|-------------|--------|-------------|
| Temps d'extraction | moins de 5 min pour 1 000 posts | Temps jusqu'au fichier .idiomark |
| Temps d'analyse | moins de 30 s par profil | Temps de traitement NLP |
| Taille du fichier | moins de 100 Ko en typique | JSON compressé |
| Latence API | moins de 500 ms p95 | Endpoint d'inférence |

#### NFR2 : Sécurité et confidentialité
| Exigence | Spécification |
|-------------|---------------|
| Consentement utilisateur | Acceptation explicite pour l'extraction |
| Minimisation des données | Ne collecter que les données nécessaires |
| Pas de stockage brut | Ne pas stocker les données brutes des plateformes de façon permanente |
| Droit à la suppression | Les utilisateurs peuvent supprimer leurs fichiers Idiomark |
| Scopes OAuth | Permissions minimales requises |
| Chiffrement | Facultatif pour les profils stockés |
| Conformité | Compatible RGPD, CCPA |

#### NFR3 : Compatibilité
| Exigence | Spécification |
|-------------|---------------|
| Node.js | >= 18.0.0 |
| Gestionnaire de paquets | pnpm >= 9.0.0 |
| Navigateurs | Navigateurs modernes (Chrome, Firefox, Safari, Edge) |
| Modèles IA | GPT-4, Claude, Llama, Mistral (testés) |

#### NFR4 : Fiabilité
| Exigence | Cible |
|-------------|--------|
| Disponibilité (services hébergés) | 99,5 % |
| Perte de données | 0 % |
| Temps de récupération | moins d'1 heure |

---

## Architecture technique {#technical-architecture}

### Composants système

```
┌─────────────────────────────────────────────────────────────┐
│                    Idiomark ECOSYSTEM                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Idiomark-CLI    │    │   Idiomark-API    │    │   Idiomark-REG    │  │
│  │   (Extract)  │───▶│   (Inference)│───▶│  (Registry)  │  │
│  │    Free      │    │     Paid     │    │    Freemium  │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         ↓                    ↓                    ↓         │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              OPEN SOURCE PROTOCOL                   │   │
│  │     (Spec + Reference Implementation)               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Structure des paquets (monorepo)

```
idiomark/
├── packages/
│   ├── core/          # Extraction, analysis, validation logic
│   ├── cli/           # Command-line interface
│   ├── sdk/           # Developer SDKs (JS, Python)
│   ├── adapters/      # Platform adapters (Twitter, GitHub, etc.)
│   ├── inference/     # Inference integration layer
│   └── web/           # Web dashboard (Next.js)
├── docs/              # Protocol specification
├── examples/          # Example .idiomark files
└── scripts/           # Build and deployment scripts
```

### Flux de données

```mermaid
sequenceDiagram
    participant User
    participant CLI as Idiomark CLI
    participant Adapter as Platform Adapter
    participant Analyzer as Personality Analyzer
    participant Output as .Idiomark File

    User->>CLI: idiomark extract --twitter
    CLI->>Adapter: OAuth authentication
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch content (N posts)
    Adapter-->>CLI: Raw data (JSON)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer->>Analyzer: Pattern extraction
    Analyzer->>Analyzer: Domain detection
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

---

## Stratégie de mise sur le marché {#go-to-market-strategy}

### Phase 1 : fondations (mois 1-3)

**Objectif** : établir le protocole comme standard crédible

| Tactique | Description | Responsable | Métrique |
|--------|-------------|--------|--------|
| Documentation | Spécification complète, guides, exemples | Tech | 10+ docs |
| CLI v1 | Extraction basique (Twitter, GitHub) | Eng | CLI fonctionnelle |
| Primes d'adaptateurs | Lancer le programme de primes | Com | 5 adaptateurs |
| Construction de communauté | GitHub, Twitter, Bluesky | Growth | 500 membres |

### Phase 2 : écosystème (mois 4-9)

**Objectif** : piloter l'adoption par l'expérience développeur

| Tactique | Description | Responsable | Métrique |
|--------|-------------|--------|--------|
| Tableau de bord web | Extraction de personnalité sans code | Product | 1 000 utilisateurs |
| Registre Idiomark | Partager et découvrir des personnalités | Product | 500 profils |
| Lancement SDK | SDK JavaScript et Python | Eng | 100 installations npm/semaine |
| Modèles d'intégration | Exemples prêts à l'emploi | DevRel | 10 modèles |
| Marketing de contenu | Articles de blog, tutoriels, vidéos | Growth | 20K vues |

### Phase 3 : croissance (mois 10-18)

**Objectif** : passer à l'adoption grand public

| Tactique | Description | Responsable | Métrique |
|--------|-------------|--------|--------|
| Fonctionnalités entreprise | Marque blanche, SSO, analytique | Product | 10 clients entreprise |
| API d'inférence | Inférence de personnalité managée | Eng | 10K requêtes/jour |
| Partenariats | S'intégrer aux plateformes IA | BizDev | 5 partenariats |
| Personnalité de marque | Se concentrer sur les cas d'usage entreprise | Marketing | 100 études de cas |

### Stratégie de canaux

| Canal | Type | Investissement | ROI attendu |
|---------|------|------------|--------------|
| GitHub (organique) | Open source | Élevé (temps) | Élevé (crédibilité) |
| Communautés dev | Reddit, HN, Bluesky | Moyen | Moyen (early adopters) |
| Marketing de contenu | Blog, YouTube, X | Moyen | Élevé (notoriété) |
| Relations développeurs | Conférences, ateliers | Moyen | Élevé (adoption) |
| Publicité payante | Google, sites dev | Faible | Faible (niche) |
| Partenariats | Plateformes IA | Faible | Élevé (distribution) |

---

## Modèle économique {#business-model}

### Sources de revenus

#### 1. Services managés (principal — 60 %)
**Idiomark Cloud** — extraction et inférence de personnalité hébergées

| Palier | Fonctionnalités | Prix | Cible |
|------|----------|-------|--------|
| Free | CLI uniquement, extraction locale | 0 $ | Développeurs individuels |
| Pro | Tableau de bord web, 100 extractions/mois | 29 $/mois | PME, professionnels |
| Business | 1 000 extractions/mois, accès API | 299 $/mois | Startups, agences |
| Enterprise | Illimité, marque blanche, SSO | Sur mesure | Grandes entreprises |

#### 2. Registre Idiomark (secondaire — 25 %)
**Place de marché des personnalités** — partager, découvrir et accorder des licences de personnalités

| Modèle | Description | Revenus |
|-------|-------------|---------|
| Hébergement gratuit | Personnalités publiques | 0 $ |
| Hébergement privé | Stockage personnel chiffré | 5 $/mois |
| Licence | Place de marché des personnalités de marque | Frais de 20 % |

#### 3. API d'inférence (tertiaire — 10 %)
**Personality-as-a-Service** — appliquer des personnalités à n'importe quel modèle IA

| Tarification | Description |
|---------|-------------|
| 0,001 $/requête | Facturation par inférence |
| Remises de volume | Paliers entreprise |

#### 4. Services entreprise (quaternaire — 5 %)
**Services professionnels** — implémentations personnalisées

| Service | Prix |
|----------|-------|
| Développement d'adaptateur personnalisé | 5 000 $+ |
| Déploiement sur site | 25 000 $+ |
| Formation et support | 200 $/heure |

### Économie unitaire

| Métrique | Cible |
|--------|--------|
| CAC (palier Pro) | 50 $ |
| LTV (palier Pro) | 350 $ |
| Délai de retour | moins de 2 mois |
| Marge brute | 80 %+ |

### Philosophie tarifaire

1. **Entonnoir freemium** — CLI gratuite → tableau de bord/API payants
2. **Protocole ouvert** — pas d'enfermement propriétaire, pas de coûts de bascule
3. **Tarification basée sur la valeur** — facturer la commodité, pas le protocole
4. **Compétitif face au développement interne** — moins cher que de construire en interne

---

## Métriques de succès {#success-metrics}

### Métrique étoile du nord

**« Extractions Idiomark actives mensuelles »** — mesure l'utilisation active du protocole

### Métriques produit

| Métrique | Mois 3 | Mois 6 | Mois 12 | Mois 18 |
|--------|---------|---------|----------|----------|
| MAU (extractions) | 100 | 1 000 | 10 000 | 50 000 |
| Étoiles GitHub | 500 | 2 000 | 5 000 | 10 000 |
| Téléchargements npm hebdo | 50 | 500 | 5 000 | 25 000 |
| Adaptateurs de plateforme | 5 | 10 | 20 | 50 |
| Utilisateurs payants | 0 | 50 | 500 | 5 000 |
| MRR | 0 $ | 1 500 $ | 15 000 $ | 150 000 $ |

### Métriques de qualité

| Métrique | Cible |
|--------|--------|
| Précision de la personnalité (évaluation humaine) | plus de 80 % |
| Correspondance de la qualité des réponses | plus de 75 % |
| Disponibilité API | plus de 99,5 % |
| Délai de correction des bugs | moins de 48 heures |
| Couverture de la documentation | plus de 90 % |

### Métriques communautaires

| Métrique | Cible |
|--------|--------|
| Étoiles GitHub | 500 (M3), 2 000 (M6), 5 000 (M12) |
| Contributeurs actifs | 10 (M6), 25 (M12), 50 (M18) |
| PRs d'adaptateurs/mois | 5 (M6), 10 (M12), 20 (M18) |

---

## Feuille de route {#roadmap}

### Phase 1 : fondations (mois 1-3) — ✅ En cours

**Livrables** :
- [x] Spécification du protocole v1.0
- [ ] Outil CLI (extract, validate, serve)
- [ ] Adaptateurs cœur (Twitter, GitHub, Reddit)
- [ ] Interface web basique
- [ ] Programme de primes d'adaptateurs
- [ ] Documentation initiale

**Critères de succès** : CLI fonctionnelle avec 3 adaptateurs de plateforme

### Phase 2 : écosystème (mois 4-9)

**Livrables** :
- [ ] Tableau de bord web (extraction sans code)
- [ ] Registre Idiomark (partage de personnalités)
- [ ] SDK JavaScript v1.0
- [ ] SDK Python v1.0
- [ ] API d'inférence (service managé)
- [ ] 10+ adaptateurs de plateforme
- [ ] Modèles d'intégration

**Critères de succès** : 1 000 utilisateurs actifs, 500 personnalités dans le registre

### Phase 3 : entreprise (mois 10-18)

**Livrables** :
- [ ] Fonctionnalités de personnalité de marque
- [ ] Déploiements en marque blanche
- [ ] Tableau de bord analytique
- [ ] Gestion d'équipes/personas
- [ ] SSO entreprise
- [ ] Option sur site
- [ ] SLAs et support

**Critères de succès** : 10 clients entreprise, 150 K$ de MRR

### Phase 4 : standardisation (mois 19+)

**Livrables** :
- [ ] Processus RFC pour les changements du protocole
- [ ] Modèle de gouvernance
- [ ] Programme de certification
- [ ] Partenariats industriels
- [ ] Intégration de la recherche académique

**Critères de succès** : standard industriel reconnu

---

## Risques et atténuations {#risks--mitigations}

### Risques techniques

| Risque | Impact | Probabilité | Atténuation |
|------|--------|-------------|-----------|
| Faible précision d'extraction | Élevé | Moyen | Amélioration ML continue, évaluation humaine |
| Changements d'API des plateformes | Moyen | Élevé | Abstraction des adaptateurs, maintenance communautaire |
| Défis de passage à l'échelle | Moyen | Moyen | Architecture serverless, limites de débit |
| Compatibilité des modèles | Faible | Faible | Conception agnostique au modèle |

### Risques de marché

| Risque | Impact | Probabilité | Atténuation |
|------|--------|-------------|-----------|
| Standard concurrent | Élevé | Moyen | Premier entrant, open source, communauté |
| Les fournisseurs d'IA ajoutent une personnalité native | Élevé | Faible | Partenariat, intégration, ajout de valeur |
| Faible adoption développeurs | Élevé | Moyen | DX excellente, primes, contenu |
| Réaction contre la confidentialité | Moyen | Faible | Conception axée confidentialité, transparence |

### Risques économiques

| Risque | Impact | Probabilité | Atténuation |
|------|--------|-------------|-----------|
| Défis de monétisation | Moyen | Moyen | Freemium, focus entreprise |
| Coûts d'infrastructure élevés | Moyen | Faible | Serverless, edge compute, cache |
| Acquisition de talents | Moyen | Moyen | Remote d'abord, rémunération compétitive |
| Changements réglementaires | Faible | Faible | Conformité dès la conception, revue juridique |

### Risques d'exécution

| Risque | Impact | Probabilité | Atténuation |
|------|--------|-------------|-----------|
| Glissement de périmètre | Moyen | Élevé | Feuille de route stricte, livraison par phases |
| Épuisement professionnel | Élevé | Moyen | Rythme soutenable, recrutement |
| Gestion de communauté | Moyen | Moyen | Code de conduite, modérateurs |
| Vulnérabilités de sécurité | Élevé | Faible | Audits de sécurité, primes aux bugs |

---

## Annexe

### A. Analyse concurrentielle

| Concurrent | Forces | Faiblesses | Différenciateur Idiomark |
|------------|-----------|------------|-------------------|
| Ingénierie de prompts personnalisée | Contrôle total | Effort élevé, pas de portabilité | Format standard |
| Character.AI | Excellente UX | Plateforme fermée, axée grand public | Développeurs d'abord, ouvert |
| Siloa | Approche par fine-tuning | Coûteux, spécifique au modèle | Agnostique au modèle |
| (Pas de concurrent direct pour un protocole ouvert) | - | - | Avantage de premier entrant |

### B. Hypothèses clés

1. L'inférence IA continuera de devenir une commodité
2. La demande d'IA personnalisée croîtra
3. Les développeurs préfèrent les standards ouverts à l'enfermement propriétaire
4. Les API des plateformes resteront accessibles
5. Les préoccupations de confidentialité augmenteront avec le temps

### C. Questions ouvertes

1. **Juridique** : les données de personnalité peuvent-elles être protégées par le droit d'auteur ?
2. **Technique** : comment gérer des personnalités en évolution ?
3. **Marché** : quel est le taux de conversion freemium optimal ?
4. **Communauté** : comment gouverner le protocole à long terme ?

### D. Définition de « terminé »

Une fonctionnalité est « terminée » lorsque :
- [ ] Le code a été relu par les pairs et fusionné
- [ ] Les tests couvrent plus de 80 %
- [ ] La documentation est complète
- [ ] Des exemples sont fournis
- [ ] La revue de sécurité est passée
- [ ] Les benchmarks de performance sont atteints

---

## Contrôle du document

| Version | Date | Auteur | Changements |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-11 | Équipe Idiomark | PRD initial |

**Prochaine revue** : 2026-03-11 (cadence de revue mensuelle)

---

*Ce PRD est un document vivant. Il évoluera à mesure que nous en apprendrons davantage des utilisateurs, du marché et de notre propre exécution.*
