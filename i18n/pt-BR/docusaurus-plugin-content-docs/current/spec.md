# Especificação Idiomark v1.0

**Status**: Rascunho | **Versão**: 1.0.0-draft | **Data**: 10/02/2026

---

## Resumo

O **Idiomark** define um formato padronizado para representar a personalidade e o estilo de comunicação humanos para aplicações de IA. Esta especificação cobre:

1. Extração de dados de plataformas sociais
2. Análise e quantificação da personalidade
3. Especificação do formato de arquivo (.idiomark)
4. Padrões de integração de inferência
5. Considerações de segurança e privacidade

---

## Tabela de conteúdos

1. [Visão geral](#overview)
2. [Terminologia](#terminology)
3. [O formato de arquivo Idiomark](#the-idiomark-file-format)
4. [Processo de extração](#extraction-process)
5. [Modelo de personalidade](#personality-model)
6. [Integração de inferência](#inference-integration)
7. [Considerações de segurança](#security-considerations)
8. [Guia de implementação](#implementation-guide)

---

## Visão geral {#overview}

### Princípios de design

1. **Agnóstico ao modelo** - O Idiomark funciona com qualquer modelo de IA (GPT, Claude, Llama, etc.)
2. **Universal entre plataformas** - Extraia de qualquer plataforma com conteúdo público/publicado
3. **Privacidade em primeiro lugar** - Dados brutos nunca saem do controle do usuário
4. **Extensível** - Novas dimensões de personalidade podem ser adicionadas sem quebrar a compatibilidade
5. **Legível por humanos** - Arquivos Idiomark são JSON, legíveis e depuráveis

### Arquitetura do sistema

```
┌─────────────────────────────────────────────────────────────┐
│                        CAMADA DE USUÁRIOS                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     EXTRATOR Idiomark                           │
├─────────────────────────────────────────────────────────────┤
│  • Autenticação OAuth                                      │
│  • Busca de dados (posts, comentários, reações)                │
│  • Normalização para formato intermediário                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   ANALISADOR Idiomark                               │
├─────────────────────────────────────────────────────────────┤
│  • Processamento de NLP (sentimento, padrões de tom)                │
│  • Análise estatística (frequências, distribuições)        │
│  • Extração de domínios (tópicos, expertise)                    │
│  • Inferência de valores (crenças, posições)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    SAÍDA DO ARQUIVO .Idiomark                          │
├─────────────────────────────────────────────────────────────┤
│  Blueprint estruturado de personalidade em JSON                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   CAMADA DE INFERÊNCIA                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + Consulta do usuário → System prompt aprimorado → Resposta da IA   │
└─────────────────────────────────────────────────────────────┘
```

---

## Terminologia {#terminology}

| Termo | Definição |
|------|------------|
| **Entidade** | A pessoa, marca ou personagem representada |
| **Fonte** | Uma plataforma ou serviço onde a entidade publicou conteúdo (Twitter, GitHub, etc.) |
| **Extração** | O processo de buscar dados das fontes |
| **Análise** | O processo de converter dados brutos em métricas de personalidade |
| **Blueprint** | O resultado estruturado da personalidade no formato Idiomark |
| **Injeção** | Aplicar um blueprint Idiomark a uma chamada de inferência de IA |

---

## O formato de arquivo Idiomark {#the-idiomark-file-format}

### Estrutura do arquivo

Um arquivo `.idiomark` é um documento JSON com a seguinte estrutura:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Objeto de personalidade

#### Voice

Define como a entidade se comunica:

```json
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
```

**Faixas de valores**: 0.0 a 1.0

**Opções de tom**: `casual`, `formal`, `professional`, `friendly`, `sarcastic`, `dry`, `enthusiastic`, `technical`, `poetic`, `abrupt`

#### Patterns

Padrões estatísticos da comunicação:

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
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
```

#### Domains

Áreas de conhecimento e expertise:

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Values

Crenças e posições inferidas:

```json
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
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Knowledge

Entidades e conceitos específicos frequentemente citados:

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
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
```

---

## Processo de extração {#extraction-process}

### Fontes suportadas

| Plataforma | Tipos de dados | Autenticação | Status |
|----------|------------|----------------|--------|
| Twitter | Tweets, respostas, likes | OAuth 2.0 | ✅ Planejado |
| GitHub | Issues, PRs, comentários, repos | OAuth/Token | ✅ Planejado |
| Reddit | Posts, comentários, upvotes | OAuth | ✅ Planejado |
| LinkedIn | Posts, comentários | OAuth 2.0 | 🔄 Roadmap |
| Mastodon | Posts, boosts | OAuth 2.0 | 🔄 Roadmap |
| YouTube | Comentários, transcrições | OAuth 2.0 | 🔄 Roadmap |
| Discord | Mensagens | Bot Token | 🔄 Roadmap |
| Genérico | Feeds RSS, Atom, JSON | N/A | ✅ Planejado |

### Fluxo de extração

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### Requisitos de tamanho de amostra

| Conteúdo mínimo | Recomendado | Ótimo |
|-----------------|-------------|---------|
| 500 palavras | 2.500 palavras | 10.000+ palavras |
| ~50 posts | ~250 posts | ~1.000+ posts |
| 1 mês | 6 meses | 12+ meses |

---

## Modelo de personalidade {#personality-model}

### Definições das dimensões

#### Formalidade (0.0 - 1.0)
- **0.0**: Muito informal (gírias, abreviações, sem pontuação)
- **0.5**: Misto (profissional, mas acessível)
- **1.0**: Muito formal (frases completas, gramática correta, educado)

#### Humor (0.0 - 1.0)
- **0.0**: Sério/sem humor
- **0.5**: Piadas ocasionais
- **1.0**: Humor constante, piadas, trocadilhos

#### Sarcasmo (0.0 - 1.0)
- **0.0**: Literal, sincero
- **0.5**: Algum sarcasmo
- **1.0**: Sarcasmo pesado, ironia

#### Entusiasmo (0.0 - 1.0)
- **0.0**: Plano, deadpan, contido
- **0.5**: Energia normal
- **1.0**: Energia alta, pontos de exclamação, hype

#### Direção (0.0 - 1.0)
- **0.0**: Indireto, eufemístico, educado
- **0.5**: Direção equilibrada
- **1.0**: Direto ao ponto, sem filtro

### Algoritmos de análise

#### Classificação de tom
- **Método**: análise de sentimento baseada em transformers + casamento de padrões
- **Treinamento**: corpus de redes sociais com tons rotulados
- **Confiança**: pontuação de certeza do modelo

#### Extração de padrões
- **Método**: análise estatística de n-gramas, pontuação, uso de emojis
- **Suavização**: média móvel no tempo para contabilizar a evolução

#### Extração de domínios
- **Método**: TF-IDF + modelagem de tópicos (LDA/BERTopic)
- **Validação**: cruzamento com vocabulários de domínio conhecidos

---

## Integração de inferência {#inference-integration}

### Template de prompt

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Gera um system prompt com injeção de personalidade Idiomark."""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### Compatibilidade com modelos

| Modelo | Método de integração | Testado |
|-------|-------------------|--------|
| GPT-4 | System prompt | ✅ |
| GPT-3.5 | System prompt | ✅ |
| Claude 3 | System prompt | ✅ |
| Llama 2 | Prefixo de prompt | 🔄 |
| Mistral | Prefixo de prompt | 🔄 |

### Métricas de qualidade

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """Avalia o quanto a resposta corresponde à personalidade Idiomark."""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 a 1.0
    }
```

---

## Considerações de segurança {#security-considerations}

### Requisitos de privacidade

1. **Consentimento do usuário**: consentimento explícito exigido para extração
2. **Minimização de dados**: coletar apenas os dados necessários
3. **Direito à exclusão**: usuários podem excluir seus arquivos Idiomark
4. **Sem armazenamento bruto**: dados brutos das plataformas não devem ser armazenados permanentemente

### Integridade do arquivo

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### Scopes OAuth

| Plataforma | Scopes exigidos |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### Rate limiting

Toda extração deve respeitar os limites de taxa das plataformas:

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## Guia de implementação {#implementation-guide}

### Implementação de referência

A implementação oficial do Idiomark é mantida em:

```
github.com/idiomark
```

### Criando um extrator Idiomark

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // Fluxo OAuth
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Busca tweets, respostas
  }

  normalize(raw: RawContent): NormalizedContent {
    // Converte para o formato intermediário Idiomark
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### Validando um arquivo Idiomark

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## Versionamento

O Idiomark usa versionamento semântico. Versões major indicam mudanças que quebram o formato de arquivo.

### Estratégia de migração

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## Contribuindo

Mudanças na especificação exigem:
1. Proposta via RFC
2. Discussão com a comunidade
3. Implementação de referência
4. Suíte de testes

Veja [contributing.md](./contributing.md) para detalhes.

---

## Licença

A especificação Idiomark é licenciada sob MIT. Implementações podem ter licenças diferentes.

---

**Copyright © 2026 Contribuidores do Idiomark**
