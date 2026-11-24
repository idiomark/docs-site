# IdiomarkD — Idiomark para Desenvolvedores

O IdiomarkD (Idiomark para Desenvolvedores) é uma PEP (Idiomark Enhancement Proposal) para analisar padrões comportamentais de desenvolvedores a partir de amostras de código.

## O que é o IdiomarkD?

O IdiomarkD captura como os desenvolvedores escrevem código, não apenas o que escrevem. Ele analisa:

| Dimensão | Analisa | Exemplo de detecção |
|-----------|----------|-------------------|
| **Estilo cognitivo** | Padrões de loops, comentários, iterações | Loops `for` vs `.map()`, frequência de TODO/FIXME |
| **Estrutura de código** | Comprimento de funções, profundidade de aninhamento, organização | 3 níveis de aninhamento = alta tolerância a complexidade |
| **Nomenclatura** | Convenções de variáveis, abreviações | `camelCase` vs `UPPER_SNAKE` |
| **Tratamento de erros** | Padrões try/catch, logging | Degradação graceful vs fail-fast |
| **Testes** | Razão teste/código, estratégia de mocks | Zelote de TDD vs exploratório |
| **Code review** | Comentários, estilo de documentação | Colaborativo vs direto |

## Arquitetura

O IdiomarkD roda como um servidor de API independente, para isolamento:

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## Início rápido

### Opção 1: Playground web

Acesse [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

### Opção 2: API direta

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

### Opção 3: Programática

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core/analyzer-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)
console.log(result.behavioral.cognitive_style.problem_solving)
```

## Referência da API

### POST /api/v1/analyze

Analisa amostras de código em busca de padrões comportamentais.

**Requisição:**

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() { ... }",
      "language": "typescript"
    }
  ]
}
```

**Resposta:**

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "function_length_preference": "short",
      "nesting_tolerance": "moderate",
      "organization_style": "co-located"
    },
    "naming": {
      "variable_style": "camelCase",
      "function_style": "camelCase",
      "constant_style": "UPPER_SNAKE"
    },
    "error_handling": {
      "approach": "graceful_degradation",
      "logging_style": "warn",
      "recovery_pattern": "try_catch"
    },
    "testing": {
      "strategy": "pragmatic",
      "coverage_preference": "moderate",
      "mock_usage": "external_only"
    },
    "code_review": {
      "comment_frequency": "selective",
      "documentation_style": "brief",
      "collaboration_style": "collaborative"
    }
  },
  "confidence": {
    "overall": 0.85,
    "cognitive_style": 0.9,
    "code_structure": 0.8,
    "naming": 0.95,
    "error_handling": 0.7,
    "testing": 0.75,
    "code_review": 0.6
  },
  "sampleCount": 42,
  "meta": {
    "processedAt": "2026-02-15T12:00:00Z",
    "processingTimeMs": 150,
    "apiVersion": "1.0.0"
  }
}
```

## Dimensões comportamentais

### Estilo cognitivo

Como os desenvolvedores abordam problemas:

| Valor | Descrição |
|-------|-------------|
| `iterative_refinement` | Constrói incrementalmente com loops e refinamento |
| `divide_conquer` | Divide problemas em módulos pequenos e isolados |
| `mvp_first` | Faz a funcionalidade básica funcionar primeiro |
| `spike_first` | Protótipos experimentais antes da implementação |

### Estrutura de código

Como os desenvolvedores organizam o código:

| Campo | Valores |
|-------|--------|
| `function_length_preference` | `short` (&lt;10 linhas), `medium` (10-30), `long` (&gt;30) |
| `nesting_tolerance` | `minimal` (1-2), `moderate` (3-4), `high` (5+) |
| `organization_style` | `co-located`, `domain_driven`, `layered` |

### Convenções de nomenclatura

Padrões de nomenclatura de variáveis e funções:

| Convenção | Exemplo |
|------------|---------|
| `camelCase` | `userName`, `getUserById` |
| `PascalCase` | `UserName`, `GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`, `MAX_RETRIES` |
| `kebab-case` | `user-name` (arquivos) |

### Tratamento de erros

Abordagem para erros e falhas:

| Abordagem | Descrição |
|----------|-------------|
| `graceful_degradation` | Try-catch com fallbacks, continua a execução |
| `fail_fast` | Lança imediatamente em entradas inválidas |
| `defensive` | Validação extensa, checagens de null |

### Estratégia de testes

| Estratégia | Descrição |
|----------|-------------|
| `tdd_zealot` | Testes primeiro, meta de 100% de cobertura |
| `pragmatic` | Testes para caminhos críticos, 70% de cobertura |
| `exploratory` | Testes manuais, poucos testes automatizados |

### Estilo de code review

| Estilo | Descrição |
|-------|-------------|
| `collaborative` | Sugestões, explicações, ensino |
| `direct` | Feedback conciso, focado nos problemas |
| `mentoring` | Explicações detalhadas, exemplos de código |

## Scores de confiança

Toda análise inclui scores de confiança (0.0-1.0):

| Score | Interpretação |
|-------|----------------|
| 0.9-1.0 | Muito confiante — padrões claros, evidências abundantes |
| 0.7-0.8 | Confiante — padrões fortes, boas evidências |
| 0.5-0.6 | Moderado — alguns padrões, evidências limitadas |
| 0.3-0.4 | Baixo — padrões fracos, evidências mínimas |
| 0.0-0.2 | Muito baixo — sem padrões claros, dados insuficientes |

## Limites

| Limite | Valor |
|-------|-------|
| Máximo de amostras por requisição | 100 |
| Tamanho máximo da amostra | 100KB |
| Rate limit | 100 requisições/minuto/IP |

## Executando o servidor

```bash
# From repository root
cd packages/idiomarkd-api
pnpm install
pnpm dev

# Server runs on http://localhost:4000
```

## v1 vs v2

| Versão | O quê | Status |
|---------|------|--------|
| **v1** | Análise estática de código (atual) | ✅ Implementada |
| **v2** | Padrões de histórico/evolução no Git | 📋 Planejada |

O IdiomarkD v2 analisará:
- Padrões de commits (iterativo vs big-bang)
- Análise de churn (arquivos alterados por commit)
- Estilo de colaboração em PRs/issues
- Tempo de correção (fix turnaround)

## Relacionados

- [Documentação do IdiomarkD](/idiomarkd) — referência completa do IdiomarkD
- [Pacote Core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Playground web](http://localhost:3000/playground/idiomarkd)
