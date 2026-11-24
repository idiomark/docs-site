# Idiomark v2: O Futuro da Captura de Personalidade

**Status**: Vision | **Versão**: 2.0.0 | **Data**: Fevereiro de 2026

*Este documento registra a visão futura do Idiomark. Para a especificação estável atual, veja a [v1.0](/whitepaper/v1).*

---

## Resumo

O Idiomark v2 estende o protocolo rumo à **captura universal de personalidade** — expandindo o suporte a plataformas por meio de adaptadores impulsionados pela comunidade e aprofundando a análise de personalidade por meio de frameworks psicológicos consagrados.

Este documento descreve o roteiro da evolução do Idiomark: de mais de 60 adaptadores para suporte infinito a plataformas, e das dimensões centrais de personalidade para modelagem psicológica abrangente.

---

## Índice

1. [Visão Universal](#1-universal-vision)
2. [Dimensões de Personalidade Estendidas](#2-extended-personality-dimensions)
3. [Framework Universal de Adaptadores](#3-universal-adapter-framework)
4. [Grafos de Conhecimento Entre Plataformas](#4-cross-platform-knowledge-graphs)
5. [Adaptação Cultural](#5-cultural-adaptation)
6. [Evolução Temporal da Personalidade](#6-temporal-personality-evolution)
7. [Formato Binário](#7-binary-format)
8. [Roteiro](#8-roadmap)

---

## 1. Visão Universal {#1-universal-vision}

### 1.1 de Muitos para Infinitos

O Idiomark v2 introduz um **framework de adaptadores comunitário** onde qualquer desenvolvedor pode construir adaptadores para qualquer plataforma.

Isso permite:
- **Qualquer Plataforma** — Desenvolvedores criam adaptadores para plataformas com conteúdo público
- **À Prova de Futuro** — Novas plataformas suportadas conforme a comunidade constrói adaptadores
- **Escala Global** — Plataformas locais, redes regionais, comunidades de nicho

### 1.2 Captura Universal de Personalidade

Além das dimensões atuais (voice, patterns, domains, values, knowledge), a v2 introduz:

| Categoria | Status |
|----------|--------|
| **Dimensões Centrais** | ✅ Voice, patterns, domains, values, knowledge |
| **Big Five** | 🔄 Abertura, conscienciosidade, extroversão, amabilidade, neuroticismo |
| **Marcadores Linguísticos** | 🔄 Uso de primeira/terceira pessoa, padrões de pronomes, razões de artigos |
| **Padrões Cognitivos** | 🔄 Pensamento analítico/concreto, estrutura narrativa |
| **Dimensões Culturais** | ⏳ Estilo de comunicação por cultura |
| **Evolução Temporal** | ⏳ Mudanças de personalidade ao longo do tempo |

---

## 2. Dimensões de Personalidade Estendidas {#2-extended-personality-dimensions}

### 2.1 Integração Big Five

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 Análise de Marcadores Linguísticos

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 Detecção de Padrões Cognitivos

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. Framework Universal de Adaptadores {#3-universal-adapter-framework}

### 3.1 Registro Comunitário de Adaptadores

Qualquer desenvolvedor pode contribuir com adaptadores:

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 Requisitos de Adaptadores

- **Conformidade com o Schema** — Deve produzir o formato intermediário do Idiomark
- **Privacidade** — Apenas dados públicos, nenhum conteúdo privado
- **Limites de Taxa** — Respeitar os rate limits da plataforma
- **Testes** — Deve incluir suíte de testes

### 3.3 Categorias de Plataformas

| Categoria | Atual | Visão |
|----------|---------|--------|
| Redes Sociais | 12+ | ∞ |
| Desenvolvimento | 7+ | ∞ |
| Fóruns | 6+ | ∞ |
| Conteúdo | 12+ | ∞ |
| Profissional | 3+ | ∞ |
| Gaming | 7+ | ∞ |
| Saúde | 4+ | ∞ |
| E-mail | 2+ | ∞ |
| **TOTAL** | 60 | ∞ |

---

## 4. Grafos de Conhecimento Entre Plataformas {#4-cross-platform-knowledge-graphs}

Extrair especialização que emerge do conteúdo em múltiplas plataformas:

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. Adaptação Cultural {#5-cultural-adaptation}

A V2 permite respostas de IA que se adaptam ao contexto cultural:

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. Evolução Temporal da Personalidade {#6-temporal-personality-evolution}

Rastrear como a personalidade evolui ao longo do tempo:

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. Formato Binário {#7-binary-format}

A V2 introduz arquivos binários `.idiomarkb` para:
- Armazenamento eficiente e parsing rápido
- Suporte a tipos de dados adicionais
- Permissões em nível de seção
- Compressão e criptografia

---

## 8. Roteiro {#8-roadmap}

### Fase 1: Fundação ✅
- Formato Idiomark central
- Mais de 60 adaptadores
- CLI, SDK, Web
- Documentação multi-idioma

### Fase 2: Dimensões Estendidas 🔄
- Integração Big Five
- Marcadores linguísticos
- Padrões cognitivos
- Framework universal de adaptadores

### Fase 3: Plataforma Universal ⏳
- Adaptação cultural
- Evolução temporal
- Marketplace comunitário de adaptadores
- Suporte infinito a plataformas
- Formato binário

---

## Conclusão

O Idiomark v2 representa o futuro da captura de personalidade:

- **Suporte Infinito a Plataformas** — Qualquer plataforma por meio de adaptadores comunitários
- **Dimensões Estendidas** — Big Five, marcadores linguísticos, padrões cognitivos
- **Adaptação Cultural** — A personalidade varia conforme o contexto cultural
- **Evolução Temporal** — Personalidade rastreada ao longo do tempo
- **Formato Binário** — Eficiente, criptografado, com permissões

Esta visão se constrói sobre a base estável do Idiomark v1 para permitir uma IA que parece autenticamente humana em todas as plataformas, culturas e contextos.

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
