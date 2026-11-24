# Framework de adaptadores de gaming

Adaptadores de Idiomark para extraer datos de personalidad de plataformas de gaming y juegos.

## Resumen {#overview}

El framework de gaming proporciona adaptadores para analizar el comportamiento de los jugadores, los patrones de comunicación y las preferencias de juego en múltiples plataformas:

| Plataforma | Categoría | Fuentes de datos | Estado |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | Sandbox | Logs del servidor, chat, estadísticas | ✅ Estable |
| [Roblox](./adapters/roblox.md) | MMO | Perfil de usuario, juegos, amigos | ✅ Estable |
| [VRChat](./adapters/vrchat.md) | VR/Social | Perfil, mundos, chat | ✅ Estable |
| [Fortnite](./adapters/fortnite.md) | Battle Royale | Estadísticas de jugador, historial de partidas | ✅ Estable |

## Señales de personalidad extraídas

Todos los adaptadores de gaming extraen señales de personalidad consistentes:

### Análisis del estilo de juego

| Estilo | Descripción | Plataformas |
|--------|-------------|------------|
| **Constructor** | Construcción creativa, enfoque en diseño | Minecraft, Roblox |
| **Luchador** | Orientado al combate, competitivo | Fortnite, Minecraft (PvP) |
| **Explorador** | Descubrimiento, enfoque en aventura | Minecraft, VRChat |
| **Social** | Multijugador, impulsado por la comunidad | Roblox, VRChat, Minecraft |
| **Creador** | Creación de contenido, avatares, mundos | Roblox, VRChat, Minecraft |

### Dimensiones de valores

| Valor | Indicadores | Caso de uso |
|-------|-----------|----------|
| **Cooperación** | Ayudar a otros, trabajo en equipo, compartir | Comportamiento en juegos multijugador |
| **Creatividad** | Construir, diseñar, personalizar | Selección de avatar, creación de mundos |
| **Liderazgo** | Guiar a otros, organizar | Liderar escuadrones, organizar eventos |
| **Exploración** | Descubrimiento, variedad | Juegos nuevos, diversidad de mundos |
| **Competitividad** | Tasa de victorias, ratio K/D | Juego enfocado al rendimiento |
| **Pensamiento estratégico** | Planificación, tácticas | Consistencia en posiciones altas |

### Análisis de comunicación

- **Frases comunes** - Expresiones y terminología recurrentes
- **Uso de emojis** - Preferencias y frecuencia de emojis
- **Detección de jerga** - Terminología específica del juego (p. ej., "oof", "gg", "EZ")
- **Patrones de mensajes** - Tasa de iniciación, tiempo de respuesta, longitud media

### Perfilado de intereses

- **Juegos/modos favoritos** - Contenido más jugado
- **Preferencias de plataforma** - Preferencias de género y tipo
- **Conexiones sociales** - Amigos, grupos, comunidades
- **Intereses de creadores** - Desarrolladores y creadores seguidos

## Instalación

```bash
# Instalar todos los adaptadores de gaming
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# O instalar individualmente
npm install @idiomark/adapter-minecraft
```

## Ejemplos de uso

### Análisis multiplataforma

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// Extraer de múltiples plataformas de gaming
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// Combinar para un perfil de personalidad gaming completo
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### Uso por CLI

```bash
# Minecraft - Extraer de los logs del servidor
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extraer el perfil del usuario
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extraer perfil y mundos
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extraer estadísticas del jugador
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## Notas específicas por plataforma

### Minecraft
- **Fuente de datos**: Archivos de log del servidor (locales)
- **Autenticación**: Acceso por ruta de archivo
- **Límites de peticiones**: Ninguno (parseo de archivos locales)
- **Señales únicas**: Estilo de juego (constructor, luchador, explorador), cooperación, creatividad, tendencia al PvP

### Roblox
- **Fuente de datos**: API web de Roblox
- **Autenticación**: Cookie `.ROBLOSECURITY`
- **Límites de peticiones**: 60 peticiones/minuto
- **Señales únicas**: Preferencias de género de juego, social vs solitario, intereses de avatar

### VRChat
- **Fuente de datos**: API de VRChat
- **Autenticación**: Token de autenticación
- **Límites de peticiones**: 100 peticiones/minuto
- **Señales únicas**: Diversidad de mundos, personalización de avatares, preferencias sociales

### Fortnite
- **Fuente de datos**: APIs de rastreadores de terceros (Epic no ofrece API pública)
- **Autenticación**: API key del servicio de rastreo
- **Límites de peticiones**: 60 peticiones/minuto (varía según el rastreador)
- **Señales únicas**: Análisis de K/D, competitividad, trabajo en equipo (dúo/escuadrón), estilo de juego

## Integración con Idiomark

Todos los adaptadores de gaming siguen la interfaz de adaptadores de Idiomark:

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

La salida es compatible con la extracción core de Idiomark:

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## Extender el framework de gaming

Para añadir un adaptador de gaming nuevo:

1. **Crea el paquete del adaptador**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **Implementa la extracción de señales de personalidad**
   - Estilo de juego (constructor, luchador, explorador, etc.)
   - Valores (cooperación, competitividad, etc.)
   - Patrones de comunicación
   - Perfilado de intereses

3. **Sigue las convenciones de nombres**
   - Paquete: `@idiomark/adapter-{game}`
   - Clase: `{Game}Adapter`
   - Tipos: `{Game}Auth`, `{Game}User`, etc.

4. **Actualiza el registro**
   Añade una entrada a `packages/adapters/registry.json`

## Matriz comparativa

| Característica | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| Análisis de chat | ✅ | ⚠️ Limitado | ✅ | ❌ N/D |
| Historial de juego | ✅ Mundos jugados | ✅ Lista de juegos | ✅ Visitas a mundos | ✅ Partidas |
| Estadísticas de jugador | ✅ Inferidas | ✅ Públicas | ✅ Públicas | ✅ Estadísticas completas |
| Datos de amigos | ✅ Si está registrado | ✅ Completo | ✅ Completo | ❌ N/D |
| Datos de logros | ✅ Parseo de logs | ⚠️ Limitado | ⚠️ Limitado | ✅ Datos de temporada |
| Tiempo real | ❌ | ❌ | ✅ Parcial | ❌ |
| Acceso por API | ❌ (Basado en archivos) | ✅ | ✅ | ✅ (Vía rastreador) |

## Contribuir

Consulta [contributing.md](./contributing.md) para las pautas generales de contribución.

Al contribuir a los adaptadores de gaming:
- Prueba con datos reales de juegos donde sea posible
- Respeta los límites de peticiones de las APIs
- Maneja los fallos de autenticación con elegancia
- Documenta las peculiaridades específicas de cada plataforma
- Incluye ejemplos en el README del adaptador

## Licencia

BUSL 1.1

## Ver también

- [Documentación del framework de adaptadores](adapter-framework.md)
- [Pautas de calidad de adaptadores](adapter-quality.md)
- [Guía comunitaria](community-guide.md)
