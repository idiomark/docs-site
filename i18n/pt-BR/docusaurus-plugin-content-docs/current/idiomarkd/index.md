# IdiomarkD - Idiomark para Desenvolvedores

O IdiomarkD (Idiomark para Desenvolvedores) é uma **PEP (Idiomark Enhancement Proposal)** para analisar padrões comportamentais de desenvolvedores a partir de amostras de código.

## v1: Análise comportamental estática

Analisa padrões comportamentais de desenvolvedores a partir de amostras estáticas de código - sem necessidade de histórico do git.

### O que ele analisa

| Dimensão | Analisa | Exemplo |
|-----------|----------|--------|
| **Estilo Cognitivo** | Padrões de loops, comentários, iterações | Laços `for` vs. `.map()`, frequência de TODO/FIXME |
| **Estrutura de Código** | Tamanho de funções, profundidade de aninhamento, organização | Aninhamento de 3 camadas = alta tolerância a complexidade |
| **Nomenclatura** | Convenções de variáveis, abreviações | `camelCase` vs. `UPPER_SNAKE` |
| **Tratamento de Erros** | Padrões try/catch, logging | Degradação graciosa vs. fail-fast |
| **Testes** | Proporção teste/código, estratégia de mocks | Fanático por TDD vs. exploratório |
| **Revisão de Código** | Comentários, estilo de documentação | Colaborativo vs. direto |

---

## Endpoint da API

### POST /api/v1/analyze

Analisa amostras de código em busca de padrões comportamentais de desenvolvedores.

**URL base:** `http://localhost:4000`

#### Requisição

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() {\n  return <button>Click</button>\n}",
      "language": "typescript"
    },
    {
      "filePath": "src/utils/helpers.ts",
      "content": "export const formatDate = (date: Date) => {...}",
      "language": "typescript"
    }
  ]
}
```

**Limites:**
- Máximo de 100 amostras por requisição
- Máximo de 100KB por amostra
- Limite de taxa de 100 requisições/minuto

#### Resposta

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimentation",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.65,
      "max_function_length": 18,
      "complexity_tolerance": "moderate",
      "file_organization": "co_located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      },
      "abbreviations": ["ctx", "fmt", "cfg"],
      "anti_patterns": ["data", "temp", "obj"]
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "always_include_trace",
      "logging_level": "info"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.72,
      "test_external_dependencies": true,
      "mock_strategy": "mixed"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["asynchronous_patterns", "error_handling", "logging"],
      "nit_picks": ["console_logs", "magic_numbers"]
    }
  },
  "confidence": {
    "overall": 0.82,
    "cognitive_style": 0.85,
    "code_structure": 0.78,
    "naming": 0.88,
    "error_handling": 0.75,
    "testing": 0.80,
    "code_review": 0.76
  },
  "sampleCount": 42,
  "analyzedAt": "2026-02-14T12:00:00.000Z",
  "meta": {
    "processedAt": "2026-02-14T12:00:05.123Z",
    "processingTimeMs": 123,
    "apiVersion": "1.0.0"
  }
}
```

---

## Uso da CLI

```bash
# Analisa a codebase local
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analisa um arquivo específico
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Salva em arquivo
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2: Padrões de Evolução (planejado)

Trabalho futuro - histórico do git e análise de padrões de commits.

**Recursos planejados:**
- Detecção de padrões de commits (iterativo vs. big-bang)
- Análise de churn (arquivos alterados por commit)
- Estilo de colaboração em PRs/issues
- Tempo de correção de bugs
- Responsividade em revisões de código

Veja: [Trabalhos Futuros da v2](/idiomarkd/v2-future)

---

## Verificação de integridade

### GET /health

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-14T12:00:00.000Z"
}
```

---

## Variáveis de ambiente

| Variável | Descrição | Padrão |
|----------|-------------|---------|
| `PORT` | Porta do servidor | 4000 |
| `HOST` | Host do servidor | 0.0.0.0 |
| `GITHUB_TOKEN` | Token da API do GitHub (uso futuro) | - |
| `RATE_LIMIT_PER_MIN` | Requisições por minuto | 100 |
| `LOG_LEVEL` | Verbosidade do logging | info |

---

## Tipos TypeScript

```typescript
import type { CodeSample, BehavioralAnalysisResult } from '@idiomark/core/types-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/index.ts',
    content: 'export function main() {}',
    language: 'typescript',
    metadata: {
      commitHash: 'abc123',
      timestamp: '2026-02-14T12:00:00Z',
      author: 'developer'
    }
  }
]

const result: BehavioralAnalysisResult = await analyzeDeveloperBehavior(samples)
```

---

## Arquitetura

O IdiomarkD v1 roda na **porta 4000** como um serviço separado:

| Serviço | Porta | Propósito |
|---------|------|---------|
| **API Principal** | 3000 | Idiomark para perfis de redes sociais |
| **API do IdiomarkD** | 4000 | Análise comportamental estática para desenvolvedores |

**Por que separado?**
- O IdiomarkD é intensivo em CPU (parsing de código)
- O limite de taxa da API do GitHub não afeta a API principal
- Deploy/rollback independentes
- Pode escalar separadamente

---

## Veja também

- [Guia do SDK](../sdk.md) - Uso programático do Idiomark
- [Referência da CLI](../cli.md) - Ferramentas de linha de comando
