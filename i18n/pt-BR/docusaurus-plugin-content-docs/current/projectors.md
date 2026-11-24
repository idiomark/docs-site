# Projectors

Aplique personalidades Idiomark a sistemas externos - servidores MCP, agentes de compras, APIs HTTP, bots de jogos e mais.

## Visão geral

**Projectors** são adaptadores que **projetam** personalidades Idiomark **em** sistemas externos (o oposto dos adapters, que **extraem** personalidades **de** plataformas).

```
┌─────────────────────┐         ┌──────────────────────┐
│  Personalidade Idiomark    │────────▶│  Sistema externo     │
│  (voice, values)    │  Aplicar  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## Projectors disponíveis

| Projector       | Descrição                                                      | Pacote                  |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | Servidor Model Context Protocol com ferramentas orientadas a personalidade      | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Agente de compras Universal Commerce Protocol                       | `@idiomark/projectors/ucp`    |
| **HTTP Server** | API REST que responde com personalidade                           | `@idiomark/projectors/http`   |
| **Gaming**      | NPCs in-game e chat bots (Minecraft, Roblox, VRChat, Fortnite) | `@idiomark/projectors/gaming` |

## Arquitetura

Todos os projectors estendem `BaseProjectionAdapter`, que oferece:

| Recurso       | Descrição                              |
| ------------- | ---------------------------------------- |
| Rate Limiting | Limitação de requisições configurável          |
| Caching       | Cache das aplicações de personalidade           |
| Retry Logic   | Repetição automática com backoff exponencial |
| Metrics       | Contagem de requisições, rastreamento de latência       |
| Events        | Emissão de eventos para observabilidade         |

### Modos de personalidade

Todos os projectors suportam três modos de aplicação de personalidade:

| Modo       | Descrição                     |
| ---------- | ------------------------------- |
| `strict`   | Aplicação máxima da personalidade |
| `balanced` | Personalidade equilibrada (padrão)  |
| `subtle`   | Toques sutis de personalidade        |

---

## MCP Server

Cria um servidor MCP que expõe a sua personalidade como ferramentas e recursos.

### Ferramentas expostas

| Ferramenta                | Descrição                                                    |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | Gera respostas com a sua personalidade                       |
| `get_personality`   | Consulta os metadados da personalidade (voice, values, domains, knowledge) |
| `get_system_prompt` | Obtém a codificação do system prompt                                 |
| `get_health`        | Health check com métricas                                      |

### Recursos expostos

| Recurso             | Descrição                                  |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | Arquivo Idiomark completo                                |
| `idiomark:///voice`       | Perfil de voz (tom, formalidade, humor, etc.) |
| `idiomark:///values`      | Valores e princípios centrais                   |
| `idiomark:///domains`     | Áreas de expertise e interesse              |

### Uso

```typescript
import { MCPServer } from "@idiomark/projectors/mcp";
import myPersonality from "./my-personality.idiomark";

const server = new MCPServer({
  transport: "stdio", // ou 'http'
  port: 3000, // obrigatório para o transporte http
  personality: myPersonality,
});

await server.start();
```

### Configuração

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

## UCP Adapter

Cria um agente de compras Universal Commerce Protocol impregnado com a sua personalidade.

### Recursos

- **Integração de personalidade**: estilo de interação (tom, formalidade, humor)
- **Alinhamento de valores**: recomendações de produtos que combinam com os seus valores
- **Correspondência de domínios**: prioriza produtos nos seus domínios de interesse
- **Correspondência de voz**: descrições de produtos no seu estilo de comunicação

### Uso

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

### Campos do perfil UCP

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

## HTTP Server

API REST simples que aplica a sua personalidade às requisições recebidas.

### Endpoints

| Endpoint         | Método | Descrição                        |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | Gera resposta com personalidade |
| `/stream`        | POST   | Resposta em streaming (SSE)              |
| `/personality`   | GET    | Visualiza o JSON da personalidade              |
| `/system-prompt` | GET    | Visualiza o system prompt                 |
| `/health`        | GET    | Health check com métricas          |

### Uso

```typescript
import { HTTPServerAdapter } from "@idiomark/projectors/http";
import myPersonality from "./my-personality.idiomark";

const server = new HTTPServerAdapter({
  port: 3000,
  personality: myPersonality,
  provider: "anthropic", // ou 'openai'
  model: "claude-3-opus-20240229",
});

await server.start();
```

### Exemplo de requisição

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## Adaptadores de jogos

Crie bots in-game e NPCs com personalidade.

### Jogos suportados

| Jogo          | Adaptador            | Recursos                            |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | Respostas no chat, tratamento de comandos    |
| **Roblox**    | `RobloxAdapter`    | Interação no jogo, recursos sociais   |
| **VRChat**    | `VRChatAdapter`    | Interações com o mundo, comportamento do avatar |
| **Fortnite**  | `FortniteAdapter`  | Chat e comandos no battle royale     |

### Uso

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

### Recursos de jogos

- **Personalidade no chat**: chat in-game com a sua voz
- **Comportamento de NPCs**: respostas de personagens orientadas por personalidade
- **Tratamento de comandos**: comandos personalizados com personalidade
- **Personalização de avatar**: expresse a personalidade pela aparência

---

## Início rápido pela CLI

```bash
# Cria um novo adaptador de servidor MCP
idiomark projector create my-server --type mcp --personality me.idiomark

# Cria um adaptador de jogos para Minecraft
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# Valida um adaptador
idiomark projector validate ./my-server

# Testa um adaptador
idiomark projector test ./my-server

# Lista todos os adaptadores
idiomark projector list
```

---

## `idiomark projector create`

Cria um novo adaptador de projeção a partir de um template.

```bash
idiomark projector create <name> [options]
```

### Argumentos

| Argumento | Descrição                       |
| -------- | --------------------------------- |
| `name`   | Nome do adaptador (kebab-case) |

### Opções

| Flag            | Alias | Descrição                         | Padrão        |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | Tipo do adaptador                        | `mcp`          |
| `--personality` | `-p`  | Caminho para o arquivo Idiomark                    | Obrigatório       |
| `--output`      | `-o`  | Diretório de saída                    | `./<name>`     |
| `--description` | `-d`  | Descrição do adaptador                 | Gerada automaticamente |
| `--port`        |       | Porta para adaptadores HTTP              | `3000`         |
| `--transport`   |       | Transporte para MCP (`stdio`\|`http`) | `stdio`        |
| `--game`        |       | Tipo de jogo para adaptadores de jogos       | -              |
| `--template`    |       | Caminho para template personalizado                | -              |
| `--minimal`     |       | Gera um template mínimo           | `false`        |
| `--force`       | `-f`  | Sobrescreve o diretório existente        | `false`        |
| `--dry-run`     |       | Mostra os arquivos sem criar         | `false`        |

### Tipos de adaptador

| Tipo        | Descrição                         |
| ----------- | ----------------------------------- |
| `mcp`       | Servidor Model Context Protocol       |
| `ucp`       | Adaptador Universal Commerce Protocol |
| `http`      | Servidor de API REST HTTP                |
| `minecraft` | Bot de servidor Minecraft                |
| `roblox`    | Adaptador do jogo Roblox                 |
| `vrchat`    | Adaptador de mundo VRChat                |
| `fortnite`  | Adaptador do jogo Fortnite               |

### Exemplos

```bash
# Cria um servidor MCP
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# Cria um bot de Minecraft
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# Cria um servidor HTTP com porta personalizada
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# Cria com template personalizado
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# Dry run para pré-visualizar os arquivos
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# Força a sobrescrita do existente
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### Saída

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

Valida um adaptador de projeção (TypeScript, imports, schema Idiomark).

```bash
idiomark projector validate <path> [options]
```

### Argumentos

| Argumento | Descrição               |
| -------- | ------------------------- |
| `path`   | Caminho para o diretório do adaptador |

### Opções

| Flag           | Alias | Descrição                  | Padrão |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | Verifica a compilação TypeScript | `true`  |
| `--imports`    | `-i`  | Verifica se os imports resolvem       | `true`  |
| `--schema`     | `-s`  | Valida o schema Idiomark          | `true`  |
| `--strict`     |       | Ativa o modo estrito           | `false` |
| `--fix`        |       | Corrige problemas automaticamente              | `false` |

### Exemplos

```bash
# Validação básica
idiomark projector validate ./my-server

# Pula a compilação TypeScript
idiomark projector validate ./my-server --no-typescript

# Validação estrita com correção automática
idiomark projector validate ./my-server --strict --fix
```

### Saída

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

Testa um adaptador de projeção com vários modos de teste.

```bash
idiomark projector test <path> [options]
```

### Argumentos

| Argumento | Descrição               |
| -------- | ------------------------- |
| `path`   | Caminho para o diretório do adaptador |

### Opções

| Flag            | Alias | Descrição               | Padrão |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | Executa testes unitários            | `true`  |
| `--integration` | `-I`  | Executa testes de integração     | `false` |
| `--coverage`    | `-c`  | Gera relatório de cobertura  | `false` |
| `--personality` | `-p`  | Testa com uma personalidade Idiomark | -       |
| `--watch`       | `-w`  | Modo watch                | `false` |
| `--verbose`     | `-v`  | Saída verbosa            | `false` |

### Exemplos

```bash
# Executa os testes unitários
idiomark projector test ./my-server

# Suíte completa de testes com cobertura
idiomark projector test ./my-server \
  --integration \
  --coverage

# Testa com uma personalidade específica
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# Modo watch para desenvolvimento
idiomark projector test ./my-server --watch
```

### Saída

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

Lista todos os projectors do workspace.

```bash
idiomark projector list [options]
```

### Opções

| Flag       | Alias | Descrição      | Padrão |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | Filtra por tipo   | Todos     |
| `--status` | `-s`  | Filtra por status | Todos     |
| `--search` |       | Busca por nome   | -       |
| `--json`   | `-j`  | Saída em JSON      | `false` |
| `--table`  |       | Formato de tabela     | `true`  |

### Exemplos

```bash
# Lista todos os adaptadores
idiomark projector list

# Filtra por tipo
idiomark projector list --type mcp

# Filtra por status
idiomark projector list --status production

# Busca por nome
idiomark projector list --search "bot"

# Saída em JSON
idiomark projector list --json
```

### Saída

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

Exibe informações detalhadas sobre um adaptador.

```bash
idiomark projector info <path> [options]
```

### Argumentos

| Argumento | Descrição               |
| -------- | ------------------------- |
| `path`   | Caminho para o diretório do adaptador |

### Opções

| Flag             | Alias | Descrição       | Padrão |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | Saída em JSON       | `false` |
| `--dependencies` | `-d`  | Mostra dependências | `true`  |

### Exemplos

```bash
# Mostra as informações do adaptador
idiomark projector info ./my-server

# Saída em JSON
idiomark projector info ./my-server --json
```

### Saída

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

Adiciona ferramentas a um adaptador MCP existente.

```bash
idiomark projector add-tools <path> [options]
```

### Argumentos

| Argumento | Descrição               |
| -------- | ------------------------- |
| `path`   | Caminho para o diretório do adaptador |

### Opções

| Flag            | Alias | Descrição         | Padrão |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | Modo interativo    | `false` |
| `--tool`        | `-t`  | Nome(s) das ferramentas a adicionar | -       |

### Exemplos

```bash
# Modo interativo
idiomark projector add-tools ./my-server --interactive

# Adiciona ferramentas específicas
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

Adiciona recursos a um adaptador MCP existente.

```bash
idiomark projector add-resources <path> [options]
```

### Argumentos

| Argumento | Descrição               |
| -------- | ------------------------- |
| `path`   | Caminho para o diretório do adaptador |

### Opções

| Flag            | Alias | Descrição             | Padrão |
| --------------- | ----- | ----------------------- | ------- |
| `--interactive` | `-i`  | Modo interativo        | `false` |
| `--resource`    | `-r`  | Nome(s) dos recursos a adicionar | -       |

### Exemplos

```bash
# Modo interativo
idiomark projector add-resources ./my-server --interactive

# Adiciona recursos específicos
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## Estrutura do adaptador gerado

### Adaptador MCP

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

### Adaptador de jogos (Minecraft)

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

### Adaptador HTTP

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

## Variáveis de ambiente

| Variável          | Descrição              | Padrão |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | Chave de API para inferência    | -       |
| `Idiomark_MODEL`       | Modelo padrão            | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | Diretório de saída padrão | `.`     |

## Comandos relacionados

- [`idiomark extract`](./cli.md#idiomark-extract) - Extrai a personalidade das plataformas
- [`idiomark validate`](./cli.md#idiomark-validate) - Valida arquivos Idiomark
- [`idiomark serve`](./cli.md#idiomark-serve) - Inicia o servidor de inferência
