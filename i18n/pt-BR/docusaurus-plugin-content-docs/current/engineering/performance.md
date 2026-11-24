# Idiomark - Características de Desempenho

> **Última atualização**: 2026-02-11

:::note Ferramentas planejadas

A CLI operacional `idiomark-ops` descrita nesta página está **planejada, ainda não lançada**. Os comandos abaixo documentam a interface-alvo.

:::

> **Mantenedor**: Equipe de Desempenho

## Sumário

1. [Visão geral](#overview)
2. [Metas de desempenho](#performance-targets)
3. [Benchmarks](#benchmarks)
4. [Gargalos](#bottlenecks)
5. [Estratégias de otimização](#optimization-strategies)
6. [Guia de profiling](#profiling-guide)
7. [Planejamento de capacidade](#capacity-planning)

---

## Visão geral {#overview}

Este documento descreve as características de desempenho do sistema Idiomark. Destina-se a engenheiros otimizando desempenho e planejando capacidade.

### Filosofia de desempenho

1. **Meça primeiro** - nunca otimize sem profiling
2. **Desempenho percebido pelo usuário** - otimize o que os usuários experimentam
3. **Tradeoff custo-desempenho** - equilibre custos de LLM com qualidade
4. **Melhoria incremental** - pequenas vitórias mensuráveis em vez de grandes reescritas

### Indicadores-chave de desempenho

| KPI | Meta | Atual | Status |
|------|---------|----------|--------|
| **Tempo de extração da CLI (1.000 itens)** | < 30s | 18s | ✅ |
| **Tempo de resposta da API (p95)** | < 500ms | 234ms | ✅ |
| **Precisão da análise** | > 0,8 de confiança | 0,85 | ✅ |
| **Taxa de acerto do cache** | > 70% | 87% | ✅ |
| **Tempo de fetch do adapter** | < 5s/100 itens | 2,3s | ✅ |

---

## Metas de desempenho {#performance-targets}

### Metas de latência

Por componente:

| Componente | Meta (p50) | Meta (p95) | Meta (p99) |
|-----------|----------------|----------------|----------------|
| **API - Extract** | 10s | 25s | 45s |
| **API - Analyze** | 5s | 12s | 20s |
| **API - Validate** | 100ms | 300ms | 500ms |
| **CLI - Extract** | 15s | 30s | 60s |
| **Fetch de adapter** | 2s | 4s | 8s |
| **Normalização** | 50ms | 100ms | 200ms |
| **Análise por LLM** | 3s | 8s | 15s |
| **Leitura de cache** | 1ms | 5ms | 10ms |
| **Escrita de cache** | 2ms | 10ms | 20ms |

### Metas de throughput

| Métrica | Meta | Atual | Status |
|--------|---------|----------|--------|
| **Requisições de API/segundo** | 1000 | 450 | ⚠️ |
| **Jobs de workers/min** | 500 | 320 | ⚠️ |
| **Extrações simultâneas** | 100 | 45 | ⚠️ |
| **Requisições de adapters/segundo** | 5000 | 2800 | ⚠️ |

### Utilização de recursos

| Recurso | Meta | Limite de alerta |
|----------|---------|-----------------|
| **CPU do servidor da API** | < 60% | > 80% |
| **CPU dos workers** | < 70% | > 90% |
| **Memória** | < 70% | > 85% |
| **Conexões do banco de dados** | < 50% | > 80% |
| **Memória do cache** | < 60% | > 80% |

---

## Benchmarks {#benchmarks}

### Desempenho de extração

#### Por tamanho de amostra

| Tamanho de amostra | Tempo total | Tempo de fetch | Tempo de análise | Confiança |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3,2s | 1,1s | 2,1s | 0,72 |
| 500 | 12,4s | 4,2s | 8,2s | 0,84 |
| 1000 | 24,8s | 8,5s | 16,3s | 0,87 |
| 2500 | 58,3s | 21,2s | 37,1s | 0,89 |
| 5000 | 112,7s | 42,5s | 70,2s | 0,91 |

**Comando de benchmark**:

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### Por plataforma

| Plataforma | 100 itens | 500 itens | 1000 itens |
|----------|------------|------------|-------------|
| **GitHub** | 2,1s | 8,4s | 16,7s |
| **Twitter** | 2,8s | 11,2s | 22,3s |
| **Reddit** | 3,5s | 14,1s | 28,2s |
| **Discord** | 2,5s | 10,0s | 20,0s |

### Desempenho de análise

#### Por provedor

| Provedor | Modelo | 10k caracteres | 50k caracteres | 100k caracteres | Custo |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4,2s | 18,3s | 37,1s | $0,012 |
| **OpenAI** | GPT-4o | 3,8s | 16,5s | 33,2s | $0,015 |
| **Mock** | - | < 1s | < 1s | < 1s | $0 |

#### Desempenho do chunking

| Tamanho do texto | Sem chunking | Com chunking | Aceleração |
|-----------|-----------------|---------------|----------|
| 15k caracteres | 4,2s | 4,2s | 1,0x |
| 50k caracteres | 18,3s | 21,1s | 0,87x |
| 100k caracteres | Timeout | 42,3s | 2,0x+ |
| 250k caracteres | Timeout | 98,2s | 3,0x+ |

**Nota**: o chunking adiciona overhead, mas permite processar textos grandes.

### Desempenho do cache

#### Taxa de acerto por carga de trabalho

| Carga de trabalho | Taxa de acerto | Taxa de erro | Latência média |
|----------|-----------|-----------|-------------|
| **Consultas repetidas** | 94% | 6% | 45ms |
| **Consultas novas** | 12% | 88% | 2,1s |
| **Mista** | 67% | 33% | 723ms |

#### Tamanho do cache vs taxa de acerto

| Tamanho do cache | Taxa de acerto | Memória usada |
|------------|-----------|-------------|
| 100 chaves | 23% | 12MB |
| 1.000 chaves | 45% | 120MB |
| 10.000 chaves | 68% | 1,2GB |
| 100.000 chaves | 87% | 12GB |

### Desempenho dos adapters

#### Adapter do GitHub

| Operação | 100 itens | 500 itens | 1000 itens |
|-----------|------------|------------|-------------|
| **Fetch** | 1,1s | 4,2s | 8,5s |
| **Normalize** | 45ms | 180ms | 350ms |
| **Total** | 1,15s | 4,4s | 8,9s |

**Comportamento do rate limit**:

| Nível | Limite | Tempo de redefinição | Tempo do lote completo |
|------|-------|------------|-----------------|
| Não autenticado | 60/hora | 1 hora | 60+ horas |
| Autenticado | 5000/hora | 1 hora | < 1 hora |

#### Adapter do Twitter

| Operação | Free | Basic | Pro |
|-----------|-------|-------|------|
| **Rate limit** | 15/15min | 100/dia | 300/3h |
| **100 itens** | 100+ min | 15 min | 5 min |
| **1000 itens** | 1000+ min | 150 min | 50 min |

---

## Gargalos {#bottlenecks}

### Gargalos atuais (ordenados por impacto)

#### 1. Latência da API de LLM (~60% do tempo de extração)

**Impacto**: alto
**Afetados**: todas as extrações
**Causa raiz**: chamadas à API de LLM são limitadas pela rede e têm latência variável

**Mitigação**:
- Use modelos mais rápidos para a análise inicial
- Implemente análise em streaming
- Cacheie resultados intermediários
- Considere modelos locais para padrões comuns

#### 2. Rate limiting dos adapters (~25% do tempo de extração)

**Impacto**: médio-alto
**Afetados**: extrações grandes
**Causa raiz**: limites de taxa das APIs das plataformas

**Mitigação**:
- Melhor cache reduz chamadas de API
- Extração paralela entre fontes
- Agendamento consciente de limites de taxa
- Implemente serviços de proxy para necessidades de alto volume

#### 3. Processamento sequencial (~10% do tempo de extração)

**Impacto**: médio
**Afetados**: extrações multi-fonte
**Causa raiz**: as fontes são processadas sequencialmente

**Mitigação**:
- Execução paralela de adapters
- Filas de jobs independentes por fonte
- Paralelização agressiva para operações independentes

#### 4. Uso de memória para textos grandes (~5% de impacto)

**Impacto**: baixo-médio
**Afetados**: conjuntos de conteúdo muito grandes
**Causa raiz**: todo o conteúdo é carregado na memória

**Mitigação**:
- Processamento de conteúdo em streaming
- Processamento baseado em chunks
- Arquivos memory-mapped para conjuntos de dados muito grandes

### Gargalos identificados vs reais

Às vezes o gargalo não está onde se espera:

| Gargalo esperado | Gargalo real | Resolução |
|---------------------|-------------------|-------------|
| Análise de LLM | Fetch do adapter | Implementado cache |
| I/O de cache | Latência de rede | Reduzidas consultas ao cache |
| Processamento | Coleta de lixo | Otimizada alocação de objetos |

---

## Estratégias de otimização {#optimization-strategies}

### Otimizações de alto impacto

#### 1. Extração paralela

**Antes**: processamento sequencial das fontes

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**Depois**: processamento paralelo das fontes

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**Impacto**: 3-5x mais rápido para múltiplas fontes

#### 2. Cache agressivo

**Estratégia**: cacheie em múltiplos níveis

```typescript
// L1: In-memory (process)
const l1 = inMemoryCache.get(key);
if (l1) return l1;

// L2: Redis (cross-process)
const l2 = await redis.get(key);
if (l2) {
  inMemoryCache.set(key, l2);
  return l2;
}

// L3: Compute and cache
const result = await compute();
await redis.set(key, result);
inMemoryCache.set(key, result);
return result;
```

**Impacto**: 70-90% de taxa de acerto para consultas comuns

#### 3. Batching de requisições de adapters

**Antes**: uma chamada de API por item

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**Depois**: chamadas de API em lote

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**Impacto**: 5-10x mais rápido para operações em massa

### Otimizações de impacto médio

#### 4. Lazy loading

**Estratégia**: carregue adapters apenas quando necessário

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**Impacto**: 30% mais rápido no tempo de inicialização da CLI

#### 5. Análise em streaming

**Estratégia**: processe os chunks conforme chegam

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**Impacto**: melhor UX, 20% menos latência percebida

#### 6. Connection pooling

**Estratégia**: reutilize conexões HTTP

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**Impacto**: 15-25% mais rápido para requisições repetidas

### Otimizações de baixo impacto

#### 7. Otimização de strings

**Antes**: concatenação de strings em loops

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**Depois**: array join

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**Impacto**: 5-10% mais rápido para textos grandes

#### 8. Reuso de objetos

**Estratégia**: reutilize objetos em vez de criar novos

```typescript
// Object pool for frequent operations
const objectPool = new Map<string, NormalizedContent>();

function getOrCreate(id: string): NormalizedContent {
  if (!objectPool.has(id)) {
    objectPool.set(id, createNormalizedContent());
  }
  return objectPool.get(id)!;
}
```

**Impacto**: 10-20% menos pressão no GC

---

## Guia de profiling {#profiling-guide}

### Profiling embutido

#### Profiling da CLI

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### Profiling da API

```bash
# Enable profiling
idiomark-ops profile enable --service api

# Generate report
idiomark-ops profile report --last 1h

# Output:
# POST /extract: 234ms p95 (45% requests)
# POST /analyze: 5.6s p95 (30% requests)
# GET /health: 5ms p95 (25% requests)
```

### Profiling do Node.js

#### Profiling de CPU

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### Profiling de heap

```bash
# Take heap snapshot
node --heap-prof script.js

# Analyze heap
clinic heapprofiler -- script.js
```

#### Flame graphs

```bash
# Generate flame graph
0x -p $(pgrep node) --output flamegraph.svg

# Analyze hot paths
# Look for wide bars (most time spent)
# Look for deep stacks (many function calls)
```

### Profiling do banco de dados

#### Consultas lentas

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### Análise de consultas

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### Profiling do cache

#### Estatísticas do cache

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### Análise de chaves do cache

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## Planejamento de capacidade {#capacity-planning}

### Modelo de escalonamento

#### Crescimento de requisições

Assumindo crescimento de 20% mês a mês:

| Mês | Requisições/dia | RPS de pico | Nós necessários |
|-------|---------------|------------|--------------|
| Atual | 100K | 50 | 5 |
| +1 mês | 120K | 60 | 6 |
| +3 meses | 173K | 86 | 9 |
| +6 meses | 299K | 150 | 15 |
| +12 meses | 891K | 445 | 45 |

#### Crescimento de armazenamento

| Tipo de dado | Por usuário | Taxa de crescimento | Projeção de 12 meses |
|-----------|-----------|--------------|---------------------|
| Arquivos Idiomark | 50KB | 20% ao mês | 500GB |
| Dados de cache | 100KB | 30% ao mês | 2TB |
| Logs | 10MB/dia | 10% ao mês | 4TB |

### Limites de escalonamento

#### Gatilhos de escalonamento horizontal

| Métrica | Gatilho | Ação |
|--------|----------|--------|
| **CPU** | > 70% sustentado | Adicionar réplicas |
| **Memória** | > 75% sustentado | Adicionar réplicas ou atualizar |
| **Profundidade da fila** | > 1000 | Adicionar workers |
| **Conexões** | > 80% do máximo | Escalonar banco de dados |

#### Gatilhos de escalonamento vertical

| Métrica | Gatilho | Ação |
|--------|----------|--------|
| **CPU de nó único** | > 90% | Atualizar tipo de instância |
| **Limitado por I/O** | Alto I/O wait | Migrar para otimizado a SSD |
| **Memória por requisição** | Crescendo | Fazer profiling em busca de leaks |

### Modelagem de custos

#### Custo de LLM por extração

| Tamanho de amostra | Anthropic | OpenAI | Misto |
|-------------|------------|---------|--------|
| 100 | $0,008 | $0,012 | $0,010 |
| 500 | $0,032 | $0,048 | $0,040 |
| 1000 | $0,064 | $0,096 | $0,080 |
| 5000 | $0,32 | $0,48 | $0,40 |

**Estratégias de otimização de custo**:
- Use modelos menores para a análise inicial
- Cacheie agressivamente
- Faça batching das análises quando possível
- Considere modelos locais para necessidades de alto volume

#### Detalhamento do custo de infraestrutura

| Componente | Custo mensal | Por 1K requisições |
|-----------|---------------|-------------------|
| **Servidores da API** | $1.200 | $0,24 |
| **Workers** | $800 | $0,16 |
| **Banco de dados** | $600 | $0,12 |
| **Cache** | $300 | $0,06 |
| **APIs de LLM** | $2.000 | $0,40 |
| **Total** | $4.900 | $0,98 |

---

## Testes de desempenho

### Testes de carga

#### Configuração do K6

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained
    { duration: '2m', target: 100 },  // Ramp up
    { duration: '5m', target: 100 },  // Sustained
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],     // <1% errors
  },
};

export default function() {
  const response = http.post(
    'https://api.idiomark.org/v1/analyze',
    JSON.stringify({
      texts: ['Sample text']
    }),
    { headers: { 'Content-Type': 'application/json' }}
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

**Executar teste de carga**:

```bash
k6 run load-test.js
```

### Testes de estresse

#### Encontrar o ponto de ruptura

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### Testes de resistência (soak)

#### Carga estendida

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## Monitoramento de desempenho

### Monitoramento em tempo real

#### Dashboard de métricas

**URL**: https://grafana.idiomark.org/d/performance

**Painéis principais**:
1. Mapa de calor da latência das requisições
2. Taxa de erro por endpoint
3. Dashboard de saúde dos adapters
4. Acompanhamento de custos de LLM
5. Desempenho do cache

#### Alertas

| Métrica | Aviso | Crítico |
|---------|----------|----------|
| **Latência p95** | > 500ms | > 1000ms |
| **Taxa de erro** | > 0,5% | > 1% |
| **Profundidade da fila** | > 1000 | > 5000 |
| **Taxa de acerto do cache** | < 60% | < 40% |

### Detecção de regressão de desempenho

#### Comparação com baseline

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**Para dúvidas sobre desempenho, contate:** perf@idiomark.org
