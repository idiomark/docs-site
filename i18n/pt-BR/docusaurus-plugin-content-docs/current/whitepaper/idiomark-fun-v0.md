# Idiomark-Fun V0: White Paper

**Data:** 2026-02-14
**Versão:** 0.1.0
**Status:** Publicado

---

## Resumo Executivo

Idiomark-Fun V0 é uma aplicação web leve e sem estado (stateless) que gera perfis de personalidade a partir de dados públicos do GitHub e do Twitter. Projetada como uma porta de entrada viral para o ecossistema Idiomark, ela oferece valor imediato por meio de exportações de cartões de personagem compatíveis com o Silly Tavern, enquanto demonstra o poder da infraestrutura Idiomark subjacente.

**Características principais:**

- **Ferramenta de cunhagem, não plataforma** - Usuários criam perfis e vão embora (sem contas, sem persistência)
- **Apenas dados públicos** - Extração ética de fontes publicamente disponíveis
- **Exportação em múltiplos formatos** - Cartões Silly Tavern, arquivos Idiomark, system prompts, resumos em markdown
- **Camada divertida** - Insights bem-humorados de "roast me" e curiosidades de personalidade geram engajamento
- **Arquitetura sem estado** - Sem banco de dados, rate limiting efêmero, implantação serverless

---

## Declaração do Problema

### O Desafio

O Idiomark representa um formato poderoso e extensível para capturar e compartilhar perfis de personalidade. No entanto, várias barreiras impedem a adoção em massa:

1. **Percepção de complexidade** - Protocolos técnicos parecem intimidadores para usuários casuais
2. **Falta de valor imediato** - "Instale esta ferramenta de CLI" tem viralidade fraca
3. **Sem prova social** - Usuários não conseguem mostrar resultados aos amigos com facilidade
4. **Ausência do fator diversão** - Documentação séria não gera compartilhamento orgânico

### A Oportunidade

Entusiastas de IA e pessoas técnicas curtem ferramentas de análise de personalidade (por exemplo, tendências de "roast me", threads virais no Twitter). Uma experiência leve e divertida que:

- **Extração rápida** - Conclui em menos de 30 segundos
- **Escrita por humanos** - Edição manual possível
- Entrega resultados imediatamente compartilháveis
- Integra-se às ferramentas de IA existentes (Silly Tavern, Cursor, VS Code)
- Não exige nenhuma configuração ou criação de conta

...funcionaria como uma **porta de entrada** ideal para o ecossistema Idiomark mais amplo.

---

## Filosofia de Design

### Princípios Fundamentais

**1. Cunhar, Não Acumular**

Não estamos construindo uma plataforma. Estamos construindo uma **máquina de cunhagem** de arquivos Idiomark. Os usuários chegam, geram um perfil, baixam o arquivo e vão embora. Sem persistência, sem recursos sociais, sem motivo para voltar, exceto para cunhar outro perfil.

**2. Apenas Dados Públicos**

Toda a extração de personalidade vem de dados publicamente disponíveis:

- **GitHub:** Repositórios públicos, commits, issues, pull requests, discussions
- **Twitter:** Tweets e respostas públicas

Nenhum dado privado é acessado. Nenhuma chave de API é exigida dos usuários. Divulgação clara em todos os momentos.

**3. Sem Estado por Padrão**

A aplicação não tem o conceito de contas de usuário:

- Sem banco de dados de perfis
- Sem autenticação além do rate limiting
- Sem gerenciamento de sessão
- URLs de compartilhamento expiram após 24 horas (apenas armazenamento efêmero)

**4. Diversão Primeiro, Técnica Depois**

A camada "divertida" não é um detalhe secundário - é o produto principal:

- Roasts são baseados em padrões, mas parecem personalizados
- Curiosidades derivam de anomalias estatísticas reais
- O "medidor de picância" oferece uma avaliação instantânea da personalidade
- Os visuais são divertidos (animações, emojis, gradientes)

Isso gera viralidade, enquanto a implementação técnica demonstra as capacidades do Idiomark.

**5. Portabilidade de Exportação**

Os usuários não deveriam ficar presos ao nosso formato. Cada formato de exportação foi projetado para funcionar em outros lugares:

- **Cartões Silly Tavern** - Conformidade total com a spec V2/V3 com o namespace `extensions.idiomark`
- **System prompts** - Cole no Cursor, VS Code, qualquer interface de LLM
- **Arquivos Idiomark** - Formato de protocolo padrão para ferramentas futuras
- **Markdown** - Compatível com README do GitHub, compartilhável em qualquer lugar

---

## Arquitetura Técnica

### Visão Geral do Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### Arquitetura de Componentes

#### Frontend (`@idiomark/fun-web`)

**Framework:** Next.js 14 (App Router)
**Estilização:** Componentes Tailwind CSS + shadcn/ui
**Animações:** Framer Motion
**Implantação:** Vercel Edge (região iad1)

**Componentes:**

- `MintForm` - Seleção de fonte (GitHub/Twitter) + entrada de consulta
- `LoadingState` - Spinner animado com mensagens rotativas
- `ResultDisplay` - Interface de exportação em abas com roast, fatos e downloads
- `PersonalityRadar` - Visualização de gráfico radar baseada em canvas

**Fluxo de Dados:**

1. Usuário envia o formulário → POST para `/api/mint`
2. A API retorna os dados de personalidade → Armazena no `localStorage`
3. Redireciona para `/result/[id]` → Recupera do localStorage
4. Exibe os resultados com opções de exportação

Sem armazenamento de sessão no servidor. Os resultados vivem apenas na memória do navegador.

#### Backend (`@idiomark/fun-api`)

**Framework:** Route Handlers do Next.js
**Runtime:** Vercel Edge Functions
**Rate Limiting:** Map em memória (desenvolvimento), Upstash Redis (produção)
**Provedor de LLM:** Mock (desenvolvimento), Anthropic/OpenAI (produção)

**Endpoint da API:** `POST /api/mint`

**Schema de Requisição:**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**Schema de Resposta:**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### Geradores da Camada Divertida

**Geração de Roasts** (`lib/roasts.ts`)

Correspondência baseada em padrões nos traços de personalidade:

- **Formalidade baixa (&lt;0,3)** → Piadas casuais/curtas
- **Formalidade alta (&gt;0,7)** → Piadas formais/rígidas
- **Uso alto de emojis** → "Isso é um commit ou uma rave?"
- **Sarcasmo alto (&gt;0,7)** → "Seus commits têm sinceridade negativa"
- **Caps excessivos** → "SEU CÓDIGO É MUITO ALTO!!!"

Cálculo da picância:

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**Geração de Curiosidades** (`lib/fun-facts.ts`)

Detecção de anomalias estatísticas:

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### Formatadores de Exportação

**Cartão Silly Tavern** (`lib/exporters/tavern-card.ts`)

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**Decisão de design fundamental:** O campo `extensions` é obrigatório na spec V2/V3 e foi projetado explicitamente para dados específicos de aplicações. Ao usar o namespace `idiomark`, evitamos conflitos e garantimos que todos os dados Idiomark viajem junto com o cartão.

**System Prompt** (`lib/exporters/system-prompt.ts`)

Injeção de personalidade formatada para LLM:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

Isso permite que os usuários cole no Cursor, em extensões do VS Code ou em qualquer interface de LLM para obter "eles mesmos como um pair programmer de IA".

---

## Fluxo de Dados e Privacidade

### Pipeline de Extração

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### Estratégia de Rate Limiting

**Armazenamento em memória** (desenvolvimento):

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**Recomendação para produção:** Upstash Redis com TTL de 5 minutos por endereço IP.

**Limites:**

- 10 requisições por minuto por IP
- O erro de rate limit inclui `retry_after` em segundos
- Sem tolerância a rajadas (previne abuso)

### Garantias de Privacidade

**Nós NÃO armazenamos:**

- ❌ Perfis de personalidade gerados
- ❌ Consultas dos usuários (quais usernames foram pesquisados)
- ❌ Endereços IP além da janela de rate limit (TTL de 5 minutos)
- ❌ Qualquer correlação entre requisições

**Nós armazenamos:**

- ✅ Contadores de rate limit (efêmeros, baseados apenas em IP)
- ✅ Payloads de URLs de compartilhamento (criptografados, expiração em 24 horas)

**Divulgação sobre dados públicos:**
Mensagens claras na página inicial:

- Selo "Sem conta"
- Selo "Sem rastreamento"
- Selo "Apenas dados públicos"
- Seção de FAQ explicando as fontes de dados

---

## Pontos de Integração

### Silly Tavern

**Formato:** Character Card V2/V3 via `extensions.idiomark`
**Compatibilidade:** 100% - funciona em todos os clientes Tavern modernos
**Fluxo do usuário:** Baixar cartão → Importar cartão → Todos os dados Idiomark no campo extensions
**Namespacing:** `extensions.idiomark.*` previne conflitos

### Extensões Cursor / VS Code

**Formato:** System prompt em texto simples
**Compatibilidade:** Qualquer interface de LLM que aceite instruções personalizadas
**Fluxo do usuário:** Copiar prompt → Colar nas configurações → A IA modela sua personalidade
**Vantagem:** Utilidade imediata sem importação de arquivo

### Ferramentas Idiomark Futuras

**Formato:** Arquivo JSON padrão Idiomark 1.0.0
**Compatibilidade:** Qualquer ferramenta futura que implemente a spec do Idiomark
**Fluxo do usuário:** Baixar arquivo Idiomark → Importar na ferramenta futura
**Extensibilidade:** Objeto de personalidade completo com metadados

### Compartilhamento Social

**Formato:** Resumo em markdown com seções estilizadas com emojis
**Compatibilidade:** READMEs do GitHub, redes sociais, fóruns
**Fluxo do usuário:** Copiar markdown → Colar em qualquer lugar → Perfil visual
**Viralidade:** Fácil compartilhar capturas de tela/texto para engajamento de "roast me"

---

## Status da Implementação

### Concluído (V0)

✅ **Infraestrutura**

- Estrutura de monorepo (`@idiomark/fun-web`, `@idiomark/fun-api`)
- Next.js 14 com App Router
- Biblioteca de componentes shadcn/ui
- Animações com Framer Motion
- Configuração de implantação na Vercel

✅ **API**

- Endpoint `/api/mint` com rate limiting
- Integração do adaptador do GitHub
- PersonalityAnalyzer com provedor mock
- Geradores da camada divertida (6 padrões de roast, 5 geradores de fatos)
- 4 formatadores de exportação (Tavern, Idiomark, system prompt, markdown)

✅ **Frontend**

- Formulário de mint (seleção de fonte GitHub/Twitter)
- Animações de carregamento com mensagens rotativas
- Exibição de resultados com exportações em abas
- Visualização de gráfico radar de personalidade
- Animações de entrada com Framer Motion

✅ **Testes**

- Mais de 75 testes entre API, geradores e formatadores
- Cobertura de testes do rate limiter
- Cobertura de padrões de roast para todos os tipos de personalidade

### Adiado (V1+)

❌ **Adaptador do Twitter** - Requer implementação de OAuth
❌ **Recurso de comparação** - Comparação de personalidades lado a lado
❌ **Leaderboards** - Personalidades mais extremas por traço
❌ **Perfis persistentes** - Contas de usuário e histórico
❌ **Integração real de LLM** - Atualmente provedor mock
❌ **Metadados PNG** - Dados do personagem embutidos no download
❌ **Fonte Reddit** - Extração de posts/comentários públicos
❌ **Comunidade "Roast my code"** - Recursos sociais em torno da camada divertida

---

## Métricas de Sucesso

### Metas da V0

| Métrica           | Meta         | Método de Medição                           |
| ---------------- | -------------- | -------------------------------------------- |
| Taxa de conclusão  | `>80%`         | (gerações bem-sucedidas / total de chamadas de API)   |
| Taxa de compartilhamento       | `>30%`         | (exportações com download / total de gerações) |
| Downloads Tavern | `>50%`         | (formato de cartão Tavern / todos os downloads)         |
| Tempo até cunhar     | &lt;45 segundos | (tempo médio de extração)                    |
| Visitas recorrentes    | &gt;10%        | (cliques em "Criar outro" / total de visitas)     |

### Indicadores de Viralização

- Compartilhamentos em redes sociais (Twitter, Reddit, Discord)
- Threads de "roast me" referenciando o Idiomark-Fun
- Adoção pela comunidade do Silly Tavern
- Estrelas no GitHub do repositório

---

## Roteiro Futuro

### V0.X (Melhorias Iterativas)

**Curto prazo** (pós-lançamento):

- Testes A/B nas mensagens de roast para qualidade
- Adicionar mais padrões de roast (atual: 6)
- Implementar chamadas reais de LLM (substituir o mock)
- Corrigir bugs visuais reportados pelos usuários
- Adicionar exportação PNG com metadados embutidos
- Otimizar a experiência mobile

### V1 (Recursos de Plataforma)

**Médio prazo** (depois que a V0 provar seu valor):

- Contas de usuário com histórico de perfis
- Ferramenta de comparação ("minha personalidade vs a sua")
- Leaderboards (mais sarcástico, mais formal, etc.)
- Integração da fonte Twitter
- Integração da fonte Reddit
- Progresso de extração em tempo real

### V2 (Expansão do Ecossistema)

**Longo prazo** (quando o ecossistema amadurecer):

- Apps mobile nativos (iOS/Android)
- Apps desktop (Electron/Tauri)
- Extensão de navegador (personalidade com um clique a partir do perfil do GitHub)
- Extensão do VS Code (code review personalizado)
- Integração com o Cursor (nativa, sem copiar e colar)
- Aprimoramentos do protocolo Idiomark (aprender com o uso)

---

## Conclusão

O Idiomark-Fun V0 representa um **produto mínimo viável** projetado para enfrentar as barreiras de adoção do Idiomark por meio de:

1. **Redução do atrito** - Experiência de 30 segundos, sem contas
2. **Criação de valor** - Múltiplos formatos de exportação para utilidade imediata
3. **Geração de engajamento** - A camada divertida inspira compartilhamento orgânico
4. **Demonstração da tecnologia** - A integração com o Silly Tavern mostra o poder do Idiomark

Ao priorizar **o arquivo em vez do serviço**, construímos um futuro onde arquivos Idiomark fluem livremente entre ferramentas, enquanto a V0 serve como o ponto de entrada amigável e acessível.

**O produto é o arquivo Idiomark. Nós somos apenas a casa da moeda.**

---

**Versão do Documento:** 0.1.0
**Última Atualização:** 2026-02-14
**Autores:** Contribuidores do Idiomark
**Licença:** BUSL 1.1
