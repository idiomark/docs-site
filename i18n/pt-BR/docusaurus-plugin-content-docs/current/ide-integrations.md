---
title: Integrações com IDEs | Idiomark
description: Integre perfis de desenvolvedor do Idiomark com GitHub Copilot e Cursor AI para geração de código personalizada no seu estilo.
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Integrações com IDEs

O Idiomark fornece integrações com IDEs populares movidas a IA para ajudar você a gerar código que corresponde ao seu estilo único de desenvolvedor. Usando perfis do IdiomarkD (Idiomark para Desenvolvedores), você pode customizar assistentes de codificação com IA para seguir as suas convenções, preferências e padrões.

## Visão geral

Os perfis do IdiomarkD capturam os seus padrões comportamentais de codificação:

| Dimensão | O que captura | Impacto na IA |
|-----------|------------------|--------------|
| **Estilo cognitivo** | Abordagem de resolução de problemas, estilo de aprendizado | Como a IA explica soluções |
| **Estrutura de código** | Comprimento de funções, tolerância a complexidade, organização | Sugestões de estrutura de código |
| **Convenções de nomenclatura** | Nomenclatura de variáveis, tipos, constantes | Nomes de variáveis nas sugestões |
| **Tratamento de erros** | Fail-fast vs graceful, nível de logging | Padrões de erro no código |
| **Testes** | Limiar de cobertura, estratégia de mocks | Estilo de geração de testes |
| **Code review** | Áreas de foco, nitpicks | Estilo dos comentários de revisão |

:::info O que é o IdiomarkD?
O IdiomarkD (Idiomark para Desenvolvedores) é uma extensão do protocolo Idiomark projetada especificamente para perfis comportamentais de desenvolvedores. Ele usa `profile_type: "developer"` para se diferenciar de perfis de personalidade gerais. Veja a [Documentação do IdiomarkD](/idiomarkd) para mais detalhes.
:::

---

## Escolha a sua IDE

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## Integração com GitHub Copilot

O pacote `@idiomark/copilot-integration` fornece integração com o GitHub Copilot no VS Code.

### Instalação

```bash
# From the monorepo
cd packages/copilot-integration
npm install
npm run build
```

### Configuração

#### 1. Crie um perfil IdiomarkD

Primeiro, crie o seu perfil de desenvolvedor usando o CLI do Idiomark:

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Configure o ambiente

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. Configurações do VS Code

Adicione ao seu `.vscode/settings.json`:

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### Uso programático

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// Initialize integration
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// Get the active profile
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// Check limitations
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Estrutura do perfil para o Copilot

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Developer Name"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    }
  }
}
```

### Limitações

:::warning Limitações importantes
A API pública do GitHub Copilot tem limitações significativas para integrações customizadas:

1. **Sem system prompts**: a API do Copilot Chat não suporta system prompts customizados
2. **Apenas configuração**: só é possível injetar via configuração de workspace do VS Code
3. **Sem contexto em runtime**: não é possível modificar o contexto do Copilot após a inicialização
4. **Limite de tokens**: a injeção do perfil consome tokens de sugestão
:::

### Alternativas (workarounds)

Como a API do Copilot é limitada, use estas abordagens alternativas:

#### Comentários de configuração

Adicione comentários especiais ao seu código para o Copilot reconhecer:

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### Snippets customizados

Gere snippets do VS Code no seu estilo:

```json
// .vscode/snippets.code-snippets
{
  "Error Handler": {
    "prefix": "eh",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.warn('[${2:module}]', error)",
      "  $3",
      "}"
    ],
    "description": "Error handler with graceful degradation"
  }
}
```

  </TabItem>
  <TabItem value="cursor" label="Cursor AI">

## Integração com Cursor AI

O pacote `@idiomark/cursor-integration` fornece integração com o editor Cursor AI.

### Instalação

```bash
# From the monorepo
cd packages/cursor-integration
npm install
npm run build
```

### Configuração

#### 1. Crie um perfil IdiomarkD

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. Defina a variável de ambiente

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Launch Cursor
cursor .
```

### Uso programático

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// Initialize with environment-based profile
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // Get the integration instance
  const integration = createCursorIntegration()

  // Get active profile
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Generate prompt injection for Cursor
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### Formato da injeção de prompt

A integração gera um system prompt que inclui:

```markdown
## Developer Profile
**Name:** Senior Full Stack Developer
**Version:** 1.1.0

## Behavioral Preferences

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming Conventions
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE

### Error Handling
- **Philosophy:** graceful_degradation
- **Fail Fast:** No
- **Error Context:** on_error_only
- **Logging:** warn

### Testing
- **Temperament:** pragmatic_not_zealot
- **Coverage Target:** 0.7
- **Test External:** Yes
- **Mock Strategy:** external_only
```

### Com camada de personalidade de IA

Opcionalmente, adicione uma camada de personalidade de IA para mais controle:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "behavioral": { ... },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_friendly",
        "certainty": 0.8
      },
      "formality": "semi_formal",
      "humor": "subtle"
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "on_request",
      "comment_style": "minimal_but_meaningful"
    },
    "interaction": {
      "question_response_style": "direct_with_context",
      "error_communication": "suggestive_not_prescriptive",
      "suggestion_openness": "offers_alternatives"
    }
  }
}
```

### Arquivo de regras do Cursor

Crie um arquivo `.cursorrules` na raiz do seu projeto que referencie o seu perfil:

```
# IdiomarkD Integration

This project uses Idiomark for Developers for code generation consistency.

## Developer Profile

- **Problem Solving**: Iterative refinement - prefer incremental improvements
- **Code Structure**: Functional preference (0.7), max 25 lines per function
- **Naming**: Descriptive over brief, camelCase variables, PascalCase types
- **Error Handling**: Graceful degradation, warn-level logging
- **Testing**: Pragmatic (70% coverage), mock external dependencies only

## Code Review Focus Areas

- Architecture and maintainability
- Error handling patterns
- Asynchronous code patterns
```

  </TabItem>
</Tabs>

---

## Padrões gerais de integração

### Padrão de carregamento de perfil

Ambas as integrações seguem um padrão similar para carregar perfis:

```typescript
interface IntegrationOptions {
  /** Path to IdiomarkD profile file */
  profilePath?: string
  /** Enable debug logging */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### Detecção de ambiente

Ambas as integrações detectam seus respectivos ambientes:

```typescript
// Copilot environment detection
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Cursor environment detection
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### Validação de perfil

Todos os perfis são validados antes do uso:

```typescript
// Required fields for IdiomarkD profiles
const requiredFields = {
  idiomark: 'string',           // Version string
  profile_type: 'developer', // Must be "developer"
  behavioral: {
    cognitive_style: 'object',
    code_structure: 'object',
    naming: 'object',
    error_handling: 'object',
    testing: 'object'
  }
}
```

---

## Criando um perfil IdiomarkD

### A partir de código existente

```bash
# Analyze your local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analyze specific files
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analyze with sample size limit
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### Criação manual

Crie um perfil manualmente com base nas suas preferências:

```typescript
const profile = {
  idiomark: "1.1.0",
  profile_type: "developer",
  metadata: {
    identity: {
      name: "Your Name"
    }
  },
  behavioral: {
    cognitive_style: {
      problem_solving: "iterative_refinement", // or: decomposition, pattern_matching
      learning_style: "experimental", // or: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // or: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // 0-1 scale
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // or: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // or: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // or: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // or: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // or: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // or: none, all, mixed
    }
  }
}
```

---

## Solução de problemas

### Problemas comuns

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### "Copilot environment not detected"

Certifique-se de estar executando dentro do VS Code com a extensão do Copilot instalada e habilitada.

**Solução:**
```bash
# Verify VS Code is running
code --version

# Check Copilot extension is installed
code --list-extensions | grep copilot
```

#### "Failed to load profile"

O arquivo de perfil pode estar inválido ou com campos obrigatórios ausentes.

**Solução:**
```bash
# Validate the profile
idiomark validate profile.idiomarkd.json --strict

# Check file exists
ls -la $IdiomarkD_PROFILE
```

#### "No runtime context modification"

Esta é uma limitação conhecida da API do Copilot.

**Solução:** use comentários de configuração ou snippets customizados como alternativa.

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### "Not running in Cursor environment"

Certifique-se de que o Cursor está corretamente instalado e que você está executando a partir dele.

**Solução:**
```bash
# Verify Cursor is installed
which cursor

# Launch from Cursor
cursor /path/to/project
```

#### "Profile not loading from environment"

A variável de ambiente pode não estar definida.

**Solução:**
```bash
# Verify environment variable
echo $IdiomarkD_PROFILE

# Set it correctly
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### "Prompt injection not working"

Verifique se a integração foi inicializada corretamente.

**Solução:**
```typescript
const integration = createCursorIntegration({
  profilePath: '/absolute/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()
console.log('Init result:', result)
```

  </TabItem>
</Tabs>

### Modo de debug

Habilite o modo de debug para logs detalhados:

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Enable debug logging
})
```

### Erros de validação de perfil

| Erro | Causa | Solução |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | Tipo de perfil errado | Adicione `"profile_type": "developer"` |
| `Invalid IdiomarkD file: missing behavioral layer` | Campo obrigatório ausente | Adicione o objeto `behavioral` |
| `Failed to load profile: ENOENT` | Arquivo não encontrado | Verifique o caminho do arquivo |
| `Failed to load profile: Unexpected token` | JSON inválido | Valide a sintaxe do JSON |

---

## Referência da API

### Integração com Copilot

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Types
interface CopilotIntegrationOptions {
  profilePath?: string
  debug?: boolean
}

interface CopilotIntegrationResult {
  success: boolean
  profile?: DevBehavior
  method: 'config' | 'comment' | 'environment'
  error?: string
}

// Methods
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Integração com Cursor

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Types
interface CursorIntegrationOptions {
  profilePath?: string
  debug?: boolean
  maxTokens?: number
}

interface CursorIntegrationResult {
  success: boolean
  profile?: DevBehavior
  promptInjection?: string
  error?: string
}

// Methods
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Helper function
const result = await initCursorIntegration()
```

---

## Veja também

- [Documentação do IdiomarkD](/idiomarkd) — referência completa do Idiomark para Desenvolvedores
- [Guia do SDK](sdk.md) — uso programático do Idiomark
- [Referência do CLI](cli.md) — ferramentas de linha de comando
- [Especificação do formato](format.md) — detalhes do formato de arquivo Idiomark
- [Extensão de navegador](browser-extension.md) — integração com ChatGPT e Claude
