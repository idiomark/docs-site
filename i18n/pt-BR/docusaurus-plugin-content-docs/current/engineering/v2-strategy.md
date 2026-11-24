# Estratégia V2 da Idiomark: Desenvolvimento paralelo estilo Meta

## Filosofia

Em vez de "breaking changes" ou turbulência de versões major, adotamos uma **abordagem estilo Meta/Facebook**:

- **Core V1 (estável)** - testado em batalha, compatível com versões anteriores, sem graça, mas confiável
- **V2 Beta (experimental)** - dimensões com base em pesquisa rodando em paralelo
- **Graduação orientada por dados** - uso/feedback determina o que migra de V2 → V1

É assim que se entrega: **produto estável + experimentos beta simultaneamente**.

---

## Arquitetura

### Estrutura do arquivo Idiomark

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### Versões de personalidade

| Versão | Status | Campos | Quando usar |
|----------|----------|---------|-------------|
| **V1** | Estável | `voice`, `patterns`, `domains`, `values`, `knowledge` | Produção, compatibilidade garantida |
| **V2** | Beta | `big_five`, `linguistic_markers`, `communication_style`, `cognitive_patterns`, `emotional_patterns`, `social_dynamics` | Experimentos, validação de pesquisa |

### Comportamento de fallback

```typescript
// Readers/generators automatically use V2 if available, fall back to V1
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## Dimensões experimentais do V2

### 1. Modelo Big Five (OCEAN)

Padrão de psicologia de personalidade com base em pesquisa:

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**Por quê**: o modelo de personalidade mais estudado da psicologia. Melhor que atributos de tom customizados.

**Métrica de sucesso**: saídas de LLM que parecem mais "coerentes" na personalidade

---

### 2. Marcadores linguísticos

Padrões sutis de linguagem da pesquisa em psicolinguística:

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**Por quê**: a pesquisa mostra que padrões de pronomes/hedging predizem fortemente a personalidade.

**Métrica de sucesso**: as respostas geradas correspondem aos padrões de hedging/absolutismo

---

### 3. Estilo de comunicação

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**Por quê**: captura o estilo de interação que um simples "tom" perde.

**Métrica de sucesso**: o chat parece mais natural/consistente

---

### 4. Padrões cognitivos

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**Por quê**: COMO alguém pensa importa tanto quanto O QUE pensa.

**Métrica de sucesso**: as respostas mostram padrões de raciocínio consistentes

---

### 5. Padrões emocionais

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**Por quê**: "entusiasmo" sozinho é grosseiro demais.

**Métrica de sucesso**: a gama emocional parece mais humana

---

### 6. Dinâmicas sociais

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**Por quê**: como as pessoas navegam hierarquias/grupos.

**Métrica de sucesso**: as interações sociais parecem autênticas

---

## Critérios de graduação

Cada dimensão do V2 tem **métricas de sucesso** claras. Quando os dados mostrarem:

| Limiar de métrica | Ação |
|-----------------|--------|
| Mais de 80% de feedback positivo | Considerar graduar para o core V1 |
| Mais de 10k de uso com menos de 10% de fallback | Tornar padrão no V1 |
| Correlação clara com satisfação do usuário | Incorporar na próxima versão minor |

É assim que se **itera sem quebrar**.

---

## Uso

### Para usuários

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Load a Idiomark file - automatically uses V2 if available
const reader = await loadReader('./my-personality.idiomark.json')

// Check if V2 data is present
const summary = reader.getPersonalitySummary()
// summary will include V2 fields if personality_v2 exists

// Generate response - automatically uses best available personality data
const response = await reader.respond("What's your opinion?")
```

### Para desenvolvedores

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// Automatically uses V2 or falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// Send to LLM...
```

---

## Estratégia de versionamento

### Strings de versão da Idiomark

- `1.0.0` - apenas core V1 (estável)
- `1.1.0` - core V1 + algumas funcionalidades V2 graduadas
- `2.0.0-beta` - V2 experimental ativo
- `2.0.0` - V2 se torna estável (futuro)

### Caminho de migração

1. **Fase 1** (agora): dados do V2 opcionais, extração em paralelo
2. **Fase 2**: acompanhar métricas das dimensões do V2
3. **Fase 3**: graduar funcionalidades V2 bem-sucedidas para o V1
4. **Fase 4**: V1.1.0 com funcionalidades V2 comprovadas como core

---

## Fontes de pesquisa

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Modelo de personalidade Big Five](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Pesquisa sobre marcadores psicolinguísticos](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - Seleção de características para identificação de personalidade

---

## Resumo

- ✅ O V1 permanece estável, nunca quebra
- ✅ Experimentos do V2 rodam em paralelo
- ✅ Compatível com versões anteriores - arquivos antigos continuam funcionando
- ✅ Compatível com versões futuras - código novo detecta e usa o V2
- ✅ Orientado por dados - métricas guiam o que se gradua
- ✅ Com base em pesquisa - dimensões da psicolinguística real

**É assim que se entrega personalidade.**
