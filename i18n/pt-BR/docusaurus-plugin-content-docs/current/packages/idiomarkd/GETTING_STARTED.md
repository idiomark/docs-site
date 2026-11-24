# Guia de Primeiros Passos do IdiomarkD

Guia de início rápido para usar o IdiomarkD (Idiomark para Desenvolvedores) para capturar e aplicar perfis comportamentais de desenvolvedores.

## O que é o IdiomarkD?

O IdiomarkD estende o Idiomark especificamente para desenvolvedores. Ele captura:

- **Camada Comportamental**: Como você aborda problemas, estrutura código, nomeia coisas, trata erros, testa e revisa código
- **Camada de Personalidade de IA**: Como as ferramentas de IA devem representar você e gerar código para você
- **Camada Ambiental** (opcional): Preferências do editor como tema e tamanho da fonte

## Por que o IdiomarkD?

O código gerado por IA frequentemente não "parece seu" porque:

1. **Estilo Inconsistente**: Nomenclatura mista, padrões de comentários diferentes
2. **Abordagem Errada**: Funcional quando você prefere imperativo, iterativo quando você prefere recursivo
3. **Contexto Ausente**: A IA não conhece sua filosofia de tratamento de erros
4. **Comentários Genéricos**: Explicações quando você prefere breve, verboso quando você prefere detalhado

O IdiomarkD resolve isso fornecendo **perfis comportamentais legíveis por máquina** que as ferramentas de IA podem consumir.

## Início rápido

### Opção 1: Playground Web (mais fácil)

1. Inicie o servidor da API do IdiomarkD:
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. Acesse [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. Cole amostras de código e clique em "Analyze"

### Opção 2: API HTTP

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

### Opção 3: Criar um perfil IdiomarkD

**Opção A: Criação manual**

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "id": "my-developer-profile",
  "metadata": {
    "identity": {
      "name": "Your Name"
    },
    "created": "2026-02-13T00:00:00Z",
    "updated": "2026-02-13T00:00:00Z",
    "sources": ["manual"]
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.8,
      "max_function_length": 30,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_but_casual",
        "certainty": "confident_with_edges"
      },
      "formality": 0.6,
      "humor": 0.3,
      "enthusiasm": 0.7,
      "directness": 0.5
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "selective",
      "comment_style": "why_not_what",
      "docstring_preference": "jsdoc"
    },
    "interaction": {
      "question_response_style": "direct_with_options",
      "error_communication": "explain_then_fix",
      "suggestion_openness": "high_but_skeptical"
    }
  }
}
```

**Opção B: Extrair do seu código**

```bash
# Usando a CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. Valide seu perfil

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. Use seu perfil

**Extensão VS Code** (veja [Extensão VS Code](/vscode-extension))

1. Abra a Paleta de Comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Selecione "IdiomarkD: Load Profile"
3. Selecione seu arquivo `my-profile.idiomarkd.json`
4. O perfil é carregado e a barra de status é atualizada

**Integração Cursor** (veja [Integração Cursor](/ide-integrations))

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## Entendendo seu perfil

### Estilo cognitivo

| Valor | Descrição | Exemplo |
|-------|-------------|---------|
| `iterative_refinement` | Constrói soluções incrementalmente com loops | Melhora o código gradualmente com testes |
| `divide_conquer` | Divide problemas em pequenos módulos | Separação limpa de responsabilidades |
| `mvp_first` | Coloca a funcionalidade básica funcionando primeiro | Prototipagem rápida antes do refinamento |
| `spike_first` | Protótipos experimentais antes da implementação | Exploração de prova de conceito |

### Estrutura de código

| Campo | Intervalo | Descrição |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | Quanto maior, mais funcional (map/filter/reduce) |
| `max_function_length` | Qualquer | Tamanho médio das funções em linhas |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | Tolerância à profundidade de aninhamento |
| `file_organization` | `co-located`, `domain_driven`, `layered` | Como os arquivos de código são organizados |

### Tratamento de erros

| Filosofia | Descrição |
|----------|-------------|
| `graceful_degradation` | Try-catch com retornos de erro | Degrada graciosamente, continua a execução |
| `fail_fast` | Lança erros imediatamente | Valida as entradas, falha cedo |
| `defensive` | Validação extensiva | Verificações de nulo, cópias defensivas |

## Dimensões comportamentais

### 1. Estilo cognitivo
- **Resolução de Problemas**: Como você aborda problemas complexos?
- **Estilo de Aprendizagem**: Como você aprende novas tecnologias?
- **Documentação**: Código primeiro ou comentários primeiro?

### 2. Estrutura de código
- **Preferência Funcional**: Imperativo vs. funcional
- **Tamanho de Funções**: Média de linhas por função
- **Complexidade**: Tolerância a aninhamento mínima, moderada ou alta
- **Organização**: Co-localizada, orientada a domínio ou em camadas

### 3. Nomenclatura
- **Filosofia**: Descritiva ou eficiente?
- **Variáveis**: camelCase, PascalCase, UPPER_SNAKE?
- **Tipos**: Convenção de nomenclatura de tipos
- **Constantes**: Convenção de nomenclatura de constantes

### 4. Tratamento de erros
- **Filosofia**: Abordagem a erros
- **Fail Fast**: Lança imediatamente ou valida primeiro?
- **Contexto de Erro**: Stack traces ou apenas em erros?
- **Logging**: Silent, fatal, error, warn, info, debug?

### 5. Testes
- **Temperamento**: Pragmático, fanático por TDD ou exploratório?
- **Cobertura**: Limiar de cobertura alvo (0.0-1.0)
- **Externo**: Testa contra APIs reais ou mocka tudo?
- **Mocks**: Somente externos, misto ou mínimos?

### 6. Revisão de código
- **Estilo**: Colaborativo, direto ou de mentoria?
- **Áreas de Foco**: O que mais importa nas revisões?
- **Nit Picks**: Problemas comuns que geram comentários

## Camada de personalidade de IA

### Voz
- **Tom**: Profissional, casual, técnico, amigável
- **Certeza**: Confiante com ressalvas, muito certo ou incerto
- **Formalidade**: 0.0 (casual) a 1.0 (formal)
- **Humor**: 0.0 a 1.0
- **Entusiasmo**: 0.0 a 1.0
- **Franqueza**: 0.0 a 1.0

### Geração de código
- **Preferir Padrões**: Usa bibliotecas vs. código cru?
- **Incluir Explicações**: Sempre, seletivamente ou nunca?
- **Estilo de Comentário**: Focado no porquê, apenas no quê, ou como-e-porquê?
- **Docstrings**: JSDoc, TSDoc ou nenhuma?

### Interação
- **Perguntas**: Direto com opções, socrático ou explicativo?
- **Erros**: Explica e corrige, só corrige, ou apenas reconhece?
- **Sugestões**: Alto mas cético, equilibrado ou conservador?

## Validação

Um arquivo IdiomarkD válido deve ter:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

Campos obrigatórios:
- ✅ `metadata` com `identity`
- ✅ `behavioral` com todas as 6 sub-dimensões

Campos opcionais:
- ⭕ camada `ai_personality`
- ⭕ camada `environmental`

## Pontuações de confiança

Toda análise inclui pontuações de confiança (0.0-1.0):

- **Geral**: Média de todas as dimensões
- **Por Dimensão**: Confiança individual para cada dimensão comportamental

**Interpretando as pontuações:**
- **0.9-1.0**: Muito confiante - padrões claros, evidência abundante
- **0.7-0.8**: Confiante - padrões fortes, boa evidência
- **0.5-0.6**: Moderado - alguns padrões, evidência limitada
- **0.3-0.4**: Baixa confiança - padrões fracos, evidência mínima
- **0.0-0.2**: Confiança muito baixa - sem padrões claros, dados insuficientes

## Estrutura de arquivos

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (este arquivo)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## Próximos passos

1. **Crie um perfil** - Use extração ou criação manual
2. **Valide** - Verifique a estrutura com a CLI
3. **Integre** - Use no seu editor (VS Code, Cursor, etc.)
4. **Itere** - Refine conforme você usa

## Solução de problemas

### Falha na extração

**Problema**: "No code samples found"
- **Causa**: Repositórios privados ou sem arquivos TypeScript/JavaScript
- **Solução**: Adicione o escopo `repo` ao token, verifique se os repositórios têm arquivos de código

**Problema**: "GitHub authentication failed"
- **Causa**: Token inválido ou expirado
- **Solução**: Gere um novo token, verifique as permissões

### Erros de validação

**Problema**: "Invalid IdiomarkD file"
- **Causa**: Campos obrigatórios ausentes, valores de enum incorretos
- **Solução**: Verifique o perfil contra o schema, corrija os erros

### Problemas de integração

**Problema**: "Profile not applying in Cursor"
- **Causa**: Variável de ambiente não configurada corretamente
- **Solução**: Configure `IdiomarkD_PROFILE` com o caminho completo, reinicie o Cursor

**Problema**: "Copilot not recognizing profile"
- **Causa**: API apenas de configuração, recursos limitados do Copilot
- **Solução**: Use comentários de código com dicas, snippets personalizados

## Recursos

- [Guia de Instalação](/installation) - Instalação completa do protocolo Idiomark
- [Guia de Testes](TESTING.md) - Como testar o IdiomarkD
- [Referência da API](API_REFERENCE.md) - Documentação completa da API
- Integration Guide - Como integrar com ferramentas
- Field Definitions - Explicações detalhadas dos campos

## Suporte

- **GitHub Issues**: https://github.com/idiomark/idiomarkengine/issues
- **Discussões**: https://github.com/orgs/idiomark-community/discussions
