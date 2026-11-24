---
title: Roblox
sidebar_label: Roblox
---

# Adaptador de Roblox

Adaptador de Idiomark para extraer datos de personalidad de los perfiles de usuario, juegos y actividad de Roblox.

## Características

- 🎮 **Perfiles de usuario** - Extrae las descripciones de usuario y la información de la bio
- 🕹️ **Historial de juegos** - Analiza los juegos jugados y el tiempo de juego
- 👥 **Actividad de amigos** - Sigue las interacciones con amigos
- 📊 **Análisis de estilo de juego** - Detección de constructor, luchador, explorador, jugador social
- 🏆 **Seguimiento de logros** - Entiende las preferencias y objetivos de juego

## Instalación

```bash
npm install @idiomark/adapter-roblox
```

## Uso

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Uso con la CLI

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## Autenticación

### Cookie (.ROBLOSECURITY)

1. Inicia sesión en Roblox en tu navegador
2. Abre Developer Tools → Application → Cookies
3. Localiza la cookie `.ROBLOSECURITY`
4. Copia el valor de la cookie

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### Nota de seguridad

**Advertencia**: Trata tu cookie `.ROBLOSECURITY` como una contraseña. Nunca la subas a un sistema de control de versiones.

## Señales de personalidad extraídas

### Análisis del estilo de juego

| Estilo | Indicadores |
|--------|-------------|
| **Constructor** | Juegos de tycoon, construcción, ciudades |
| **Luchador** | Juegos de batalla, guerra, disparos |
| **Explorador** | Juegos de aventura, supervivencia |
| **Social** | Juegos de rol, convivencia, chat |
| **Creador** | Juegos de estudio, diseño, creación |

### Análisis de valores

- **Sociabilidad** - Basada en el número de amigos y su actividad
- **Creatividad** - Juegos de construcción, diseño y creación
- **Liderazgo** - Juegos de clanes, militares y de equipo
- **Competitividad** - Juegos PvP y basados en clasificaciones
- **Exploración** - Tendencias de aventura y supervivencia

### Intereses

- Géneros de juegos favoritos (p. ej., Adventure, Obby, Tycoon)
- Juegos más jugados
- Creadores/desarrolladores favoritos
- Membresías de grupos

## Opciones de configuración

| Opción | Tipo | Por defecto | Descripción |
|--------|------|----------|-------------|
| `cookie` | string | required | Token de cookie `.ROBLOSECURITY` |
| `apiKey` | string | undefined | Clave de API opcional |
| `limit` | number | 100 | Máximo de actividades a obtener |
| `includeGames` | boolean | true | Incluir el historial de juegos |
| `includeFriends` | boolean | false | Incluir la actividad de amigos |
| `includeChat` | boolean | false | Incluir el historial de chat |
| `startDate` | Date | undefined | Filtrar actividades desde esta fecha |
| `endDate` | Date | undefined | Filtrar actividades hasta esta fecha |

## Ejemplos

### Analizar las preferencias de juego

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### Comparar juego social frente a individual

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Límites de tasa

- **60 peticiones por minuto**
- Reintentos automáticos con backoff exponencial cuando se alcanza el límite

## Licencia

BUSL 1.1
