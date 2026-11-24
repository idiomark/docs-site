---
title: Xbox
sidebar_label: Xbox
---

# Adaptador de Xbox para Idiomark

Obtiene la biblioteca de juegos, logros, clips y datos de perfil desde la API de Xbox Live para el análisis de personalidad.

## Funciones

- ✅ Perfil con gamerscore y antigüedad
- ✅ Biblioteca de juegos con datos de logros
- ✅ Seguimiento del progreso de logros
- ✅ Clips de juego (señales de creación de contenido)
- ✅ Muro de actividad
- ✅ Lista de amigos y conexiones sociales
- ✅ Límites de tasa (200 peticiones/minuto)
- ✅ Autenticación OAuth 2.0 mediante Microsoft Identity Platform

## Autenticación

Requiere un token de acceso **Microsoft OAuth 2.0**:

1. Registra tu aplicación en [Azure Portal](https://portal.azure.com/)
2. Configura el flujo de redirección OAuth 2.0
3. El usuario autoriza y tú recibes un token de acceso
4. Usa el token con este adaptador

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## Señales de personalidad extraídas

| Tipo de señal | Descripción |
|-------------|-------------|
| **Playstyle** | orientado a logros, social, competitivo, casual o creador |
| **Genre Preferences** | géneros de juego más jugados |
| **Dedication** | basada en el gamerscore por día |
| **Creativity** | frecuencia de creación de clips |
| **Social Gaming** | enfoque multijugador, actividad en party |
| **Values** | dedicación, creatividad, implicación social, competitividad |

## Endpoints de la API utilizados

| Endpoint | Propósito |
|----------|---------|
| Achievements API | Logros del usuario |
| Profile API | Perfil y gamerscore del usuario |
| Titles API | Biblioteca de juegos |
| Activity API | Muro de actividad |
| Clips API | Clips de juego |
| People/Social API | Lista de amigos |

## Límites de tasa

- **200 peticiones por minuto** (límite conservador)
- Limitación automática integrada

## Tipos de datos

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## Flujo de autenticación

El adaptador de Xbox requiere un token de acceso OAuth 2.0. Para uso en producción:

1. **Registra la aplicación** en Azure Portal
2. **Redirige al usuario** al inicio de sesión de Microsoft
3. **Recibe el callback** con el código de autorización
4. **Canjea el código** por un token de acceso
5. **Obtén el XUID** desde el servicio de perfiles de Xbox

## Licencia

BUSL 1.1
