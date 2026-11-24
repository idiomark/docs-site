# Architecture Decision Records (ADRs)

> **Repositorio**: Idiomark
> **Mantenedor**: Equipo Central de Arquitectura
> **Última actualización**: 2026-02-11

---

## ¿Qué son los ADR?

Los Architecture Decision Records (ADRs) documentan las decisiones arquitectónicas significativas de un proyecto. Cada ADR captura:

1. **Contexto** - El problema que se resuelve
2. **Decisión** - Qué decidimos hacer
3. **Consecuencias** - Resultados de la decisión (positivos y negativos)
4. **Alternativas** - Qué más consideramos

**Por qué importan los ADR**: los mantenedores futuros (incluido tu yo futuro) necesitan entender por qué las cosas se construyeron de cierta manera. Los ADR evitan la "arqueología": tener que excavar en la historia de git para entender la intención.

---

## Tabla de contenidos

| ADR | Título | Estado | Fecha |
|-----|-------|--------|------|
| [001](#adr-001) | Monorepo con workspaces de pnpm | Aceptada | 2025-01-15 |
| [002](#adr-002) | Modo estricto de TypeScript en todos los paquetes | Aceptada | 2025-01-15 |
| [003](#adr-003) | Clase base de adaptador con infraestructura integrada | Aceptada | 2025-01-20 |
| [004](#adr-004) | Limitación de tasa con token bucket | Aceptada | 2025-01-20 |
| [005](#adr-005) | Estrategia de caché multinivel | Aceptada | 2025-01-22 |
| [006](#adr-006) | Zod para validación en tiempo de ejecución | Aceptada | 2025-01-25 |
| [007](#adr-007) | Chunks para análisis de texto grande | Aceptada | 2025-02-01 |
| [008](#adr-008) | Caché en memoria con TTL | Aceptada | 2025-02-01 |
| [009](#adr-009) | Patrón de registro de adaptadores | Aceptada | 2025-02-05 |
| [010](#adr-010) | Formato de archivo Idiomark con firmas digitales | Aceptada | 2025-02-10 |
| [011](#adr-011) | Builds reproducibles | ✅ Aceptada | 2026-02-17 |
| [012](#adr-012) | Secreto directo (Double Ratchet) | ✅ Aceptada | 2026-02-17 |

---

## ADR-001: Monorepo con workspaces de pnpm {#adr-001}

**Estado**: Aceptada
**Fecha**: 2025-01-15
**Autores**: @idiomark-core-team
**Decisores**: Equipo central

### Contexto

El proyecto Idiomark consta de múltiples paquetes relacionados:
- Lógica central de extracción
- Adaptadores de plataformas (potencialmente más de 50)
- Herramientas CLI
- Interfaz web
- SDKs para varios lenguajes

**Problema**: ¿Cómo deberíamos organizar estos paquetes?

### Decisión

Usar un **monorepo con pnpm** con la siguiente estructura:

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

**Configuración clave**:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### Consecuencias

#### Positivas

- **Fuente única de verdad**: todo el código en un solo repositorio
- **Herramientas compartidas**: una configuración de ESLint, una de TypeScript
- **Commits atómicos**: cambiar el core + adaptadores en un solo PR
- **Onboarding más fácil**: clonar un repo para obtenerlo todo
- **Desarrollo local**: probar los adaptadores contra un core local
- **CI eficiente**: Turbo puede optimizar los builds

#### Negativas

- **Clonado inicial más largo**: se necesita el repo completo incluso para trabajo solo de adaptadores
- **Lanzamientos acoplados**: los cambios con ruptura requieren actualizaciones de versión coordinadas
- **Complejidad de CI**: hay que ejecutar tests solo para los paquetes afectados

### Alternativas consideradas

#### Multi-repo (cada paquete separado)

**Pros**:
- Versionado independiente
- Clonados más rápidos para trabajo en un solo paquete
- Límites de propiedad más claros

**Contras**:
- Duplicación de herramientas (más de 15 package.json, configuraciones)
- Los cambios entre paquetes requieren múltiples PRs
- Desarrollo local difícil (hay que usar npm link)
- Mayor sobrecoste de CI/CD

**No descartada**: de hecho se usa para proyectos separados (por ejemplo, si extraemos una librería de herramientas completamente independiente), pero demasiado pesada para paquetes fuertemente acoplados.

#### Paquete único

**Pros**:
- La estructura más simple
- Una sola dependencia que instalar

**Contras**:
- No se pueden instalar adaptadores individualmente
- Sin beneficio de tree-shaking
- Dependencia de todo o nada

**Descartada**: los usuarios deberían poder instalar solo los adaptadores que necesiten.

#### Lerna / Nx

**Pros**:
- Herramientas de monorepo maduras
- Conjunto de funcionalidades rico

**Contras**:
- Dependencia adicional
- Curva de aprendizaje más pronunciada
- Los workspaces de pnpm ofrecen la misma funcionalidad

**Descartada**: los workspaces de pnpm son nativos, más simples, y es todo lo que necesitamos.

### Decisiones relacionadas

- [ADR-012](#adr-012): Turbo para la orquestación de builds
- ADR-013: Changesets para versionado (aún no escrito)

### Referencias

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: Modo estricto de TypeScript en todos los paquetes {#adr-002}

**Estado**: Aceptada
**Fecha**: 2025-01-15
**Autores**: @idiomark-core-team

### Contexto

TypeScript ofrece varios niveles de rigor. Más rigor significa detectar más bugs en tiempo de compilación pero potencialmente código más verboso.

### Decisión

Todos los paquetes DEBEN usar el **modo estricto de TypeScript** con opciones estrictas adicionales:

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

### Consecuencias

#### Positivas

- **Detecta bugs de null/undefined**: `noUncheckedIndexedAccess` evita el acceso a arrays undefined
- **Mejor soporte del IDE**: más tipos significan mejor autocompletado
- **Autodocumentación**: los tipos sirven como documentación en línea
- **Refactorización con confianza**: cambia con seguridad sabiendo que el compilador detectará los problemas
- **Mejores mensajes de error**: tipos más específicos producen errores más útiles

#### Negativas

- **Curva de aprendizaje inicial**: los contribuidores nuevos pueden encontrar el modo estricto desafiante
- **Tipos más verbosos**: a veces se necesitan anotaciones de tipo explícitas
- **Tiempos de compilación más largos**: la comprobación de tipos adicional añade sobrecoste
- **Más tests de tipos**: puede que se necesiten tests para comportamiento a nivel de tipos

### Alternativas consideradas

#### TypeScript laxo (no estricto)

**Pros**:
- Más rápido de escribir al principio
- Menos peleas con el compilador

**Contras**:
- Errores de null/undefined en runtime habituales
- Refactorización menos fiable
- Falsa sensación de seguridad (tienes tipos, pero son débiles)

**Descartada**: las ganancias de seguridad valen la fricción inicial.

#### JSDoc sin paso de build de TS

**Pros**:
- No se necesita paso de build
- Funciona con JS puro

**Contras**:
- Comprobación de tipos limitada
- Mal soporte de herramientas
- Sin programación a nivel de tipos

**Descartada**: queremos seguridad de tipos completa, no solo pistas de tipos.

---

## ADR-003: Clase base de adaptador con infraestructura integrada {#adr-003}

**Estado**: Aceptada
**Fecha**: 2025-01-20
**Autores**: @idiomark-core-team

### Contexto

Esperamos soportar más de 50 adaptadores de plataformas. Preocupaciones comunes en todos los adaptadores:
- Limitación de tasa
- Caché
- Lógica de reintentos
- Autenticación
- Gestión de errores
- Recogida de métricas

**Problema**: ¿Cómo evitar duplicar esta lógica más de 50 veces?

### Decisión

Crear una clase abstracta **BaseAdapter** que proporcione toda la infraestructura común:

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

**Los autores de adaptadores solo implementan 2 métodos**:
- `fetchContent()` - Obtención de datos específica de la plataforma
- `normalize()` - Transformar los datos de la plataforma a `NormalizedContent`

### Consecuencias

#### Positivas

- **Reducción masiva de código**: ~5000 líneas de infraestructura implementadas una sola vez
- **Consistencia**: todos los adaptadores se comportan de forma idéntica
- **Barrera de contribución más baja**: los adaptadores nuevos llevan horas, no días
- **Actualizaciones fáciles**: actualiza la clase base y todos los adaptadores heredan las mejoras
- **Testabilidad**: la infraestructura se prueba una vez, no 50 veces

#### Negativas

- **Complejidad de la clase base**: la clase base es grande (~2700 líneas)
- **Curva de aprendizaje**: hay que entender la arquitectura de la clase base
- **Rigidez**: difícil personalizar comportamientos no soportados por la clase base
- **Riesgo de objeto dios**: la clase base podría volverse demasiado monolítica

**Mitigación**: documentación y ejemplos extensos para los autores de adaptadores.

### Alternativas consideradas

#### Composición (el adaptador tiene un RateLimiter, no extiende la base)

**Pros**:
- Más flexible (se pueden intercambiar componentes)
- Clases más pequeñas
- Más fácil de probar de forma aislada

**Contras**:
- Más boilerplate en cada adaptador
- Implementaciones inconsistentes (algunos pueden olvidar usar reintentos)
- Actualizaciones más difíciles (los cambios requieren tocar todos los adaptadores)

**Descartada**: la composición es más flexible pero lleva a implementaciones inconsistentes. Valoramos la consistencia sobre la flexibilidad para los adaptadores.

#### Mixins

**Pros**:
- Funcionalidades componibles
- Se pueden mezclar y combinar capacidades

**Contras**:
- El soporte de mixins en TypeScript es incómodo
- Flujo de control más difícil de entender
- Problemas de colisión de nombres

**Descartada**: los mixins añaden complejidad sin beneficios claros frente al enfoque de clase base.

#### Generación de código por framework

**Pros**:
- Se puede ver todo el código en el repo del adaptador
- Sin jerarquía de herencia

**Contras**:
- El código generado es difícil de personalizar
- Las actualizaciones requieren regeneración
- Duplicación en la historia de git

**Descartada**: preferimos la reutilización real de código a la generación.

### Decisiones relacionadas

- [ADR-004](#adr-004): Limitación de tasa con token bucket
- [ADR-005](#adr-005): Caché multinivel

### Referencias

- [Documentación del framework de adaptadores](../adapter-framework.md)

---

## ADR-004: Limitación de tasa con token bucket {#adr-004}

**Estado**: Aceptada
**Fecha**: 2025-01-20
**Autores**: @idiomark-core-team

### Contexto

Cada plataforma tiene límites de tasa diferentes:
- GitHub: 5000 peticiones/hora (autenticado)
- Twitter: varía por nivel (15/15min gratis, 300/3hr Pro)
- Reddit: 600 peticiones/min

**Problema**: ¿Cómo respetar los límites de tasa maximizando el rendimiento?

### Decisión

Implementar el **algoritmo de token bucket** para la limitación de tasa:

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

**Características clave**:
1. **Límites por endpoint**: límites diferentes para endpoints diferentes
2. **Ajuste dinámico**: leer las cabeceras de límite de tasa para ajustar los límites
3. **Predicción de espera**: indicar al llamante exactamente cuánto esperar
4. **Tolerancia a ráfagas**: permitir ráfagas cortas hasta el máximo de tokens

### Consecuencias

#### Positivas

- **Asignación justa**: todas las peticiones obtienen acceso justo
- **Gestión de ráfagas**: puede manejar ráfagas cortas sin bloquear
- **Predecible**: los tiempos de espera se conocen de antemano
- **Algoritmo estándar**: bien documentado, probado en batalla
- **Sin efecto manada**: distribuye las peticiones de forma uniforme

#### Negativas

- **Requiere conocer los límites**: hay que conocer los límites de la plataforma
- **Desperdicia capacidad**: los tokens no usados se pierden (no son acumulables indefinidamente)
- **Dependencia del reloj**: se basa en el reloj del sistema

**Mitigación**:
- Descubrir límites automáticamente desde las cabeceras
- Valores por defecto conservadores para plataformas desconocidas

### Alternativas consideradas

#### Ventana fija (reset en el límite de la hora)

**Pros**:
- Simple de implementar
- Fácil de entender

**Contras**:
- Comportamiento con picos: ráfagas al inicio de la ventana, sequía al final
- Injusto: la última petición antes del reset desperdicia la ventana completa

**Descartada**: el token bucket ofrece una experiencia más suave.

#### Registro de ventana deslizante

**Pros**:
- Limitación de tasa más precisa
- Sin ráfagas

**Contras**:
- Más memoria: hay que almacenar todas las marcas de tiempo de las peticiones
- Más CPU: hay que podar las marcas de tiempo antiguas

**Descartada**: el token bucket es más simple y suficiente para nuestro caso de uso.

#### Leaky bucket

**Pros**:
- Suaviza la tasa de peticiones

**Contras**:
- Menos intuitivo: basado en cola en lugar de en tokens
- Menos flexible: más difícil configurar la tolerancia a ráfagas

**Descartada**: el token bucket es más intuitivo para la limitación de tasa de APIs.

---

## ADR-005: Estrategia de caché multinivel {#adr-005}

**Estado**: Aceptada
**Fecha**: 2025-01-22
**Autores**: @idiomark-core-team

### Contexto

Las operaciones de obtención de los adaptadores son caras:
- Las llamadas a APIs tienen límites de tasa
- Los viajes de ida y vuelta por la red son lentos
- Algunas plataformas cobran por petición

**Problema**: ¿Cómo minimizar las llamadas redundantes a APIs?

### Decisión

Implementar **caché de dos niveles** (L1 + L2):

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

**Estrategia de clave de caché**: hash determinista de las opciones de obtención

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**TTL por defecto**: 1 hora (configurable por adaptador)

### Consecuencias

#### Positivas

- **Aceleración dramática**: los aciertos de caché son instantáneos frente a una llamada a la API
- **Menos presión sobre los límites de tasa**: menos llamadas reales a la API
- **Ahorro de costes**: menos llamadas a la API en plataformas de pago
- **Mejor UX**: respuestas más rápidas para consultas repetidas
- **Degradación elegante**: L1 funciona incluso si L2 no está disponible

#### Negativas

- **Riesgo de datos obsoletos**: los datos en caché pueden estar desactualizados
- **Uso de memoria**: la caché L1 consume memoria
- **Complejidad**: hay que gestionar la invalidación de la caché
- **Arranque en frío**: la primera petición sigue siendo lenta

**Mitigación**:
- TTL configurable
- API de invalidación manual de caché
- Precalentamiento de caché para consultas comunes

### Alternativas consideradas

#### Caché en memoria de un solo nivel

**Pros**:
- Implementación más simple
- Más rápida (sin búsqueda en L2)

**Contras**:
- Se pierde al reiniciar
- No se comparte entre procesos

**Descartada**: L2 aporta persistencia y compartición entre procesos que valen la complejidad.

#### Caché persistente de un solo nivel

**Pros**:
- Implementación más simple
- Los datos sobreviven a los reinicios

**Contras**:
- Más lenta que en memoria
- Mayor latencia

**Descartada**: L1 aporta una aceleración significativa para los datos calientes.

#### Sin caché

**Pros**:
- Datos siempre frescos
- Más simple

**Contras**:
- Mucho más lento
- Desperdicia límites de tasa
- Mala UX para consultas repetidas

**Descartada**: los beneficios de la caché son demasiado significativos para ignorarlos.

### Decisiones relacionadas

- [ADR-008](#adr-008): Caché en memoria con TTL
- [ADR-003](#adr-003): Adaptador base con caché integrada

---

## ADR-006: Zod para validación en tiempo de ejecución {#adr-006}

**Estado**: Aceptada
**Fecha**: 2025-01-25
**Autores**: @idiomark-core-team

### Contexto

Los archivos Idiomark son datos externos que deben validarse:
- Los archivos pueden estar malformados
- Las APIs externas pueden devolver datos inesperados
- Las respuestas de los LLM pueden no coincidir con el esquema esperado

**Problema**: ¿Cómo validar los datos en tiempo de ejecución?

### Decisión

Usar **Zod** para toda la validación en tiempo de ejecución:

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

**Uso generalizado**:

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### Consecuencias

#### Positivas

- **Seguridad de tipos**: validación en runtime + tipos de TypeScript desde la misma fuente
- **Errores detallados**: Zod proporciona mensajes de error claros
- **Componible**: los esquemas se pueden combinar
- **Inferencia**: derivar tipos de TypeScript a partir de los esquemas
- **Cero dependencias**: Zod es ligero

#### Negativas

- **Duplicación de esquemas**: hay que mantener tanto el esquema Zod como potencialmente las interfaces de TypeScript
- **Sobrecoste en runtime**: la validación añade tiempo de CPU
- **Curva de aprendizaje**: hay que aprender la API de Zod

**Mitigación**:
- Usar la inferencia de tipos para derivar los tipos desde los esquemas
- Cachear los resultados de validación donde el rendimiento importe

### Alternativas consideradas

#### Validación manual

**Pros**:
- Sin dependencias
- Control total

**Contras**:
- Mucho boilerplate
- Propenso a errores
- Mensajes de error inconsistentes

**Descartada**: los beneficios de Zod superan la dependencia.

#### io-ts

**Pros**:
- Estilo de programación funcional
- Más maduro

**Contras**:
- API más compleja
- Peores mensajes de error
- Menos popular

**Descartada**: Zod tiene mejor ergonomía y mensajes de error.

#### class-validator

**Pros**:
- Basado en decoradores
- Funciona con clases

**Contras**:
- Requiere class-transformer
- Muy cargado de decoradores
- No es type-first

**Descartada**: el enfoque schema-first de Zod es más limpio.

#### Sin validación en runtime

**Pros**:
- Lo más rápido
- Lo más simple

**Contras**:
- Fallos en runtime con datos malformados
- Posible corrupción silenciosa de datos

**Descartada**: los datos externos DEBEN validarse.

---

## ADR-007: Chunking para análisis de texto grande {#adr-007}

**Estado**: Aceptada
**Fecha**: 2025-02-01
**Autores**: @idiomark-core-team

### Contexto

Los LLM tienen límites de ventana de contexto:
- Claude 3: ~200k tokens (~750k caracteres)
- GPT-4: ~128k tokens (~500k caracteres)
- Los historiales de usuario grandes pueden exceder los límites

**Problema**: ¿Cómo analizar contenido mayor que la ventana de contexto del LLM?

### Decisión

Implementar **chunking inteligente** en los límites de las frases:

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

**Estrategia de análisis**:
1. Dividir el texto en límites de frase
2. Analizar cada chunk de forma independiente
3. Fusionar los resultados con ponderación de confianza
4. Manejar las regiones solapadas promediando

### Consecuencias

#### Positivas

- **Maneja tamaños arbitrarios**: puede analizar texto de cualquier tamaño
- **Preserva el contexto**: el solapamiento evita artefactos en los límites
- **Paralelizable**: los chunks pueden analizarse en paralelo
- **Calidad**: los límites de frase mantienen el significado

#### Negativas

- **Fusión compleja**: hay que combinar los resultados de forma inteligente
- **Duplicación por solapamiento**: parte del contenido se analiza dos veces
- **Coste**: más chunks = más llamadas a la API
- **Efectos de frontera**: los chunks pueden perder contexto entre frases

**Mitigación**:
- Tamaño de chunk configurable
- Fusión inteligente de resultados con ponderación de confianza
- Análisis de resumen tras el análisis por chunks

### Alternativas consideradas

#### Truncamiento

**Pros**:
- Simple
- No hace falta fusión

**Contras**:
- Pierde datos
- Análisis incompleto

**Descartada**: mejor analizar todos los datos que truncar.

#### Análisis en streaming

**Pros**:
- Sin necesidad de chunking
- Resultados en tiempo real

**Contras**:
- No soportado por la mayoría de los LLM
- Gestión de estado compleja

**Descartada**: los LLM aún no soportan entrada en streaming.

#### Muestreo

**Pros**:
- Más rápido que el análisis completo
- Menos llamadas a la API

**Contras**:
- Puede perder patrones importantes
- Imagen incompleta

**Descartada**: para el análisis de personalidad, la completitud importa más que la velocidad.

---

## ADR-008: Caché en memoria con TTL {#adr-008}

**Estado**: Aceptada
**Fecha**: 2025-02-01
**Autores**: @idiomark-core-team

### Contexto

El análisis con LLM es caro:
- Costes de API por petición
- Límites de tasa en los proveedores de LLM
- El mismo contenido puede analizarse varias veces

**Problema**: ¿Cómo cachear los resultados del análisis con LLM?

### Decisión

Implementar una **caché LRU en memoria con TTL** para el `PersonalityAnalyzer`:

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

**Estrategia de clave de caché**: hash del texto + opciones

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### Consecuencias

#### Positivas

- **Ahorro de costes dramático**: las consultas repetidas son gratis
- **Respuestas más rápidas**: los aciertos de caché son instantáneos
- **Menos presión sobre los límites de tasa**: menos llamadas a la API del LLM
- **Implementación simple**: sin dependencias externas

#### Negativas

- **Uso de memoria**: la caché crece con el uso
- **Resultados obsoletos**: el mismo texto puede producir resultados diferentes con el tiempo
- **Ligada al proceso**: no se comparte entre procesos
- **Se pierde al reiniciar**: la caché no persiste

**Mitigación**:
- El TTL garantiza frescura eventual
- API de invalidación manual
- Límites de tamaño de caché configurables

### Alternativas consideradas

#### Caché en Redis

**Pros**:
- Persiste entre reinicios
- Se comparte entre procesos
- Desalojo LRU integrado

**Contras**:
- Dependencia externa
- Latencia de red
- Coste de infraestructura

**Descartada**: excesivo para un CLI de proceso único. Se puede añadir más adelante si hace falta.

#### Sin caché

**Pros**:
- Resultados siempre frescos
- Más simple

**Contras**:
- Caro (costes del LLM)
- Lento
- Desperdicia límites de tasa

**Descartada**: los beneficios de coste y rendimiento son significativos.

#### Caché basada en archivos

**Pros**:
- Persiste entre reinicios
- Sin dependencias externas

**Contras**:
- Más lenta que en memoria
- Sobrecoste de I/O
- Problemas de acceso concurrente

**Descartada**: en memoria es suficiente para el caso de uso actual.

---

## ADR-009: Patrón de registro de adaptadores {#adr-009}

**Estado**: Aceptada
**Fecha**: 2025-02-05
**Autores**: @idiomark-core-team

### Contexto

Con más de 50 adaptadores previstos, necesitamos:
- Mecanismo de descubrimiento
- Monitoreo de salud
- Agregación de métricas
- Carga dinámica

**Problema**: ¿Cómo gestionar el ecosistema de adaptadores?

### Decisión

Implementar una clase **AdapterRegistry** central:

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

**JSON del registro**:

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

### Consecuencias

#### Positivas

- **Descubrimiento central**: un solo lugar para encontrar todos los adaptadores
- **Monitoreo de salud**: se puede comprobar la salud de los adaptadores
- **Carga dinámica**: cargar adaptadores bajo demanda
- **Agregación de métricas**: recoger métricas de todos los adaptadores
- **Testing fácil**: se puede simular el registro en los tests

#### Negativas

- **Punto único de fallo**: los problemas del registro afectan a todos los adaptadores
- **Complejidad adicional**: hay que mantener el registro
- **Sincronización**: el JSON del registro debe estar sincronizado con el código

**Mitigación**:
- Generación del registro desde el código
- Comandos CLI para la gestión del registro
- Validación al cargar

### Alternativas consideradas

#### Importación directa

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**Pros**:
- Simple
- Dependencia directa

**Contras**:
- Sin descubrimiento
- Sin monitoreo de salud
- Difícil de simular en tests

**Descartada**: el registro proporciona infraestructura esencial.

#### Sistema de plugins

**Pros**:
- Descubrimiento dinámico
- Autorregistro

**Contras**:
- Más complejo
- Preocupaciones de seguridad (código arbitrario)

**Descartada**: excesivo para el caso de uso de adaptadores.

---

## ADR-010: Formato de archivo Idiomark con firmas digitales {#adr-010}

**Estado**: Aceptada
**Fecha**: 2025-02-10
**Autores**: @idiomark-core-team

### Contexto

Los archivos Idiomark representan perfiles de personalidad. Los usuarios pueden:
- Compartir archivos Idiomark públicamente
- Verificar la autenticidad de los perfiles
- Detectar manipulación

**Problema**: ¿Cómo garantizar la integridad y autenticidad de los archivos Idiomark?

### Decisión

Añadir un campo opcional de **firma digital** al formato de archivo Idiomark:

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

**Proceso de firma**:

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

**Campo de firma opcional**: los archivos Idiomark funcionan sin firmas, pero los archivos firmados aportan garantías de autenticidad.

### Consecuencias

#### Positivas

- **Autenticidad**: los usuarios pueden verificar el creador del perfil
- **Integridad**: detectar cualquier manipulación del perfil
- **Confianza**: permite compartir perfiles de forma confiable
- **Opcional**: no rompe el flujo de trabajo existente
- **Estándar**: usa estándares criptográficos establecidos

#### Negativas

- **Gestión de claves**: los usuarios tienen que gestionar claves
- **Complejidad**: infraestructura criptográfica adicional
- **Curva de aprendizaje**: hay que entender el firmado
- **Recuperación**: perder las claves impide firmar archivos nuevos

**Mitigación**:
- Funcionalidad opcional (no requerida)
- Soporte de herramientas (comandos CLI de firma)
- Documentación sobre gestión de claves

### Alternativas consideradas

#### Solo hash

```typescript
hash: string; // SHA256 of content
```

**Pros**:
- Detecta manipulación
- Más simple
- Sin gestión de claves

**Contras**:
- No verifica la autenticidad
- Cualquiera puede recalcular el hash

**Descartada**: la firma aporta garantías de autenticidad.

#### Sin mecanismo de integridad

**Pros**:
- Más simple

**Contras**:
- Sin garantía de integridad
- Fácil manipular los perfiles

**Descartada**: la integridad es importante para los perfiles confiables.

#### Verificación con blockchain

**Pros**:
- Inmutable
- Descentralizada

**Contras**:
- Excesiva
- Costosa
- Compleja

**Descartada**: la criptografía tradicional es suficiente.

---

## ADR-011: Builds reproducibles {#adr-011}

**Estado**: ✅ Aceptada
**Fecha**: 2026-02-17
**Autores**: @idiomark-core-team

### Contexto

Idiomark es código abierto, pero los usuarios no pueden verificar que los paquetes npm publicados coincidan con el código fuente. Esto crea una brecha de confianza para la seguridad de la cadena de suministro.

### Decisión

Implementar builds reproducibles con configuración determinista y verificación criptográfica:

1. Configuración determinista de `tsup` y TypeScript
2. Manifiesto de build con hashes SHA-256 de todos los artefactos
3. Atestaciones SLSA vía GitHub Actions
4. Comando de verificación CLI (`idiomark verify @idiomark/core`)

### Implementación

- `tsup.config.base.ts` - Configuración de build determinista
- `scripts/verify-build.mjs` - Verificación del build y generación del manifiesto
- Ver [especificación completa del ADR-011](#adr-011)

### Consecuencias

#### Positivas

- Seguridad de la cadena de suministro: los usuarios pueden verificar la integridad del paquete
- Confianza por defecto: los paquetes publicados coinciden exactamente con el código fuente
- Pista de auditoría: cada lanzamiento tiene prueba criptográfica

#### Negativas

- Sin minificación: tamaños de bundle mayores
- Complejidad de build: se requieren scripts adicionales
- Orden estricto: los builds deben ocurrir en un entorno consistente

### Especificación completa

Ver [especificación completa del ADR-011](#adr-011)

---

## ADR-012: Secreto directo (Double Ratchet) {#adr-012}

**Estado**: ✅ Aceptada
**Fecha**: 2026-02-17
**Autores**: @idiomark-core-team

### Contexto

El cifrado simétrico actual con claves estáticas implica que el compromiso de una clave expone todos los datos históricos y futuros. Para un protocolo de identidad que maneja perfiles de personalidad sensibles, el secreto directo es esencial.

### Decisión

Implementar el algoritmo Double Ratchet (Signal Protocol) para el cifrado basado en sesiones:

1. Intercambio de claves Diffie-Hellman X25519
2. Derivación de clave por mensaje con borrado automático
3. Jerarquía de clave raíz, clave de cadena y clave de mensaje
4. Soporte para entrega de mensajes fuera de orden

### Implementación

- `packages/core/src/crypto/ratchet.ts` - Implementación Double Ratchet (16 tests ✅)
- `packages/sync/src/secure-sync.ts` - Wrapper SecureSyncSession (17 tests ✅)
- Dependencia `@noble/curves` para X25519
- Ver [especificación completa del ADR-012](#adr-012)

### Consecuencias

#### Positivas

- Secreto directo: las claves comprometidas no exponen mensajes históricos
- Seguridad pos-compromiso: la seguridad puede recuperarse tras un compromiso
- Algoritmo estándar: basado en el probado Signal Protocol

#### Negativas

- Complejidad: significativamente más complejo que el cifrado simétrico
- Gestión de estado: hay que persistir y proteger el estado del ratchet
- Sobrecoste de rendimiento: operaciones DH por cada paso del ratchet

### Especificación completa

Ver [especificación completa del ADR-012](#adr-012)

---

## Plantilla de ADR

Al crear un nuevo ADR, usa esta plantilla:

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

## Mantenimiento de los ADR

### Cambios de estado

Los ADR pueden cambiar de estado:

- **Propuesta** → **Aceptada**: decisión aprobada
- **Aceptada** → **Obsoleta**: decisión ya no recomendada pero aún válida
- **Aceptada** → **Sustituida**: reemplazada por un nuevo ADR (referenciar el nuevo ADR)

### Actualizar ADRs

Si una implementación difiere de un ADR:
1. Actualizar el ADR para reflejar la realidad
2. Añadir una nota explicando la desviación
3. Si la desviación es significativa, crear un nuevo ADR

### Retirar ADRs

Los ADR nunca se eliminan. Al retirarlos:
1. Marcar el estado como **Obsoleto** o **Sustituido**
2. Añadir una nota sobre el reemplazo
3. Conservarlos como referencia histórica

---

**Para preguntas sobre estas decisiones, por favor abre un issue o una discusión.**
