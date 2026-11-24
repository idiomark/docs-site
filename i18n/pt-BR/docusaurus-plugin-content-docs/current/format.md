# Formato de Arquivo Idiomark

Guia completo da estrutura do arquivo .idiomark.

## Visão geral

Um arquivo `.idiomark` é um documento JSON que representa um blueprint de personalidade. Ele segue a [Especificação do Idiomark](spec.md).

## Estrutura do arquivo

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## Campos de nível superior

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|----------|-------------|
| `idiomark` | `string` | Sim | Versão do protocolo (semver) |
| `id` | `string` | Sim | Identificador único (deve começar com `idiomark_`) |
| `created` | `string` | Sim | Timestamp de criação em ISO 8601 |
| `updated` | `string` | Sim | Timestamp da última atualização em ISO 8601 |
| `metadata` | `object` | Sim | Metadados sobre a entidade e a extração |
| `personality` | `object` | Sim | Dados de personalidade |
| `signature` | `string` | Não | Assinatura criptográfica para verificação |

## Objeto metadata

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### Metadados da entidade

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|----------|-------------|
| `name` | `string` | Não | Nome legível por humanos |
| `type` | `string` | Sim | Tipo da entidade |
| `sources` | `array` | Sim | Plataformas das quais os dados foram extraídos |

**Tipos de entidade:**
- `human` - Pessoa real
- `brand` - Empresa/organização
- `bot` - Conta automatizada
- `fictional` - Personagem fictício

### Metadados de extração

| Campo | Tipo | Obrigatório | Descrição |
|-------|------|----------|-------------|
| `date` | `string` | Sim | Quando a extração ocorreu |
| `sample_size` | `number` | Sim | Número de posts analisados |
| `timeframe.from` | `string` | Sim | Início do intervalo de dados |
| `timeframe.to` | `string` | Sim | Fim do intervalo de dados |

## Objeto personality

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### Voice

Define como a entidade se comunica.

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,
    "humor": 0.8,
    "sarcasm": 0.6,
    "enthusiasm": 0.7,
    "directness": 0.5
  }
}
```

| Campo | Tipo | Faixa | Descrição |
|-------|------|-------|-------------|
| `tone.primary` | `string` | - | Tom principal de comunicação |
| `tone.secondary` | `string` | - | Tom secundário (opcional) |
| `tone.confidence` | `number` | 0-1 | Confiança na classificação do tom |
| `formality` | `number` | 0-1 | 0=informal, 1=formal |
| `humor` | `number` | 0-1 | 0=sério, 1=muito humorístico |
| `sarcasm` | `number` | 0-1 | 0=sincero, 1=fortemente sarcástico |
| `enthusiasm` | `number` | 0-1 | 0=plano, 1=alta energia |
| `directness` | `number` | 0-1 | 0=eufemístico, 1=direto ao ponto |

**Opções de tom:**
- `casual` - Informal, relaxado
- `formal` - Profissional, adequado
- `professional` - Apropriado para o trabalho
- `friendly` - Caloroso, acessível
- `sarcastic` - Irônico, debochado
- `dry` - Deadpan, literal
- `enthusiastic` - Empolgado, energético
- `technical` - Preciso, detalhado
- `poetic` - Artístico, expressivo
- `abrupt` - Breve, direto ao ponto

### Patterns

Padrões estatísticos na comunicação.

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    },
    "capitalization": {
      "all_caps_frequency": 0.02,
      "random_caps": false
    }
  }
}
```

| Campo | Tipo | Valores | Descrição |
|-------|------|--------|-------------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | Com que frequência emojis são usados |
| `emoji_usage.position` | `string` | `start|end|mixed` | Onde os emojis aparecem |
| `ellipsis_usage` | `string` | `none|low|medium|high` | Uso de "..." |

### Domains

Áreas de conhecimento e especialidade.

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| Campo | Tipo | Descrição |
|-------|------|-------------|
| `name` | `string` | Nome do domínio/tópico |
| `confidence` | `number` | Score de confiança de 0 a 1 |
| `evidence` | `array` | Por que este domínio foi detectado (opcional) |

### Values

Crenças e posições inferidas.

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

| Campo | Tipo | Valores | Descrição |
|-------|------|--------|-------------|
| `name` | `string` | - | Nome do valor/crença |
| `sentiment` | `string` | `positive|negative|neutral` | Posição em relação ao valor |
| `confidence` | `number` | 0-1 | Confiança na classificação |

### Knowledge

Entidades e conceitos específicos referenciados.

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs", "tailwindcss"],
      "organizations": ["vercel", "facebook", "openai"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto", "gaming"]
    }
  }
}
```

## Signature (opcional)

Para verificação de integridade do arquivo.

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## Exemplo de arquivo completo

Veja [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark) para um exemplo completo.

## Validação

Use o CLI para validar arquivos:

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

Ou programaticamente:

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## Boas práticas

1. **Apenas campos obrigatórios** - Não adicione campos customizados sem atualização do schema
2. **Validação de faixa** - Todos os scores 0-1 devem estar dentro da faixa
3. **Formato de timestamp** - Sempre use ISO 8601
4. **Formato do ID** - Deve começar com `idiomark_`
5. **Versionamento** - O campo `idiomark` deve corresponder à versão da spec

## Pontos de extensão

Versões futuras podem adicionar:

- Dimensões de personalidade customizadas
- Metadados específicos por plataforma
- Suporte multilíngue
- Evolução temporal da personalidade

Veja [spec.md](spec.md) para a política de versionamento.
