---
title: Minecraft
sidebar_label: Minecraft
---

# Adaptador de Minecraft

Adaptador de Idiomark para extraer datos de personalidad de los registros de servidores de Minecraft y las interacciones de los jugadores.

## Características

- 🎮 **Soporte de múltiples formatos de log** - Vanilla, Bukkit, Spigot, Paper, Forge
- 💬 **Análisis de chat** - Extrae los mensajes de los jugadores y los patrones de comunicación
- 🏆 **Seguimiento de logros** - Analiza logros y advancements
- 📊 **Estadísticas de jugadores** - Analiza el estilo de juego, las actividades y las preferencias
- 🌍 **Seguimiento de mundos** - Detecta qué mundos y dimensiones prefieren los jugadores
- 🎯 **Análisis de combate** - Entiende las tendencias PvP frente a PvE

## Instalación

```bash
npm install @idiomark/adapter-minecraft
```

## Uso

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### Uso con la CLI

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## Formatos de log soportados

### Minecraft vanilla

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### Formato Log4j moderno (1.14+)

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## Señales de personalidad extraídas

### Voz y comunicación
- Frases habituales y uso de jerga
- Patrones de uso de emojis
- Longitud media de los mensajes
- Frecuencia de uso de comandos

### Intereses y actividades
- Objetos favoritos (mencionados en el chat)
- Mobs/criaturas favoritas
- Enfoque de construcción frente a minería frente a PvP
- Preferencias de mundos y dimensiones

### Estilo de juego
- Detección del estilo de juego (constructor, luchador, explorador, redstoner, social)
- Franja horaria preferida para jugar
- Mundos más jugados
- Áreas de enfoque de logros

### Valores
- **Cooperación** - Ayudar a otros, trabajo en equipo
- **Liderazgo** - Guiar a otros jugadores, comandos de servidor
- **Creatividad** - Construir, diseñar
- **Exploración** - Descubrir zonas nuevas
- **Tendencia PvP** - Enfoque de combate frente a pacífico

## Configuración

### Ruta del log

El adaptador requiere acceso a los archivos de log de Minecraft:

- **Logs del servidor**: `logs/latest.log`
- **Logs del jugador**: `logs/username.log` (si está disponible)

### Opciones

| Opción | Tipo | Por defecto | Descripción |
|--------|------|----------|-------------|
| `logPath` | string | required | Ruta al archivo de log |
| `username` | string | undefined | Filtrar por un jugador concreto |
| `serverType` | string | 'vanilla' | Detección del formato del servidor |
| `limit` | number | 1000 | Máximo de mensajes a procesar |
| `includeSystemMessages` | boolean | true | Incluir entradas, salidas y muertes |
| `playerFilter` | string | undefined | Incluir solo los mensajes de este jugador |

## Límites de tasa

Sin límites de tasa de API - solo procesa archivos de log locales.

## Ejemplos

### Analizar el comportamiento de un jugador

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### Comparar varios jugadores

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## Licencia

BUSL 1.1
