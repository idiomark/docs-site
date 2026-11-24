# Cronograma de critérios de graduação do V2 da Idiomark

**Versão**: 1.0.0 | **Última atualização**: 2026-02-11 | **Status**: Ativo

---

## Resumo executivo

Este documento define os critérios, o cronograma e o processo para graduar funcionalidades experimentais do V2 para o core estável do V1. As dimensões do V2 precisam provar seu valor por meio de dados antes de se tornarem parte do protocolo estável.

**Princípio-chave**: a graduação é orientada por dados, não por opinião. Funcionalidades se graduam quando as métricas mostram valor claro.

---

## Framework de graduação

### O pipeline de graduação

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    V2 TO V1 GRADUATION PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐          │
│  │ V2      │───▶│ COLLECT │───▶│ ANALYZE │───▶│ DECIDE  │          │
│  │ RELEASE │    │ DATA    │    │ METRICS│    │         │          │
│  └─────────┘    └────┬────┘    └────┬────┘    └────┬────┘          │
│                      │              │              │                      │
│                      ▼              ▼              ▼                      │
│                 ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│                 │  1000+  │   │Stat Sig │   │GRADUATE│             │
│                 │extractions│   │p < 0.05│   │OR ITER │             │
│                 └─────────┘   └─────────┘   └─────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Fluxo de decisão de graduação

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  START: V2 dimension released in beta                                    │
│         │                                                               │
│         ▼                                                               │
│    ┌─────────────┐                                                       │
│    │ Collect for  │                                                       │
│    │ 30 days min │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐     NO      ┌─────────────┐                           │
│    │ Minimum     │────────────▶│ Continue    │                           │
│    │ 1000        │             | collecting  │                           │
│    │ extractions?│             | for 30 more │                           │
│    └──────┬──────┘             | days       │                           │
│           │ YES                └─────────────┘                           │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ Calculate   │                                                       │
│    │ metrics     │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ All criteria │                                                       │
│    │ met?        │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│     ┌─────┴─────┐                                                        │
│     │ YES       │ NO                                                       │
│     ▼          ▼                                                          │
│ ┌────────┐ ┌────────┐                                                      │
│ │GRADUATE││ ITERATE│                                                      │
│ │ TO V1  ││ PROMPT │                                                      │
│ └────────┘ └────────┘                                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Critérios de graduação por dimensão

### Dimensão 1: Big Five (OCEAN)

**Probabilidade de graduação**: ALTA | **Cronograma esperado**: mês 3-4

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Taxa de sucesso de extração** | > 98% | 10% | ⬜ |
| **Validação de pesquisa** | Correlação r > 0,7 | 25% | ⬜ |
| **Preferência do usuário** | > 60% preferem a saída do V2 | 20% | ⬜ |
| **Uso** | > 1.000 extrações | 15% | ⬜ |
| **Desempenho** | overhead < 500ms | 10% | ⬜ |
| **Avaliação de autenticidade** | > 4,0/5,0 | 20% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Por que alta probabilidade**:
- Fundamentação científica forte (Big Five é o padrão-ouro)
- Caminho de validação claro (correlação com IPIP-NEO)
- Alta demanda dos usuários por profundidade de personalidade

**Checklist de graduação**:
- [ ] Extraído de 1.000+ perfis
- [ ] Validado contra o inventário IPIP-NEO (n > 50)
- [ ] Correlação r > 0,7 para todos os 5 traços
- [ ] Preferência do usuário > 60% em testes A/B
- [ ] Overhead de desempenho < 500ms
- [ ] Documentação completa
- [ ] Caminho de migração testado

**Data-alvo de graduação**: 2026-05

---

### Dimensão 2: Marcadores linguísticos

**Probabilidade de graduação**: ALTA | **Cronograma esperado**: mês 4-5

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Precisão vs LIWC** | > 95% de precisão | 30% | ⬜ |
| **Taxa de sucesso de extração** | > 99% (baseado em regras) | 15% | ⬜ |
| **Desempenho** | < 50ms para 10k palavras | 20% | ⬜ |
| **Feedback dos usuários** | Feedback positivo > 70% | 15% | ⬜ |
| **Uso** | > 500 extrações | 10% | ⬜ |
| **Documentação** | Exemplos completos | 10% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Por que alta probabilidade**:
- Baseado em regras (sem dependência de LLM)
- Desempenho rápido
- Validado contra a pesquisa LIWC

**Checklist de graduação**:
- [ ] Testado contra o LIWC2015 em 100+ textos
- [ ] Precisão > 95% para detecção de pronomes
- [ ] Precisão > 90% para detecção de hedge/absolutismo
- [ ] Desempenho < 50ms para 10.000 palavras
- [ ] Feedback positivo dos usuários > 70%

**Data-alvo de graduação**: 2026-06

---

### Dimensão 3: Estilo de comunicação

**Probabilidade de graduação**: MÉDIA | **Cronograma esperado**: mês 5-6

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Taxa de sucesso de extração** | > 95% | 15% | ⬜ |
| **Preferência do usuário** | > 55% preferem o V2 | 25% | ⬜ |
| **Uso** | > 1.000 extrações | 15% | ⬜ |
| **Significância no teste A/B** | p < 0,05 | 20% | ⬜ |
| **Qualidade das respostas** | > 4,0/5,0 | 15% | ⬜ |
| **Documentação** | Exemplos completos | 10% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Por que média probabilidade**:
- Menos fundamentação de pesquisa que o Big Five
- Mais subjetivo de extrair
- A preferência do usuário pode variar por caso de uso

**Data-alvo de graduação**: 2026-07

---

### Dimensão 4: Padrões cognitivos

**Probabilidade de graduação**: MÉDIA | **Cronograma esperado**: mês 6-8

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Taxa de sucesso de extração** | > 90% | 15% | ⬜ |
| **Validação por especialistas** | > 70% de concordância | 30% | ⬜ |
| **Preferência do usuário** | > 55% preferem o V2 | 25% | ⬜ |
| **Uso** | > 500 extrações | 10% | ⬜ |
| **Documentação** | Exemplos completos | 10% | ⬜ |
| **Estudos de caso** | 3+ exemplos documentados | 10% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Por que probabilidade média/menor**:
- Difícil de validar objetivamente
- Mais abstrata que as outras dimensões
- Pode não generalizar entre casos de uso

**Data-alvo de graduação**: 2026-08

---

### Dimensão 5: Padrões emocionais

**Probabilidade de graduação**: MÉDIA | **Cronograma esperado**: mês 7-9

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Taxa de sucesso de extração** | > 90% | 15% | ⬜ |
| **Preferência do usuário** | > 55% preferem o V2 | 30% | ⬜ |
| **Uso** | > 500 extrações | 15% | ⬜ |
| **Qualidade das respostas** | > 3,8/5,0 | 20% | ⬜ |
| **Clareza de caso de uso** | Aplicações claras | 10% | ⬜ |
| **Documentação** | Exemplos completos | 10% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Data-alvo de graduação**: 2026-09

---

### Dimensão 6: Dinâmicas sociais

**Probabilidade de graduação**: BAIXA/MÉDIA | **Cronograma esperado**: mês 8-10

| Critério | Limiar | Peso | Status |
|-----------|-----------|---------|--------|
| **Taxa de sucesso de extração** | > 85% | 15% | ⬜ |
| **Preferência do usuário** | > 50% preferem o V2 | 25% | ⬜ |
| **Uso** | > 300 extrações | 15% | ⬜ |
| **Validação por especialistas** | > 60% de concordância | 25% | ⬜ |
| **Clareza de caso de uso** | Aplicações claras | 10% | ⬜ |
| **Documentação** | Exemplos completos | 10% | ⬜ |
| **TOTAL** | Pontuação ponderada > 70% | 100% | ⬜ |

**Por que menor probabilidade**:
- Dimensão mais abstrata
- Difícil de validar
- Pode não se aplicar a todos os casos de uso

**Data-alvo de graduação**: 2026-10

---

## Resumo do cronograma

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      GRADUATION TIMELINE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  2026-05           2026-06           2026-07           2026-08       │
│  │                  │                  │                  │               │
│  ▼                  ▼                  ▼                  ▼               │
│  ┌────────┐        ┌────────┐        ┌────────┐        ┌────────┐      │
│  │BIG FIVE│────────▶│LINGUISTIC│────────▶│COMM     │────────▶│COGNITIVE│      │
│  │V1.1    │        │MARKERS  │        │STYLE    │        │PATTERNS │      │
│  │         │        │V1.1      │        │V1.1     │        │V1.1     │      │
│  └────────┘        └────────┘        └────────┘        └────────┘      │
│                                                                         │
│  2026-09           2026-10                                            │
│  │                  │                                                  │
│  ▼                  ▼                                                  │
│  ┌────────┐        ┌────────┐                                            │
│  │EMOTIONAL│────────▶│SOCIAL   │                                            │
│  │PATTERNS │        │DYNAMICS │                                            │
│  │V1.1?    │        │V1.1?    │                                            │
│  └────────┘        └────────┘                                            │
│                                                                         │
│  Legend:                                                                  │
│    ───────  Expected graduation                                           │
│    ─ ─ ─ ─  Possible graduation (data dependent)                            │
│    ?        Uncertain (may not graduate)                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Processo de graduação

### Passo 1: coleta de dados (mínimo de 30 dias)

- Acompanhar a taxa de sucesso de extração
- Monitorar estatísticas de uso
- Coletar feedback dos usuários
- Executar testes A/B

### Passo 2: cálculo de métricas (semana 1 após a coleta)

```typescript
interface GraduationMetrics {
  dimension: string
  collectionPeriod: {
    start: Date
    end: Date
    extractions: number
  }

  performance: {
    successRate: number
    avgDuration: number
    overheadMs: number
  }

  quality: {
    userPreference: number  // % prefer V2
    avgRating: number
    statisticallySignificant: boolean
  }

  validation: {
    researchCorrelation?: number  // For Big Five
    liwcAccuracy?: number        // For Linguistic Markers
    expertAgreement?: number     // For subjective dimensions
  }

  summary: {
    weightedScore: number
    passesThreshold: boolean
    recommendation: 'GRADUATE' | 'ITERATE' | 'EXTEND' | 'DEPRECATE'
  }
}
```

### Passo 3: revisão de graduação (reunião quinzenal)

**Participantes**:
- Líder da equipe central
- Analista de dados
- Garantia de qualidade
- Documentação (se houver graduação)

**Pauta**:
1. Revisar as métricas de cada dimensão
2. Discutir o feedback dos usuários
3. Avaliar a validação de pesquisa
4. Tomar a decisão de graduação
5. Planejar os próximos passos

### Passo 4: execução da graduação (se aprovada)

#### 4.1 Atualizar tipos

```typescript
// packages/core/src/types-v1.1.ts
export interface PersonalityV1_1 extends Personality {
  // V1 core (unchanged)
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge

  // Graduated V2 features
  big_five?: BigFivePersonality  // Graduated from V2
  linguistic_markers?: LinguisticMarkers  // Graduated from V2
}
```

#### 4.2 Atualizar prompts

```typescript
// V1.1 prompt now includes graduated dimensions
export function buildResponsePromptV1_1(
  personality: PersonalityV1_1,
  message: string,
  options: PromptOptions
): string {
  let prompt = buildV1Core(personality, message, options)

  // Add graduated dimensions if present
  if (personality.big_five) {
    prompt += buildBigFivePrompt(personality.big_five)
  }

  if (personality.linguistic_markers) {
    prompt += buildLinguisticMarkersPrompt(personality.linguistic_markers)
  }

  return prompt
}
```

#### 4.3 Guia de migração

```typescript
// packages/core/src/migration/v1-to-v1.1.ts
export function migrateV1ToV1_1(idiomarkV1: IdiomarkFile): IdiomarkFileV1_1 {
  // If file already has personality_v2, copy graduated fields
  if ('personality_v2' in idiomarkV1 && idiomarkV1.personality_v2) {
    return {
      ...idiomarkV1,
      idiomark: '1.1.0',
      personality: {
        ...idiomarkV1.personality,
        big_five: idiomarkV1.personality_v2.big_five,
        linguistic_markers: idiomarkV1.personality_v2.linguistic_markers
      },
      personality_v2: undefined  // Clean up
    }
  }

  // Otherwise, just update version
  return {
    ...idiomarkV1,
    idiomark: '1.1.0'
  }
}
```

#### 4.4 Notas de release

```markdown
# Idiomark 1.1.0 Release Notes

## Graduated Features

### Big Five (OCEAN) Personality
- Graduated from experimental V2 to stable V1
- Based on Costa & McCrae Five Factor Model
- Validated against IPIP-NEO inventory (r > 0.7)

### Linguistic Markers
- Graduated from experimental V2 to stable V1
- Based on LIWC2015 research
- Pronoun usage, hedging, absolutist language detection

## Migration

Existing Idiomark files work unchanged. To use new features:
- Re-extract with `--include-v1.1` flag
- Or run migration tool on existing V2 files

## API Changes

```typescript
// New V1.1 personality interface
import type { PersonalityV1_1 } from '@idiomark/core'

const personality: PersonalityV1_1 = {
  // V1 fields
  voice: { ... },
  // NEW: Graduated V2 fields
  big_five: { ... },
  linguistic_markers: { ... }
}
```
```

---

## Desfechos sem graduação

### ITERATE: melhorar e retestar

**Quando**:
- As métricas estão próximas, mas não chegaram lá
- Caminho claro de melhoria identificado

**Ação**:
- Refinar os prompts de extração
- Ajustar os algoritmos
- Estender o período de coleta por 30 dias
- Reavaliar

### EXTEND: estender o período de coleta

**Quando**:
- Dados insuficientes coletados
- O uso está crescendo, mas não atingiu o limiar

**Ação**:
- Continuar coletando por mais 30 dias
- Monitorar as métricas semanalmente
- Reavaliar ao fim da extensão

### DEPRECATE: remover do V2

**Quando**:
- Métricas consistentemente ruins
- Baixo interesse dos usuários
- Alternativas melhores existem

**Ação**:
- Marcar como descontinuada no V2
- Remover da documentação
- Remover da próxima versão do V2

---

## Governança

### Comitê de graduação

**Membros**:
- Líder técnico (presidente)
- Analista de dados
- Garantia de qualidade
- Defensor dos usuários (opcional)

**Autoridade**:
- Pode aprovar a graduação com voto de pelo menos 3/4
- Pode exigir dados adicionais por unanimidade
- O líder técnico tem poder de veto

### Processo de apelação

Se uma dimensão não for graduada:
1. O comitê fornece a justificativa por escrito
2. A comunidade pode submeter uma apelação com dados
3. O comitê reavalia em até 2 semanas

---

## Dashboard de acompanhamento

```typescript
// Public dashboard at https://idiomark.org/v2/progress
interface GraduationDashboard {
  dimensions: Array<{
    name: string
    status: 'BETA' | 'IN_REVIEW' | 'GRADUATED' | 'DEPRECATED'
    metrics: GraduationMetrics
    targetDate: Date
    progress: number  // % to graduation threshold
  }>

  summary: {
    totalGraduated: number
    inBeta: number
    underReview: number
    deprecated: number
  }
}
```

---

## Resumo

| Dimensão | Mês-alvo | Probabilidade | Status |
|-----------|--------------|-------------|--------|
| Big Five | 2026-05 | Alta | Beta |
| Linguistic Markers | 2026-06 | Alta | Beta |
| Communication Style | 2026-07 | Média | Beta |
| Cognitive Patterns | 2026-08 | Média | Beta |
| Emotional Patterns | 2026-09 | Média | Beta |
| Social Dynamics | 2026-10 | Baixa/Média | Beta |

**Próximo marco**: primeira revisão de graduação de dimensão em 2026-05

---

**Responsável pelo documento**: Comitê de Graduação da Idiomark
**Cadência de revisão**: Quinzenal
**Última atualização**: 2026-02-11
**Próxima revisão**: 2026-03-01
