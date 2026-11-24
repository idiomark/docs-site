---
sidebar_position: 1
title: Diversité des clients
description: Créez des clients Idiomark dans n'importe quel langage de programmation
---

# Diversité des clients

Idiomark est conçu pour une adoption multi-langages et multi-implémentations. Cette section couvre tout ce qu'il faut pour construire des clients conformes dans n'importe quel langage de programmation.

## Pourquoi la diversité des clients ?

La diversité des clients est essentielle à un écosystème de protocole sain :

- **Décentralisation** : plusieurs implémentations indépendantes évitent les points de défaillance uniques
- **Résilience** : les bugs d'un client n'affectent pas tous les utilisateurs
- **Innovation** : différentes équipes peuvent expérimenter des approches différentes
- **Confiance** : les utilisateurs peuvent choisir des clients qui correspondent à leurs valeurs et exigences

## Démarrage rapide

### 1. Récupérer le schéma

Les définitions JSON Schema faisant foi se trouvent dans le répertoire `spec/` :

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. Valider un fichier

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. Exécuter les tests de conformité

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## Sections de la documentation

### [Spécification du protocole](/format)

Documentation détaillée, champ par champ, du format de fichier Idiomark, comprenant :
- Définitions des types
- Champs obligatoires vs optionnels
- Règles de validation
- Exemples en plusieurs langages

### Tests de conformité

Comment valider votre implémentation par rapport à la suite de tests officielle :
- Format des vecteurs de test
- Exécution de la suite de conformité
- Création de votre propre exécuteur de tests

### Programme de certification

Faites certifier officiellement votre implémentation :
- Niveaux de certification (Bronze, Silver, Gold)
- Processus de soumission
- Registre des clients certifiés

### Guide d'implémentation

Guide pas à pas pour construire un client Idiomark :
- Exemples spécifiques à chaque langage
- Bonnes pratiques
- Pièges courants

## Clients certifiés actuels

| Implémentation | Langage | Niveau | Dépôt |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Officiel | [GitHub](https://github.com/idiomark/idiomarkengine) |

Le registre complet des implémentations certifiées arrive bientôt.

## Pour commencer

1. Lisez la [Spécification](/format)
2. Suivez le guide d'implémentation
3. Exécutez la suite de conformité
4. Faites-vous certifier
