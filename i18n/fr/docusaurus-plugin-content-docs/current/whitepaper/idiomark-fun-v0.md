# Idiomark-Fun V0 : livre blanc

**Date :** 2026-02-14  
**Version :** 0.1.0  
**Statut :** Publié

---

## Résumé exécutif

Idiomark-Fun V0 est une application web légère et sans état (stateless) qui génère des profils de personnalité à partir de données publiques GitHub et Twitter. Conçue comme une rampe d'accès virale vers l'écosystème Idiomark, elle apporte une valeur immédiate grâce à des exports de cartes de personnage compatibles Silly Tavern, tout en démontrant la puissance de l'infrastructure Idiomark sous-jacente.

**Caractéristiques principales :**

- **Outil de frappe, pas une plateforme** — les utilisateurs créent des profils et repartent (pas de comptes, pas de persistance)
- **Données publiques uniquement** — extraction éthique à partir de sources publiquement accessibles
- **Export multi-format** — cartes Silly Tavern, fichiers Idiomark, system prompts, résumés markdown
- **Couche ludique** — insights « roast me » espiègles et fun facts de personnalité qui génèrent de l'engagement
- **Architecture sans état** — pas de base de données, rate limiting éphémère, déploiement serverless

---

## Énoncé du problème

### Le défi

Idiomark représente un format puissant et extensible pour capturer et partager des profils de personnalité. Cependant, plusieurs obstacles freinent son adoption grand public :

1. **Perception de complexité** — les protocoles techniques semblent intimidants pour l'utilisateur occasionnel
2. **Absence de valeur immédiate** — « installez cet outil en ligne de commande » a une viralité faible
3. **Pas de preuve sociale** — les utilisateurs ne peuvent pas facilement montrer leurs résultats à leurs amis
4. **Facteur ludique absent** — une documentation sérieuse ne déclenche pas de partage organique

### L'opportunité

Les passionnés d'IA et les technophiles apprécient les outils d'analyse de personnalité (tendances « roast me », threads Twitter viraux). Une expérience légère et amusante qui :

- **Extraction rapide** — se termine en &lt;30 secondes
- **Éditable à la main** — modification manuelle possible
- produit des résultats immédiatement partageables
- s'intègre aux outils d'IA existants (Silly Tavern, Cursor, VS Code)
- ne requiert aucune configuration ni création de compte

...constituerait une **porte d'entrée idéale** vers l'écosystème Idiomark au sens large.

---

## Philosophie de conception

### Principes fondamentaux

**1. Frapper, pas accumuler**

Nous ne construisons pas une plateforme. Nous construisons une **machine à frapper** des fichiers Idiomark. Les utilisateurs arrivent, génèrent un profil, téléchargent le fichier et repartent. Aucune persistance, aucune fonctionnalité sociale, aucune raison de revenir si ce n'est pour frapper un autre profil.

**2. Données publiques uniquement**

Toute l'extraction de personnalité provient de données publiquement accessibles :

- **GitHub :** dépôts publics, commits, issues, pull requests, discussions
- **Twitter :** tweets et réponses publics

Aucune donnée privée n'est consultée. Aucune clé API requise de la part des utilisateurs. Divulgation claire à tout moment.

**3. Sans état par défaut**

L'application n'a aucun concept de comptes utilisateurs :

- Pas de base de données de profils
- Pas d'authentification au-delà du rate limiting
- Pas de gestion de session
- Les URL de partage expirent après 24 heures (stockage éphémère uniquement)

**4. Le plaisir d'abord, la technique ensuite**

La couche « fun » n'est pas un ajout tardif — c'est le produit principal :

- Les roasts sont basés sur des motifs mais semblent personnalisés
- Les fun facts dérivent d'anomalies statistiques réelles
- Le « spiciness meter » fournit une évaluation instantanée de la personnalité
- Les visuels sont espiègles (animations, emoji, dégradés)

Cela génère de la viralité tandis que l'implémentation technique démontre les capacités d'Idiomark.

**5. Portabilité des exports**

Les utilisateurs ne doivent pas être enfermés dans notre format. Chaque format d'export est conçu pour fonctionner ailleurs :

- **Cartes Silly Tavern** — conformité complète aux specs V2/V3 avec l'espace de noms `extensions.idiomark`
- **System prompts** — à coller dans Cursor, VS Code, n'importe quelle interface LLM
- **Fichiers Idiomark** — format protocolaire standard pour les outils futurs
- **Markdown** — compatible README GitHub, partageable partout

---

## Architecture technique

### Vue d'ensemble du système

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### Architecture des composants

#### Frontend (`@idiomark/fun-web`)

**Framework :** Next.js 14 (App Router)  
**Styling :** Tailwind CSS + composants shadcn/ui  
**Animations :** Framer Motion  
**Déploiement :** Vercel Edge (région iad1)

**Composants :**

- `MintForm` — sélection de la source (GitHub/Twitter) + saisie de la requête
- `LoadingState` — spinner animé avec messages rotatifs
- `ResultDisplay` — interface d'export à onglets avec roast, facts, téléchargements
- `PersonalityRadar` — visualisation en radar chart basée sur Canvas

**Flux de données :**

1. L'utilisateur soumet le formulaire → POST vers `/api/mint`
2. L'API renvoie les données de personnalité → stockage dans `localStorage`
3. Redirection vers `/result/[id]` → récupération depuis le localStorage
4. Affichage des résultats avec options d'export

Aucun stockage de session côté serveur. Les résultats ne vivent que dans la mémoire du navigateur.

#### Backend (`@idiomark/fun-api`)

**Framework :** Next.js Route Handlers  
**Runtime :** Vercel Edge Functions  
**Rate limiting :** Map en mémoire (développement), Upstash Redis (production)  
**Fournisseur LLM :** Mock (développement), Anthropic/OpenAI (production)

**Point d'accès API :** `POST /api/mint`

**Schéma de requête :**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**Schéma de réponse :**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### Générateurs de la couche fun

**Génération de roasts** (`lib/roasts.ts`)

Matching par motifs sur les traits de personnalité :

- **Faible formalité (&lt;0,3)** → blagues casual/court
- **Forte formalité (&gt;0,7)** → blagues formel/raide
- **Usage élevé d'emoji** → « Est-ce un commit ou une rave ? »
- **Sarcasme élevé (&gt;0,7)** → « Vos commits ont une sincérité négative »
- **Majuscules excessives** → « TON CODE EST TROP FORT !!! »

Calcul du spiciness :

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**Génération de fun facts** (`lib/fun-facts.ts`)

Détection d'anomalies statistiques :

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### Formatteurs d'export

**Carte Silly Tavern** (`lib/exporters/tavern-card.ts`)

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**Décision de conception clé :** le champ `extensions` est obligatoire dans la spec V2/V3 et a été explicitement conçu pour les données propres à l'application. En plaçant nos données sous l'espace de noms `idiomark`, nous évitons les conflits tout en garantissant que l'intégralité des données Idiomark voyage avec la carte.

**System Prompt** (`lib/exporters/system-prompt.ts`)

Injection de personnalité au format LLM :

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

Cela permet aux utilisateurs de coller le résultat dans Cursor, des extensions VS Code ou toute interface LLM pour obtenir « eux-mêmes en tant que pair programmeur IA ».

---

## Flux de données et confidentialité

### Pipeline d'extraction

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### Stratégie de rate limiting

**Stockage en mémoire** (développement) :

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**Recommandation en production :** Upstash Redis avec un TTL de 5 minutes par adresse IP.

**Limites :**

- 10 requêtes par minute et par IP
- L'erreur de rate limit inclut `retry_after` en secondes
- Aucune tolérance de rafale (prévient les abus)

### Garanties de confidentialité

**Nous ne stockons PAS :**

- ❌ Les profils de personnalité générés
- ❌ Les requêtes des utilisateurs (quels noms d'utilisateur ont été recherchés)
- ❌ Les adresses IP au-delà de la fenêtre de rate limiting (TTL de 5 minutes)
- ❌ Toute corrélation entre les requêtes

**Nous stockons :**

- ✅ Les compteurs de rate limiting (éphémères, basés uniquement sur l'IP)
- ✅ Les charges utiles des URL de partage (chiffrées, expiration à 24 heures)

**Divulgation des données publiques :**  
messagerie claire sur la page d'accueil :

- badge « Pas de compte »
- badge « Pas de tracking »
- badge « Données publiques uniquement »
- section FAQ expliquant les sources de données

---

## Points d'intégration

### Silly Tavern

**Format :** Character Card V2/V3 via `extensions.idiomark`  
**Compatibilité :** 100 % — fonctionne dans tous les clients Tavern modernes  
**Parcours utilisateur :** télécharger la carte → importer la carte → données Idiomark complètes dans le champ extensions  
**Namespacing :** `extensions.idiomark.*` prévient les conflits

### Extensions Cursor / VS Code

**Format :** system prompt en texte brut  
**Compatibilité :** toute interface LLM acceptant des instructions personnalisées  
**Parcours utilisateur :** copier le prompt → coller dans les réglages → l'IA calque votre personnalité  
**Avantage :** utilité immédiate sans import de fichier

### Futurs outils Idiomark

**Format :** fichier JSON standard Idiomark 1.0.0  
**Compatibilité :** tout futur outil implémentant la spec Idiomark  
**Parcours utilisateur :** télécharger le fichier Idiomark → l'importer dans le futur outil  
**Extensibilité :** objet de personnalité complet avec métadonnées

### Partage social

**Format :** résumé markdown avec sections stylées en emoji  
**Compatibilité :** README GitHub, réseaux sociaux, forums  
**Parcours utilisateur :** copier le markdown → coller n'importe où → profil visuel  
**Viralité :** facile de partager captures d'écran/texte pour l'engagement « roast me »

---

## Statut d'implémentation

### Terminé (V0)

✅ **Infrastructure**

- structure monorepo (`@idiomark/fun-web`, `@idiomark/fun-api`)
- Next.js 14 avec App Router
- bibliothèque de composants shadcn/ui
- animations Framer Motion
- configuration de déploiement Vercel

✅ **API**

- endpoint `/api/mint` avec rate limiting
- intégration de l'adaptateur GitHub
- PersonalityAnalyzer avec fournisseur mock
- générateurs de la couche fun (6 motifs de roast, 5 générateurs de facts)
- 4 formatteurs d'export (Tavern, Idiomark, system prompt, markdown)

✅ **Frontend**

- formulaire de frappe (sélection de source GitHub/Twitter)
- animations de chargement avec messages rotatifs
- affichage des résultats avec exports à onglets
- visualisation radar de la personnalité
- animations d'entrée Framer Motion

✅ **Tests**

- plus de 75 tests sur l'API, les générateurs et les formatteurs
- couverture de tests du rate limiter
- couverture des motifs de roast pour tous les types de personnalité

### Reporté (V1+)

❌ **Adaptateur Twitter** — requiert une implémentation OAuth  
❌ **Fonctionnalité de comparaison** — comparaison de personnalités côte à côte  
❌ **Classements** — personnalités les plus extrêmes par trait  
❌ **Profils persistants** — comptes utilisateurs et historique  
❌ **Intégration LLM réelle** — actuellement fournisseur mock  
❌ **Métadonnées PNG** — données du personnage intégrées au téléchargement  
❌ **Source Reddit** — extraction des posts/commentaires publics  
❌ **Communauté « roast my code »** — fonctionnalités sociales autour de la couche fun

---

## Métriques de succès

### Objectifs V0

| Métrique           | Cible         | Méthode de mesure                           |
| ---------------- | -------------- | -------------------------------------------- |
| Taux de complétion  | `>80 %`         | (générations réussies / appels API totaux)   |
| Taux de partage       | `>30 %`         | (exports avec téléchargements / générations totales) |
| Téléchargements Tavern | `>50 %`         | (format carte Tavern / tous les téléchargements)         |
| Temps de frappe     | &lt;45 secondes | (temps d'extraction moyen)                    |
| Visites de retour    | &gt;10 %        | (clics « Créer un autre » / visites totales)     |

### Indicateurs viraux

- partages sur les réseaux sociaux (Twitter, Reddit, Discord)
- threads « roast me » référençant Idiomark-Fun
- adoption par la communauté Silly Tavern
- stars GitHub sur le dépôt

---

## Feuille de route future

### V0.X (améliorations itératives)

**Court terme** (post-lancement) :

- A/B test des messages de roast pour la qualité
- ajouter davantage de motifs de roast (actuellement : 6)
- implémenter de vrais appels LLM (remplacer le mock)
- corriger les bugs visuels signalés par les utilisateurs
- ajouter l'export PNG avec métadonnées intégrées
- optimiser l'expérience mobile

### V1 (fonctionnalités plateforme)

**Moyen terme** (une fois la V0 validée) :

- comptes utilisateurs avec historique de profils
- outil de comparaison (« ma personnalité vs la vôtre »)
- classements (le plus sarcastique, le plus formel, etc.)
- intégration de la source Twitter
- intégration de la source Reddit
- progression d'extraction en temps réel

### V2 (expansion de l'écosystème)

**Long terme** (quand l'écosystème mûrit) :

- applications mobiles natives (iOS/Android)
- applications de bureau (Electron/Tauri)
- extension navigateur (personnalité en un clic depuis un profil GitHub)
- extension VS Code (code review personnalisée)
- intégration Cursor (native, pas de copier-coller)
- améliorations du protocole Idiomark (apprendre de l'usage)

---

## Conclusion

Idiomark-Fun V0 représente un **produit minimum viable** conçu pour lever les barrières d'adoption d'Idiomark via :

1. **Réduction de la friction** — expérience en 30 secondes, pas de comptes
2. **Création de valeur** — plusieurs formats d'export pour une utilité immédiate
3. **Génération d'engagement** — la couche fun inspire le partage organique
4. **Vitrine technique** — l'intégration Silly Tavern démontre la puissance d'Idiomark

En donnant la priorité **au fichier plutôt qu'au service**, nous construisons un avenir où les fichiers Idiomark circulent librement entre les outils, tandis que la V0 sert de point d'entrée amical et accessible.

**Le produit, c'est le fichier Idiomark. Nous ne sommes que l'atelier de frappe.**

---

**Version du document :** 0.1.0  
**Dernière mise à jour :** 2026-02-14  
**Auteurs :** Contributeurs Idiomark  
**Licence :** BUSL 1.1
