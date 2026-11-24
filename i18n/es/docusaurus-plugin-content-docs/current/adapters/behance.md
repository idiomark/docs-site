---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Adaptador de Behance para la extracción de Idiomark mediante web scraping.

## Nota importante

**Behance no dispone de una API pública.** Este adaptador utiliza web scraping para extraer señales relevantes para la personalidad de los perfiles públicos de Behance. El adaptador:

- Usa límites de tasa conservadores para evitar bloqueos
- Implementa caché inteligente para minimizar las peticiones
- Gestiona el parseo de HTML con alternativas ante cambios de estructura
- Respeta robots.txt y las mejores prácticas

Úsalo con responsabilidad y ten en cuenta que el scraping puede violar los Términos de Servicio de Behance. Este adaptador está pensado solo con fines educativos y de investigación.

## Características

- **Perfil de usuario**: nombre visible, bio, ubicación, habilidades, información de empleo
- **Proyectos**: trabajos creativos con descripciones, etiquetas, herramientas, campos y estilos
- **Comentarios**: feedback y discusiones sobre los proyectos
- **Colecciones**: colecciones de proyectos curadas por temática
- **Métricas de interacción**: vistas, appreciations, comentarios, seguidores
- **Señales creativas**: preferencias de color, uso de herramientas, patrones de estilo
- **Datos de colaboración**: análisis de proyectos en equipo frente a trabajo individual

## Autenticación

El adaptador de Behance usa autenticación basada en nombre de usuario (solo perfiles públicos).

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie for authenticated requests
})
```

## Límites de tasa

Como Behance no tiene API oficial, el adaptador implementa límites de tasa conservadores:

- **Por defecto**: 30 peticiones por minuto
- **Configurable**: ajústalo mediante la opción `requestsPerMinute`
- **Espera automática**: hace pausas al acercarse a los límites
- **Respeta las respuestas 429**: espera y reintenta ante errores de límite de tasa

**Advertencia**: el scraping agresivo puede provocar baneos de IP o restricciones de cuenta. Usa siempre la tasa mínima necesaria.

## Uso

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Conservative limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authenticate (verifies profile exists)
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })

// Extract personality signals specifically from Behance data
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## Opciones de configuración

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Default: 3
  retryDelay?: number        // Default: 1000ms
  requestTimeout?: number    // Default: 30000ms
  userAgent?: string        // Custom user agent
  respectRateLimit?: boolean // Default: true
  requestsPerMinute?: number // Default: 30
  cacheEnabled?: boolean     // Default: true
}
```

## Tipos de datos

| Tipo | Descripción |
|------|-------------|
| `profile` | Información del perfil de usuario, bio, habilidades |
| `project` | Proyectos creativos con descripciones y metadatos |
| `comment` | Comentarios y discusiones sobre los proyectos |
| `collection` | Colecciones curadas de proyectos |

## Señales de personalidad

El adaptador extrae señales de personalidad específicas relevantes para los profesionales creativos:

### Indicadores de creatividad
- **Etiquetas y campos**: dominios de especialización (UI/UX, ilustración, branding, etc.)
- **Herramientas**: dominio de software (Photoshop, Illustrator, Figma, etc.)
- **Estilos**: preferencias de estilo visual
- **Preferencias de color**: colores dominantes en el trabajo

### Estilo de trabajo
- **Freelance frente a empresa**: preferencia de empleo
- **Ratio de colaboración**: proyectos en equipo frente a individuales
- **Volumen de proyectos**: frecuencia de producción
- **Interacción**: cómo responde la audiencia al trabajo

### Análisis de habilidades
- **Habilidades principales**: dominios de especialización destacados
- **Dominio de herramientas**: experiencia con software
- **Dominios creativos**: especializaciones de industria

### Presencia social
- **Número de seguidores**: tamaño de la audiencia
- **Tasa de interacción**: vistas/appreciations por proyecto
- **Actividad de comentarios**: interacción con la comunidad

## Métodos de la API

### Métodos principales
- `authenticate()` - Verifica que el perfil existe y es accesible
- `fetchData(options)` - Obtiene todos los datos relevantes para el análisis de personalidad
- `normalize(raw)` - Normaliza el contenido en bruto al formato estándar

### Obtención de datos
- `fetchUserProfile()` - Obtiene la información del perfil de usuario
- `fetchProjects(options)` - Obtiene los proyectos creativos del usuario
- `fetchProjectComments(options)` - Obtiene los comentarios en los proyectos
- `fetchCollections(options)` - Obtiene las colecciones curadas
- `extractPersonalitySignals()` - Extrae los datos de personalidad específicos de Behance

### Utilidades
- `extractRawText(options)` - Extrae texto en bruto para análisis
- `healthCheck()` - Comprueba si el perfil es accesible
- `reset()` - Limpia la caché y restablece el estado
- `getMetrics()` - Obtiene estadísticas de peticiones/caché
- `dispose()` - Libera los recursos

## Limitaciones

1. **Sin API oficial**: todos los datos se obtienen por scraping de páginas públicas
2. **Sensible a la tasa**: puede provocar bloqueos si se usa de forma agresiva
3. **Cambios de estructura**: los cambios en la estructura del HTML pueden romper el scraping
4. **Contenido autenticado**: el contenido privado/restringido no es accesible
5. **Contenido dinámico**: parte del contenido carga vía JavaScript y puede omitirse

## Buenas prácticas

1. **Usa límites conservadores**: empieza con 10-20 peticiones por minuto
2. **Habilita la caché**: reduce las peticiones duplicadas
3. **Gestiona los errores con elegancia**: los perfiles pueden ser privados o haberse eliminado
4. **Vigila los bloqueos**: observa las respuestas 429 o 403
5. **Respeta la privacidad**: solo obtén datos de perfiles públicos
6. **Añade pausas**: espacia las peticiones en el tiempo

## Aviso legal

El web scraping puede violar los Términos de Servicio de Behance. Este adaptador se ofrece para:

- Fines educativos
- Investigación sobre datos disponibles públicamente
- Uso personal sobre tu propio perfil

**Siempre:**
- Consulta los ToS de Behance antes de usarlo
- Respeta robots.txt
- Usa los límites de tasa mínimos necesarios
- Considera usar las APIs oficiales cuando estén disponibles

## Ejemplo: flujo completo

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Check accessibility
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Extract personality signals
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Analyze creative style
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Fetch detailed content
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Extract text for NLP analysis
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## Privacidad de los datos

Este adaptador solo accede a:
- Información de perfiles públicos
- Proyectos compartidos públicamente
- Comentarios y discusiones públicos

No se accede a ningún contenido privado o autenticado.

## Resolución de problemas

### Perfil no encontrado
- Verifica que el nombre de usuario es correcto
- Comprueba si el perfil es público
- Confirma que la cuenta está activa

### Límites de tasa
- Reduce `requestsPerMinute`
- Habilita la caché
- Añade pausas entre lotes

### Datos ausentes
- Parte del contenido carga dinámicamente (JavaScript)
- El contenido restringido/privado es inaccesible
- La estructura del HTML puede haber cambiado

### Problemas de compilación
```bash
cd packages/adapters/behance
npm install
npm run build
```

## Licencia

BUSL 1.1

## Contribuir

Al modificar este adaptador:

1. Prueba el comportamiento de los límites de tasa
2. Verifica el parseo de HTML con varios perfiles
3. Añade alternativas ante cambios de estructura
4. Actualiza la documentación con las funcionalidades nuevas
5. Prueba tanto con perfiles activos como inactivos

## Recursos

- [Behance](https://www.behance.net/)
- [Adobe Behance Terms](https://www.behance.net/terms)
- [Idiomark Docs](/)

## Adaptadores relacionados

- `@idiomark/adapter-dribbble` - Plataforma creativa similar
- `@idiomark/adapter-github` - Para portfolios de desarrolladores
- `@idiomark/adapter-linkedin` - Para perfiles profesionales
