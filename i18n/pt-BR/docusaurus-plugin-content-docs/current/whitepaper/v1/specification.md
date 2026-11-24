# Especificação Técnica do Idiomark v1.0

**Atual**: Produção | **Versão**: 1.0.0 | **Status**: Stable

---

## Formato de Arquivo

Um arquivo `.idiomark` segue esta estrutura:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## Dimensões de Personalidade

### Voice

Define como uma entidade se comunica:

| Campo | Tipo | Faixa | Descrição |
|-------|------|-------|-------------|
| tone.primary | string | - | Descritor do tom primário |
| tone.secondary | string | - | Descritor do tom secundário |
| tone.confidence | number | 0.0-1.0 | Confiança na classificação do tom |
| formality | number | 0.0-1.0 | 0.0=casual, 1.0=formal |
| humor | number | 0.0-1.0 | 0.0=sério, 1.0=muito bem-humorado |
| sarcasm | number | 0.0-1.0 | 0.0=sincero, 1.0=fortemente sarcástico |
| enthusiasm | number | 0.0-1.0 | 0.0=plano, 1.0=energia alta |
| directness | number | 0.0-1.0 | 0.0=eufemístico, 1.0=direto ao ponto |

### Patterns

Padrões estatísticos de comunicação:

| Campo | Tipo | Descrição |
|-------|------|-------------|
| sentence_length.mean | number | Comprimento médio das frases em palavras |
| sentence_length.stddev | number | Desvio padrão em relação à média |
| emoji_usage.frequency | string | "low", "medium", "high" |
| emoji_usage.top_emojis | array[] | Emojis mais usados |
| emoji_usage.position | string | "start", "end", "mixed" |
| punctuation.exclamation_frequency | number | Razão de exclamações por frase |
| punctuation.question_frequency | number | Razão de perguntas por frase |
| punctuation.ellipsis_usage | string | "low", "medium", "high" |

### Domains

Áreas de especialização:

| Campo | Tipo | Descrição |
|-------|------|-------------|
| name | string | Nome do domínio (por exemplo, "javascript") |
| confidence | number | Pontuação de confiança de 0.0-1.0 |
| evidence | array[] | Tipos de evidência de suporte |

### Values

Crenças e posições inferidas:

| Campo | Tipo | Descrição |
|-------|------|-------------|
| name | string | Nome do valor (por exemplo, "open_source") |
| sentiment | string | "positive", "negative", "neutral" |
| confidence | number | Pontuação de confiança de 0.0-1.0 |

### Knowledge

Entidades e conceitos específicos:

| Campo | Tipo | Descrição |
|-------|------|-------------|
| frequent_terms | array[] | Termos técnicos mais comuns |
| mentions.people | array[] | Pessoas frequentemente mencionadas |
| mentions.projects | array[] | Projetos frequentemente mencionados |
| mentions.organizations | array[] | Organizações frequentemente mencionadas |
| topics.primary | array[] | Tópicos de discussão primários |
| topics.secondary | array[] | Tópicos de discussão secundários |

---

## Regras de Validação

### Campos Obrigatórios

Todos os arquivos Idiomark DEVEM conter:
- String de versão `idiomark`
- Identificador único `id`
- Timestamp ISO 8601 em `created`
- Objeto `personality.voice` com pelo menos `tone.primary`

### Validação de Schema

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### Limiar Mínimo de Confiança

Dimensões de personalidade com confiança &lt; 0.5 devem ser excluídas ou marcadas como experimentais:

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## Compatibilidade de Versões

| Versão | Mudanças |
|---------|---------|
| 1.0.0 | Lançamento estável inicial |
| 1.1.0 | Adicionado o array `metadata.entity.sources` |
| 1.2.0 | Adicionado `personality.knowledge.mentions.organizations` |

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
