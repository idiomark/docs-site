# White Paper Idiomark
## Idiomark v1.0

**Status**: Documento vivo | **Versão**: 1.1.0 | **Data**: Fevereiro de 2026

*Este whitepaper apresenta a visão e a especificação técnica do Idiomark. Para o status atual de implementação e marcos detalhados, veja o [roadmap](/roadmap).*

---

## Resumo

**Interoperabilidade Inteligente** é a capacidade de sistemas de IA trocarem, interpretarem e agirem sobre dados de personalidade e comportamento entre plataformas, sem aprisionamento em uma plataforma específica. Ela fica entre a identidade (quem você é) e a aplicação (o que você faz), permitindo o "efeito Cheers" — por onde você passa, tudo sabe quem você é — sem entregar seus dados a jardins murados.

O Idiomark é a **implementação de referência** da Interoperabilidade Inteligente — um padrão aberto para representar a personalidade e o estilo de comunicação humanos em um formato estruturado e legível por máquinas. O Idiomark permite perfis de personalidade duráveis e portáteis, que podem ser extraídos de **qualquer** pegada digital e injetados em **qualquer** sistema de IA.

Nossa visão é a **captura universal de personalidade**: a capacidade de representar o estilo de comunicação de qualquer pessoa de forma tão autêntica que as interações com IA se tornem indistinguíveis de uma conversa com a pessoa real. O Idiomark ataca a crescente desconexão entre as capacidades da IA e as expectativas de comunicação humana, oferecendo uma abordagem padronizada para capturar, armazenar e consumir características de personalidade em **infinitas** plataformas e aplicações.

Este documento descreve a especificação técnica, a arquitetura, os padrões de implementação e a visão ambiciosa do Idiomark como o padrão emergente para representação de personalidade em sistemas de IA — com o objetivo de dar suporte a **todas** as plataformas onde as pessoas se expressam.

---

## Tabela de conteúdos

1. [Introdução](#1-introduction)
2. [Declaração do problema](#2-problem-statement)
3. [Visão geral da solução](#3-solution-overview)
4. [Especificação técnica](#4-technical-specification)
5. [Arquitetura do sistema](#5-system-architecture)
6. [Modelo de personalidade](#6-personality-model)
7. [Padrões de implementação](#7-implementation-patterns)
8. [Segurança e privacidade](#8-security-and-privacy)
9. [Casos de uso](#9-use-cases)
10. [Roadmap](#10-roadmap-toward-universal-personality-capture)
11. [Conclusão](#11-conclusion)

---

## 1. Introdução {#1-introduction}

### 1.1 O padrão que falta

O cenário de IA estabeleceu padrões para muitos aspectos da interação humano-computador:

| Domínio | Padrão | Propósito |
|---------|-----------|---------|
| Autenticação | OAuth 2.0, OpenID Connect | Verificação de identidade |
| Troca de dados | JSON:API, GraphQL | Transferência estruturada de dados |
| Mensageria | ActivityPub, Matrix | Comunicação federada |
| Pagamentos | ISO 8583, EMV | Transações financeiras |

**A representação de personalidade não tem um padrão equivalente.**

### 1.2 Por que a personalidade importa

À medida que sistemas de IA se integram a:
- **Atendimento ao cliente**: consistência de marca no suporte automatizado
- **Criação de conteúdo**: voz autêntica em materiais gerados
- **Assistentes pessoais**: interações familiares e confiáveis
- **Plataformas sociais**: experiências envolventes e personalizadas

A capacidade de representar e injetar personalidade se torna um requisito fundamental, não um recurso.

### 1.3 Visão do Idiomark

> **"A implementação de referência da Interoperabilidade Inteligente"** — um padrão universal que permite a qualquer sistema de IA se comunicar com uma voz autêntica e personalizada.

A pilha de protocolos para identidade de IA:

| Camada | Protocolo | Propósito |
|-------|----------|---------|
| **Quem você é** | OAuth | Verificação de identidade |
| **O que você pode fazer** | MCP | Acesso a ferramentas/ações |
| **Quem você é como pessoa** | Idiomark | Dados de personalidade/comportamento |

O Idiomark pretende se tornar o padrão de fato para injeção de personalidade em:
- Provedores de modelos de IA (OpenAI, Anthropic, Meta, etc.)
- Plataformas de aplicações (atendimento, ferramentas de conteúdo, apps sociais)
- Frameworks de desenvolvedores (SDKs, APIs, middleware)

---

## 2. Declaração do problema {#2-problem-statement}

### 2.1 O problema da IA genérica

Os sistemas de IA atuais usam por padrão uma persona genérica e corporativa, caracterizada por:
- Polidez excessiva e hedging
- Falta de opinião ou posicionamento
- Respostas inconsistentes entre sessões
- Nenhum reconhecimento das preferências ou do contexto do usuário

**Resultado**: interações parecem transacionais, impessoais e mecânicas.

### 2.2 Limitações das soluções existentes

| Abordagem | Limitações |
|-----------|-------------|
| **Prompting manual** | Não escala, inconsistente, exige expertise |
| **Fine-tuning** | Caro, específico por plataforma, lento para iterar |
| **Sistemas proprietários** | Vendor lock-in, sem portabilidade, ecossistemas fechados |
| **Bibliotecas de templates** | Estáticas, rígidas, não capturam a personalidade autêntica |

### 2.3 Lacuna de mercado

**Não existe nenhum formato padronizado e portátil para:**
1. Extrair personalidade de conteúdo digital existente
2. Armazenar perfis de personalidade em um formato estruturado
3. Injetar personalidade em qualquer sistema de IA
4. Manter a consistência de personalidade entre plataformas

O Idiomark preenche essa lacuna com um protocolo aberto e extensível.

---

## 3. Visão geral da solução {#3-solution-overview}

### 3.1 Princípios de design do Idiomark

| Princípio | Descrição |
|-----------|-------------|
| **Agnóstico ao modelo** | Funciona com qualquer provedor de IA (OpenAI, Anthropic, open source) |
| **Universal entre plataformas** | Extraia de qualquer plataforma com conteúdo público/publicado |
| **Privacidade em primeiro lugar** | Dados brutos nunca saem do controle do usuário; arquivos Idiomark são controlados pelo dono |
| **Extensível** | Novas dimensões de personalidade entram sem quebrar a compatibilidade |
| **Legível por humanos** | Formato JSON; depurável e inspecionável |

### 3.2 Arquitetura de alto nível

```
┌─────────────────────────────────────────────────────────────┐
│                   FONTES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  EXTRATOR Idiomark                        │
│  • Autenticação OAuth                                │
│  • Busca de conteúdo                                   │
│  • Normalização para formato intermediário                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   ANALISADOR Idiomark                         │
│  • Processamento de NLP (sentimento, tom)                   │
│  • Análise estatística (frequências, padrões)          │
│  • Extração de domínios (tópicos, expertise)                 │
│  • Inferência de valores (crenças, posições)                │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  SAÍDA DO ARQUIVO .Idiomark                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INJEÇÃO NA INFERÊNCIA                     │
│  Idiomark + Consulta do usuário → System prompt aprimorado → IA        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 Inovação-chave: personalidade portátil

O Idiomark permite a **portabilidade de personalidade**:

```typescript
// Extrai uma vez
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consome em qualquer lugar
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 4. Especificação técnica {#4-technical-specification}

### 4.1 Formato de arquivo

Um arquivo `.idiomark` é um documento JSON com a seguinte estrutura:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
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
  "signature": "sha256:..."
}
```

### 4.2 Dimensões de personalidade

#### Voice
Define *como* uma entidade se comunica:

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = sério, 1.0 = muito humorístico
    "sarcasm": 0.6,        // 0.0 = sincero, 1.0 = muito sarcástico
    "enthusiasm": 0.7,     // 0.0 = plano, 1.0 = energia alta
    "directness": 0.5       // 0.0 = eufemístico, 1.0 = direto ao ponto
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
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domains
Áreas de expertise:

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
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
    },
    {
      "name": "privacy",
      "sentiment": "positive",
      "confidence": 0.85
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
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 Estratégia de versionamento

O Idiomark segue o **desenvolvimento paralelo meta-style**:

| Versão | Status | Recursos |
|----------|----------|-----------|
| `1.x.x` | Estável | Dimensões de personalidade centrais (voice, patterns, domains, values, knowledge) |
| `2.x.x-beta` | Beta | Dimensões experimentais (Big Five, marcadores linguísticos, padrões cognitivos) |
| `1.1.x` | Graduado | Recursos V2 comprovados, promovidos à estável |

**Princípio-chave**: nunca quebrar a compatibilidade. Novos recursos são extensões opcionais.

---

## 5. Arquitetura do sistema {#5-system-architecture}

### 5.1 Visão geral dos componentes

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 Pipeline de extração

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 Cobertura universal de plataformas

**Nossa visão**: suporte a **todas as plataformas onde as pessoas se expressam**.

O Idiomark foi projetado com uma arquitetura de adaptadores plugáveis que permite cobertura ilimitada de plataformas. Nosso objetivo não é suportar um conjunto fixo de plataformas, mas fornecer um framework em que qualquer plataforma com conteúdo gerado por usuários possa ter um adaptador Idiomark.

#### Cobertura atual

Até fevereiro de 2026, o Idiomark suporta **60+ adaptadores** em 10 categorias:

| Categoria | Adaptadores | Exemplos |
|----------|----------|----------|
| **Redes sociais** | 12+ | Twitter, Reddit, Mastodon, Bluesky, Threads, TikTok, Snapchat, Facebook |
| **Desenvolvimento** | 7+ | GitHub, GitLab, Bitbucket, Codeberg, Stack Overflow, DEV.to |
| **Chat e mensageria** | 5+ | Discord, Slack, Telegram, WhatsApp, Signal |
| **Plataformas de conteúdo** | 12+ | YouTube, Twitch, Spotify, Medium, WordPress, Substack |
| **Profissional** | 3+ | LinkedIn, Behance, Yelp |
| **Jogos** | 7+ | Steam, Xbox, PlayStation, Roblox, Minecraft, VRChat |
| **Saúde e fitness** | 4+ | Strava, Oura, Whoop, Fitbit |
| **E-mail** | 2+ | Gmail, Outlook |
| **Fóruns** | 6+ | Hacker News, Discourse, phpBB, XenForo, Quora |
| **Produtividade** | 1+ | Notion |

#### O framework de adaptadores

Qualquer desenvolvedor pode construir um adaptador Idiomark para qualquer plataforma:

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // Busca em qualquer API, faz scraping de qualquer site, parseia qualquer export
  }

  normalizeContent(raw: any): NormalizedContent {
    // Converte para o formato intermediário Idiomark
  }
}
```

**→ Acesso universal significa captura universal de personalidade.**

---

## 6. Modelo de personalidade {#6-personality-model}

### 6.1 Fundamentos teóricos

O modelo de personalidade do Idiomark se baseia em frameworks psicológicos estabelecidos:

| Framework | Integração |
|-----------|-------------|
| **Big Five (OCEAN)** | Dimensão V2 opcional |
| **Categorias LIWC** | Análise de marcadores linguísticos |
| **Teoria da comunicação** | Tom, formalidade, direção |
| **Expertise em domínios** | TF-IDF + modelagem de tópicos |

### 6.2 Faixas das dimensões

Todas as dimensões numéricas usam a faixa **0.0 a 1.0**:

| Dimensão | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formalidade** | Muito informal (gírias, sem pontuação) | Misto (profissional, mas acessível) | Muito formal (frases completas, gramática correta) |
| **Humor** | Sério/sem humor | Piadas ocasionais | Humor constante, piadas, trocadilhos |
| **Sarcasmo** | Literal, sincero | Algum sarcasmo | Sarcasmo pesado, ironia |
| **Entusiasmo** | Plano, deadpan | Energia normal | Energia alta, pontos de exclamação |
| **Direção** | Indireto, eufemístico | Equilibrado | Direto ao ponto |

### 6.3 Algoritmos de análise

| Componente | Método | Validação |
|-----------|---------|-------------|
| **Classificação de tom** | Sentimento baseado em transformers + casamento de padrões | Corpus de redes sociais com tons rotulados |
| **Extração de padrões** | Análise estatística de n-gramas, pontuação, emojis | Média móvel no tempo |
| **Extração de domínios** | TF-IDF + modelagem de tópicos (LDA/BERTopic) | Cruzamento com vocabulários conhecidos |

---

## 7. Padrões de implementação {#7-implementation-patterns}

### 7.1 Injeção de personalidade

A inovação central é converter os dados do Idiomark em system prompts aprimorados:

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 Compatibilidade com modelos

| Modelo | Método de integração | Status |
|-------|-------------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ Suportado |
| GPT-3.5 | System prompt | ✅ Suportado |
| Claude 3/3.5/3.6 | System prompt | ✅ Suportado |
| Llama 2/3 | Prefixo de prompt | ✅ Suportado |
| Mistral | Prefixo de prompt | ✅ Suportado |
| Gemini | Instruções de sistema | ✅ Suportado |

### 7.3 Métricas de qualidade

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. Segurança e privacidade {#8-security-and-privacy}

### 8.1 Requisitos de privacidade

| Requisito | Implementação |
|-------------|----------------|
| **Consentimento do usuário** | Consentimento explícito exigido para extração |
| **Minimização de dados** | Coletar apenas os dados necessários |
| **Direito à exclusão** | Usuários podem excluir arquivos Idiomark |
| **Sem armazenamento bruto** | Dados brutos das plataformas não são armazenados permanentemente |
| **Criptografia no cliente** | AES-256-GCM antes do upload |

### 8.2 Integridade do arquivo

Os arquivos Idiomark suportam assinaturas criptográficas opcionais:

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 Scopes OAuth

| Plataforma | Scopes exigidos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 Rate limiting

Toda extração respeita os limites de taxa das plataformas:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. Casos de uso {#9-use-cases}

### 9.1 Atendimento ao cliente

**Problema**: respostas genéricas de suporte prejudicam a percepção da marca.

**Solução**: extrair a personalidade da marca do conteúdo existente; injetar nos agentes de suporte de IA.

**Resultado**: voz de marca consistente em todas as interações automatizadas.

### 9.2 Criação de conteúdo

**Problema**: conteúdo gerado por IA carece de voz autêntica.

**Solução**: autores extraem a própria personalidade; usam para gerar rascunhos iniciais na própria voz.

**Resultado**: menos tempo de edição; marca pessoal consistente.

### 9.3 Gestão de redes sociais

**Problema**: manter uma voz consistente entre plataformas, em escala.

**Solução**: um único arquivo Idiomark injetado na geração de conteúdo para todas as plataformas.

**Resultado**: presença pessoal/de marca coerente em todos os lugares.

### 9.4 Legado digital

**Problema**: perda da voz pessoal quando criadores falecem.

**Solução**: arquivos Idiomark preservam o estilo de comunicação para as gerações futuras.

**Resultado**: representação autêntica de vozes perdidas.

### 9.5 Jogos e mundos virtuais

**Problema**: diálogos genéricos de NPC quebram a imersão.

**Solução**: arquivos Idiomark definem personalidades distintas para cada personagem.

**Resultado**: interações ricas e variadas nos mundos dos jogos.

---

## 10. Roadmap: rumo à captura universal de personalidade {#10-roadmap-toward-universal-personality-capture}

**Nota**: para marcos detalhados e atualizados e acompanhamento de progresso, veja o [documento principal de roadmap](/roadmap).

### 10.1 A visão assintótica

O objetivo final do Idiomark é a **captura universal de personalidade** — a capacidade de extrair personalidade de qualquer fonte de comunicação humana.

```
                    Cobertura de plataformas
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Atual                  Nossa visão
         (60+ adaptadores)          (∞ adaptadores)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Plataformas    │  →  │  Toda plataforma  │
    │  principais     │         │  com expressão     │
    │  Social, Dev,   │         │  humana     │
    │  Conteúdo, Chat  │         │     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 Estratégia de versões

| Versão | Foco | Alvo |
|---------|-------|--------|
| **1.0** | Fundação | Protocolo, CLI, adaptadores iniciais ✅ |
| **1.1** | Expansão | OAuth, SDKs adicionais, hosting |
| **1.2** | Inteligência | Análise avançada, rastreamento temporal |
| **2.0** | Ecossistema | Registry, marketplace, enterprise |
| **3.0** | Padronização | RFC, ISO, adoção universal |

### 10.3 Adaptabilidade infinita

O framework de adaptadores foi projetado para **expansão infinita orientada pela comunidade**:

```bash
# Qualquer pessoa pode construir um adaptador
idiomark adapter create my-platform

# Contribua para o registry
# Descoberta e uso automáticos
```

**Objetivo**: toda plataforma com API pública ou formato de exportação deveria ter um adaptador Idiomark.

### 10.4 Métricas de sucesso

Nosso progresso rumo à captura universal de personalidade:

| Métrica | v1.0 | v1.1 | v2.0 | Longo prazo |
|--------|------|------|------|-----------|
| Adaptadores de plataforma | 60 | 100+ | 500+ | ∞ |
| SDKs por linguagem | 1 | 5 | 15+ | Todas as principais |
| Suporte a modelos de IA | 5+ | Todas as principais | Universal | Nativo |
| Usuários mensais | - | 1K+ | 100K+ | Milhões |

**O teto não existe.**

---

## 11. Conclusão {#11-conclusion}

### 11.1 Resumo

O Idiomark ataca uma lacuna fundamental no cenário de IA: a ausência de um formato padronizado para representação de personalidade. Ao oferecer:

1. **Especificação aberta** - livre para qualquer um implementar
2. **Agnóstico ao modelo** - funciona com qualquer sistema de IA
3. **Preservação da privacidade** - dados controlados pelo usuário
4. **Extensível** - cresce com as necessidades da comunidade

O Idiomark possibilita um futuro em que as interações com IA parecem autênticas, personalizadas e humanas.

### 11.2 Chamada para ação

Convidamos a participação na construção do futuro da personalidade de IA:

| Papel | Contribuição |
|-------|-------------|
| **Desenvolvedores** | Construir adaptadores, SDKs, integrações |
| **Pesquisadores** | Validar modelos de personalidade, publicar descobertas |
| **Organizações** | Adotar o Idiomark para IA voltada ao cliente |
| **Indivíduos** | Criar e compartilhar seus arquivos Idiomark |

### 11.3 Métricas de sucesso: caminho para o infinito

| Métrica | v1.0 (atual) | v1.1 | v2.0 | Longo prazo |
|--------|----------------|------|------|-----------|
| Adaptadores de plataforma | 60 | 100+ | 500+ | **∞** |
| SDKs por linguagem | 1 | 5 | 15+ | Todas as principais |
| Usuários ativos mensais | - | 1K+ | 100K+ | Milhões |
| Integrações de modelos | 5+ | Todas as principais | Universal | Padrão nativo |
| Idiomas da documentação | 8 | 15+ | 30+ | Universal |

**O objetivo não é um número — é a onipresença.** Toda plataforma, toda linguagem, todo sistema de IA.

---

## Referências

- **Repositório GitHub**: [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **Pacote npm**: [@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **Documentação**: [docs.idiomark.org](https://docs.idiomark.org)

---

## Apêndice A: Início rápido

### Instalação

```bash
npm install -g @idiomark/cli
```

### Extraia a personalidade

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### Valide

```bash
idiomark validate my-personality.idiomark.json
```

### Converse com a personalidade

```bash
idiomark chat my-personality.idiomark.json
```

### Uso programático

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

**Copyright © 2025 Contribuidores do Idiomark**

**Licença**: MIT
