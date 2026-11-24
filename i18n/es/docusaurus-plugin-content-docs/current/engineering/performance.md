# Idiomark - Características de rendimiento

> **Última actualización**: 2026-02-11

:::note Herramientas planificadas

El CLI operativo `idiomark-ops` descrito en esta página está **planificado, aún no lanzado**. Los comandos siguientes documentan la interfaz objetivo.

:::

> **Mantenedor**: Equipo de Rendimiento

## Tabla de contenidos

1. [Descripción general](#overview)
2. [Objetivos de rendimiento](#performance-targets)
3. [Benchmarks](#benchmarks)
4. [Cuellos de botella](#bottlenecks)
5. [Estrategias de optimización](#optimization-strategies)
6. [Guía de profiling](#profiling-guide)
7. [Planificación de capacidad](#capacity-planning)

---

## Descripción general {#overview}

Este documento describe las características de rendimiento del sistema Idiomark. Está dirigido a ingenieros que optimicen el rendimiento y planifiquen la capacidad.

### Filosofía de rendimiento

1. **Medir primero** - Nunca optimizar sin hacer profiling
2. **Rendimiento percibido por el usuario** - Optimizar lo que los usuarios experimentan
3. **Equilibrio coste-rendimiento** - Balancear los costes del LLM con la calidad
4. **Mejora incremental** - Ganancias pequeñas y medibles frente a reescrituras grandes

### Indicadores clave de rendimiento

| KPI | Objetivo | Actual | Estado |
|------|---------|----------|--------|
| **Tiempo de extract del CLI (1000 elementos)** | < 30s | 18s | ✅ |
| **Tiempo de respuesta de la API (p95)** | < 500ms | 234ms | ✅ |
| **Precisión del análisis** | > 0.8 de confianza | 0.85 | ✅ |
| **Tasa de aciertos de caché** | > 70% | 87% | ✅ |
| **Tiempo de obtención del adaptador** | < 5s/100 elementos | 2.3s | ✅ |

---

## Objetivos de rendimiento {#performance-targets}

### Objetivos de latencia

Por componente:

| Componente | Objetivo (p50) | Objetivo (p95) | Objetivo (p99) |
|-----------|----------------|----------------|----------------|
| **API - Extract** | 10s | 25s | 45s |
| **API - Analyze** | 5s | 12s | 20s |
| **API - Validate** | 100ms | 300ms | 500ms |
| **CLI - Extract** | 15s | 30s | 60s |
| **Obtención del adaptador** | 2s | 4s | 8s |
| **Normalización** | 50ms | 100ms | 200ms |
| **Análisis del LLM** | 3s | 8s | 15s |
| **Lectura de caché** | 1ms | 5ms | 10ms |
| **Escritura de caché** | 2ms | 10ms | 20ms |

### Objetivos de throughput

| Métrica | Objetivo | Actual | Estado |
|--------|---------|----------|--------|
| **Peticiones/seg de la API** | 1000 | 450 | ⚠️ |
| **Trabajos de workers/min** | 500 | 320 | ⚠️ |
| **Extracciones concurrentes** | 100 | 45 | ⚠️ |
| **Peticiones/seg de adaptadores** | 5000 | 2800 | ⚠️ |

### Utilización de recursos

| Recurso | Objetivo | Umbral de alerta |
|----------|---------|-----------------|
| **CPU del servidor de la API** | < 60% | > 80% |
| **CPU de los workers** | < 70% | > 90% |
| **Memoria** | < 70% | > 85% |
| **Conexiones de la base de datos** | < 50% | > 80% |
| **Memoria de caché** | < 60% | > 80% |

---

## Benchmarks {#benchmarks}

### Rendimiento de la extracción

#### Por tamaño de muestra

| Tamaño de muestra | Tiempo total | Tiempo de obtención | Tiempo de análisis | Confianza |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3.2s | 1.1s | 2.1s | 0.72 |
| 500 | 12.4s | 4.2s | 8.2s | 0.84 |
| 1000 | 24.8s | 8.5s | 16.3s | 0.87 |
| 2500 | 58.3s | 21.2s | 37.1s | 0.89 |
| 5000 | 112.7s | 42.5s | 70.2s | 0.91 |

**Comando de benchmark**:

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### Por plataforma

| Plataforma | 100 elementos | 500 elementos | 1000 elementos |
|----------|------------|------------|-------------|
| **GitHub** | 2.1s | 8.4s | 16.7s |
| **Twitter** | 2.8s | 11.2s | 22.3s |
| **Reddit** | 3.5s | 14.1s | 28.2s |
| **Discord** | 2.5s | 10.0s | 20.0s |

### Rendimiento del análisis

#### Por proveedor

| Proveedor | Modelo | 10k caracteres | 50k caracteres | 100k caracteres | Coste |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4.2s | 18.3s | 37.1s | $0.012 |
| **OpenAI** | GPT-4o | 3.8s | 16.5s | 33.2s | $0.015 |
| **Mock** | - | < 1s | < 1s | < 1s | $0 |

#### Rendimiento del chunking

| Tamaño del texto | Sin chunking | Con chunking | Aceleración |
|-----------|-----------------|---------------|----------|
| 15k caracteres | 4.2s | 4.2s | 1.0x |
| 50k caracteres | 18.3s | 21.1s | 0.87x |
| 100k caracteres | Timeout | 42.3s | 2.0x+ |
| 250k caracteres | Timeout | 98.2s | 3.0x+ |

**Nota**: el chunking añade sobrecoste pero permite procesar textos grandes.

### Rendimiento de la caché

#### Tasa de aciertos por carga de trabajo

| Carga de trabajo | Tasa de aciertos | Tasa de fallos | Latencia media |
|----------|-----------|-----------|-------------|
| **Consultas repetidas** | 94% | 6% | 45ms |
| **Consultas nuevas** | 12% | 88% | 2.1s |
| **Mixta** | 67% | 33% | 723ms |

#### Tamaño de caché frente a tasa de aciertos

| Tamaño de caché | Tasa de aciertos | Memoria usada |
|------------|-----------|-------------|
| 100 claves | 23% | 12MB |
| 1,000 claves | 45% | 120MB |
| 10,000 claves | 68% | 1.2GB |
| 100,000 claves | 87% | 12GB |

### Rendimiento de los adaptadores

#### Adaptador de GitHub

| Operación | 100 elementos | 500 elementos | 1000 elementos |
|-----------|------------|------------|-------------|
| **Obtención** | 1.1s | 4.2s | 8.5s |
| **Normalización** | 45ms | 180ms | 350ms |
| **Total** | 1.15s | 4.4s | 8.9s |

**Comportamiento del límite de tasa**:

| Nivel | Límite | Tiempo de reset | Tiempo de lote completo |
|------|-------|------------|-----------------|
| Sin autenticar | 60/hora | 1 hora | 60+ horas |
| Autenticado | 5000/hora | 1 hora | < 1 hora |

#### Adaptador de Twitter

| Operación | Free | Basic | Pro |
|-----------|-------|-------|------|
| **Límite de tasa** | 15/15min | 100/día | 300/3hr |
| **100 elementos** | 100+ min | 15 min | 5 min |
| **1000 elementos** | 1000+ min | 150 min | 50 min |

---

## Cuellos de botella {#bottlenecks}

### Cuellos de botella actuales (ordenados por impacto)

#### 1. Latencia de la API del LLM (~60% del tiempo de extracción)

**Impacto**: alto
**Afecta**: todas las extracciones
**Causa raíz**: las llamadas a la API del LLM dependen de la red y tienen latencia variable

**Mitigación**:
- Usar modelos más rápidos para el análisis inicial
- Implementar análisis en streaming
- Cachear los resultados intermedios
- Considerar modelos locales para patrones comunes

#### 2. Límites de tasa de los adaptadores (~25% del tiempo de extracción)

**Impacto**: medio-alto
**Afecta**: extracciones grandes
**Causa raíz**: límites de tasa de las APIs de las plataformas

**Mitigación**:
- Una mejor caché reduce las llamadas a la API
- Extracción paralela entre fuentes
- Programación consciente de los límites de tasa
- Implementar servicios proxy para necesidades de alto volumen

#### 3. Procesamiento secuencial (~10% del tiempo de extracción)

**Impacto**: medio
**Afecta**: extracciones multi-fuente
**Causa raíz**: las fuentes se procesan secuencialmente

**Mitigación**:
- Ejecución paralela de adaptadores
- Colas de trabajos independientes por fuente
- Paralelización agresiva para operaciones independientes

#### 4. Uso de memoria para textos grandes (~5% de impacto)

**Impacto**: bajo-medio
**Afecta**: conjuntos de contenido muy grandes
**Causa raíz**: todo el contenido se carga en memoria

**Mitigación**:
- Procesamiento de contenido en streaming
- Procesamiento por chunks
- Archivos mapeados en memoria para conjuntos de datos muy grandes

### Cuellos de botella identificados frente a los reales

A veces el cuello de botella no está donde se espera:

| Cuello de botella esperado | Cuello de botella real | Resolución |
|---------------------|-------------------|-------------|
| Análisis del LLM | Obtención del adaptador | Caché implementada |
| I/O de la caché | Latencia de red | Menos búsquedas en caché |
| Procesamiento | Recolector de basura | Asignación de objetos optimizada |

---

## Estrategias de optimización {#optimization-strategies}

### Optimizaciones de alto impacto

#### 1. Extracción paralela

**Antes**: procesamiento secuencial de fuentes

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**Después**: procesamiento paralelo de fuentes

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**Impacto**: 3-5x más rápido para múltiples fuentes

#### 2. Caché agresiva

**Estrategia**: cachear en varios niveles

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

**Impacto**: 70-90% de tasa de aciertos para consultas comunes

#### 3. Agrupación de peticiones de adaptadores

**Antes**: una llamada a la API por elemento

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**Después**: llamadas a la API agrupadas

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**Impacto**: 5-10x más rápido para operaciones masivas

### Optimizaciones de impacto medio

#### 4. Carga diferida

**Estrategia**: cargar los adaptadores solo cuando se necesiten

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**Impacto**: 30% más rápido el arranque del CLI

#### 5. Análisis en streaming

**Estrategia**: procesar los chunks a medida que llegan

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**Impacto**: mejor UX, 20% menos de latencia percibida

#### 6. Pooling de conexiones

**Estrategia**: reutilizar las conexiones HTTP

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**Impacto**: 15-25% más rápido para peticiones repetidas

### Optimizaciones de bajo impacto

#### 7. Optimización de cadenas

**Antes**: concatenación de cadenas en bucles

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**Después**: join de array

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**Impacto**: 5-10% más rápido para textos grandes

#### 8. Reutilización de objetos

**Estrategia**: reutilizar objetos en lugar de crear nuevos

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

**Impacto**: 10-20% menos de presión sobre el GC

---

## Guía de profiling {#profiling-guide}

### Profiling integrado

#### Profiling del CLI

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### Profiling de la API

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

### Profiling de Node.js

#### Profiling de CPU

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### Profiling del heap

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

### Profiling de la base de datos

#### Consultas lentas

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### Análisis de consultas

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### Profiling de la caché

#### Estadísticas de la caché

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### Análisis de claves de caché

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## Planificación de capacidad {#capacity-planning}

### Modelo de escalado

#### Crecimiento de peticiones

Asumiendo un crecimiento del 20% mes a mes:

| Mes | Peticiones/día | RPS pico | Nodos necesarios |
|-------|---------------|------------|--------------|
| Actual | 100K | 50 | 5 |
| +1 mes | 120K | 60 | 6 |
| +3 meses | 173K | 86 | 9 |
| +6 meses | 299K | 150 | 15 |
| +12 meses | 891K | 445 | 45 |

#### Crecimiento del almacenamiento

| Tipo de dato | Por usuario | Tasa de crecimiento | Proyección a 12 meses |
|-----------|-----------|--------------|---------------------|
| Archivos Idiomark | 50KB | 20% mensual | 500GB |
| Datos de caché | 100KB | 30% mensual | 2TB |
| Registros | 10MB/día | 10% mensual | 4TB |

### Umbrales de escalado

#### Disparadores del escalado horizontal

| Métrica | Disparador | Acción |
|--------|----------|--------|
| **CPU** | > 70% sostenido | Añadir réplicas |
| **Memoria** | > 75% sostenido | Añadir réplicas o actualizar |
| **Profundidad de la cola** | > 1000 | Añadir workers |
| **Conexiones** | > 80% del máximo | Escalar la base de datos |

#### Disparadores del escalado vertical

| Métrica | Disparador | Acción |
|--------|----------|--------|
| **CPU de un solo nodo** | > 90% | Actualizar el tipo de instancia |
| **Limitado por I/O** | Alta espera de I/O | Migrar a optimizado para SSD |
| **Memoria por petición** | Creciente | Hacer profiling para fugas |

### Modelado de costes

#### Coste del LLM por extracción

| Tamaño de muestra | Anthropic | OpenAI | Mixto |
|-------------|------------|---------|--------|
| 100 | $0.008 | $0.012 | $0.010 |
| 500 | $0.032 | $0.048 | $0.040 |
| 1000 | $0.064 | $0.096 | $0.080 |
| 5000 | $0.32 | $0.48 | $0.40 |

**Estrategias de optimización de costes**:
- Usar modelos más pequeños para el análisis inicial
- Cachear agresivamente
- Agrupar análisis cuando sea posible
- Considerar modelos locales para necesidades de alto volumen

#### Desglose del coste de infraestructura

| Componente | Coste mensual | Por 1K de peticiones |
|-----------|---------------|-------------------|
| **Servidores de la API** | $1,200 | $0.24 |
| **Workers** | $800 | $0.16 |
| **Base de datos** | $600 | $0.12 |
| **Caché** | $300 | $0.06 |
| **APIs de LLM** | $2,000 | $0.40 |
| **Total** | $4,900 | $0.98 |

---

## Testing de rendimiento

### Load testing

#### Configuración de K6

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

**Ejecutar el load test**:

```bash
k6 run load-test.js
```

### Stress testing

#### Encontrar el punto de ruptura

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### Soak testing

#### Carga prolongada

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## Monitoreo del rendimiento

### Monitoreo en tiempo real

#### Panel de métricas

**URL**: https://grafana.idiomark.org/d/performance

**Paneles clave**:
1. Mapa de calor de la latencia de peticiones
2. Tasa de errores por endpoint
3. Panel de salud de adaptadores
4. Seguimiento del coste del LLM
5. Rendimiento de la caché

#### Alertas

| Métrica | Advertencia | Crítico |
|---------|----------|----------|
| **Latencia p95** | > 500ms | > 1000ms |
| **Tasa de errores** | > 0.5% | > 1% |
| **Profundidad de la cola** | > 1000 | > 5000 |
| **Tasa de aciertos de caché** | < 60% | < 40% |

### Detección de regresiones de rendimiento

#### Comparación con la línea base

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**Para preguntas sobre rendimiento, contacta con:** perf@idiomark.org
