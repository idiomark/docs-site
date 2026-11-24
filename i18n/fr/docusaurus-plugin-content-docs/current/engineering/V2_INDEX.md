# Index de la documentation V2 d'Idiomark

**Version** : 1.0.0 | **Dernière mise à jour** : 11/02/2026

---

## Vue d'ensemble

Ce répertoire contient la documentation complète des fonctionnalités expérimentales V2 d'Idiomark. V2 introduit des dimensions de personnalité fondées sur la psycholinguistique qui s'exécutent en parallèle de la V1 stable.

**Liens rapides** :

- [Guide de démarrage rapide](../v2-usage.md) - Guide V2 pour les utilisateurs
- [Vue d'ensemble de la stratégie](./v2-strategy.md) - Philosophie de développement à la Meta

---

## Documentation V2 principale

### Pour les utilisateurs

| Document                      | Description            | Public              |
| ----------------------------- | ---------------------- | --------------------- |
| [V2_USAGE.md](../v2-usage.md) | Comment utiliser les fonctionnalités V2 | Utilisateurs finaux, développeurs |
| FAQ                           | Questions V2 courantes | Tous les utilisateurs |

### Pour les développeurs

| Document                             | Description             | Public                   |
| ------------------------------------ | ----------------------- | -------------------------- |
| [V2_MIGRATION.md](./V2_MIGRATION.md) | Guide de migration API/SDK | Développeurs intégrant Idiomark |
| [API.md](./api.md)                   | Référence API complète  | Utilisateurs de l'API |

---

## Documentation d'ingénierie

### Documents stratégiques

| Document                               | Description                                | Statut      |
| -------------------------------------- | ------------------------------------------ | ----------- |
| [V2_STRATEGY.md](./v2-strategy.md)     | Philosophie de développement parallèle à la Meta | ✅ Terminé |
| [V2_ROADMAP.md](./V2_ROADMAP.md)       | Calendrier d'implémentation et jalons     | ✅ Terminé |
| [V2_GRADUATION.md](./V2_GRADUATION.md) | Critères de graduation V2→V1              | ✅ Terminé |

### Documents d'implémentation

| Document                                       | Description                             | Statut      |
| ---------------------------------------------- | --------------------------------------- | ----------- |
| [V2_RESEARCH_MAP.md](./V2_RESEARCH_MAP.md)     | Fondations de recherche pour chaque dimension | ✅ Terminé |
| [V2_TESTING.md](./V2_TESTING.md)               | Stratégie de test et de validation         | ✅ Terminé |
| [V2_PERFORMANCE.md](./V2_PERFORMANCE.md)       | Budgets de performance et benchmarks      | ✅ Terminé |
| [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) | Scénarios d'erreur et replis           | ✅ Terminé |

---

## Dimensions de personnalité V2

| Dimension               | Fondation de recherche                    | Statut | Graduation visée |
| ----------------------- | -------------------------------------- | ------ | ----------------- |
| **Big Five (OCEAN)**    | Costa & McCrae (1992)                  | Beta   | 05/2026           |
| **Linguistic Markers**  | LIWC (Pennebaker 2015)                 | Beta   | 06/2026           |
| **Communication Style** | Norton (1983), recherche sur les questions posées | Beta   | 07/2026           |
| **Cognitive Patterns**  | Littérature sur les styles cognitifs             | Beta   | 08/2026           |
| **Emotional Patterns**  | Recherche sur l'intelligence émotionnelle        | Beta   | 09/2026           |
| **Social Dynamics**     | Recherche en psychologie sociale             | Beta   | 10/2026           |

---

## Relations entre documents

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 DOCUMENTATION MAP                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ STRATEGY LAYER                                                    │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_STRATEGY   │───▶│V2_ROADMAP   │───▶│V2_GRADUATION│      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ IMPLEMENTATION LAYER                                              │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │RESEARCH_MAP  │───▶│TESTING       │───▶│PERFORMANCE   │      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────┐           │   │
│  │  │ERROR_HANDLING                                      │           │   │
│  │  └──────────────────────────────────────────────────────┘           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ USAGE LAYER                                                      │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_USAGE      │    │V2_MIGRATION │    │API Reference │      │   │
│  │  │(Users)       │    │(Developers)  │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Référence rapide

### Démarrer avec V2

**Pour les utilisateurs** :

1. Lire [V2_USAGE.md](../v2-usage.md)
2. Essayer le flag `--experimental` dans le CLI
3. Consulter [V2_STRATEGY.md](./v2-strategy.md) pour la philosophie

**Pour les développeurs** :

1. Lire [V2_MIGRATION.md](./V2_MIGRATION.md)
2. Consulter [API.md](./api.md) comme référence
3. Voir [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) pour les bonnes pratiques

**Pour les contributeurs** :

1. Commencer par [V2_STRATEGY.md](./v2-strategy.md)
2. Voir [V2_ROADMAP.md](./V2_ROADMAP.md) pour le calendrier
3. Consulter [V2_TESTING.md](./V2_TESTING.md) pour la validation

---

## Statut de la documentation

| Document             | Dernière mise à jour | Statut de relecture |
| -------------------- | ------------ | ------------- |
| V2_STRATEGY.md       | 11/02/2026   | ✅ Approuvé   |
| V2_ROADMAP.md        | 11/02/2026   | ✅ Approuvé   |
| V2_RESEARCH_MAP.md   | 11/02/2026   | ✅ Approuvé   |
| V2_TESTING.md        | 11/02/2026   | ✅ Approuvé   |
| V2_PERFORMANCE.md    | 11/02/2026   | ✅ Approuvé   |
| V2_MIGRATION.md      | 11/02/2026   | ✅ Approuvé   |
| V2_GRADUATION.md     | 11/02/2026   | ✅ Approuvé   |
| V2_ERROR_HANDLING.md | 11/02/2026   | ✅ Approuvé   |
| V2_INDEX.md          | 11/02/2026   | ✅ Approuvé   |

---

## Contribuer à la documentation V2

Lors de la mise à jour de la documentation V2 :

1. **Garder la documentation synchronisée** - Si vous mettez à jour l'implémentation, mettez à jour tous les documents liés
2. **Contrôle de version** - Ajouter un numéro de version et une date à chaque document
3. **Références croisées** - Lier les documents apparentés
4. **Exemples** - Inclure des exemples de code pour tout changement d'API
5. **Cycle de relecture** - La documentation est relue toutes les deux semaines pendant le développement V2

---

## Contact

- **Problèmes de documentation** : [GitHub Issues](https://github.com/idiomark/issues)
- **PRs de documentation** : [GitHub PRs](https://github.com/idiomark/pulls)
- **Questions** : [Discord](https://discord.gg/idiomark)

---

**Mainteneur de l'index** : Idiomark Documentation Team
**Dernière mise à jour** : 11/02/2026
**Prochaine relecture** : 11/03/2026
