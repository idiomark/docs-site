---
title: Extensions Idiomark
sidebar_label: Vue d'ensemble des extensions
description: Guides utilisateur des extensions Idiomark implémentées
---

# Extensions Idiomark

Les extensions sont des améliorations d'Idiomark **implémentées** qui étendent le protocole de base pour des cas d'usage spécifiques. Chaque extension dispose de son propre guide utilisateur, de sa référence API et d'exemples.

:::info PEP vs Extension

- **PEP** = le document de gouvernance qui a proposé l'extension (voir [PEPs](/whitepaper/peps))
- **Extension** = la fonctionnalité implémentée que vous utilisez réellement (cette section)

:::

## Extensions disponibles

| Extension | PEP | Statut | Description |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Finale | Outil viral de frappe de profils de personnalité pour GitHub/Twitter |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Active | Analyse comportementale de développeurs à partir d'échantillons de code |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Brouillon | Extension santé (communication avec les patients) |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Brouillon | Extension analytique (suivi temporel) |

## Utiliser les extensions

Les extensions sont modulaires et peuvent être combinées au sein d'un même profil Idiomark :

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Dégradation gracieuse

Les outils qui ne prennent pas en charge une extension donnée doivent :
1. Analyser normalement les champs Idiomark de base
2. Ignorer les champs d'extension inconnus
3. Fonctionner sans les données de l'extension

## Cycle de vie d'une extension

| Phase | Statut | Emplacement |
|-------|--------|----------|
| Idée | PEP en brouillon | `whitepaper/peps/pep-XXXX.md` |
| Approuvée | PEP finale | `whitepaper/peps/pep-XXXX.md` |
| Implémentée | Active | `extensions/{name}/` ou `docs/{name}/` |
| Obsolète | Retirée | Marquée dans l'index des PEP |

## Créer une extension

1. **Proposer** - Créer une PEP dans `whitepaper/peps/`
2. **Construire** - Implémenter l'extension dans `packages/`
3. **Documenter** - Ajouter un guide utilisateur dans `extensions/{name}/` ou `docs/{name}/`
4. **Livrer** - Mettre à jour la barre latérale et publier

## À voir aussi

- [Vue d'ensemble des PEP](/whitepaper/peps) - Gouvernance et spécifications
- [Catalogue des services](/service-catalog) - Exécution des services
- [Référence API](/api-reference) - Documentation de l'API de base
