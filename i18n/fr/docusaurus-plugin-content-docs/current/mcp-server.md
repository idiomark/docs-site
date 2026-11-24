# Serveur MCP Idiomark

Le serveur MCP (Model Context Protocol) Idiomark permet aux assistants IA comme Claude de comprendre et d'appliquer le contexte de personnalité. Pensez-y comme **Context7 pour la personnalité** — tandis que Context7 sert de la documentation de code, celui-ci sert de la « documentation » de personnalité.

## Vue d'ensemble {#overview}

Le serveur MCP fonctionne en deux modes distincts :

```
+-------------------------------------------------------------+
|                    Idiomark MCP Server                          |
|                                                             |
|  +-------------------+       +-------------------+         |
|  |   Context Mode    |       |   Engine Mode      |         |
|  |    (Read-Only)    |       |   (Generative)     |         |
|  +-------------------+       +-------------------+         |
|                                                             |
|  Context: Like Context7 serves code,                        |
|           this serves personality "documentation"            |
|                                                             |
|  Engine:   Generates responses with personality              |
|           applied (local LLM or user's API key)             |
+-------------------------------------------------------------+
```

### Mode Context

**Accès en lecture seule aux données de personnalité.** Aucun appel API externe, toutes les données restent locales. C'est le mode par défaut quand aucune configuration LLM n'est fournie.

**Outils disponibles :**
- `query_domain` - Interroger l'expertise de domaine de la personnalité
- `check_value_conflict` - Vérifier si un texte entre en conflit avec les valeurs de la personnalité
- `get_voice` - Obtenir les paramètres de voix (ton, formalité, humour, etc.)
- `get_system_prompt` - Obtenir le prompt système pour cette personnalité

**Ressources disponibles :**
- `idiomark:///personality` - Fichier de personnalité Idiomark complet
- `idiomark:///metadata` - Métadonnées du fichier Idiomark
- `idiomark:///voice` - Caractéristiques de voix
- `idiomark:///values` - Valeurs et principes fondamentaux
- `idiomark:///domains` - Domaines d'expertise
- `idiomark:///knowledge` - Graphe de connaissances
- `idiomark:///patterns` - Schémas de communication

### Mode Engine

**Mode génératif avec personnalité appliquée.** Nécessite un LLM (local ou cloud). Active tous les outils Context plus les outils génératifs.

**Outils supplémentaires :**
- `generate_response` - Générer une réponse IA avec la personnalité appliquée
- `apply_voice` - Transformer un texte pour qu'il corresponde à la voix de la personnalité
- `suggest_actions` - Suggérer des actions selon les valeurs de la personnalité
- `evaluate_alignment` - Évaluer l'alignement d'un texte avec la personnalité

:::tip Confidentialité d'abord
Pour une confidentialité maximale, utilisez le mode Engine avec un LLM local comme Ollama. Vos données de personnalité ne quittent jamais votre machine.
:::

## Installation

```bash
npm install @idiomark/mcp
```

Ou utilisez directement avec npx (aucune installation requise) :

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### Prérequis

- Node.js 18.0.0 ou supérieur
- Un fichier Idiomark (blueprint de personnalité)

## Démarrage rapide

### Mode Context (défaut)

La configuration la plus simple — accès en lecture seule aux données de personnalité sans LLM requis :

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // No llm config = Context mode
})

await server.start()
```

### Mode Engine avec LLM local

Pour des capacités génératives tout en gardant les données sur l'appareil :

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'ollama',
      model: 'llama3.2'
    }
  }
})

await server.start()
```

### Mode Engine avec LLM cloud

Pour des capacités génératives avec votre propre clé API :

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'anthropic',
      apiKey: process.env.ANTHROPIC_API_KEY
    }
  }
})

await server.start()
```

:::warning Transmission de données
Avec les LLM cloud (Anthropic, OpenAI), vos données de personnalité seront envoyées au fournisseur de LLM. N'utilisez cette option que si vous acceptez cette transmission de données.
:::

## Usage CLI

Le serveur MCP inclut une CLI pour une configuration et des tests rapides.

### Commandes de base

```bash
# Context mode (automatic)
npx @idiomark/mcp --file ./me.idiomark

# Engine mode (local LLM)
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Engine mode (API key)
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# HTTP transport
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### Options CLI

| Option | Alias | Description | Défaut |
|------|-------|-------------|---------|
| `--file` | `-f` | Chemin du fichier Idiomark (requis) | - |
| `--transport` | `-t` | Type de transport : stdio ou http | `stdio` |
| `--port` | `-p` | Port pour le transport HTTP | `3000` |
| `--llm-type` | | Fournisseur de LLM | - |
| `--llm-model` | `-m` | Nom du modèle | `llama3.2` (pour ollama) |
| `--api-key` | `-k` | Clé API pour les LLM cloud | - |
| `--llm-base-url` | | URL de base personnalisée pour l'API LLM | - |
| `--accept-data-upload` | | Accepter l'envoi de données au LLM cloud | `false` |
| `--help` | `-h` | Afficher le message d'aide | - |

### Fournisseurs de LLM supportés

#### LLM locaux (privacy-first)

| Fournisseur | Type | Confidentialité | Clé API |
|----------|------|---------|---------|
| **Ollama** | `ollama` | Totale — données locales | Non requise |
| **LM Studio** | `lmstudio` | Totale — données locales | Non requise |
| **LocalAI** | `localai` | Totale — données locales | Non requise |
| **Jan** | `jan` | Totale — données locales | Non requise |

#### LLM cloud (clé API de l'utilisateur)

| Fournisseur | Type | Confidentialité | Clé API |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | Données envoyées au fournisseur | Requise |
| **OpenAI** | `openai` | Données envoyées au fournisseur | Requise |

## Intégration Claude Desktop

Le serveur MCP s'intègre de manière transparente avec Claude Desktop.

### Configuration simple

Ajoutez ceci à votre fichier de configuration Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json` sur macOS) :

```json
{
  "mcpServers": {
    "my-personality": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark"
      ]
    }
  }
}
```

### Avec LLM local (Ollama)

Pour des capacités génératives avec confidentialité :

```json
{
  "mcpServers": {
    "my-personality-engine": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "ollama",
        "--llm-model",
        "llama3.2"
      ]
    }
  }
}
```

### Avec clé API cloud

Pour des capacités maximales :

```json
{
  "mcpServers": {
    "my-personality-api": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "anthropic",
        "--api-key",
        "${ANTHROPIC_API_KEY}"
      ],
      "env": {
        "ANTHROPIC_API_KEY": "${ANTHROPIC_API_KEY}"
      }
    }
  }
}
```

:::info Emplacements des fichiers de configuration
- **macOS** : `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows** : `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux** : `~/.config/Claude/claude_desktop_config.json`
:::

## Référence API

### Classe IdiomarkMCPServer

Classe de serveur principale pour créer un serveur MCP.

#### Constructeur

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### Options de configuration

```typescript
interface IdiomarkMCPServerConfig {
  // Path to Idiomark file or IdiomarkFile object
  idiomarkFile: string | IdiomarkFile

  // Transport type (default: 'stdio')
  transport?: 'stdio' | 'http'

  // Port for HTTP transport (default: 3000)
  port?: number

  // Server mode configuration
  mode?: ServerModeConfig

  // Key provider for encrypted Idiomark files
  keyProvider?: () => string | Promise<string>
}
```

#### Méthodes

##### `start()`

Démarre le serveur MCP.

```typescript
await server.start()
```

##### `stop()`

Arrête le serveur MCP.

```typescript
await server.stop()
```

##### `getTools()`

Obtient les outils MCP disponibles selon le mode actuel.

```typescript
const tools = server.getTools()
```

##### `getResources()`

Obtient les ressources MCP disponibles.

```typescript
const resources = server.getResources()
```

### Types de configuration des modes

#### ContextModeConfig

```typescript
interface ContextModeConfig {
  mode: 'context'
  // Context mode is read-only - no LLM config needed
}
```

#### EngineModeConfig

```typescript
interface EngineModeConfig {
  mode: 'engine'
  llm: LLMConfig
  acceptDataUpload?: boolean // For cloud LLMs
}
```

#### Types de configuration LLM

**LLM local :**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**LLM cloud :**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## Référence des outils

### Outils du mode Context

#### query_domain

Interroge l'expertise de domaine de la personnalité. Renvoie un score de confiance et les preuves.

```typescript
// Input
{
  domain: string // Domain name (e.g., "rust", "web-development")
}

// Output
{
  found: boolean,
  domain: { name: string, confidence: number, evidence: string[] } | null,
  message: string
}
```

#### check_value_conflict

Vérifie si un texte entre en conflit avec les valeurs de la personnalité.

```typescript
// Input
{
  text: string // Text to check against values
}

// Output
{
  hasConflict: boolean,
  conflicts: Array<{ name: string, sentiment: string }>,
  message: string
}
```

#### get_voice

Obtient les paramètres de voix de la personnalité.

```typescript
// Input
{} // No parameters required

// Output
{
  tone: { primary: string, confidence: number },
  formality: number,    // 0-1
  humor: number,        // 0-1
  sarcasm: number,      // 0-1
  enthusiasm: number,   // 0-1
  directness: number    // 0-1
}
```

#### get_system_prompt

Obtient un prompt système pour cette personnalité.

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### Outils du mode Engine (supplémentaires)

#### generate_response

Génère une réponse IA avec la personnalité appliquée.

```typescript
// Input
{
  message: string,
  mode?: 'strict' | 'balanced' | 'subtle',
  context?: Array<{
    role: 'user' | 'assistant' | 'system',
    content: string
  }>
}

// Output: string (generated response)
```

#### apply_voice

Transforme un texte pour qu'il corresponde à la voix de la personnalité tout en préservant le sens.

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

Suggère des actions selon les valeurs et domaines de la personnalité.

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

Évalue l'alignement d'un texte avec la personnalité.

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## Référence des ressources

Accédez directement aux données de personnalité via les ressources MCP :

| URI | Nom | Description |
|-----|------|-------------|
| `idiomark:///personality` | Personality | Fichier de personnalité Idiomark complet |
| `idiomark:///metadata` | Metadata | Métadonnées du fichier Idiomark (infos entité, détails d'extraction) |
| `idiomark:///voice` | Voice Profile | Caractéristiques de voix |
| `idiomark:///values` | Core Values | Valeurs et principes |
| `idiomark:///domains` | Domain Knowledge | Domaines d'expertise avec scores de confiance |
| `idiomark:///knowledge` | Knowledge Graph | Termes fréquents, mentions, sujets |
| `idiomark:///patterns` | Communication Patterns | Schémas d'écriture (longueur des phrases, usage des emojis) |

## Transport HTTP

Pour les scénarios non-stdio, utilisez le transport HTTP :

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### Points d'entrée HTTP

| Méthode | Chemin | Description |
|--------|------|-------------|
| `POST` | `/` | Gestionnaire de messages JSON-RPC |
| `GET` | `/health` | Point d'entrée de vérification de santé |

### Réponse de vérification de santé

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## Sécurité

### Fichiers Idiomark chiffrés

Les fichiers Idiomark peuvent être chiffrés pour une sécurité supplémentaire. Les clés restent locales et les données ne quittent jamais votre machine.

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### Consentement pour les données vers LLM cloud

L'usage de LLM cloud nécessite un consentement explicite :

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution Important
Avec les LLM cloud, un avertissement s'affiche avant l'envoi des données. Ne continuez que si vous comprenez et acceptez que vos données de personnalité seront transmises au fournisseur de LLM.
:::

## Comparaison des modes

| Fonctionnalité | Mode Context | Mode Engine (local) | Mode Engine (cloud) |
|---------|-------------|---------------------|---------------------|
| **Confidentialité** | Maximale — données locales | Maximale — données locales | Données envoyées au fournisseur |
| **Outils d'interrogation** | Oui | Oui | Oui |
| **Outils génératifs** | Non | Oui | Oui |
| **LLM requis** | Non | Oui (local) | Oui (clé API) |
| **Génération de réponses** | Non | Oui | Oui |
| **Transformation de voix** | Non | Oui | Oui |
| **Suggestions d'actions** | Non | Oui | Oui |
| **Évaluation d'alignement** | Non | Oui | Oui |

## Comparaison avec des outils similaires

| Fonctionnalité | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **Objectif** | Contexte de personnalité | Contexte de code | Moteur de personnalité |
| **Extraction de données** | 43+ plateformes | Codebases | Configuration manuelle |
| **Source-available** | Oui (BUSL 1.1) | Oui (BUSL 1.1) | Oui (BUSL 1.1) |
| **Serveur MCP** | Oui | Oui | Oui |
| **LLM local** | Oui | Non | Oui |
| **Clé API de l'utilisateur** | Oui | Non | Non |

## Architecture {#architecture}

```
@idiomark/mcp/
+-- src/
|   +-- server.ts       # Main MCPServer class
|   +-- modes/
|   |   +-- context.ts  # Context mode implementation
|   |   +-- engine.ts   # Engine mode implementation
|   +-- types.ts        # TypeScript types
|   +-- cli.ts          # CLI entry point
|   +-- index.ts        # Main exports
+-- package.json
+-- tsconfig.json
+-- tsup.config.ts
+-- README.md
```

## Dépannage {#troubleshooting}

### Problèmes courants

**Le serveur ne démarre pas :**
- Vérifiez que Node.js 18+ est installé
- Vérifiez que le chemin du fichier Idiomark est correct
- Vérifiez les permissions du fichier

**La connexion Ollama échoue :**
- Vérifiez qu'Ollama tourne : `ollama serve`
- Vérifiez que le modèle est installé : `ollama pull llama3.2`
- Vérifiez l'URL de base (défaut : `http://localhost:11434`)

**L'authentification LLM cloud échoue :**
- Vérifiez que votre clé API est valide
- Vérifiez que la variable d'environnement est correctement définie
- Assurez-vous d'avoir des crédits API disponibles

### Mode débogage

Activez la journalisation verbeuse pour le débogage :

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## Ressources

- [GitHub Idiomark](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - Inspiration de ce projet
- [Spécification MCP](https://spec.modelcontextprotocol.io/) - Documentation du Model Context Protocol
- [Ollama](https://ollama.ai/) - Runtime de LLM local
