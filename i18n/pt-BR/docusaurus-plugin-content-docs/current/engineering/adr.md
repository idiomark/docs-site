# Registros de Decisões de Arquitetura (ADRs)

> **Repositório**: Idiomark
> **Mantenedor**: Equipe Central de Arquitetura
> **Última atualização**: 2026-02-11

---

## O que são ADRs?

Os Registros de Decisões de Arquitetura (ADRs) documentam decisões arquiteturais significativas em um projeto. Cada ADR captura:

1. **Contexto** - O problema a ser resolvido
2. **Decisão** - O que decidimos fazer
3. **Consequências** - Resultados da decisão (positivos e negativos)
4. **Alternativas** - O que mais consideramos

**Por que ADRs são importantes**: mantenedores futuros (incluindo o seu eu futuro) precisam entender por que as coisas foram construídas de determinada maneira. Os ADRs evitam a "arqueologia" — vasculhar o histórico do git para entender a intenção.

---

## Sumário

| ADR | Título | Status | Data |
|-----|-------|--------|------|
| [001](#adr-001) | Monorepo com workspaces do pnpm | Aceito | 2025-01-15 |
| [002](#adr-002) | Modo estrito do TypeScript para todos os pacotes | Aceito | 2025-01-15 |
| [003](#adr-003) | Classe BaseAdapter com infraestrutura embutida | Aceito | 2025-01-20 |
| [004](#adr-004) | Rate limiting com token bucket | Aceito | 2025-01-20 |
| [005](#adr-005) | Estratégia de cache multinível | Aceito | 2025-01-22 |
| [006](#adr-006) | Zod para validação em runtime | Aceito | 2025-01-25 |
| [007](#adr-007) | Chunks para análise de textos grandes | Aceito | 2025-02-01 |
| [008](#adr-008) | Cache em memória com TTL | Aceito | 2025-02-01 |
| [009](#adr-009) | Padrão de registro de adapters | Aceito | 2025-02-05 |
| [010](#adr-010) | Formato de arquivo Idiomark com assinaturas digitais | Aceito | 2025-02-10 |
| [011](#adr-011) | Builds reproduzíveis | ✅ Aceito | 2026-02-17 |
| [012](#adr-012) | Forward secrecy (Double Ratchet) | ✅ Aceito | 2026-02-17 |

---

## ADR-001: Monorepo com workspaces do pnpm {#adr-001}

**Status**: Aceito
**Data**: 2025-01-15
**Autores**: @idiomark-core-team
**Decisores**: Equipe central

### Contexto

O projeto Idiomark consiste em vários pacotes relacionados:
- Lógica central de extração
- Adapters de plataformas (potencialmente mais de 50)
- Ferramentas de CLI
- Interface web
- SDKs para múltiplas linguagens

**Problema**: como devemos organizar esses pacotes?

### Decisão

Usar um **monorepo com pnpm** com a seguinte estrutura:

```
idiomark/
├── packages/
│   ├── core/           # Core extraction library
│   ├── cli/            # Command-line interface
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # Individual adapter packages
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # Inference integration
│   └── web/            # Next.js web app
├── pnpm-workspace.yaml
└── package.json
```

**Configuração principal**:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### Consequências

#### Positivas

- **Fonte única de verdade**: todo o código em um único repositório
- **Ferramentas compartilhadas**: uma configuração de ESLint, uma configuração de TypeScript
- **Commits atômicos**: mudar core + adapters em um único PR
- **Onboarding mais fácil**: clone um repositório e tenha tudo
- **Desenvolvimento local**: teste adapters contra o core local
- **CI eficiente**: o Turbo pode otimizar builds

#### Negativas

- **Clone inicial mais longo**: o repositório completo é necessário mesmo para trabalho apenas em adapters
- **Releases acopladas**: breaking changes exigem bumps de versão coordenados
- **Complexidade de CI**: é preciso rodar testes apenas dos pacotes afetados

### Alternativas consideradas

#### Multi-repositório (cada pacote separado)

**Prós**:
- Versionamento independente
- Clones mais rápidos para trabalho em um único pacote
- Limites de propriedade mais claros

**Contras**:
- Duplicação de ferramentas (15+ arquivos package.json, configurações)
- Mudanças entre pacotes exigem múltiplos PRs
- Desenvolvimento local difícil (precisa de npm link)
- Maior overhead de CI/CD

**Por que não rejeitado**: na verdade é usado para projetos separados (por exemplo, se separarmos uma biblioteca de tooling completamente independente), mas é pesado demais para pacotes fortemente acoplados.

#### Pacote único

**Prós**:
- Estrutura mais simples
- Uma única dependência para instalar

**Contras**:
- Não é possível instalar adapters individualmente
- Sem benefício de tree-shaking
- Dependência tudo-ou-nada

**Rejeitado**: os usuários devem poder instalar apenas os adapters de que precisam.

#### Lerna / Nx

**Prós**:
- Ferramentas de monorepo maduras
- Conjunto rico de recursos

**Contras**:
- Dependência adicional
- Curva de aprendizado mais íngreme
- Os workspaces do pnpm fornecem a mesma funcionalidade

**Rejeitado**: os workspaces do pnpm são nativos, mais simples e tudo de que precisamos.

### Decisões relacionadas

- [ADR-012](#adr-012): Turbo para orquestração de builds
- ADR-013: Changesets para versionamento (ainda não escrito)

### Referências

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: Modo estrito do TypeScript para todos os pacotes {#adr-002}

**Status**: Aceito
**Data**: 2025-01-15
**Autores**: @idiomark-core-team

### Contexto

O TypeScript oferece vários níveis de rigor. Mais rigor significa capturar mais bugs em tempo de compilação, mas potencialmente código mais verboso.

### Decisão

Todos os pacotes DEVEM usar o **modo estrito do TypeScript** com opções estritas adicionais:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### Consequências

#### Positivas

- **Captura bugs de null/undefined**: `noUncheckedIndexedAccess` previne acesso a arrays indefinidos
- **Melhor suporte da IDE**: mais tipos significam melhor autocomplete
- **Autodocumentação**: os tipos servem como documentação inline
- **Confiança na refatoração**: mude com confiança sabendo que o compilador capturará os problemas
- **Melhores mensagens de erro**: tipos mais específicos levam a erros mais úteis

#### Negativas

- **Curva de aprendizado inicial**: novos contribuidores podem achar o modo estrito desafiador
- **Tipos mais verbosos**: às vezes são necessárias anotações de tipo explícitas
- **Tempos de compilação mais longos**: a verificação adicional de tipos adiciona overhead
- **Mais testes de tipo**: podem ser necessários testes para comportamento em nível de tipo

### Alternativas consideradas

#### TypeScript flexível (não estrito)

**Prós**:
- Mais rápido de escrever inicialmente
- Menos briga com o compilador

**Contras**:
- Erros de runtime com null/undefined são comuns
- Refatoração menos confiável
- Falsa sensação de segurança (você tem tipos, mas eles são fracos)

**Rejeitado**: os ganhos de segurança valem o atrito inicial.

#### JSDoc sem etapa de build de TS

**Prós**:
- Nenhuma etapa de build necessária
- Funciona com JS puro

**Contras**:
- Verificação de tipos limitada
- Suporte ferramental ruim
- Sem programação em nível de tipo

**Rejeitado**: queremos segurança total de tipos, não apenas dicas de tipo.

---

## ADR-003: Classe BaseAdapter com infraestrutura embutida {#adr-003}

**Status**: Aceito
**Data**: 2025-01-20
**Autores**: @idiomark-core-team

### Contexto

Esperamos dar suporte a mais de 50 adapters de plataformas. Preocupações comuns a todos os adapters:
- Rate limiting
- Cache
- Lógica de retry
- Autenticação
- Tratamento de erros
- Coleta de métricas

**Problema**: como evitar duplicar essa lógica mais de 50 vezes?

### Decisão

Criar uma classe abstrata **BaseAdapter** que fornece toda a infraestrutura comum:

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // High-level extract method with all infrastructure built-in
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // Abstract methods - platform-specific
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**Os autores de adapters implementam apenas 2 métodos**:
- `fetchContent()` - Busca de dados específica da plataforma
- `normalize()` - Transformação dos dados da plataforma em `NormalizedContent`

### Consequências

#### Positivas

- **Redução massiva de código**: ~5.000 linhas de infraestrutura implementadas uma única vez
- **Consistência**: todos os adapters se comportam de forma idêntica
- **Menor barreira de contribuição**: novos adapters levam horas, não dias
- **Atualizações fáceis**: atualize a classe base e todos os adapters herdam as melhorias
- **Testabilidade**: infraestrutura testada uma vez, não 50 vezes

#### Negativas

- **Complexidade da classe base**: a classe base é grande (~2.700 linhas)
- **Curva de aprendizado**: é preciso entender a arquitetura da classe base
- **Rigidez**: difícil customizar comportamentos não suportados pela classe base
- **Risco de god object**: a classe base pode se tornar monolítica demais

**Mitigação**: documentação extensa e exemplos para os autores de adapters.

### Alternativas consideradas

#### Composição (adapter tem um RateLimiter, não estende a base)

**Prós**:
- Mais flexível (pode trocar componentes)
- Classes menores
- Mais fácil de testar isoladamente

**Contras**:
- Mais boilerplate em cada adapter
- Implementações inconsistentes (alguns podem esquecer de usar retry)
- Atualização mais difícil (mudanças exigem tocar em todos os adapters)

**Rejeitado**: a composição é mais flexível, mas leva a implementações inconsistentes. Valorizamos consistência em vez de flexibilidade para os adapters.

#### Mixins

**Prós**:
- Recursos combináveis
- Pode misturar e combinar capacidades

**Contras**:
- O suporte a mixins no TypeScript é estranho
- Fluxo de controle mais difícil de entender
- Problemas de colisão de nomes

**Rejeitado**: mixins adicionam complexidade sem benefícios claros em relação à abordagem de classe base.

#### Geração de código por framework

**Prós**:
- Todo o código visível no repositório do adapter
- Sem hierarquia de herança

**Contras**:
- Código gerado é difícil de customizar
- Atualizações exigem regeneração
- Duplicação no histórico do git

**Rejeitado**: preferimos reuso real de código a geração.

### Decisões relacionadas

- [ADR-004](#adr-004): Rate limiting com token bucket
- [ADR-005](#adr-005): Cache multinível

### Referências

- [Documentação do Adapter Framework](../adapter-framework.md)

---

## ADR-004: Rate limiting com token bucket {#adr-004}

**Status**: Aceito
**Data**: 2025-01-20
**Autores**: @idiomark-core-team

### Contexto

Plataformas diferentes têm limites de taxa diferentes:
- GitHub: 5.000 solicitações/hora (autenticado)
- Twitter: varia por nível (15/15min gratuito, 300/3h Pro)
- Reddit: 600 solicitações/min

**Problema**: como respeitar os limites de taxa maximizando o throughput?

### Decisão

Implementar o **algoritmo token bucket** para rate limiting:

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // Calculate wait time
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**Recursos principais**:
1. **Limites por endpoint**: limites diferentes para endpoints diferentes
2. **Ajuste dinâmico**: leitura dos cabeçalhos de rate limit para ajustar limites
3. **Previsão de espera**: informa ao chamador exatamente quanto tempo esperar
4. **Tolerância a rajadas**: permite rajadas curtas até o máximo de tokens

### Consequências

#### Positivas

- **Alocação justa**: todas as solicitações têm acesso justo
- **Tratamento de rajadas**: consegue lidar com rajadas curtas sem bloquear
- **Previsível**: tempos de espera são conhecidos com antecedência
- **Algoritmo padrão**: bem documentado e testado em batalha
- **Sem thundering herd**: distribui as solicitações de forma uniforme

#### Negativas

- **Requer conhecimento dos limites**: é preciso conhecer os limites da plataforma
- **Desperdício de capacidade**: tokens não usados são perdidos (não são acumuláveis indefinidamente)
- **Dependência do relógio**: depende do relógio do sistema

**Mitigação**:
- Descoberta automática de limites pelos cabeçalhos
- Valores padrão conservadores para plataformas desconhecidas

### Alternativas consideradas

#### Janela fixa (redefinição na virada da hora)

**Prós**:
- Simples de implementar
- Fácil de entender

**Contras**:
- Comportamento picos: rajadas no início da janela, seca no final
- Injusto: a última solicitação antes da redefinição desperdiça a janela inteira

**Rejeitado**: o token bucket proporciona uma experiência mais suave.

#### Log de janela deslizante

**Prós**:
- Rate limiting mais preciso
- Sem rajadas

**Contras**:
- Mais memória: é preciso armazenar todos os timestamps de solicitações
- Mais CPU: é preciso podar timestamps antigos

**Rejeitado**: o token bucket é mais simples e suficiente para o nosso caso de uso.

#### Leaky bucket

**Prós**:
- Suaviza a taxa de solicitações

**Contras**:
- Menos intuitivo: baseado em fila em vez de tokens
- Menos flexível: mais difícil configurar a tolerância a rajadas

**Rejeitado**: o token bucket é mais intuitivo para rate limiting de APIs.

---

## ADR-005: Estratégia de cache multinível {#adr-005}

**Status**: Aceito
**Data**: 2025-01-22
**Autores**: @idiomark-core-team

### Contexto

As operações de fetch dos adapters são caras:
- Chamadas de API têm limites de taxa
- Ida e volta de rede são lentas
- Algumas plataformas cobram por solicitação

**Problema**: como minimizar chamadas de API redundantes?

### Decisão

Implementar **cache de dois níveis** (L1 + L2):

```typescript
class CacheManager {
  // L1: In-memory LRU cache (fastest)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: Persistent cache (slower but survives restarts)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // Check L1 first
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // Fall back to L2
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // Promote to L1
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**Estratégia de chave de cache**: hash determinístico das opções de fetch

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**TTL padrão**: 1 hora (configurável por adapter)

### Consequências

#### Positivas

- **Aceleração dramática**: acertos de cache são instantâneos comparados a chamadas de API
- **Menos pressão sobre limites de taxa**: menos chamadas reais de API
- **Economia**: menos chamadas de API para plataformas pagas
- **Melhor UX**: respostas mais rápidas para consultas repetidas
- **Degradação graciosa**: o L1 funciona mesmo se o L2 estiver indisponível

#### Negativas

- **Risco de dados obsoletos**: dados em cache podem estar desatualizados
- **Uso de memória**: o cache L1 consome memória
- **Complexidade**: é preciso gerenciar a invalidação do cache
- **Cold start**: a primeira solicitação continua lenta

**Mitigação**:
- TTL configurável
- API de invalidação manual de cache
- Aquecimento de cache para consultas comuns

### Alternativas consideradas

#### Cache em memória de nível único

**Prós**:
- Implementação mais simples
- Mais rápido (sem consulta ao L2)

**Contras**:
- Perdido ao reiniciar
- Não compartilha entre processos

**Rejeitado**: o L2 oferece persistência e compartilhamento entre processos que valem a complexidade.

#### Cache persistente de nível único

**Prós**:
- Implementação mais simples
- Dados sobrevivem a reinicializações

**Contras**:
- Mais lento que em memória
- Latência maior

**Rejeitado**: o L1 oferece aceleração significativa para dados quentes.

#### Sem cache

**Prós**:
- Sempre dados frescos
- Mais simples

**Contras**:
- Muito mais lento
- Desperdiça limites de taxa
- UX ruim para consultas repetidas

**Rejeitado**: os benefícios do cache são grandes demais para ignorar.

### Decisões relacionadas

- [ADR-008](#adr-008): Cache em memória com TTL
- [ADR-003](#adr-003): Adapter base com cache embutido

---

## ADR-006: Zod para validação em runtime {#adr-006}

**Status**: Aceito
**Data**: 2025-01-25
**Autores**: @idiomark-core-team

### Contexto

Arquivos Idiomark são dados externos que precisam ser validados:
- Arquivos podem estar malformados
- APIs externas podem retornar dados inesperados
- Respostas de LLM podem não corresponder ao esquema esperado

**Problema**: como validar dados em runtime?

### Decisão

Usar **Zod** para toda a validação em runtime:

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// Type inference
export type Voice = z.infer<typeof VoiceSchema>;

// Validation
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**Uso em todo o código**:

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### Consequências

#### Positivas

- **Segurança de tipos**: validação em runtime + tipos TypeScript da mesma fonte
- **Erros detalhados**: o Zod fornece mensagens de erro claras
- **Componível**: esquemas podem ser combinados
- **Inferência**: derive tipos TypeScript a partir dos esquemas
- **Zero dependências**: o Zod é leve

#### Negativas

- **Duplicação de esquemas**: é preciso manter tanto o esquema Zod quanto, potencialmente, interfaces TypeScript
- **Overhead em runtime**: a validação adiciona tempo de CPU
- **Curva de aprendizado**: é preciso aprender a API do Zod

**Mitigação**:
- Use inferência de tipos para derivar tipos dos esquemas
- Cacheie resultados de validação onde o desempenho importa

### Alternativas consideradas

#### Validação manual

**Prós**:
- Sem dependência
- Controle total

**Contras**:
- Muito boilerplate
- Propenso a erros
- Mensagens de erro inconsistentes

**Rejeitado**: os benefícios do Zod superam a dependência.

#### io-ts

**Prós**:
- Estilo de programação funcional
- Mais maduro

**Contras**:
- API mais complexa
- Mensagens de erro piores
- Menos popular

**Rejeitado**: o Zod tem melhor ergonomia e mensagens de erro.

#### class-validator

**Prós**:
- Baseado em decorators
- Funciona com classes

**Contras**:
- Requer class-transformer
- Pesado em decorators
- Não é type-first

**Rejeitado**: a abordagem schema-first do Zod é mais limpa.

#### Sem validação em runtime

**Prós**:
- Mais rápido
- Mais simples

**Contras**:
- Crashes em runtime com dados malformados
- Corrupção silenciosa de dados possível

**Rejeitado**: dados externos DEVEM ser validados.

---

## ADR-007: Chunking para análise de textos grandes {#adr-007}

**Status**: Aceito
**Data**: 2025-02-01
**Autores**: @idiomark-core-team

### Contexto

Os LLMs têm limites de janela de contexto:
- Claude 3: ~200k tokens (~750k caracteres)
- GPT-4: ~128k tokens (~500k caracteres)
- Históricos grandes de usuários podem exceder os limites

**Problema**: como analisar conteúdo maior que a janela de contexto do LLM?

### Decisão

Implementar **chunking inteligente** em fronteiras de frases:

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // Find break point at sentence boundary
    let breakPoint = CHUNK_SIZE;

    // Look for sentence ending within last 500 chars
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**Estratégia de análise**:
1. Dividir o texto em fronteiras de frases
2. Analisar cada chunk independentemente
3. Mesclar resultados com ponderação por confiança
4. Tratar regiões sobrepostas por média

### Consequências

#### Positivas

- **Lida com tamanhos arbitrários**: pode analisar texto de qualquer tamanho
- **Preserva contexto**: a sobreposição evita artefatos de fronteira
- **Paralelizável**: os chunks podem ser analisados em paralelo
- **Qualidade**: fronteiras de frases mantêm o significado

#### Negativas

- **Mesclagem complexa**: é preciso combinar resultados de forma inteligente
- **Duplicação por sobreposição**: parte do conteúdo é analisada duas vezes
- **Custo**: mais chunks = mais chamadas de API
- **Efeitos de fronteira**: chunks podem perder contexto entre frases

**Mitigação**:
- Tamanho de chunk configurável
- Mesclagem inteligente de resultados com ponderação por confiança
- Análise de resumo após a análise dos chunks

### Alternativas consideradas

#### Truncamento

**Prós**:
- Simples
- Sem necessidade de mesclagem

**Contras**:
- Perde dados
- Análise incompleta

**Rejeitado**: é melhor analisar todos os dados do que truncar.

#### Análise em streaming

**Prós**:
- Sem necessidade de chunking
- Resultados em tempo real

**Contras**:
- Não suportado pela maioria dos LLMs
- Gerenciamento de estado complexo

**Rejeitado**: os LLMs ainda não suportam entrada em streaming.

#### Amostragem

**Prós**:
- Mais rápida que a análise completa
- Menos chamadas de API

**Contras**:
- Pode perder padrões importantes
- Visão incompleta

**Rejeitado**: para análise de personalidade, completude importa mais que velocidade.

---

## ADR-008: Cache em memória com TTL {#adr-008}

**Status**: Aceito
**Data**: 2025-02-01
**Autores**: @idiomark-core-team

### Contexto

A análise por LLM é cara:
- Custos de API por solicitação
- Limites de taxa nos provedores de LLM
- O mesmo conteúdo pode ser analisado várias vezes

**Problema**: como cachear resultados de análise de LLM?

### Decisão

Implementar **cache LRU em memória com TTL** para o `PersonalityAnalyzer`:

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // Check cache
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // Not in cache or expired, analyze
    const result = await this.performAnalysis(text, options);

    // Store in cache
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // Prune old entries
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**Estratégia de chave de cache**: hash do texto + opções

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### Consequências

#### Positivas

- **Economia dramática de custos**: consultas repetidas são gratuitas
- **Respostas mais rápidas**: acertos de cache são instantâneos
- **Menos pressão sobre limites de taxa**: menos chamadas de API de LLM
- **Implementação simples**: sem dependências externas

#### Negativas

- **Uso de memória**: o cache cresce com o uso
- **Resultados obsoletos**: o mesmo texto pode produzir resultados diferentes ao longo do tempo
- **Limitado ao processo**: não compartilha entre processos
- **Perdido ao reiniciar**: o cache não persiste

**Mitigação**:
- O TTL garante frescor eventual
- API de invalidação manual
- Limites de tamanho de cache configuráveis

### Alternativas consideradas

#### Cache Redis

**Prós**:
- Persiste entre reinicializações
- Compartilha entre processos
- Evição LRU embutida

**Contras**:
- Dependência externa
- Latência de rede
- Custo de infraestrutura

**Rejeitado**: exagero para uma CLI de processo único. Pode ser adicionado depois se necessário.

#### Sem cache

**Prós**:
- Sempre resultados frescos
- Mais simples

**Contras**:
- Caro (custos de LLM)
- Lento
- Desperdiça limites de taxa

**Rejeitado**: os benefícios de custo e desempenho são significativos.

#### Cache baseado em arquivos

**Prós**:
- Persiste entre reinicializações
- Sem dependências externas

**Contras**:
- Mais lento que em memória
- Overhead de I/O
- Problemas de acesso concorrente

**Rejeitado**: em memória é suficiente para o caso de uso atual.

---

## ADR-009: Padrão de registro de adapters {#adr-009}

**Status**: Aceito
**Data**: 2025-02-05
**Autores**: @idiomark-core-team

### Contexto

Com mais de 50 adapters planejados, precisamos de:
- Mecanismo de descoberta
- Monitoramento de saúde
- Agregação de métricas
- Carregamento dinâmico

**Problema**: como gerenciar o ecossistema de adapters?

### Decisão

Implementar uma classe central **AdapterRegistry**:

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Check if already instantiated
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // Get adapter info
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // Dynamic import
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // Create instance with auth
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**JSON do registro**:

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### Consequências

#### Positivas

- **Descoberta central**: um único lugar para encontrar todos os adapters
- **Monitoramento de saúde**: é possível verificar a saúde dos adapters
- **Carregamento dinâmico**: carregue adapters sob demanda
- **Agregação de métricas**: colete métricas de todos os adapters
- **Testes fáceis**: é possível mockar o registro nos testes

#### Negativas

- **Ponto central de falha**: problemas no registro afetam todos os adapters
- **Complexidade adicional**: é preciso manter o registro
- **Sincronização**: o JSON do registro precisa estar em sincronia com o código

**Mitigação**:
- Geração do registro a partir do código
- Comandos de CLI para gerenciamento do registro
- Validação no carregamento

### Alternativas consideradas

#### Importação direta

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**Prós**:
- Simples
- Dependência direta

**Contras**:
- Sem descoberta
- Sem monitoramento de saúde
- Difícil de mockar nos testes

**Rejeitado**: o registro fornece infraestrutura essencial.

#### Sistema de plugins

**Prós**:
- Descoberta dinâmica
- Autorregistro

**Contras**:
- Mais complexo
- Preocupações de segurança (código arbitrário)

**Rejeitado**: exagero para o caso de uso de adapters.

---

## ADR-010: Formato de arquivo Idiomark com assinaturas digitais {#adr-010}

**Status**: Aceito
**Data**: 2025-02-10
**Autores**: @idiomark-core-team

### Contexto

Arquivos Idiomark representam perfis de personalidade. Os usuários podem:
- Compartilhar arquivos Idiomark publicamente
- Verificar a autenticidade de perfis
- Detectar adulteração

**Problema**: como garantir a integridade e autenticidade dos arquivos Idiomark?

### Decisão

Adicionar campo opcional de **assinatura digital** ao formato de arquivo Idiomark:

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**Processo de assinatura**:

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // Create canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // Create same canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**Campo de assinatura opcional**: arquivos Idiomark funcionam sem assinaturas, mas arquivos assinados fornecem garantias de autenticidade.

### Consequências

#### Positivas

- **Autenticidade**: os usuários podem verificar o criador do perfil
- **Integridade**: detecta qualquer adulteração do perfil
- **Confiança**: permite compartilhamento confiável de perfis
- **Opcional**: não quebra o fluxo de trabalho existente
- **Padrão**: usa padrões criptográficos consolidados

#### Negativas

- **Gerenciamento de chaves**: os usuários precisam gerenciar chaves
- **Complexidade**: infraestrutura criptográfica adicional
- **Curva de aprendizado**: é preciso entender assinatura
- **Recuperação**: chaves perdidas significam não poder assinar novos arquivos

**Mitigação**:
- Recurso opcional (não obrigatório)
- Suporte ferramental (comandos de assinatura na CLI)
- Documentação sobre gerenciamento de chaves

### Alternativas consideradas

#### Apenas hash

```typescript
hash: string; // SHA256 of content
```

**Prós**:
- Detecta adulteração
- Mais simples
- Sem gerenciamento de chaves

**Contras**:
- Não verifica autenticidade
- Qualquer pessoa pode recalcular o hash

**Rejeitado**: a assinatura fornece garantias de autenticidade.

#### Sem mecanismo de integridade

**Prós**:
- Mais simples

**Contras**:
- Sem garantia de integridade
- Fácil adulterar perfis

**Rejeitado**: integridade é importante para perfis confiáveis.

#### Verificação em blockchain

**Prós**:
- Imutável
- Descentralizado

**Contras**:
- Exagero
- Custoso
- Complexo

**Rejeitado**: criptografia tradicional é suficiente.

---

## ADR-011: Builds reproduzíveis {#adr-011}

**Status**: ✅ Aceito
**Data**: 2026-02-17
**Autores**: @idiomark-core-team

### Contexto

A Idiomark é open source, mas os usuários não podem verificar se os pacotes npm publicados correspondem ao código-fonte. Isso cria uma lacuna de confiança para a segurança da cadeia de suprimentos.

### Decisão

Implementar builds reproduzíveis com configuração determinística e verificação criptográfica:

1. Configuração determinística de `tsup` e TypeScript
2. Manifest de build com hashes SHA-256 de todos os artefatos
3. Atestados SLSA via GitHub Actions
4. Comando de verificação na CLI (`idiomark verify @idiomark/core`)

### Implementação

- `tsup.config.base.ts` - Configuração de build determinística
- `scripts/verify-build.mjs` - Verificação de build e geração do manifest
- Veja a [especificação completa do ADR-011](#adr-011)

### Consequências

#### Positivas

- Segurança da cadeia de suprimentos: os usuários podem verificar a integridade dos pacotes
- Confiança por padrão: pacotes publicados correspondem exatamente ao código-fonte
- Trilha de auditoria: cada release tem prova criptográfica

#### Negativas

- Sem minificação: tamanhos de bundle maiores
- Complexidade de build: scripts adicionais necessários
- Ordenação estrita: builds devem ocorrer em ambiente consistente

### Especificação completa

Veja a [especificação completa do ADR-011](#adr-011)

---

## ADR-012: Forward secrecy (Double Ratchet) {#adr-012}

**Status**: ✅ Aceito
**Data**: 2026-02-17
**Autores**: @idiomark-core-team

### Contexto

A criptografia simétrica atual com chaves estáticas significa que o comprometimento de uma chave expõe todos os dados históricos e futuros. Para um protocolo de identidade que lida com perfis de personalidade sensíveis, forward secrecy é essencial.

### Decisão

Implementar o Algoritmo Double Ratchet (Signal Protocol) para criptografia baseada em sessões:

1. Troca de chaves Diffie-Hellman X25519
2. Derivação de chave por mensagem com exclusão automática
3. Hierarquia de chave raiz, chave de cadeia e chave de mensagem
4. Suporte à entrega de mensagens fora de ordem

### Implementação

- `packages/core/src/crypto/ratchet.ts` - Implementação do Double Ratchet (16 testes ✅)
- `packages/sync/src/secure-sync.ts` - Wrapper SecureSyncSession (17 testes ✅)
- Dependência `@noble/curves` para X25519
- Veja a [especificação completa do ADR-012](#adr-012)

### Consequências

#### Positivas

- Forward secrecy: chaves comprometidas não expõem mensagens históricas
- Segurança pós-comprometimento: a segurança pode se recuperar após um comprometimento
- Algoritmo padrão: baseado no comprovado Signal Protocol

#### Negativas

- Complexidade: significativamente mais complexo que criptografia simétrica
- Gerenciamento de estado: é preciso persistir e proteger o estado do ratchet
- Overhead de desempenho: operações DH para cada passo do ratchet

### Especificação completa

Veja a [especificação completa do ADR-012](#adr-012)

---

## Modelo de ADR

Ao criar um novo ADR, use este modelo:

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## Manutenção de ADRs

### Mudanças de status

Os ADRs podem mudar de status:

- **Proposed** → **Accepted**: decisão aprovada
- **Accepted** → **Deprecated**: decisão não é mais recomendada, mas ainda é válida
- **Accepted** → **Superseded**: substituída por um novo ADR (referencie o novo ADR)

### Atualizando ADRs

Se uma implementação difere de um ADR:
1. Atualize o ADR para refletir a realidade
2. Adicione uma nota explicando o desvio
3. Se o desvio for significativo, crie um novo ADR

### Aposentando ADRs

Os ADRs nunca são excluídos. Quando aposentados:
1. Marque o status como **Deprecated** ou **Superseded**
2. Adicione uma nota sobre a substituição
3. Mantenha para referência histórica

---

**Para dúvidas sobre essas decisões, abra uma issue ou uma discussão.**
