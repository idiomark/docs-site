# Document de conception Idiomark Connect

**Date :** 2026-02-12  
**Statut :** Vision / exploration de conception  
**Auteur :** équipe Idiomark

## Résumé exécutif

Idiomark Connect est un protocole de « synchronisation de personnalité » — mettez à jour votre personnalité numérique une fois, propagez-la partout. Pensez « le OAuth des personnalités » — une technologie de niveau infrastructure qui devient le standard de la manière dont l'IA représente et gère de manière portable les profils de personnalité.

## Le problème

### Pour les développeurs
- vous déployez 10 agents sur différentes plateformes
- chacun nécessite une configuration de personnalité
- vous voulez mettre à jour la voix de marque UNE FOIS et la voir se propager partout

### Pour les humains
- votre personnalité évolue
- vos connaissances se mettent à jour
- vos préférences changent
- pourquoi mettre à jour manuellement 50 services d'IA différents ?

## La solution

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## Architecture produit

### Trois couches

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### Composants du cœur

**1. Idiomark Registry** (le « GitHub des personnalités »)
- héberger des fichiers .idiomark publiquement ou en privé
- historique de versions (personality_v1, personality_v2...)
- découvrabilité (recherche, navigation, catégories)
- des webhooks notifient les applications connectées quand la personnalité est mise à jour

**2. Idiomark Sync** (le « Dropbox des personnalités »)
- push en temps réel vers toutes les applications connectées quand vous mettez à jour votre .idiomark
- optionnel — pas requis pour le protocole central
- API simple : `POST /sync` → tous les abonnés reçoivent la mise à jour

**3. SDK Idiomark Connect**
- intégration en 5 minutes pour toute application
- JavaScript, Python, Go, Rust
- raccordements aux frameworks IA populaires (LangChain, Vercel AI SDK, etc.)

## La fonctionnalité « utilisez-moi, voici mon argent »

### Idiomark Connect — synchronisation de personnalité en direct

**Avant :**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**Après :**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### Intégration développeur (5 minutes)

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## Couche sociale — Idiomark Social (gratuit, moteur de croissance virale)

Les fonctionnalités sociales servent de palier gratuit qui stimule l'adoption.

### Cercles et permissions

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### Cas d'usage

**Cadeaux**
- voir ce que vos amis veulent réellement, selon leurs préférences évolutives
- éviter les cadeaux qui ne correspondent pas à leurs valeurs
- connaître leurs centres d'intérêt actuels (pas ceux d'il y a 3 ans)

**Registres d'événements de vie**
- listes de naissance qui correspondent à votre style de vie et vos valeurs
- listes de mariage non génériques
- listes de diplôme pour de vrais objectifs de carrière

**Organisation d'événements**
- organiser des fêtes d'anniversaire qui correspondent à leur esprit
- voyager ensemble sans poser 100 questions
- préparation collaborative avant les lancements de projets

## Stratégie de monétisation

**Approche :** style Elon — construire quelque chose d'utile, facturer directement. Pas de pub. Pas de vente de données.

| Palier | Prix | Fonctionnalités |
|------|-------|----------|
| **Free** | 0 $ | fichiers .idiomark manuels, CLI uniquement, fonctionnalités sociales |
| **Connect** | 20 $/mois | sync, webhooks, registre, versionnage |
| **Teams** | 99 $/mois | profils multiples, analytique, collaboration d'équipe |
| **Enterprise** | Sur mesure | SSO, SLA, options auto-hébergées |

## Marchés cibles

### Primaire : développeurs
- bâtisseurs d'agents
- développeurs de jeux (personnalités de PNJ)
- développeurs d'applications IA
- équipes de marque gérant la présence IA

### Secondaire : auteurs et créateurs
- écrivains de fiction construisant des voix de personnages cohérentes
- développeurs de jeux concevant des PNJ
- créateurs de contenu gérant la voix de marque

### Tertiaire : utilisateurs sociaux
- offeurs qui veulent être attentionnés
- organisateurs d'événements
- personnes qui tiennent à la personnalisation

## Exigences techniques

### Pour Idiomark (existe déjà)
- ✅ format de fichier (.idiomark)
- ✅ extraction depuis les réseaux sociaux
- ✅ validation
- ✅ framework d'adaptateurs

### Pour Idiomark Connect (à construire)
- service de registre (hébergement, versionnage)
- service de synchronisation (webhooks, mises à jour en temps réel)
- SDK (JS, Python, Go, Rust)
- authentification et permissions

### Pour Idiomark Social (à construire)
- graphe social (cercles, permissions)
- fonctionnalités de découverte (recherche, navigation)
- intégrations au registre (cadeaux, événements)

## Métriques de succès

- adoption développeurs (installations SDK)
- fichiers .idiomark en circulation (nombre au registre)
- applications connectées (intégrations)
- engagement social (cercles, partages)
- revenus (abonnements Connect)

## Prochaines étapes

1. **MVP** : registre + sync basique + SDK JS
2. **Intégrations** : 2-3 applications vitrines (Cursor, plugin ChatGPT, moteur de jeu)
3. **Couche sociale** : cercles, permissions, suggestions de cadeaux
4. **Fonctionnalités entreprise** : SSO, auto-hébergement, SLA

## Déclaration de vision

> « Nous construisons un morceau d'infrastructure qui nous survivra — un protocole qui devient le standard de la manière dont l'IA représente et gère la personnalité. Comme le TCP/IP de l'identité, Idiomark devient la couche fondatrice que toutes les applications IA supposent exister. »

---

*Ce document capture la vision initiale et l'exploration de conception pour Idiomark Connect. Les détails d'implémentation seront affinés au fil de l'avancement du projet.*
