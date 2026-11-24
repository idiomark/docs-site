---
title: Guide de versionnage du protocole
sidebar_label: Guide de versionnage
description: Comment Idiomark gère les versions et extensions du protocole
---

# Guide de versionnage du protocole

Ce document explique comment Idiomark gère les versions, les extensions et la documentation pour garantir clarté, stabilité et extensibilité.

## Aperçu

Idiomark suit un **modèle de versionnage à double voie** inspiré de standards industriels tels que les RFC IETF, les PEP Python et les EIP Ethereum :

1. **Versions du protocole central** — la spécification Idiomark fondatrice (versionnage sémantique)
2. **Propositions d'amélioration Idiomark (PEP)** — extensions et variantes du protocole central

## Versionnage du protocole central

### Versionnage sémantique

Le cœur d'Idiomark utilise le [versionnage sémantique 2.0.0](https://semver.org/) :

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (v1.0 → v2.0) : changements rupture de la spécification centrale
- **MINOR** (v1.0 → v1.1) : ajouts de fonctionnalités rétrocompatibles
- **PATCH** (v1.0.0 → v1.0.1) : corrections de bugs rétrocompatibles

### Cycle de vie des versions

Chaque version majeure/mineure suit ce cycle de vie :

```
Draft → Review → Stable → Superseded → Deprecated
```

| Statut         | Description                        | Niveau de support       |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | En développement actif           | Expérimental uniquement   |
| **Review**     | Fonctionnalités complètes, en attente de retours | Bêta-test |
| **Stable**     | Prêt pour la production, recommandé      | Support complet        |
| **Superseded** | Remplacé par une version plus récente          | Maintenance uniquement    |
| **Deprecated** | Fin de vie annoncée              | Correctifs de sécurité uniquement |

### Versions actuelles

| Version  | Statut     | Publiée   | Date EOL   |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Propositions d'amélioration Idiomark (PEP)

### Qu'est-ce qu'un PEP ?

Un **PEP** est un document de conception qui :

- étend le protocole Idiomark central pour des cas d'usage spécifiques
- maintient la compatibilité ascendante avec la spec du cœur
- déclare quelle(s) version(s) du protocole central il requiert
- possède sa propre version et son propre cycle de vie indépendants

### Numérotation des PEP

Les PEP sont numérotés séquentiellement à partir de 0 :

- **PEP-0** : Idiomark-Fun (Viral/Expérimental)
- **PEP-1** : IdiomarkD (Extension développement)
- **PEP-2** : IdiomarkH (Extension santé) [Draft]
- **PEP-3** : IdiomarkA (Extension analytique) [Draft]

### Structure d'un PEP

Chaque PEP suit ce modèle :

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### Workflow des statuts PEP

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| Statut        | Description                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Travail en cours, pas prêt pour la revue               |
| **Review**    | Proposition complète en attente de retours de la communauté         |
| **Final**     | Spécification acceptée et finalisée                 |
| **Active**    | Final + implémentation de référence activement maintenue |
| **Withdrawn** | Proposition retirée par son auteur                         |
| **Rejected**  | Proposition rejetée par la communauté                      |

### Types de PEP

| Type                | Objectif                     | Exemple              |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | Nouvelles fonctionnalités/extensions     | IdiomarkD, IdiomarkH           |
| **Informational**   | Schémas de conception, lignes directrices | Guide des bonnes pratiques |
| **Process**         | Changements de la gouvernance Idiomark   | Le processus PEP lui-même   |

## Stratégie de contrôle de version

### Pour le protocole central

**Structure du dépôt :**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**Règle d'immuabilité :**

- une fois qu'une version est marquée **Stable**, ses fichiers de spécification sont **immuables**
- les corrections de bugs vont dans des documents d'errata, pas dans la spec originale
- les changements rupture exigent une nouvelle version majeure

### Pour les PEP

**Structure du dépôt :**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**Versionnage :**

- chaque PEP a sa propre version (par ex. IdiomarkD v1.2)
- les PEP déclarent leur compatibilité avec les versions du protocole central
- exemple : `requires: Idiomark v1.0+` signifie « fonctionne avec la v1.0 et ultérieures »

## Navigation documentaire

### Structure du menu Docusaurus

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### Structure des URL

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## Comment proposer une nouvelle extension {#how-to-propose-a-new-extension}

### 1. Vérifier les PEP existants

Avant de créer un nouveau PEP, consultez les propositions existantes pour éviter les doublons.

### 2. Rédiger votre PEP

Utilisez le [modèle de PEP](./peps/template.md) pour structurer votre proposition.

### 3. Soumettre pour revue

Ouvrez une pull request avec votre ébauche de PEP dans `docs/whitepaper/peps/`.

### 4. Retours de la communauté

Échangez sur les retours et itérez sur votre proposition.

### 5. Approbation finale

Une fois le consensus atteint, le PEP passe au statut **Final**.

## Exemples concrets

### L'approche d'Ethereum

- **Yellow Paper** : spécification du protocole central
- **EIP** : extensions et améliorations
  - EIP-20 : Token Standard
  - EIP-721 : NFT Standard
  - EIP-1559 : Fee Market

### L'approche de Python

- **Spécification du langage** : cœur de Python
- **PEP** : propositions d'amélioration
  - PEP-8 : Style Guide
  - PEP-484 : Type Hints
  - PEP-3156 : Async/Await

### L'approche HTTP/IETF

- **RFC du cœur** : HTTP/1.1 (RFC 2616), HTTP/2 (RFC 7540)
- **RFC d'extension** : WebSockets (RFC 6455), CORS (RFC 6454)

## Bénéfices de ce modèle

✅ **Un livre blanc canonique** — aucune confusion sur « quel livre blanc Idiomark »  
✅ **Mécanisme d'extension clair** — des PEP pour les variantes et cas d'usage  
✅ **Contrôle de version professionnel** — versionnage sémantique pour la stabilité  
✅ **Scalabilité** — facile d'ajouter de nouvelles extensions sans encombrer la doc du cœur  
✅ **Alignement industriel** — suit des schémas éprouvés des grands protocoles  

## FAQ

### Q : IdiomarkD est-il un protocole séparé ?

**R :** Non. IdiomarkD est une **extension** du protocole Idiomark central (PEP-1). Il ajoute des fonctionnalités propres au développement tout en restant totalement compatible avec Idiomark v1.0.

### Q : Puis-je utiliser Idiomark v1.0 et IdiomarkD ensemble ?

**R :** Oui ! IdiomarkD requiert Idiomark v1.0+ et l'étend. Vous pouvez utiliser les fonctionnalités du cœur d'Idiomark aux côtés de celles d'IdiomarkD.

### Q : Que se passe-t-il à la publication d'Idiomark v2.0 ?

**R :** Idiomark v1.0 passe au statut **Superseded** mais reste pris en charge. Les extensions (PEP) déclareront leur compatibilité avec la v2.0 au fil de leurs mises à jour.

### Q : Comment savoir quelle version utiliser ?

**R :** Utilisez la dernière version **Stable** du protocole central (actuellement la v1.0). Pour les extensions, choisissez les PEP qui correspondent à votre cas d'usage.

### Q : Puis-je créer mon propre PEP ?

**R :** Absolument ! Suivez le [processus de proposition de PEP](#how-to-propose-a-new-extension) pour soumettre votre extension à la revue de la communauté.

## Documentation associée

- [Spécification du protocole central](./v1/specification.md)
- [Modèle de PEP](./peps/template.md)
- [Guide de contribution](../contributing.md)
- [Feuille de route](../roadmap.md)

---

**Dernière mise à jour :** 2026-02-14  
**Statut :** Document vivant  
**Mainteneurs :** Équipe cœur Idiomark
