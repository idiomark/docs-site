# Idiomark-Fun V0: White Paper

**Fecha:** 2026-02-14
**Versión:** 0.1.0
**Estado:** Publicado

---

## Resumen ejecutivo

Idiomark-Fun V0 es una aplicación web ligera y sin estado que genera perfiles de personalidad a partir de datos públicos de GitHub y Twitter. Diseñada como una rampa de acceso viral al ecosistema Idiomark, aporta valor inmediato mediante exportaciones de cartas de personaje compatibles con Silly Tavern, a la vez que muestra la potencia de la infraestructura Idiomark subyacente.

**Características clave:**

- **Herramienta de acuñación, no plataforma** - Los usuarios crean perfiles y se van (sin cuentas, sin persistencia)
- **Solo datos públicos** - Extracción ética de fuentes disponibles públicamente
- **Exportación multiformato** - Cartas de Silly Tavern, archivos Idiomark, system prompts, resúmenes en markdown
- **Capa de diversión** - Insights juguetones de "roast me" y datos curiosos de personalidad que impulsan la participación
- **Arquitectura sin estado** - Sin base de datos, rate limiting efímero, despliegue serverless

---

## Planteamiento del problema

### El desafío

Idiomark representa un formato potente y extensible para capturar y compartir perfiles de personalidad. Sin embargo, existen varias barreras para la adopción masiva:

1. **Percepción de complejidad** - Los protocolos técnicos resultan intimidantes para usuarios casuales
2. **Falta de valor inmediato** - "Instala esta herramienta CLI" tiene poca viralidad
3. **Sin prueba social** - Los usuarios no pueden mostrar fácilmente los resultados a sus amigos
4. **Falta el factor divertido** - La documentación seria no impulsa el compartir orgánico

### La oportunidad

Los entusiastas de la IA y los frikis tecnológicos disfrutan con las herramientas de análisis de personalidad (p. ej., tendencias de "roast me", hilos virales de Twitter). Una experiencia ligera y divertida que:

- **Extracción rápida** - Completa en &lt;30 segundos
- **Escribible por humanos** - Edición manual posible
- Entrega resultados compartibles de inmediato
- Se integra con herramientas de IA existentes (Silly Tavern, Cursor, VS Code)
- No requiere ninguna configuración ni creación de cuenta

...serviría como una **puerta de entrada** ideal al ecosistema Idiomark más amplio.

---

## Filosofía de diseño

### Principios núcleo

**1. Acuñar, no acumular**

No estamos construyendo una plataforma. Estamos construyendo una **máquina de acuñar** archivos Idiomark. Los usuarios llegan, generan un perfil, descargan el archivo y se van. Sin persistencia, sin funciones sociales, sin razón para volver salvo acuñar otro perfil.

**2. Solo datos públicos**

Toda la extracción de personalidad proviene de datos disponibles públicamente:

- **GitHub:** Repositorios públicos, commits, issues, pull requests, discusiones
- **Twitter:** Tuits y respuestas públicas

No se accede a ningún dato privado. No se requieren claves API de los usuarios. Divulgación clara en todo momento.

**3. Sin estado por defecto**

La aplicación no tiene concepto de cuentas de usuario:

- Sin base de datos de perfiles
- Sin autenticación más allá del rate limiting
- Sin gestión de sesiones
- Las URLs de compartición expiran tras 24 horas (solo almacenamiento efímero)

**4. Diversión primero, técnica después**

La capa de "diversión" no es un añadido posterior — es el producto principal:

- Los roasts se basan en patrones pero se sienten personalizados
- Los datos curiosos derivan de anomalías estadísticas reales
- El "medidor de picante" ofrece una valoración de personalidad instantánea
- Los visuales son juguetones (animaciones, emoji, gradientes)

Esto impulsa la viralidad mientras la implementación técnica demuestra las capacidades de Idiomark.

**5. Portabilidad de las exportaciones**

Los usuarios no deberían quedar encerrados en nuestro formato. Cada formato de exportación está diseñado para funcionar en otros sitios:

- **Cartas de Silly Tavern** - Cumplimiento total de la especificación V2/V3 con el namespace `extensions.idiomark`
- **System prompts** - Pegar en Cursor, VS Code, cualquier interfaz LLM
- **Archivos Idiomark** - Formato de protocolo estándar para herramientas futuras
- **Markdown** - Compatible con README de GitHub, compartible en cualquier parte

---

## Arquitectura técnica

### Visión general del sistema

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

### Arquitectura de componentes

#### Frontend (`@idiomark/fun-web`)

**Framework:** Next.js 14 (App Router)
**Estilos:** Tailwind CSS + componentes shadcn/ui
**Animaciones:** Framer Motion
**Despliegue:** Vercel Edge (región iad1)

**Componentes:**

- `MintForm` - Selección de fuente (GitHub/Twitter) + entrada de consulta
- `LoadingState` - Spinner animado con mensajes rotativos
- `ResultDisplay` - Interfaz de exportación con pestañas: roast, datos, descargas
- `PersonalityRadar` - Visualización de gráfico radar basada en canvas

**Flujo de datos:**

1. El usuario envía el formulario → POST a `/api/mint`
2. La API devuelve los datos de personalidad → Se almacenan en `localStorage`
3. Redirección a `/result/[id]` → Se recuperan de localStorage
4. Se muestran los resultados con opciones de exportación

Sin almacenamiento de sesiones en el servidor. Los resultados viven solo en la memoria del navegador.

#### Backend (`@idiomark/fun-api`)

**Framework:** Next.js Route Handlers
**Runtime:** Vercel Edge Functions
**Rate Limiting:** Map en memoria (desarrollo), Upstash Redis (producción)
**Proveedor LLM:** Mock (desarrollo), Anthropic/OpenAI (producción)

**Endpoint de la API:** `POST /api/mint`

**Esquema de petición:**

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

**Esquema de respuesta:**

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

#### Generadores de la capa de diversión

**Generación de roasts** (`lib/roasts.ts`)

Coincidencia basada en patrones sobre rasgos de personalidad:

- **Formalidad baja (&lt;0.3)** → Chistes casual/shorts
- **Formalidad alta (&gt;0.7)** → Chistes formal/rígido
- **Uso intensivo de emoji** → "Is this a commit or a rave?"
- **Sarcasmo alto (&gt;0.7)** → "Your commits have negative sincerity"
- **Mayúsculas excesivas** → "YOUR CODE IS SO LOUD!!!"

Cálculo del picante:

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**Generación de datos curiosos** (`lib/fun-facts.ts`)

Detección de anomalías estadísticas:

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

#### Formateadores de exportación

**Carta de Silly Tavern** (`lib/exporters/tavern-card.ts`)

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

**Decisión de diseño clave:** El campo `extensions` es obligatorio en la especificación V2/V3 y está diseñado explícitamente para datos específicos de la aplicación. Al namespacar bajo `idiomark`, prevenimos conflictos a la vez que garantizamos que todos los datos Idiomark viajan con la carta.

**System Prompt** (`lib/exporters/system-prompt.ts`)

Inyección de personalidad formateada para LLM:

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

Esto permite a los usuarios pegarlo en Cursor, extensiones de VS Code o cualquier interfaz LLM para obtener "a sí mismos como un pair programmer de IA".

---

## Flujo de datos y privacidad

### Pipeline de extracción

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

### Estrategia de rate limiting

**Almacén en memoria** (desarrollo):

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

**Recomendación para producción:** Upstash Redis con TTL de 5 minutos por dirección IP.

**Límites:**

- 10 peticiones por minuto por IP
- El error de rate limit incluye los segundos de `retry_after`
- Sin margen de ráfaga (previene abusos)

### Garantías de privacidad

**NO almacenamos:**

- ❌ Perfiles de personalidad generados
- ❌ Consultas de usuario (qué usernames se buscaron)
- ❌ Direcciones IP más allá de la ventana de rate limit (TTL de 5 min)
- ❌ Cualquier correlación entre peticiones

**SÍ almacenamos:**

- ✅ Contadores de rate limit (efímeros, solo basados en IP)
- ✅ Cargas útiles de URLs de compartición (cifradas, expiración de 24 horas)

**Divulgación de datos públicos:**
Mensajería clara en la página de inicio:

- Insignia "Sin cuenta"
- Insignia "Sin tracking"
- Insignia "Solo datos públicos"
- Sección de FAQ explicando las fuentes de datos

---

## Puntos de integración

### Silly Tavern

**Formato:** Character Card V2/V3 vía `extensions.idiomark`
**Compatibilidad:** 100 % - funciona en todos los clientes Tavern modernos
**Flujo de usuario:** Descargar carta → Importar carta → Datos Idiomark completos en el campo extensions
**Namespacing:** `extensions.idiomark.*` previene conflictos

### Extensiones de Cursor / VS Code

**Formato:** System prompt en texto plano
**Compatibilidad:** Cualquier interfaz LLM que acepte instrucciones personalizadas
**Flujo de usuario:** Copiar prompt → Pegar en ajustes → La IA modela tu personalidad
**Ventaja:** Utilidad inmediata sin importar archivos

### Herramientas Idiomark futuras

**Formato:** Archivo JSON estándar Idiomark 1.0.0
**Compatibilidad:** Cualquier herramienta futura que implemente la especificación Idiomark
**Flujo de usuario:** Descargar archivo Idiomark → Importar en la herramienta futura
**Extensibilidad:** Objeto de personalidad completo con metadatos

### Compartición social

**Formato:** Resumen en markdown con secciones estilizadas con emoji
**Compatibilidad:** READMEs de GitHub, redes sociales, foros
**Flujo de usuario:** Copiar markdown → Pegar en cualquier parte → Perfil visual
**Viralidad:** Fácil compartir capturas/texto para la participación de "roast me"

---

## Estado de implementación

### Completado (V0)

✅ **Infraestructura**

- Estructura monorepo (`@idiomark/fun-web`, `@idiomark/fun-api`)
- Next.js 14 con App Router
- Librería de componentes shadcn/ui
- Animaciones con Framer Motion
- Configuración de despliegue en Vercel

✅ **API**

- Endpoint `/api/mint` con rate limiting
- Integración del adaptador de GitHub
- PersonalityAnalyzer con proveedor mock
- Generadores de la capa de diversión (6 patrones de roast, 5 generadores de datos)
- 4 formateadores de exportación (Tavern, Idiomark, system prompt, markdown)

✅ **Frontend**

- Formulario de acuñación (selección de fuente GitHub/Twitter)
- Animaciones de carga con mensajes rotativos
- Visualización de resultados con exportaciones en pestañas
- Visualización de gráfico radar de personalidad
- Animaciones de entrada con Framer Motion

✅ **Testing**

- Más de 75 tests entre API, generadores y formateadores
- Cobertura de tests del rate limiter
- Cobertura de patrones de roast para todos los tipos de personalidad

### Aplazado (V1+)

❌ **Adaptador de Twitter** - Requiere implementación de OAuth
❌ **Función de comparación** - Comparación de personalidades lado a lado
❌ **Leaderboards** - Personalidades más extremas por rasgo
❌ **Perfiles persistentes** - Cuentas de usuario e historial
❌ **Integración LLM real** - Actualmente proveedor mock
❌ **Metadatos PNG** - Datos del personaje incrustados en la descarga
❌ **Fuente Reddit** - Extracción de posts/comentarios públicos
❌ **Comunidad "roast my code"** - Funciones sociales alrededor de la capa de diversión

---

## Métricas de éxito

### Objetivos de V0

| Métrica          | Objetivo       | Método de medición                           |
| ---------------- | -------------- | -------------------------------------------- |
| Tasa de finalización | `>80%`     | (generaciones exitosas / llamadas totales a la API) |
| Tasa de compartición | `>30%`     | (exportaciones con descarga / generaciones totales) |
| Descargas Tavern | `>50%`         | (formato carta Tavern / todas las descargas) |
| Tiempo de acuñación | &lt;45 segundos | (tiempo medio de extracción)             |
| Visitas repetidas | &gt;10%       | (clics en "Create another" / visitas totales) |

### Indicadores virales

- Compartidos en redes sociales (Twitter, Reddit, Discord)
- Hilos de "roast me" que referencian Idiomark-Fun
- Adopción por la comunidad de Silly Tavern
- Estrellas de GitHub en el repositorio

---

## Hoja de ruta futura

### V0.X (mejoras iterativas)

**Corto plazo** (post-lanzamiento):

- Test A/B de mensajes de roast para calidad
- Añadir más patrones de roast (actual: 6)
- Implementar llamadas LLM reales (reemplazar el mock)
- Arreglar bugs visuales reportados por usuarios
- Añadir exportación PNG con metadatos incrustados
- Optimizar la experiencia móvil

### V1 (características de plataforma)

**Medio plazo** (tras demostrar valor V0):

- Cuentas de usuario con historial de perfiles
- Herramienta de comparación ("mi personalidad frente a la tuya")
- Leaderboards (el más sarcástico, el más formal, etc.)
- Integración de fuente Twitter
- Integración de fuente Reddit
- Progreso de extracción en tiempo real

### V2 (expansión del ecosistema)

**Largo plazo** (cuando el ecosistema madure):

- Apps móviles nativas (iOS/Android)
- Apps de escritorio (Electron/Tauri)
- Extensión de navegador (personalidad de un clic desde el perfil de GitHub)
- Extensión de VS Code (code review personalizado)
- Integración con Cursor (nativa, no copiar-pegar)
- Mejoras del protocolo Idiomark (aprender del uso)

---

## Conclusión

Idiomark-Fun V0 representa un **producto viable mínimo** diseñado para abordar las barreras de adopción de Idiomark mediante:

1. **Reducir la fricción** - Experiencia de 30 segundos, sin cuentas
2. **Crear valor** - Múltiples formatos de exportación de utilidad inmediata
3. **Impulsar la participación** - La capa de diversión inspira compartición orgánica
4. **Mostrar la tecnología** - La integración con Silly Tavern demuestra el poder de Idiomark

Al priorizar **el archivo por encima del servicio**, construimos hacia un futuro donde los archivos Idiomark fluyen libremente entre herramientas, mientras V0 sirve como el punto de entrada amigable y accesible.

**El producto es el archivo Idiomark. Nosotros solo somos la ceca.**

---

**Versión del documento:** 0.1.0
**Última actualización:** 2026-02-14
**Autores:** Idiomark Contributors
**Licencia:** BUSL 1.1
