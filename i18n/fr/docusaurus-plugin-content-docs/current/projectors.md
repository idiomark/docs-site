# Projecteurs (Projectors)

Appliquez des personnalités Idiomark à des systèmes externes — serveurs MCP, agents d'achat, API HTTP, bots de jeu, et plus encore.

## Aperçu {#overview}

Les **projecteurs** sont des adaptateurs qui **projettent** des personnalités Idiomark **sur** des systèmes externes (l'inverse des adaptateurs, qui **extraient** des personnalités **de** plateformes).

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## Projecteurs disponibles

| Projecteur       | Description                                                      | Paquet                  |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **Serveur MCP**  | Serveur Model Context Protocol avec outils pilotés par la personnalité      | `@idiomark/projectors/mcp`    |
| **Adaptateur UCP** | Agent d'achat Universal Commerce Protocol                       | `@idiomark/projectors/ucp`    |
| **Serveur HTTP** | API REST qui répond avec votre personnalité                          | `@idiomark/projectors/http`   |
| **Gaming**      | PNJ et bots de chat en jeu (Minecraft, Roblox, VRChat, Fortnite) | `@idiomark/projectors/gaming` |

## Architecture {#architecture}

Tous les projecteurs étendent `BaseProjectionAdapter` qui fournit :

| Fonctionnalité       | Description                              |
| ------------- | ---------------------------------------- |
| Limitation de débit | Étranglement de requêtes configurable          |
| Cache       | Mise en cache des applications de personnalité           |
| Logique de réessai   | Réessai automatique avec backoff exponentiel |
| Métriques       | Comptage des requêtes, suivi de latence       |
| Événements        | Émission d'événements pour l'observabilité         |

### Modes de personnalité

Tous les projecteurs prennent en charge trois modes d'application de la personnalité :

| Mode       | Description                     |
| ---------- | ------------------------------- |
| `strict`   | Application maximale de la personnalité |
| `balanced` | Personnalité équilibrée (défaut)  |
| `subtle`   | Indices de personnalité subtils        |

---

## Serveur MCP

Crée un serveur MCP qui expose votre personnalité sous forme d'outils et de ressources.

### Outils exposés

| Outil                | Description                                                    |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | Générer des réponses avec votre personnalité                       |
| `get_personality`   | Interroger les métadonnées de personnalité (voix, valeurs, domaines, connaissances) |
| `get_system_prompt` | Obtenir l'encodage du prompt système                                 |
| `get_health`        | Vérification de santé avec métriques                                      |

### Ressources exposées

| Ressource             | Description                                  |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | Fichier Idiomark complet                                |
| `idiomark:///voice`       | Profil de voix (ton, formalité, humour, etc.) |
| `idiomark:///values`      | Valeurs et principes fondamentaux                   |
| `idiomark:///domains`     | Domaines d'expertise et d'intérêt              |

### Utilisation

```typescript
import { MCPServer } from "@idiomark/projectors/mcp";
import myPersonality from "./my-personality.idiomark";

const server = new MCPServer({
  transport: "stdio", // or 'http'
  port: 3000, // required for http transport
  personality: myPersonality,
});

await server.start();
```

### Configuration

```typescript
interface MCPServerConfig {
  transport: "stdio" | "http";
  port?: number;
  personality: IdiomarkFile;
  provider?: "anthropic" | "openai" | "auto";
  model?: string;
}
```

---

## Adaptateur UCP

Crée un agent d'achat Universal Commerce Protocol imprégné de votre personnalité.

### Fonctionnalités

- **Intégration de personnalité** : style d'interaction (ton, formalité, humour)
- **Alignement des valeurs** : recommandations de produits correspondant à vos valeurs
- **Correspondance de domaines** : priorise les produits dans vos domaines d'intérêt
- **Correspondance de voix** : descriptions de produits dans votre style de communication

### Utilisation

```typescript
import { UCPAdapter } from "@idiomark/projectors/ucp";
import myPersonality from "./my-personality.idiomark";

const adapter = new UCPAdapter({
  merchantId: "merchant-123",
  businessName: "My Store",
  personality: myPersonality,
  port: 3000,
});

const result = await adapter.start();
console.log(`Profile at: ${result.profileUrl}`);
```

### Champs du profil UCP

```typescript
interface UCPProfile {
  ucp_version: string;
  merchant_id: string;
  business_name: string;
  capabilities: UCPCapabilities;
  personality_integration: {
    interaction_style: {
      tone: string;
      formality: number;
      directness: number;
      humor: number;
      enthusiasm: number;
    };
    recommendation_strategy: {
      values_alignment: string[];
      domain_preferences: string[];
      voice_matching: boolean;
    };
    system_prompt: string;
  };
}
```

---

## Serveur HTTP

API REST simple qui applique votre personnalité aux requêtes entrantes.

### Endpoints

| Endpoint         | Méthode | Description                        |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | Générer une réponse avec personnalité |
| `/stream`        | POST   | Réponse en streaming (SSE)              |
| `/personality`   | GET    | Voir le JSON de personnalité              |
| `/system-prompt` | GET    | Voir le prompt système                 |
| `/health`        | GET    | Vérification de santé avec métriques          |

### Utilisation

```typescript
import { HTTPServerAdapter } from "@idiomark/projectors/http";
import myPersonality from "./my-personality.idiomark";

const server = new HTTPServerAdapter({
  port: 3000,
  personality: myPersonality,
  provider: "anthropic", // or 'openai'
  model: "claude-3-opus-20240229",
});

await server.start();
```

### Exemple de requête

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## Adaptateurs de jeu

Créez des bots et PNJ en jeu propulsés par la personnalité.

### Jeux pris en charge

| Jeu          | Adaptateur            | Fonctionnalités                            |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | Réponses au chat, gestion des commandes    |
| **Roblox**    | `RobloxAdapter`    | Interaction de jeu, fonctionnalités sociales   |
| **VRChat**    | `VRChatAdapter`    | Interactions dans le monde, comportement d'avatar |
| **Fortnite**  | `FortniteAdapter`  | Chat et commandes battle royale     |

### Utilisation

```typescript
import { MinecraftAdapter } from "@idiomark/projectors/gaming/minecraft";
import myPersonality from "./my-personality.idiomark";

const bot = new MinecraftAdapter({
  name: "MyBot",
  serverConfig: {
    host: "mc.hypixel.net",
    port: 25565,
  },
  personality: myPersonality,
});

await bot.connect();
```

### Fonctionnalités de jeu

- **Personnalité au chat** : chat en jeu avec votre voix
- **Comportement des PNJ** : réponses de personnages pilotées par la personnalité
- **Gestion des commandes** : commandes personnalisées avec personnalité
- **Personnalisation de l'avatar** : exprimer la personnalité par l'apparence

---

## Démarrage rapide en CLI

```bash
# Create a new MCP server adapter
idiomark projector create my-server --type mcp --personality me.idiomark

# Create a gaming adapter for Minecraft
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# Validate an adapter
idiomark projector validate ./my-server

# Test an adapter
idiomark projector test ./my-server

# List all adapters
idiomark projector list
```

---

## `idiomark projector create`

Créer un nouvel adaptateur de projection à partir d'un modèle.

```bash
idiomark projector create <name> [options]
```

### Arguments

| Argument | Description                       |
| -------- | --------------------------------- |
| `name`   | Nom de l'adaptateur (kebab-case) |

### Options

| Option            | Alias | Description                         | Défaut        |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | Type d'adaptateur                        | `mcp`          |
| `--personality` | `-p`  | Chemin vers le fichier Idiomark                    | Requis       |
| `--output`      | `-o`  | Répertoire de sortie                    | `./<name>`     |
| `--description` | `-d`  | Description de l'adaptateur                 | Auto-générée |
| `--port`        |       | Port pour les adaptateurs HTTP              | `3000`         |
| `--transport`   |       | Transport pour MCP (`stdio`\|`http`) | `stdio`        |
| `--game`        |       | Type de jeu pour les adaptateurs de jeu       | -              |
| `--template`    |       | Chemin de modèle personnalisé                | -              |
| `--minimal`     |       | Générer un modèle minimal           | `false`        |
| `--force`       | `-f`  | Écraser le répertoire existant        | `false`        |
| `--dry-run`     |       | Afficher les fichiers sans les créer         | `false`        |

### Types d'adaptateurs

| Type        | Description                         |
| ----------- | ----------------------------------- |
| `mcp`       | Serveur Model Context Protocol       |
| `ucp`       | Adaptateur Universal Commerce Protocol |
| `http`      | Serveur API REST HTTP                |
| `minecraft` | Bot de serveur Minecraft                |
| `roblox`    | Adaptateur de jeu Roblox                 |
| `vrchat`    | Adaptateur de monde VRChat                |
| `fortnite`  | Adaptateur de jeu Fortnite               |

### Exemples {#examples}

```bash
# Create an MCP server
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# Create a Minecraft bot
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# Create HTTP server with custom port
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# Create with custom template
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# Dry run to preview files
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# Force overwrite existing
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### Sortie

```
🎭 Creating Projection Adapter

📦 Adapter Type: MCP Server
👤 Personality: me.idiomark (casual, 75% humor)

📁 Output Directory: ./my-server

📝 Files to create:
────────────────────────────────────
  ✓ src/index.ts          - Entry point
  ✓ src/tools.ts          - MCP tools
  ✓ src/resources.ts      - MCP resources
  ✓ src/handlers.ts       - Request handlers
  ✓ package.json          - Dependencies
  ✓ tsconfig.json         - TypeScript config
  ✓ tsup.config.ts        - Build config
  ✓ README.md             - Documentation
────────────────────────────────────

✅ Adapter created successfully!

🚀 Next steps:
  cd my-server
  npm install
  npm run dev
```

---

## `idiomark projector validate`

Valider un adaptateur de projection (TypeScript, imports, schéma Idiomark).

```bash
idiomark projector validate <path> [options]
```

### Arguments

| Argument | Description               |
| -------- | ------------------------- |
| `path`   | Chemin vers le répertoire de l'adaptateur |

### Options

| Option           | Alias | Description                  | Défaut |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | Vérifier la compilation TypeScript | `true`  |
| `--imports`    | `-i`  | Vérifier que les imports se résolvent       | `true`  |
| `--schema`     | `-s`  | Valider le schéma Idiomark          | `true`  |
| `--strict`     |       | Activer le mode strict           | `false` |
| `--fix`        |       | Corriger automatiquement les problèmes              | `false` |

### Exemples

```bash
# Basic validation
idiomark projector validate ./my-server

# Skip TypeScript compilation
idiomark projector validate ./my-server --no-typescript

# Strict validation with auto-fix
idiomark projector validate ./my-server --strict --fix
```

### Sortie

```
🔍 Validating Projection Adapter

📂 Path: ./my-server

🔎 Checks:
────────────────────────────────────
  ✓ TypeScript compilation
  ✓ Import resolution
  ✓ Idiomark schema validation
  ✓ File structure
────────────────────────────────────

✅ Adapter is valid!
```

---

## `idiomark projector test`

Tester un adaptateur de projection avec différents modes de test.

```bash
idiomark projector test <path> [options]
```

### Arguments

| Argument | Description               |
| -------- | ------------------------- |
| `path`   | Chemin vers le répertoire de l'adaptateur |

### Options

| Option            | Alias | Description               | Défaut |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | Exécuter les tests unitaires            | `true`  |
| `--integration` | `-I`  | Exécuter les tests d'intégration     | `false` |
| `--coverage`    | `-c`  | Générer un rapport de couverture  | `false` |
| `--personality` | `-p`  | Tester avec une personnalité Idiomark | -       |
| `--watch`       | `-w`  | Mode watch                | `false` |
| `--verbose`     | `-v`  | Sortie verbeuse            | `false` |

### Exemples

```bash
# Run unit tests
idiomark projector test ./my-server

# Full test suite with coverage
idiomark projector test ./my-server \
  --integration \
  --coverage

# Test with specific personality
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# Watch mode for development
idiomark projector test ./my-server --watch
```

### Sortie

```
🧪 Testing Projection Adapter

📂 Path: ./my-server

🔬 Running tests...
────────────────────────────────────
  ✓ Unit tests (12/12 passed)
  ✓ Integration tests (5/5 passed)
  ✓ Personality application
────────────────────────────────────

📊 Coverage Report:
────────────────────────────────────
  Statements: 94.5%
  Branches:   89.2%
  Functions:  96.8%
  Lines:      94.5%
────────────────────────────────────

✅ All tests passed!
```

---

## `idiomark projector list`

Lister tous les projecteurs de l'espace de travail.

```bash
idiomark projector list [options]
```

### Options

| Option       | Alias | Description      | Défaut |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | Filtrer par type   | Tous     |
| `--status` | `-s`  | Filtrer par statut | Tous     |
| `--search` |       | Rechercher par nom   | -       |
| `--json`   | `-j`  | Sortie JSON      | `false` |
| `--table`  |       | Format tableau     | `true`  |

### Exemples

```bash
# List all adapters
idiomark projector list

# Filter by type
idiomark projector list --type mcp

# Filter by status
idiomark projector list --status production

# Search by name
idiomark projector list --search "bot"

# JSON output
idiomark projector list --json
```

### Sortie

```
📋 Projection Adapters

┏━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━┳━━━━━━━━━━━━┓
┃ Name               ┃ Type    ┃ Status      ┃ Port       ┃
┡━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━╇━━━━━━━━━━━━┩
│ my-assistant       │ MCP     │ production  │ -          │
│ mc-bot             │ Minecraft│ dev        │ 25565      │
│ personality-api    │ HTTP    │ staging     │ 8080       │
│ shopping-agent     │ UCP     │ experimental│ -          │
└────────────────────┴─────────┴─────────────┴────────────┘

Total: 4 adapters
```

---

## `idiomark projector info`

Afficher des informations détaillées sur un adaptateur.

```bash
idiomark projector info <path> [options]
```

### Arguments

| Argument | Description               |
| -------- | ------------------------- |
| `path`   | Chemin vers le répertoire de l'adaptateur |

### Options

| Option             | Alias | Description       | Défaut |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | Sortie JSON       | `false` |
| `--dependencies` | `-d`  | Afficher les dépendances | `true`  |

### Exemples

```bash
# Show adapter info
idiomark projector info ./my-server

# JSON output
idiomark projector info ./my-server --json
```

### Sortie

```
📋 Adapter Information

📁 Path: ./my-server

📦 Metadata:
────────────────────────────────────
  Name:           my-assistant
  Type:           MCP Server
  Version:        1.0.0
  Status:         production
  Created:        2026-02-10
  Last Updated:   2026-02-11
────────────────────────────────────

👤 Personality:
────────────────────────────────────
  File:           me.idiomark
  Tone:           casual
  Formality:      0.30
  Humor:          0.75
────────────────────────────────────

📦 Dependencies:
────────────────────────────────────
  @idiomark/core           ^2.0.0
  @idiomark/inference      ^2.0.0
  @idiomark/projectors ^2.0.0
────────────────────────────────────

🔧 Configuration:
────────────────────────────────────
  Transport:      stdio
  Port:           -
  Build Target:   es2022
────────────────────────────────────
```

---

## `idiomark projector add-tools`

Ajouter des outils à un adaptateur MCP existant.

```bash
idiomark projector add-tools <path> [options]
```

### Arguments

| Argument | Description               |
| -------- | ------------------------- |
| `path`   | Chemin vers le répertoire de l'adaptateur |

### Options

| Option            | Alias | Description         | Défaut |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | Mode interactif    | `false` |
| `--tool`        | `-t`  | Nom(s) des outils à ajouter | -       |

### Exemples

```bash
# Interactive mode
idiomark projector add-tools ./my-server --interactive

# Add specific tools
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

Ajouter des ressources à un adaptateur MCP existant.

```bash
idiomark projector add-resources <path> [options]
```

### Arguments

| Argument | Description               |
| -------- | ------------------------- |
| `path`   | Chemin vers le répertoire de l'adaptateur |

### Options

| Option            | Alias | Description             | Défaut |
| --------------- | ----- | ----------------------- | ------- |
| `--interactive` | `-i`  | Mode interactif        | `false` |
| `--resource`    | `-r`  | Nom(s) des ressources à ajouter | -       |

### Exemples

```bash
# Interactive mode
idiomark projector add-resources ./my-server --interactive

# Add specific resources
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## Structure d'un adaptateur généré

### Adaptateur MCP

```
my-server/
├── src/
│   ├── index.ts          # Entry point
│   ├── tools.ts          # MCP tools definition
│   ├── resources.ts      # MCP resources
│   └── handlers.ts       # Request handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### Adaptateur de jeu (Minecraft)

```
mc-bot/
├── src/
│   ├── index.ts          # Entry point
│   ├── client.ts         # Game client
│   ├── chat.ts           # Chat handler
│   └── commands.ts       # Command handlers
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### Adaptateur HTTP

```
personality-api/
├── src/
│   ├── index.ts          # Server setup
│   ├── routes.ts         # API routes
│   └── middleware.ts     # Middleware
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## Variables d'environnement

| Variable          | Description              | Défaut |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | Clé API pour l'inférence    | -       |
| `Idiomark_MODEL`       | Modèle par défaut            | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | Répertoire de sortie par défaut | `.`     |

## Commandes associées

- [`idiomark extract`](./cli.md#idiomark-extract) - Extraire la personnalité des plateformes
- [`idiomark validate`](./cli.md#idiomark-validate) - Valider les fichiers Idiomark
- [`idiomark serve`](./cli.md#idiomark-serve) - Démarrer le serveur d'inférence
