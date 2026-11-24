# Extension de navigateur Idiomark

Injectez des profils de personnalité directement dans ChatGPT, Claude et autres assistants IA.

## Vue d'ensemble {#overview}

L'extension de navigateur Idiomark apporte l'injection de personnalité à vos plateformes de chat IA préférées. En un seul clic, vous transformez des réponses d'IA génériques en conversations personnalisées qui correspondent à votre voix ou à votre marque.

## Fonctionnalités

| Fonctionnalité | Description |
|----------|-------------|
| **Support multi-plateformes** | Fonctionne avec ChatGPT (chat.openai.com, chatgpt.com), Claude (claude.ai) et Perplexity (perplexity.ai) |
| **Injection de personnalité** | Injecte les profils Idiomark via le prompt système et l'interception d'API |
| **Gestion des profils** | Importez, stockez et basculez entre plusieurs profils de personnalité |
| **Indicateurs visuels** | Voyez quelle personnalité est active sur la page |
| **Activation en un clic** | Cliquez simplement sur un profil pour l'injecter dans votre conversation |
| **Éditeur de profils** | Créez des personnalisations avec des curseurs et contrôles en temps réel |
| **Sélecteur d'emojis** | Choisissez des avatars de personnalité parmi 80+ emojis dans 10 catégories |
| **Domaines de connaissance** | Sélectionnez des domaines d'expertise parmi 70+ domaines |
| **Éditeur de valeurs** | Définissez des valeurs de personnalité avec pondération de sentiment |
| **Aperçu en direct** | Voyez les prompts système générés en temps réel |

## Installation

### Chrome / Edge / Brave

1. Compilez l'extension :
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. Chargez l'extension :
   - Rendez-vous sur `chrome://extensions/`
   - Activez le **Mode développeur** (interrupteur en haut à droite)
   - Cliquez sur **Charger l'extension non empaquetée**
   - Sélectionnez le dossier `packages/browser-extension/dist`

### Firefox

1. Compilez l'extension (comme ci-dessus)
2. Chargez l'extension :
   - Rendez-vous sur `about:debugging#/runtime/this-firefox`
   - Cliquez sur **Charger un module complémentaire temporaire**
   - Sélectionnez `packages/browser-extension/dist/manifest.json`

## Utilisation

### Usage de base

1. Rendez-vous sur [chat.openai.com](https://chat.openai.com) ou [claude.ai](https://claude.ai)
2. Cliquez sur l'icône de l'extension Idiomark dans la barre d'outils
3. Sélectionnez un profil de personnalité dans la liste
4. Un indicateur coloré apparaît dans le coin supérieur droit, montrant la personnalité active
5. Commencez à discuter — l'IA répondra avec la personnalité injectée !

### Importer des profils

Vous pouvez importer n'importe quel fichier `.idiomark` :

1. Cliquez sur l'icône de l'extension pour ouvrir le popup
2. Cliquez sur **Import .idiomark File** en bas
3. Sélectionnez un fichier `.idiomark` ou `.idiomark.json` sur votre ordinateur
4. Le profil apparaît dans votre liste, prêt à l'emploi

### Profils d'exemple

L'extension est livrée avec deux personnalités de démonstration :

1. **Sarcastic Developer**
   - Sarcasme élevé (90 %), formalité faible
   - Humour de programmation et cynisme modéré
   - Idéal pour : discussions techniques, revues de code

2. **Enthusiastic Mentor**
   - Enthousiasme élevé (95 %), très encourageant
   - Beaucoup d'emojis et de renforcement positif
   - Idéal pour : apprentissage, motivation, enseignement

## Fonctionnement

### Méthodes d'injection

L'extension utilise différentes stratégies d'injection selon la plateforme :

#### ChatGPT (injection de prompt système)

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. L'extension intercepte les appels `fetch()` vers l'API d'OpenAI
2. Elle injecte un message système avec le contexte complet de la personnalité
3. L'IA répond naturellement avec la personnalité appliquée

#### Claude (interception de messages)

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. L'extension modifie les messages sortants
2. Elle préfixe le contexte de personnalité à chaque message
3. L'IA répond en tenant compte de la personnalité

### Contexte de personnalité

Le contexte injecté comprend :

- **Voix et ton** : ton principal, formalité, humour, niveaux de sarcasme
- **Schémas de communication** : longueur des phrases, usage des emojis, ponctuation
- **Domaines d'expertise** : les sujets que cette personnalité maîtrise
- **Valeurs fondamentales** : ce qui compte pour cette personnalité
- **Base de connaissances** : termes, sujets et savoirs spécialisés fréquents

## Développement

### Structure du projet

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### Compilation

```bash
# Build de développement (mode watch)
pnpm run dev

# Build de production
pnpm run build
```

Le processus de build :
1. Vite bundle tous les fichiers TypeScript
2. Copie `src/manifest.json` vers `dist/`
3. Déplace `dist/src/popup.html` vers `dist/popup.html`
4. Copie le CSS et les autres ressources aux bons emplacements

### Compilation

```bash
# Build de développement (mode watch)
pnpm run dev

# Build de production
pnpm run build
```

### Tests

1. Compilez l'extension : `pnpm run build`
2. Chargez-la dans votre navigateur (voir Installation ci-dessus)
3. Rendez-vous sur une plateforme supportée (ChatGPT ou Claude)
4. Ouvrez la console du navigateur (F12) pour voir les logs de débogage préfixés par `[Idiomark]`
5. Essayez d'injecter différents profils et observez les réponses

## Dépannage {#troubleshooting}

### L'extension ne se charge pas
- Vérifiez que vous avez exécuté `pnpm run build` au préalable
- Vérifiez que le dossier `dist` existe et contient tous les fichiers
- Vérifiez que vous chargez le bon dossier

### L'injection ne fonctionne pas
- Rafraîchissez la page après avoir sélectionné un profil
- Vérifiez la console du navigateur pour les erreurs (F12)
- Vérifiez que vous êtes sur un domaine supporté :
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### L'indicateur de profil ne s'affiche pas
- Le content script n'a peut-être pas été chargé
- Essayez de rafraîchir la page
- Vérifiez que l'extension a la permission pour le site

### La personnalité ne s'applique pas aux réponses
- L'API a peut-être changé (l'extension fonctionne en interceptant les appels API)
- Essayez de démarrer une nouvelle conversation
- Vérifiez les logs `[Idiomark]` dans la console confirmant une injection réussie

## Confidentialité et sécurité

- **Local-first** : tous les profils sont stockés localement dans le stockage de votre navigateur
- **Aucune télémétrie** : l'extension n'envoie pas de données à des serveurs externes
- **Périmètre de permissions** : ne demande la permission que pour les URLs des plateformes IA
- **Open source** : code entièrement auditable sur [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)

## Éditeur de profils

L'extension de navigateur inclut un éditeur de profils complet pour créer des personnalités personnalisées :

### Créer un profil

1. Cliquez sur l'icône de l'extension
2. Cliquez sur le bouton « + » à côté de « Select Personality »
3. La fenêtre de l'éditeur de profils s'ouvre avec une interface à onglets :

### Onglet Voice
- **Primary Tone** : curseur Professionnel vs Décontracté
- **Formality** : degré de formalité/politesse (0-100 %)
- **Humor** : quantité d'humour (0-100 %)
- **Sarcasm** : niveau de sarcasme (0-100 %)
- **Enthusiasm** : niveau d'énergie (0-100 %)
- **Directness** : direct vs indirect (0-100 %)

### Onglet Patterns
- **Emoji Frequency** : fréquence d'usage des emojis (0-100 %)
- **Sentence Length** : phrases courtes vs longues (0-100 %)
- **Punctuation** : ponctuation minimale vs expressive (0-100 %)

### Onglet Knowledge
Sélectionnez des domaines d'expertise parmi 70+ options réparties en catégories :
- Technology (software-dev, web-dev, devops, cybersecurity, etc.)
- Business (management, marketing, sales, finance, etc.)
- Creative (design, photography, music-production, etc.)
- Et 9 autres catégories

### Onglet Values
Définissez des valeurs de personnalité avec pondération de sentiment :
- Sélectionnez des valeurs (growth, honesty, creativity, etc.)
- Choisissez le sentiment : négatif (-1), neutre (0) ou positif (+1)
- Exemples :
  - « Honesty » (+1) : valorise la vérité et la transparence
  - « Privacy » (+1) : protège les informations personnelles
  - « Growth » (0) : position neutre sur l'amélioration de soi

### Onglet Preview
- Voyez le prompt système généré en temps réel
- Basculez entre les formats ChatGPT, Claude et Perplexity
- Ajustez les curseurs et observez les mises à jour immédiates

## Feuille de route {#roadmap}

- [ ] Support de davantage de plateformes IA (Copilot, Gemini, etc.)
- [ ] Partage de profils et export en fichiers .idiomark
- [ ] Import de profils depuis Idiomark.cloud
- [ ] Tableau de bord d'analytique d'usage
- [ ] Instructions personnalisées par profil
- [ ] Icônes d'extension (créer src/icons/*.png)

## Contribution

Nous accueillons vos contributions ! Voir :
- [CONTRIBUTING.md](/contributing) - Recommandations générales de contribution
- [README de l'extension navigateur](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - Détails techniques

## Licence

BUSL 1.1 © 2025 Contributeurs Idiomark
