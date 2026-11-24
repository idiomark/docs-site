---
title: Propositions d'amélioration Idiomark (PEP)
sidebar_label: Aperçu des PEP
description: Extensions et variantes du cœur d'Idiomark
---

# Propositions d'amélioration Idiomark (PEP)

Les propositions d'amélioration Idiomark (PEP) sont des documents de conception qui étendent le cœur d'Idiomark pour des cas d'usage, domaines ou communautés spécifiques. Chaque PEP maintient la compatibilité ascendante avec la spécification du cœur tout en ajoutant des fonctionnalités spécialisées.

## Qu'est-ce qu'un PEP ?

Un **PEP** est :

- ✅ Une **extension** du cœur d'Idiomark
- ✅ **Rétrocompatible** avec Idiomark v1.0+
- ✅ **Versionné indépendamment** de la spec du cœur
- ✅ **Piloté par la communauté** et ouvert aux propositions

Un PEP n'est **pas** :

- ❌ Un remplacement du protocole central
- ❌ Un changement rupture pour Idiomark
- ❌ Une spécification propriétaire ou fermée

## PEP actifs {#active-peps}

### Standards Track

Ces PEP définissent de nouvelles fonctionnalités et extensions du protocole :

| PEP                 | Titre       | Statut | Description                                                   |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | Outil viral de frappe de personnalités pour GitHub/Twitter             |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | Extension développement (style de codage, workflow, outils)         |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | Extension santé (communication patient, littératie en santé) |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | Extension analytique (suivi temporel, métriques comparatives)  |

### Informational

Ces PEP fournissent des lignes directrices et bonnes pratiques :

| PEP | Titre          | Statut | Description                           |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | Bonnes pratiques | -      | Lignes directrices pour l'implémentation d'Idiomark     |
| TBD | Guide de sécurité | -      | Considérations de sécurité pour les outils Idiomark |

## Définitions des statuts PEP

| Statut        | Signification                                              |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Travail en cours, pas prêt pour la production           |
| **Review**    | Proposition complète en attente de retours de la communauté         |
| **Final**     | Spécification acceptée et finalisée                 |
| **Active**    | Final + implémentation de référence activement maintenue |
| **Withdrawn** | Proposition retirée par son auteur                         |
| **Rejected**  | Proposition rejetée par la communauté                      |

## Comment utiliser les PEP

### Pour les utilisateurs

**Choisissez les PEP selon votre cas d'usage :**

- 🎮 **Un outil viral en construction ?** → utilisez le PEP-0 (Idiomark-Fun)
- 💻 **Une application orientée développeurs ?** → utilisez le PEP-1 (IdiomarkD)
- 🏥 **Une application de santé ?** → utilisez le PEP-2 (IdiomarkH) [Draft]
- 📊 **Une plateforme d'analytique ?** → utilisez le PEP-3 (IdiomarkA) [Draft]

**Les PEP sont modulaires** — vous pouvez combiner plusieurs PEP dans un seul profil :

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Pour les développeurs

**Implémenter le support des PEP :**

1. **Commencez par le cœur d'Idiomark** — implémentez d'abord Idiomark v1.0
2. **Ajoutez les extensions PEP** — parsez les champs `extensions.<pep-name>`
3. **Dégradation gracieuse** — ignorez les PEP inconnus
4. **Validez les schémas** — utilisez les validateurs spécifiques aux PEP

**Exemple :**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## Proposer un nouveau PEP

Vous avez une idée d'extension Idiomark ? Voici comment la proposer :

### 1. Vérifier les PEP existants

Consultez les [PEP actifs](#active-peps) pour éviter les doublons.

### 2. Utiliser le modèle

Partez du [modèle de PEP](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md) pour structurer votre proposition.

### 3. Rédiger votre PEP

Incluez :

- **Résumé** — quel problème cela résout-il ?
- **Spécification** — détails techniques et schéma
- **Justification** — pourquoi cette approche ?
- **Compatibilité ascendante** — comment interagit-il avec le cœur d'Idiomark ?
- **Implémentation de référence** — code fonctionnel démontrant l'extension

### 4. Soumettre pour revue

Ouvrez une pull request dans le [dépôt Idiomark](https://github.com/idiomark/idiomarkengine) avec votre ébauche de PEP.

### 5. Retours de la communauté

Échangez sur les retours, itérez sur votre proposition et répondez aux préoccupations.

### 6. Approbation finale

Une fois le consensus atteint, votre PEP passe au statut **Final**.

## Gouvernance des PEP

### Qui peut proposer un PEP ?

**Tout le monde !** Les PEP sont pilotés par la communauté. Si vous avez un cas d'usage que le protocole central ne couvre pas, proposez une extension.

### Qui approuve les PEP ?

**L'équipe cœur Idiomark** examine les propositions avec la contribution de la communauté. Critères d'approbation :

- ✅ Résout un problème réel
- ✅ Maintient la compatibilité ascendante
- ✅ Dispose d'une implémentation de référence (ou d'un chemin clair vers une)
- ✅ Ne duplique pas de PEP existants
- ✅ Suit les principes de conception d'Idiomark

### Les PEP peuvent-ils être rejetés ?

Oui. Raisons de rejet courantes :

- ❌ Casse la compatibilité ascendante
- ❌ Trop étroit/spécifique (mieux comme outil, pas comme PEP)
- ❌ Duplique des fonctionnalités existantes
- ❌ Manque de soutien de la communauté
- ❌ Enjeux de sécurité/confidentialité

## Principes de conception pour les PEP

Tous les PEP doivent suivre ces principes :

### 1. Rétrocompatible

Les PEP **ne doivent pas** casser les implémentations Idiomark existantes. Les outils qui ne prennent pas en charge un PEP doivent pouvoir :

- parseur les champs du cœur d'Idiomark
- ignorer l'extension PEP avec élégance
- fonctionner sans les données du PEP

### 2. Namespacé

Les PEP vivent dans le champ `extensions` avec un espace de noms unique :

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. Versionné indépendamment

Chaque PEP a sa propre version, indépendante du cœur d'Idiomark :

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. Déclarer les prérequis

Les PEP doivent déclarer quelle(s) version(s) du cœur d'Idiomark ils requièrent :

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. Soucieux de la confidentialité

Les PEP devraient :

- minimiser la collecte de données sensibles
- prendre en charge l'opt-in/opt-out
- permettre la portabilité des données
- documenter les implications de confidentialité

## Foire aux questions

### Q : Puis-je utiliser plusieurs PEP ensemble ?

**R :** Oui ! Les PEP sont conçus pour être composables. Un seul profil peut inclure plusieurs extensions.

### Q : Que faire si deux PEP entrent en conflit ?

**R :** Les PEP doivent être conçus pour éviter les conflits. Si des conflits surviennent, le processus de gouvernance des PEP les résoudra.

### Q : Puis-je créer un PEP privé pour mon entreprise ?

**R :** Oui, mais ce ne sera pas un PEP « officiel ». Vous pouvez utiliser le champ `extensions` avec votre propre espace de noms (par ex. `extensions.acme-corp`).

### Q : Comment savoir quels PEP un outil prend en charge ?

**R :** Les outils doivent documenter leur support des PEP. Cherchez des badges comme :

- ✅ Prend en charge Idiomark v1.0
- ✅ Prend en charge le PEP-1 (IdiomarkD)
- ⚠️ Support partiel du PEP-3 (IdiomarkA)

### Q : Un PEP peut-il devenir partie du protocole central ?

**R :** Oui ! Si un PEP gagne une adoption généralisée, il peut être promu dans la spec du cœur dans une future version majeure (par ex. Idiomark v2.0).

## Documentation associée

- [Spécification du protocole central](/whitepaper/v1/specification) — la spec Idiomark de base
- [Guide de contribution](/contributing) — comment contribuer à Idiomark

## S'impliquer

- 💬 **Discuter des PEP** — rejoignez le [Discord Idiomark](https://discord.gg/idiomark)
- 📝 **Proposer un PEP** — ouvrez une PR avec votre proposition
- 🐛 **Signaler des problèmes** — déposez des bugs sur les PEP existants
- ⭐ **Star sur GitHub** — montrez votre soutien

---

**Dernière mise à jour :** 2026-02-14  
**Mainteneurs :** Équipe cœur Idiomark
