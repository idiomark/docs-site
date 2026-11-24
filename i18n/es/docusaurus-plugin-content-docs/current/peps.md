# PEPs — Protocolos de extensión de Idiomark

Los PEPs son protocolos de extensión que amplían el núcleo de Idiomark para casos de uso específicos.

## ¿Qué es un PEP?

Un PEP (Idiomark Enhancement Proposal) es un módulo especializado que:
- Extiende Idiomark para un dominio o caso de uso concreto
- Tiene su propio servidor de API (para aislarlo)
- Utiliza el paquete central `@idiomark/core`
- Puede habilitarse/deshabilitarse de forma independiente

## PEPs actuales

| PEP | Puerto | Propósito | Estado |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | Roasts de personalidad de redes sociales | ✅ Activo |
| **IdiomarkD** | 4000 | Análisis de código para desarrolladores | ✅ Activo |

## Idiomark-Fun

**Propósito:** Generar roasts de personalidad entretenidos a partir de datos de redes sociales.

**Acceso:**
- Web: [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API: `http://localhost:3002`

**Ejemplo:**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**Documentación:** [Whitepaper de Idiomark-Fun](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**Propósito:** Analizar patrones de comportamiento de desarrolladores a partir de muestras de código.

**Acceso:**
- Web: [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API: `http://localhost:4000`

**Ejemplo:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**Documentación:** [Documentación de IdiomarkD](/idiomarkd)

## Arquitectura {#architecture}

```
┌─────────────────────────────────────────────────────────────────┐
│                        Idiomark Ecosystem                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Next.js Frontend (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## ¿Por qué servidores separados?

| Aspecto | Beneficio de aislamiento |
|--------|-------------------|
| **Aislamiento de fallos** | Un fallo de un PEP no afecta a la API principal |
| **Límites de tasa** | Los límites de APIs externas quedan aislados |
| **Carga de trabajo** | Las tareas pesadas de CPU no bloquean la API principal |
| **Rollback** | Se puede deshabilitar un PEP sin afectar a los usuarios |
| **Escalado** | Escalar los PEPs de forma independiente |

## Ejecutar todos los PEPs

```bash
# Terminal 1: Main web app
cd web && pnpm dev

# Terminal 2: Main API (optional if using web app only)
cd packages/api && pnpm dev

# Terminal 3: Idiomark-Fun
cd packages/api && pnpm dev  # or dedicated Idiomark-Fun server

# Terminal 4: IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## Crear un nuevo PEP

1. Crear el paquete en `packages/your-pep/`
2. Añadirlo al workspace en el `package.json` raíz
3. Usar `@idiomark/core` para la funcionalidad compartida
4. Crear el servidor de API con Hono
5. Añadir la página de frontend en `web/app/playground/your-pep/`
6. Añadir el enlace de navegación en `web/components/navigation.tsx`
7. Documentarlo en `docs-site/docs/`

## Especificación de PEP

Todos los PEPs deben:

1. **Usar el framework Hono** por consistencia
2. **Incluir el endpoint `/health`** para monitorización
3. **Implementar límites de tasa** como protección
4. **Soportar CORS** para acceso web
5. **Devolver errores JSON** con `{ error: string, statusCode: number }`
6. **Usar versionado semántico** en las respuestas de la API

Ejemplo de servidor PEP:

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // Process data
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## Relacionados

- [Catálogo de servicios](service-catalog.md)
- [Referencia de la API](api-reference.md)
- [Estándares de ingeniería](engineering/standards.md)
