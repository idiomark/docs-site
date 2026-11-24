---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Adaptador de Strava para la extracción de Idiomark (Personality Compute Protocol).

## Características

- **Perfil de usuario**: obtiene los datos del perfil del atleta, incluidos nombre, ubicación, clubes y equipo
- **Actividades**: recupera actividades de carrera, ciclismo, natación y otras disciplinas fitness con métricas detalladas
- **Rutas**: acceso a rutas GPS y datos de recorridos creados por el usuario
- **Comentarios**: obtención de comentarios realizados en actividades
- **Estadísticas**: estadísticas completas de la vida del atleta y de la actividad reciente

## Tipos de datos

| Tipo de dato | Descripción | Perspectivas de personalidad |
|-----------|-------------|---------------------|
| Actividades | Carreras, salidas en bici, nadadas con distancia, tiempo y desnivel | Orientación a objetivos, persistencia, disciplina |
| Rutas | Rutas GPS y recorridos planificados | Comportamiento de planificación, patrones de exploración |
| Comentarios | Comentarios en actividades y kudos | Interacción social, estilo de ánimo |
| Estadísticas | Estadísticas de por vida y del año en curso | Compromiso a largo plazo, orientación al logro |

## Autenticación

Este adaptador usa autenticación OAuth2 con Strava.

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### Obtención de tokens de acceso

1. Crea una aplicación de Strava en https://www.strava.com/settings/api
2. Completa el flujo OAuth para obtener un token de acceso
3. Los tokens caducan a las 6 horas; usa el refresh token para obtener otros nuevos

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Límites de tasa

Strava aplica los siguientes límites de tasa:
- **Corto plazo**: 100 peticiones cada 15 minutos
- **Largo plazo**: 1.000 peticiones al día

Este adaptador gestiona automáticamente los límites de tasa y espera cuando se acercan a los límites.

## Análisis de personalidad

El adaptador de Strava proporciona perspectivas sobre:

- **Orientación a objetivos**: frecuencia de actividad, comportamiento de fijación de metas
- **Persistencia**: constancia en el tiempo, rachas, retos completados
- **Interacción social**: kudos dados/recibidos, participación en clubes
- **Orientación al logro**: seguimiento de PRs, competición por segmentos, retos
- **Disciplina**: entrenamientos de madrugada, constancia del entrenamiento
- **Asumir riesgos**: bicicleta de montaña, rutas técnicas, deportes extremos

## Cobertura de la API

| Endpoint | Acceso | Tipo de dato |
|----------|--------|-----------|
| `/athlete` | Profile | Datos del perfil de usuario |
| `/athlete/activities` | Activities | Lista de actividades |
| `/athlete/routes` | Routes | Rutas creadas |
| `/activities/{id}/comments` | Comments | Comentarios de actividades |
| `/athletes/{id}/stats` | Stats | Estadísticas de por vida |

## Limitaciones

- Solo accede a los datos del usuario autenticado
- Las actividades privadas se incluyen pero no son accesibles de otros usuarios
- Algunas funciones premium pueden requerir una suscripción a Strava
- El acceso a datos históricos depende de la antigüedad de la cuenta de Strava del usuario

## Licencia

BUSL 1.1

## Enlaces

- [Strava API Documentation](https://developers.strava.com/docs/reference/)
- [Idiomark Documentation](https://docs.idiomark.org)
