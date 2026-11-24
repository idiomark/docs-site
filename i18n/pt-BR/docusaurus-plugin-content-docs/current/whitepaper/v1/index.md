# Idiomark v1.0

## O Padrão Aberto para Contexto IA-Humano

**Status**: Stable | **Versão**: 1.1.0 | **Data**: Fevereiro de 2026

*Esta é a **especificação estável** do Idiomark — o que está implementado e funcionando hoje.*

---

## Resumo

O Idiomark é o padrão aberto para capturar, armazenar e transmitir personalidade humana para sistemas de IA.

O Idiomark possibilita perfis de personalidade duráveis e portáteis que podem ser extraídos de qualquer pegada digital e injetados em qualquer sistema de IA. Com mais de 60 adaptadores de plataforma, documentação multi-idioma e um ecossistema em crescimento, o Idiomark é a base para interações com IA que parecem autenticamente humanas.

---

## Índice

1. [Introdução](#1-introduction)
2. [O Padrão Idiomark](#2-the-idiomark-standard)
3. [Especificação Técnica](#3-technical-specification)
4. [Modelo de Personalidade](#4-personality-model)
5. [Arquitetura do Sistema](#5-system-architecture)
6. [Padrões de Implementação](#6-implementation-patterns)
7. [Segurança e Privacidade](#7-security-and-privacy)
8. [Casos de Uso](#8-use-cases)
9. [Início Rápido](#9-quick-start)

---

## 1. Introdução {#1-introduction}

### 1.1 O Que É o Idiomark

O Idiomark é o padrão aberto para representação de personalidade em sistemas de IA.

Assim como o OAuth padronizou a autenticação e o JSON padronizou a troca de dados, o Idiomark padroniza como a personalidade humana e o estilo de comunicação são capturados, armazenados e transmitidos para a IA.

### 1.2 Por Que a Personalidade Importa

Sistemas de IA estão em toda parte:
- **Atendimento ao cliente** — Consistência de marca em todo o suporte automatizado
- **Criação de conteúdo** — Voz autêntica em materiais gerados
- **Assistentes pessoais** — Interações familiares e confiáveis
- **Plataformas sociais** — Experiências envolventes e personalizadas
- **Gaming e mundos virtuais** — NPCs com personalidades distintas
- **Equipes de agentes** — Trabalhadores de IA coordenados com comunicação consistente

Em todos esses contextos, a capacidade de representar e injetar personalidade é um **requisito fundamental**, não uma feature.

### 1.3 Visão do Idiomark

> **"OAuth para personalidade"** — um padrão universal que permite a qualquer sistema de IA se comunicar com uma voz autêntica e personalizada.

O Idiomark é o padrão de fato para injeção de personalidade em:
- Provedores de modelos de IA (OpenAI, Anthropic, Google, Meta)
- Plataformas de aplicação (atendimento ao cliente, ferramentas de conteúdo, apps sociais)
- Frameworks de desenvolvedores (SDKs, APIs, middleware)

---

## 2. O Padrão Idiomark {#2-the-idiomark-standard}

### 2.1 Princípios de Design

| Princípio | Descrição |
|-----------|-------------|
| **Agnóstico de Modelo** | Funciona com qualquer provedor de IA |
| **Universal de Plataforma** | Extrai de qualquer plataforma com conteúdo público |
| **Privacidade Primeiro** | Arquivos são controlados pelo usuário; dados brutos nunca armazenados |
| **Extensível** | Novas dimensões são adicionadas sem quebrar a compatibilidade |
| **Legível por Humanos** | Formato JSON; depurável e inspecionável |
| **Open Source** | Licença MIT; livre para qualquer uso |

### 2.2 Arquitetura de Alto Nível

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 Portabilidade de Personalidade

Extraia uma vez, use em qualquer lugar:

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 3. Especificação Técnica {#3-technical-specification}

### 3.1 Formato de Arquivo

Um arquivo `.idiomark` é um documento JSON:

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

### 3.2 Dimensões de Personalidade

#### Voice

Como uma entidade se comunica:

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

#### Patterns

Padrões estatísticos de comunicação:

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08
    }
  }
}
```

#### Domains

Áreas de especialização:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Values

Crenças e posições inferidas:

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

#### Knowledge

Entidades e conceitos específicos:

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 Versionamento

| Versão | Status | Recursos |
|---------|--------|-----------|
| `1.x.x` | **Stable** | Dimensões centrais de personalidade |
| `2.x.x-beta` | **Beta** | Dimensões estendidas (Big Five, marcadores linguísticos) |

**Princípio**: Nunca quebrar a compatibilidade. Novos recursos são extensões opcionais.

---

## 4. Modelo de Personalidade {#4-personality-model}

### 4.1 Fundamentos Teóricos

O modelo de personalidade do Idiomark se baseia em frameworks psicológicos consagrados:

| Framework | Integração |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimensão opcional da v2 |
| **Categorias LIWC** | Análise de marcadores linguísticos |
| **Teoria da Comunicação** | Tom, formalidade, objetividade |
| **Especialização por Domínio** | TF-IDF + modelagem de tópicos |

### 4.2 Faixas das Dimensões

Todas as dimensões numéricas usam **0.0 a 1.0**:

| Dimensão | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalidade** | Muito casual | Misto | Muito formal |
| **Humor** | Sério | Piadas ocasionais | Humor constante |
| **Sarcasmo** | Literal | Algum sarcasmo | Sarcasmo intenso |
| **Entusiasmo** | Plano | Energia normal | Energia alta |
| **Objetividade** | Eufemístico | Equilibrado | Direto ao ponto |

---

## 5. Arquitetura do Sistema {#5-system-architecture}

### 5.1 Visão Geral dos Componentes

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 Plataformas Suportadas

**Mais de 60 adaptadores** em 10 categorias:

| Categoria | Quantidade | Exemplos |
|----------|-------|----------|
| Redes Sociais | 12+ | Twitter, Reddit, Mastodon, Bluesky |
| Desenvolvimento | 7+ | GitHub, GitLab, DEV.to, LeetCode |
| Fóruns | 6+ | Stack Exchange, Hacker News, Quora |
| Chat | 5+ | Discord, Slack, Telegram |
| Conteúdo | 12+ | YouTube, Medium, Twitch, Spotify |
| Profissional | 3+ | LinkedIn, Behance |
| Gaming | 7+ | Steam, Xbox, PlayStation |
| Saúde | 4+ | Strava, Oura, Fitbit |
| E-mail | 2+ | Gmail, Outlook |
| Produtividade | 1+ | Notion |

---

## 6. Padrões de Implementação {#6-implementation-patterns}

### 6.1 Injeção de Personalidade

Converter dados do Idiomark em system prompts aprimorados:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 Compatibilidade de Modelos

| Modelo | Integração | Status |
|-------|-------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ |
| Claude 3/3.5/3.6 | System prompt | ✅ |
| Llama 2/3 | Prefixo de prompt | ✅ |
| Mistral | Prefixo de prompt | ✅ |
| Gemini | Instruções de sistema | ✅ |

---

## 7. Segurança e Privacidade {#7-security-and-privacy}

### 7.1 Privacidade por Design

| Requisito | Implementação |
|-------------|----------------|
| **Consentimento do Usuário** | Consentimento explícito exigido para extração |
| **Minimização de Dados** | Coletar apenas o necessário |
| **Direito de Exclusão** | Usuários podem excluir arquivos Idiomark a qualquer momento |
| **Sem Armazenamento Bruto** | Dados brutos de plataforma não armazenados permanentemente |
| **Controle do Usuário** | Arquivos são portáteis e pertencem ao usuário |

### 7.2 Escopos OAuth

| Plataforma | Escopos Exigidos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read` |

---

## 8. Casos de Uso {#8-use-cases}

### 8.1 Atendimento ao Cliente
Extrair a personalidade da marca de conteúdo existente; injetar em agentes de suporte com IA. Resultado: voz de marca consistente em todas as interações automatizadas.

### 8.2 Criação de Conteúdo
Autores extraem sua personalidade; usam para gerar primeiros rascunhos na própria voz. Resultado: menos tempo de edição; marca pessoal consistente.

### 8.3 Gestão de Redes Sociais
Um único arquivo Idiomark injetado na geração de conteúdo para todas as plataformas. Resultado: presença coerente em todos os lugares.

### 8.4 Legado Digital
Arquivos Idiomark preservam o estilo de comunicação para as gerações futuras. Resultado: representação autêntica de vozes para descendentes.

### 8.5 Gaming e Mundos Virtuais
Arquivos Idiomark definem personalidades distintas para cada personagem. Resultado: interações com NPCs ricas e variadas.

### 8.6 Equipes de Agentes
Múltiplos trabalhadores de IA com comunicação coordenada e consistente. Resultado: experiências de equipe perfeitas.

---

## 9. Início Rápido {#9-quick-start}

### Instalação

```bash
npm install -g @idiomark/cli
```

### Extrair Personalidade

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### Conversar com Personalidade

```bash
idiomark chat my-personality.idiomark.json
```

### Uso Programático

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

## Conclusão

O Idiomark é o padrão aberto para contexto IA-humano:

- **Especificação aberta** — Licença MIT, livre para qualquer uso
- **Agnóstico de modelo** — Funciona com qualquer sistema de IA
- **Privacidade primeiro** — Arquivos são controlados pelo usuário
- **Extensível** — Novas dimensões são adicionadas sem quebrar a compatibilidade
- **Pronto para produção** — Mais de 60 adaptadores, API estável, ecossistema em crescimento

**Junte-se ao ecossistema:**

| Papel | Contribuição |
|-------|-------------|
| **Desenvolvedores** | Construir adaptadores, SDKs, integrações |
| **Pesquisadores** | Validar modelos de personalidade, publicar descobertas |
| **Organizações** | Adotar o Idiomark para IA voltada ao cliente |
| **Indivíduos** | Criar e compartilhar seus arquivos Idiomark |

---

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
