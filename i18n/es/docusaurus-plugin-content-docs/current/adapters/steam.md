---
title: Steam
sidebar_label: Steam
---

# Adaptador de Steam para Idiomark

Obtiene la biblioteca de juegos, logros, reseñas y datos de perfil desde la Steam Web API para el análisis de personalidad.

## Funciones

- ✅ Biblioteca de juegos con estadísticas de tiempo de juego
- ✅ Datos de logros (patrones de completista)
- ✅ Reseñas de usuarios (contenido de texto rico para la personalidad)
- ✅ Contribuciones al Workshop (señales de creatividad)
- ✅ Lista de amigos (conexiones sociales)
- ✅ Información de perfil
- ✅ Límites de tasa (300 peticiones/minuto)
- ✅ Resolución automática del Steam ID desde URLs vanity

## Autenticación

Requiere una **Steam Web API Key**:

1. Consigue tu API key en [steamcommunity.com/dev](https://steamcommunity.com/dev)
2. Regístrate con tu cuenta de Steam
3. Usa la clave con este adaptador

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## Señales de personalidad extraídas

| Tipo de señal | Descripción |
|-------------|-------------|
| **Playstyle** | completista, explorador, competitivo, social o casual |
| **Genre Preferences** | géneros de juego más jugados |
| **Dedication** | baja, media, alta o extrema (según el tiempo de juego) |
| **Achievement Rate** | porcentaje de logros desbloqueados |
| **Social Gaming** | análisis del tiempo de juego cooperativo frente a competitivo |
| **Communication** | análisis del texto de reseñas (sentimiento, vocabulario) |
| **Creativity** | contribuciones al Workshop y mods |

## Endpoints de la API utilizados

| Endpoint | Propósito |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | Datos de perfil |
| `IPlayerService/GetOwnedGames` | Biblioteca de juegos |
| `ISteamUserStats/GetPlayerAchievements` | Logros |
| `ISteamUser/GetReviews` | Reseñas de usuario |
| `ISteamRemoteStorage/GetPublishedFileDetails` | Objetos del Workshop |
| `ISteamUser/GetFriendList` | Lista de amigos |
| `ISteamUser/ResolveVanityURL` | Nombre de usuario a Steam ID |

## Límites de tasa

- **300 peticiones por minuto** (límite conservador)
- ~100.000 llamadas al día (límite real de Steam)
- Limitación automática integrada

## Tipos de datos

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## Licencia

BUSL 1.1
