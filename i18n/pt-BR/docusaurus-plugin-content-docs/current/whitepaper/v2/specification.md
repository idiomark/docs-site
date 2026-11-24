# Especificação Técnica do Idiomark v2.0

**Status**: Vision | **Versão**: 2.0.0 | **Data**: Fevereiro de 2026

---

## Formato de Arquivo Estendido

Um arquivo `.idiomark` v2.0 estende a v1.0 com dimensões v2 opcionais:

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## Dimensões de Personalidade v2

### Big Five (OCEAN)

Framework psicológico padrão:

| Campo | Tipo | Faixa | Descrição |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | Abertura à experiência |
| conscientiousness | number | 0.0-1.0 | Organização, confiabilidade |
| extraversion | number | 0.0-1.0 | Sociabilidade, assertividade |
| agreeableness | number | 0.0-1.0 | Cooperação, compaixão |
| neuroticism | number | 0.0-1.0 | Estabilidade emocional |

### Marcadores Linguísticos

Padrões estatísticos de linguagem:

| Campo | Tipo | Faixa | Descrição |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | Frequência de "eu", "mim", "meu" |
| first_person_plural | number | 0.0-1.0 | Frequência de "nós", "nosso" |
| second_person | number | 0.0-1.0 | Frequência de "você", "seu" |
| third_person | number | 0.0-1.0 | Frequência de "ele", "ela", "eles" |
| impersonal_pronouns | number | 0.0-1.0 | Frequência de "um", "as pessoas", "isso" |
| articles | number | 0.0-1.0 | Frequência de artigos |
| prepositions | number | 0.0-1.0 | Frequência de preposições |
| conjunctions | number | 0.0-1.0 | Frequência de "e", "mas", "ou" |

### Padrões Cognitivos

Padrões de pensamento e raciocínio:

| Campo | Tipo | Valores | Descrição |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | Raciocínio lógico e sistemático |
| concrete_thinking | number | 0.0-1.0 | Foco prático e específico |
| abstract_thinking | number | 0.0-1.0 | Foco conceitual e teórico |
| narrative_structure | string | linear, circular, examples | Estilo de storytelling |
| reasoning_style | string | evidence_based, intuitive, emotional | Base das decisões |

### Dimensões Culturais

Comunicação específica por cultura:

| Campo | Tipo | Valores | Descrição |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, etc. | Código da cultura primária |
| formality_level | string | casual, neutral, formal, high | Registro de formalidade |
| context_style | string | low, high | Direto vs indireto |
| individualism | number | 0.0-1.0 | Foco individual vs coletivo |

### Evolução Temporal

Personalidade ao longo do tempo:

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## Especificação de Adaptadores Universais

### Interface de Adaptador

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### Formato Intermediário

Todos os adaptadores produzem o formato intermediário do Idiomark:

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### Métricas de Qualidade

| Métrica | Limiar | Descrição |
|--------|-----------|-------------|
| extraction_rate | > 90% | Conteúdo buscado com sucesso |
| parsing_accuracy | > 95% | Parseado corretamente |
| privacy_compliance | 100% | Apenas dados públicos |

---

## Compatibilidade com Versões Anteriores

Arquivos v2.0 DEVEM ser compatíveis com a v1.0:

| Requisito | Especificação |
|------------|---------------|
| Campos v1 | Todos os campos da v1.0 obrigatórios |
| Campos v2 | Opcionais, apenas extensões |
| validation | Deve passar na validação do schema v1.0 |
| migration | Readers v1.0 ignoram campos v2.0 |

---

## Migração de Versões

### Script de Migração v1.0 → v2.0

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## Regras de Validação

### Campos v1 Obrigatórios

Todos os arquivos v2.0 DEVEM conter campos v1.0 válidos:
- String de versão `idiomark`
- Identificador único `id`
- Timestamp ISO 8601 em `created`
- Objeto `personality.voice` com pelo menos `tone.primary`

### Campos v2 Opcionais

As dimensões v2.0 são OPCIONAIS:
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### Marcação de Campos Experimentais

Dimensões v2.0 sem confiança suficiente devem ser marcadas:

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
