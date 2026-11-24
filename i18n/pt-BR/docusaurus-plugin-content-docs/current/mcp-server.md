# Servidor MCP do Idiomark

O Servidor MCP (Model Context Protocol) do Idiomark permite que assistentes de IA como o Claude entendam e apliquem contexto de personalidade. Pense nele como **Context7 para personalidade** — enquanto o Context7 serve documentação de código, este serve "documentação" de personalidade.

## Visão geral

O Servidor MCP opera em dois modos distintos:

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

### Modo Context

**Acesso somente leitura aos dados de personalidade.** Sem chamadas a APIs externas, todos os dados ficam locais. Este é o modo padrão quando nenhuma configuração de LLM é fornecida.

**Tools disponíveis:**
- `query_domain` — consulta a especialidade de domínio na personalidade
- `check_value_conflict` — verifica se um texto conflita com os valores da personalidade
- `get_voice` — obtém os parâmetros de voz (tom, formalidade, humor, etc.)
- `get_system_prompt` — obtém o system prompt desta personalidade

**Resources disponíveis:**
- `idiomark:///personality` — arquivo completo de personalidade Idiomark
- `idiomark:///metadata` — metadados do arquivo Idiomark
- `idiomark:///voice` — características de voz
- `idiomark:///values` — valores e princípios centrais
- `idiomark:///domains` — áreas de especialidade de domínio
- `idiomark:///knowledge` — grafo de conhecimento
- `idiomark:///patterns` — padrões de comunicação

### Modo Engine

**Modo generativo com personalidade aplicada.** Requer um LLM (local ou em nuvem). Habilita todas as tools de Context mais as tools generativas.

**Tools adicionais:**
- `generate_response` — gera resposta de IA com personalidade aplicada
- `apply_voice` — transforma texto para corresponder à voz da personalidade
- `suggest_actions` — sugere ações com base nos valores da personalidade
- `evaluate_alignment` — avalia o quanto um texto está alinhado à personalidade

:::tip Privacidade primeiro
Para máxima privacidade, use o modo Engine com um LLM local como o Ollama. Os seus dados de personalidade nunca saem da sua máquina.
:::

## Instalação

```bash
npm install @idiomark/mcp
```

Ou use diretamente com npx (sem necessidade de instalação):

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### Requisitos

- Node.js 18.0.0 ou superior
- Um arquivo Idiomark (blueprint de personalidade)

## Início rápido

### Modo Context (padrão)

A configuração mais simples — acesso somente leitura aos dados de personalidade, sem LLM:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // No llm config = Context mode
})

await server.start()
```

### Modo Engine com LLM local

Para capacidades generativas mantendo os dados no dispositivo:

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

### Modo Engine com LLM em nuvem

Para capacidades generativas usando a sua própria chave de API:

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

:::warning Transmissão de dados
Ao usar LLMs em nuvem (Anthropic, OpenAI), os seus dados de personalidade serão enviados ao provedor do LLM. Use esta opção apenas se aceitar essa transmissão de dados.
:::

## Uso via CLI

O Servidor MCP inclui um CLI para configuração e testes rápidos.

### Comandos básicos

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

### Opções do CLI

| Flag | Alias | Descrição | Padrão |
|------|-------|-------------|---------|
| `--file` | `-f` | Caminho do arquivo Idiomark (obrigatório) | - |
| `--transport` | `-t` | Tipo de transporte: stdio ou http | `stdio` |
| `--port` | `-p` | Porta para o transporte HTTP | `3000` |
| `--llm-type` | | Provedor de LLM | - |
| `--llm-model` | `-m` | Nome do modelo | `llama3.2` (para ollama) |
| `--api-key` | `-k` | Chave de API para LLMs em nuvem | - |
| `--llm-base-url` | | URL base customizada para a API do LLM | - |
| `--accept-data-upload` | | Aceita enviar dados ao LLM em nuvem | `false` |
| `--help` | `-h` | Mostra a mensagem de ajuda | - |

### Provedores de LLM suportados

#### LLMs locais (privacidade primeiro)

| Provedor | Tipo | Privacidade | Chave de API |
|----------|------|---------|---------|
| **Ollama** | `ollama` | Total — os dados ficam locais | Não exigida |
| **LM Studio** | `lmstudio` | Total — os dados ficam locais | Não exigida |
| **LocalAI** | `localai` | Total — os dados ficam locais | Não exigida |
| **Jan** | `jan` | Total — os dados ficam locais | Não exigida |

#### LLMs em nuvem (chave de API do usuário)

| Provedor | Tipo | Privacidade | Chave de API |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | Dados enviados ao provedor | Exigida |
| **OpenAI** | `openai` | Dados enviados ao provedor | Exigida |

## Integração com Claude Desktop

O Servidor MCP se integra perfeitamente ao Claude Desktop.

### Configuração simples

Adicione isto ao seu arquivo de configuração do Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json` no macOS):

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

### Com LLM local (Ollama)

Para capacidades generativas com privacidade:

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

### Com chave de API em nuvem

Para capacidade máxima:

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

:::info Localização dos arquivos de configuração
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`
:::

## Referência da API

### Classe IdiomarkMCPServer

Classe principal do servidor para criar um servidor MCP.

#### Construtor

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### Opções de configuração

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

#### Métodos

##### `start()`

Inicia o servidor MCP.

```typescript
await server.start()
```

##### `stop()`

Para o servidor MCP.

```typescript
await server.stop()
```

##### `getTools()`

Obtém as tools MCP disponíveis conforme o modo atual.

```typescript
const tools = server.getTools()
```

##### `getResources()`

Obtém os resources MCP disponíveis.

```typescript
const resources = server.getResources()
```

### Tipos de configuração de modo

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

#### Tipos de configuração de LLM

**LLM local:**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**LLM em nuvem:**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## Referência de tools

### Tools do modo Context

#### query_domain

Consulta a especialidade de domínio na personalidade. Retorna score de confiança e evidências.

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

Verifica se um texto conflita com os valores da personalidade.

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

Obtém os parâmetros de voz da personalidade.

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

Obtém um system prompt para esta personalidade.

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### Tools do modo Engine (adicionais)

#### generate_response

Gera uma resposta de IA com personalidade aplicada.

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

Transforma o texto para corresponder à voz da personalidade, preservando o significado.

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

Sugere ações com base nos valores e domínios da personalidade.

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

Avalia o quanto um texto está alinhado à personalidade.

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## Referência de resources

Acesse os dados de personalidade diretamente via resources do MCP:

| URI | Nome | Descrição |
|-----|------|-------------|
| `idiomark:///personality` | Personality | Arquivo completo de personalidade Idiomark |
| `idiomark:///metadata` | Metadata | Metadados do arquivo Idiomark (informações da entidade, detalhes de extração) |
| `idiomark:///voice` | Voice Profile | Características de voz |
| `idiomark:///values` | Core Values | Valores e princípios |
| `idiomark:///domains` | Domain Knowledge | Áreas de especialidade com scores de confiança |
| `idiomark:///knowledge` | Knowledge Graph | Termos frequentes, menções, tópicos |
| `idiomark:///patterns` | Communication Patterns | Padrões de escrita (comprimento de frases, uso de emojis) |

## Transporte HTTP

Para cenários fora do stdio, use o transporte HTTP:

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### Endpoints HTTP

| Método | Caminho | Descrição |
|--------|------|-------------|
| `POST` | `/` | Handler de mensagens JSON-RPC |
| `GET` | `/health` | Endpoint de health check |

### Resposta do health check

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## Segurança

### Arquivos Idiomark criptografados

Os arquivos Idiomark podem ser criptografados para segurança adicional. As chaves ficam locais e os dados nunca saem da sua máquina.

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### Consentimento de dados para LLMs em nuvem

Usar LLMs em nuvem exige consentimento explícito:

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution Importante
Ao usar LLMs em nuvem, você será avisado antes do envio dos dados. Prossiga apenas se você entender e aceitar que os seus dados de personalidade serão transmitidos ao provedor do LLM.
:::

## Comparação de modos

| Recurso | Modo Context | Modo Engine (local) | Modo Engine (nuvem) |
|---------|-------------|---------------------|---------------------|
| **Privacidade** | Máxima — dados ficam locais | Máxima — dados ficam locais | Dados enviados ao provedor |
| **Tools de consulta** | Sim | Sim | Sim |
| **Tools generativas** | Não | Sim | Sim |
| **LLM necessário** | Não | Sim (local) | Sim (chave de API) |
| **Geração de respostas** | Não | Sim | Sim |
| **Transformação de voz** | Não | Sim | Sim |
| **Sugestões de ações** | Não | Sim | Sim |
| **Avaliação de alinhamento** | Não | Sim | Sim |

## Comparação com ferramentas similares

| Recurso | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **Propósito** | Contexto de personalidade | Contexto de código | Engine de personalidade |
| **Extração de dados** | 43+ plataformas | Codebases | Configuração manual |
| **Source-available** | Sim (BUSL 1.1) | Sim (BUSL 1.1) | Sim (BUSL 1.1) |
| **Servidor MCP** | Sim | Sim | Sim |
| **LLM local** | Sim | Não | Sim |
| **Chave de API do usuário** | Sim | Não | Não |

## Arquitetura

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

## Solução de problemas

### Problemas comuns

**O servidor não inicia:**
- Certifique-se de que o Node.js 18+ está instalado
- Verifique se o caminho do arquivo Idiomark está correto
- Confira as permissões do arquivo

**A conexão com o Ollama falha:**
- Verifique se o Ollama está em execução: `ollama serve`
- Confira se o modelo está instalado: `ollama pull llama3.2`
- Verifique a URL base (padrão: `http://localhost:11434`)

**A autenticação com LLM em nuvem falha:**
- Verifique se a sua chave de API é válida
- Confira se a variável de ambiente está definida corretamente
- Certifique-se de ter créditos de API disponíveis

### Modo de debug

Habilite logs detalhados para depuração:

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## Recursos

- [Idiomark no GitHub](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) — inspiração para este projeto
- [Especificação do MCP](https://spec.modelcontextprotocol.io/) — documentação do Model Context Protocol
- [Ollama](https://ollama.ai/) — runtime de LLM local
