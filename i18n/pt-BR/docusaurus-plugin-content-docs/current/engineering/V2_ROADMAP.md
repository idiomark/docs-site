# Roteiro de implementação do V2 da Idiomark

**Versão**: 1.0.0 | **Última atualização**: 2026-02-11 | **Status**: Planejamento ativo

---

## Resumo executivo

Este documento descreve o roteiro concreto de implementação das funcionalidades experimentais do V2 da Idiomark. Diferente do roteiro de produto de alto nível, este documento foca em **marcos técnicos**, **entrega de funcionalidades** e **coleta de dados** para validar as dimensões de personalidade do V2.

**Princípio-chave**: as funcionalidades do V2 rodam em paralelo com o V1 estável. O sucesso é medido por dados, não por entrega.

---

## Visão geral do cronograma

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Fase 1: fundamentos (semanas 1-4) | 2026-02

**Meta**: estabelecer a infraestrutura do V2 e habilitar a extração em paralelo

### 1.1 Sistema de tipos central (semana 1)

**Responsável**: Equipe Core | **Prioridade**: P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**Entregáveis**:
- [ ] `types-v2.ts` com todas as interfaces do V2
- [ ] Compatibilidade com o modo estrito do TypeScript
- [ ] Documentação JSDoc para todos os campos
- [ ] Testes unitários para validação de tipos

**Critérios de sucesso**:
- Definições de tipos compilam sem erros
- Todos os campos do V2 têm documentação adequada
- Compatibilidade com versões anteriores do IdiomarkFile V1

---

### 1.2 Pipeline de extração V2 (semanas 2-3)

**Responsável**: Equipe Core | **Prioridade**: P0

**Arquitetura**:

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘�             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**Entregáveis**:
- [ ] Classe de análise V2 com ativação opcional
- [ ] `analyzeText()` suporta a flag `enableV2: boolean`
- [ ] Construtor de prompts V2 (`buildResponsePromptV2`)
- [ ] Lógica de fallback automático (V2 → V1)
- [ ] Testes de integração para cenários de fallback

**Exemplo de código**:

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**Critérios de sucesso**:
- V1 e V2 podem rodar independentemente
- A análise V2 produz saída `PersonalityV2` válida
- O fallback para V1 funciona quando o V2 falha
- Overhead de desempenho < 200ms por análise

---

### 1.3 Suporte a V2 na CLI (semana 4)

**Responsável**: Equipe CLI | **Prioridade**: P1

**Entregáveis**:
- [ ] Flag `--experimental` para `idiomark extract`
- [ ] `idiomark info` mostra dados V2 quando presentes
- [ ] `idiomark chat` usa prompts V2 automaticamente
- [ ] `idiomark validate` verifica o esquema V2

**Exemplos de uso**:

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**Critérios de sucesso**:
- Todos os comandos da CLI lidam com dados V2 com elegância
- A flag `--experimental` está claramente documentada
- Mensagens de erro orientam os usuários quando a extração V2 falha

---

## Fase 2: coleta de dados e validação (semanas 5-12) | 2026-03 - 2026-04

**Meta**: coletar dados de uso e validar as dimensões do V2

### 2.1 Implementação do Big Five (semanas 5-6)

**Responsável**: Equipe Core | **Prioridade**: P0

**Base de pesquisa**: [Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**Implementação**:

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**Entregáveis**:
- [ ] Prompt de extração Big Five
- [ ] Integração com provedores de LLM
- [ ] Testes unitários com personalidades de amostra
- [ ] Validação contra personalidades conhecidas

**Critérios de sucesso**:
- A extração produz pontuações OCEAN válidas
- As pontuações de confiança correlacionam-se com a qualidade do texto
- Consegue distinguir entre tipos de personalidade conhecidos

---

### 2.2 Marcadores linguísticos (semanas 7-8)

**Responsável**: Equipe Core | **Prioridade**: P1

**Base de pesquisa**: [Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**Abordagem de implementação**:

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**Entregáveis**:
- [ ] Classe LinguisticMarkerAnalyzer
- [ ] Testes unitários para correspondência de padrões
- [ ] Validação contra a pesquisa LIWC
- [ ] Benchmarks de desempenho (alvo: < 50ms para 1000 palavras)

**Critérios de sucesso**:
- Contagem precisa de pronomes
- Detecção de hedge/absolutista com mais de 90% de precisão
- Meta de desempenho atingida
- Validado contra conjuntos de dados de pesquisa

---

### 2.3 Estilo de comunicação (semanas 9-10)

**Responsável**: Equipe Core | **Prioridade**: P1

**Implementação**:

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**Entregáveis**:
- [ ] Prompt de extração do estilo de comunicação
- [ ] Integração com LLM
- [ ] Lógica de classificação
- [ ] Casos de teste para estilos diferentes

---

### 2.4 Padrões cognitivos e emocionais (semanas 11-12)

**Responsável**: Equipe Core | **Prioridade**: P2

**Entregáveis**:
- [ ] Analisador de padrões cognitivos
- [ ] Analisador de padrões emocionais
- [ ] Pipeline de extração combinado
- [ ] Framework de validação

---

## Fase 3: validação e refinamento (semanas 13-20) | 2026-05 - 2026-06

**Meta**: medir a qualidade e iterar com base nos dados

### 3.1 Framework de testes A/B (semanas 13-14)

**Responsável**: Equipe de Dados | **Prioridade**: P0

**Arquitetura**:

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**Entregáveis**:
- [ ] Framework de testes A/B
- [ ] Critérios de avaliação
- [ ] Calculadora de significância estatística
- [ ] Dashboard de resultados

**Critérios de sucesso**:
- Consegue rodar 100+ casos de teste por dia
- Confiança estatística > 95% para diferenças significativas
- Visualização clara dos resultados

---

### 3.2 Dashboard de métricas de qualidade (semanas 15-16)

**Responsável**: Equipe de Dados | **Prioridade**: P1

**Métricas a acompanhar**:

| Métrica | Descrição | Alvo |
|--------|-------------|--------|
| **Taxa de sucesso de extração** | % de extrações que completam | > 98% |
| **Cobertura de dados V2** | % de extrações com dados V2 | > 80% |
| **Preferência do usuário** | Preferência V2 vs V1 em testes cegos | > 60% |
| **Qualidade das respostas** | Qualidade das respostas avaliada por humanos | > 4/5 |
| **Calibração da confiança** | Confiança vs precisão real | ± 10% |
| **Overhead de desempenho** | Tempo adicional para análise V2 | < 200ms |

**Entregáveis**:
- [ ] Pipeline de coleta de métricas
- [ ] UI do dashboard (web)
- [ ] Relatórios automatizados
- [ ] Sistema de alertas para anomalias

---

### 3.3 Ciclos de iteração (semanas 17-20)

**Responsável**: Equipe Core | **Prioridade**: P0

**Processo do ciclo**:

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Entregáveis**:
- [ ] Relatórios de análise semanais
- [ ] Melhorias de prompts com base em dados
- [ ] Refinamentos de algoritmos
- [ ] Recomendações de graduação

---

## Fase 4: graduação para o V1 (semanas 21-24) | 2026-07

**Meta**: promover funcionalidades V2 validadas para o V1 estável

### 4.1 Checklist de critérios de graduação

Para cada dimensão do V2, completar antes da graduação:

| Critério | Limiar | Status |
|-----------|-----------|--------|
| **Qualidade da extração** | > 80% de precisão avaliada por humanos | ⬜ |
| **Preferência do usuário** | > 60% preferem a saída do V2 | ⬜ |
| **Uso** | > 1.000 extrações em 30 dias | ⬜ |
| **Desempenho** | overhead < 200ms | ⬜ |
| **Documentação** | Guia e exemplos completos | ⬜ |
| **Testes** | > 90% de cobertura de código | ⬜ |
| **Estabilidade** | < 1% de taxa de falha | ⬜ |

---

### 4.2 Plano de release do V1.1.0

**Responsável**: Gerente de Release | **Prioridade**: P0

**Mudança no formato de arquivo**:

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**Guia de migração**:

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**Entregáveis**:
- [ ] Ferramenta de migração
- [ ] Shim de compatibilidade com versões anteriores
- [ ] Atualizações de documentação
- [ ] Notas de release
- [ ] Changelog

**Critérios de sucesso**:
- Todos os arquivos Idiomark existentes podem ser lidos
- A migração completa sem perda de dados
- Caminho de atualização claro para os usuários

---

## Gestão de riscos

### Riscos técnicos

| Risco | Impacto | Mitigação | Responsável |
|------|--------|------------|--------|
| **Extração V2 falha** | Alto | Fallback gracioso para V1 | Core |
| **Qualidade ruim do V2** | Alto | Testes A/B antes do release | Dados |
| **Degradação de desempenho** | Médio | Cache, lazy loading | Core |
| **Confusão de tipos** | Médio | TypeScript estrito, validação em runtime | Core |

### Riscos operacionais

| Risco | Impacto | Mitigação | Responsável |
|------|--------|------------|--------|
| **Baixa adoção** | Médio | Documentação e exemplos claros | Docs |
| **Carga de suporte** | Médio | Diagnóstico self-service | Core |
| **Dados enganosos** | Alto | Pontuações de confiança, avisos | Dados |

---

## Requisitos de recursos

### Esforço de engenharia

| Fase | Duração | Engenheiros | Total de semanas |
|-------|----------|------------|-------------|
| Fase 1 | 4 semanas | 2 | 8 |
| Fase 2 | 8 semanas | 2 | 16 |
| Fase 3 | 8 semanas | 1 | 8 |
| Fase 4 | 4 semanas | 2 | 8 |
| **Total** | **24 semanas** | **~2 FTE** | **40 semanas** |

### Infraestrutura

- [ ] Armazenamento para testes A/B (PostgreSQL)
- [ ] Banco de dados de métricas (TimescaleDB)
- [ ] Dashboard de resultados (Next.js)
- [ ] Pipeline de avaliação (scripts Python)

---

## Marcos e dependências

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**Caminho crítico**:
1. Tipos → Pipeline de extração → CLI (Fase 1)
2. Big Five → Marcadores linguísticos → Comunicação (Fase 2)
3. Framework A/B → Coleta de dados → Análise (Fase 3)
4. Graduação → Migração → Release V1.1 (Fase 4)

---

## Métricas de sucesso

### Sucesso da Fase 1
- [ ] 100% dos comandos da CLI lidam com dados V2
- [ ] A extração V2 produz resultados válidos
- [ ] O fallback para V1 funciona em 100% dos casos de falha

### Sucesso da Fase 2
- [ ] Todas as 6 dimensões do V2 implementadas
- [ ] Mais de 500 extrações de teste concluídas
- [ ] Taxa de sucesso de extração > 70%

### Sucesso da Fase 3
- [ ] Mais de 1.000 avaliações de testes A/B
- [ ] Significância estatística alcançada para mais de 2 dimensões
- [ ] Recomendações de graduação claras

### Sucesso da Fase 4
- [ ] Pelo menos 2 dimensões do V2 graduam para o V1
- [ ] Release V1.1.0 com compatibilidade com versões anteriores
- [ ] Mais de 90% dos usuários migram com sucesso

---

## Próximos passos

1. **Imediato (esta semana)**:
   - [ ] Revisar e aprovar este roteiro
   - [ ] Atribuir tickets da fase 1
   - [ ] Configurar o rastreamento do projeto

2. **Curto prazo (próximas 2 semanas)**:
   - [ ] Completar o types-v2.ts
   - [ ] Implementar o pipeline de extração
   - [ ] Adicionar a flag --experimental na CLI

3. **Médio prazo (próximas 8 semanas)**:
   - [ ] Completar todas as dimensões do V2
   - [ ] Lançar o framework de testes A/B
   - [ ] Iniciar a coleta de dados

---

**Responsável pelo documento**: Equipe Core da Idiomark
**Cadência de revisão**: Semanal durante as Fases 1-2, quinzenal durante as Fases 3-4
**Última atualização**: 2026-02-11
**Próxima revisão**: 2026-02-18
