# Documento de diseño de Idiomark Connect

**Fecha:** 2026-02-12
**Estado:** Visión / exploración de diseño
**Autor:** Idiomark Team

## Resumen ejecutivo

Idiomark Connect es un protocolo de "sync de personalidad" - actualiza tu personalidad digital una vez, propágala en todas partes. Piénsalo como "OAuth para personalidades" - tecnología a nivel de infraestructura que se convierte en el estándar de cómo la IA representa y gestiona portablamente los perfiles de personalidad.

## El problema

### Para desarrolladores
- Despliegas 10 agentes en distintas plataformas
- Cada uno necesita configuración de personalidad
- Quieres actualizar la voz de marca UNA VEZ y que se propague a todas partes

### Para humanos
- Tu personalidad evoluciona
- Tu conocimiento se actualiza
- Tus preferencias cambian
- ¿Por qué actualizar manualmente 50 servicios de IA distintos?

## La solución

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## Arquitectura del producto

### Tres capas

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### Componentes núcleo

**1. Idiomark Registry** (el "GitHub de las personalidades")
- Aloja archivos .idiomark pública o privadamente
- Historial de versiones (personality_v1, personality_v2...)
- Descubribilidad (búsqueda, navegación, categorías)
- Webhooks que notifican a las apps conectadas cuando la personalidad se actualiza

**2. Idiomark Sync** (el "Dropbox de las personalidades")
- Push en tiempo real a todas las apps conectadas cuando actualizas tu .idiomark
- Opcional - no requerido para el protocolo núcleo
- API simple: `POST /sync` → todos los suscriptores reciben la actualización

**3. SDKs de Idiomark Connect**
- Integración de 5 minutos para cualquier app
- JavaScript, Python, Go, Rust
- Hooks en frameworks de IA populares (LangChain, Vercel AI SDK, etc.)

## La función "Úsame, aquí está mi dinero"

### Idiomark Connect - sync de personalidad en vivo

**Antes:**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**Después:**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### Integración para desarrolladores (5 minutos)

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## Capa social - Idiomark Social (gratis, motor de crecimiento viral)

Las funciones sociales sirven como el tier gratuito que impulsa la adopción.

### Círculos y permisos

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### Casos de uso

**Regalar**
- Ver qué quieren realmente tus amigos según sus preferencias en evolución
- Evitar regalos que no encajan con sus valores
- Conocer sus intereses actuales (no de hace 3 años)

**Registros de eventos de vida**
- Registros de bebé que encajan con tu estilo de vida y valores
- Registros de boda que no son genéricos
- Registros de graduación para objetivos profesionales reales

**Planificación de eventos**
- Planificar fiestas de cumpleaños que encajen con su onda
- Viajar juntos sin hacer 100 preguntas
- Preparación de colaboración antes de los kickoffs de proyecto

## Estrategia de monetización

**Enfoque:** estilo Elon - construir algo útil, cobrar directamente. Sin anuncios. Sin venta de datos.

| Tier | Precio | Características |
|------|-------|----------|
| **Free** | $0 | Archivos .idiomark manuales, solo CLI, funciones sociales |
| **Connect** | $20/mes | Sync, webhooks, registro, versionado |
| **Teams** | $99/mes | Múltiples perfiles, analítica, colaboración de equipo |
| **Enterprise** | Personalizado | SSO, SLA, opciones self-hosted |

## Mercados objetivo

### Principal: desarrolladores
- Constructores de agentes
- Desarrolladores de juegos (personalidades de NPCs)
- Desarrolladores de aplicaciones de IA
- Equipos de marca gestionando presencia con IA

### Secundario: autores y creadores
- Escritores de ficción construyendo voces de personaje consistentes
- Desarrolladores de juegos diseñando NPCs
- Creadores de contenido gestionando la voz de marca

### Terciario: usuarios sociales
- Regaladores que quieren ser detallistas
- Planificadores de eventos
- Gente a la que le importa la personalización

## Requisitos técnicos

### Para Idiomark (ya existe)
- ✅ Formato de archivo (.idiomark)
- ✅ Extracción de redes sociales
- ✅ Validación
- ✅ Framework de adaptadores

### Para Idiomark Connect (por construir)
- Servicio de registro (hosting, versionado)
- Servicio de sync (webhooks, actualizaciones en tiempo real)
- SDKs (JS, Python, Go, Rust)
- Autenticación y permisos

### Para Idiomark Social (por construir)
- Grafo social (círculos, permisos)
- Funciones de descubrimiento (búsqueda, navegación)
- Integraciones de registro (regalos, eventos)

## Métricas de éxito

- Adopción por desarrolladores (instalaciones de SDKs)
- Archivos .idiomark en la naturaleza (recuento del registro)
- Aplicaciones conectadas (integraciones)
- Engagement social (círculos, compartidos)
- Ingresos (suscripciones Connect)

## Próximos pasos

1. **MVP**: Registro + sync básico + SDK de JS
2. **Integraciones**: 2-3 apps insignia (Cursor, plugin de ChatGPT, game engine)
3. **Capa social**: Círculos, permisos, sugerencias de regalos
4. **Funciones enterprise**: SSO, self-hosted, SLAs

## Declaración de visión

> "Estamos construyendo un trozo de infraestructura que nos sobrevivirá - un protocolo que se convierte en el estándar de cómo la IA representa y gestiona la personalidad. Como el TCP/IP de la identidad, Idiomark se convierte en la capa fundacional que todas las aplicaciones de IA dan por sentada."

---

*Este documento recoge la visión inicial y la exploración de diseño de Idiomark Connect. Los detalles de implementación se refinarán a medida que el proyecto avance.*
