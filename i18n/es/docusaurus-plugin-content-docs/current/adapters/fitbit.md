---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Adaptador de Fitbit para la extracción de Idiomark (Personality Compute Protocol).

## Características

- **Perfil de usuario**: información básica del usuario y datos demográficos
- **Resúmenes de actividad**: pasos diarios, calorías, pisos, minutos de actividad
- **Registros de actividad**: registros detallados de entrenamientos con GPS y zonas de frecuencia cardíaca
- **Datos de sueño**: eficiencia del sueño, fases (REM, profundo, ligero), regularidad del sueño
- **Frecuencia cardíaca**: frecuencia cardíaca en reposo, zonas de frecuencia cardíaca, tendencias diarias
- **Peso**: peso corporal, IMC y seguimiento del porcentaje de grasa corporal
- **Insignias**: insignias de logros y objetivos completados
- **Amigos**: conexiones sociales y comparación de actividad

## Tipos de datos

| Tipo de dato | Descripción | Perspectivas de personalidad |
|-----------|-------------|---------------------|
| Resumen de actividad | Pasos, calorías y distancia diarios | Orientación a objetivos, constancia |
| Registros de actividad | Entrenamientos individuales | Disciplina de ejercicio, preferencias deportivas |
| Sueño | Fases del sueño, eficiencia | Patrones de sueño, autocuidado |
| Frecuencia cardíaca | FC en reposo, zonas | Conciencia de la salud física |
| Peso | Tendencias de peso e IMC | Conciencia de salud |
| Insignias | Logros conseguidos | Finalización de objetivos, naturaleza competitiva |

## Autenticación

Este adaptador usa autenticación OAuth2 con la Fitbit Web API.

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### Obtención de tokens de acceso

1. Crea una aplicación de Fitbit en https://dev.fitbit.com/apps
2. Completa el flujo OAuth2 para obtener un token de acceso
3. Los tokens suelen caducar a las 8 horas (implementa lógica de refresco)

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activity logs
const activities = await adapter.fetchActivityLogs({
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

Fitbit aplica límites de tasa:
- **Límite de peticiones**: 150 peticiones por hora

Este adaptador implementa límites de tasa y espera cuando se acercan a los límites.

## Análisis de personalidad

El adaptador de Fitbit proporciona perspectivas sobre:

- **Conciencia de salud**: objetivos de pasos, seguimiento del peso, optimización del sueño
- **Orientación a objetivos**: constancia en el cumplimiento de metas diarias, logros de insignias
- **Disciplina**: regularidad de los entrenamientos, patrones de actividad en el tiempo
- **Automonitoreo**: registro detallado, seguimiento exhaustivo
- **Motivación social**: actividad de amigos, retos, participación en clasificaciones
- **Conciencia del sueño**: seguimiento del sueño, horas de acostarse y levantarse
- **Orientación al logro**: colección de insignias, hitos de objetivos

## Cobertura de la API

| Endpoint | Acceso | Tipo de dato |
|----------|--------|-----------|
| `/user/-/profile.json` | Profile | Datos del perfil de usuario |
| `/user/-/activities/date/{date}/1d.json` | Activity | Resumen diario |
| `/user/-/activities/list.json` | Workouts | Registros de actividad |
| `/user/-/sleep/list.json` | Sleep | Registros de sueño |
| `/user/-/activities/heart/date/{date}/1d.json` | Heart Rate | Datos diarios de FC |
| `/user/-/body/log/weight/list.json` | Weight | Registros de peso |
| `/user/-/badges.json` | Badges | Logros del usuario |
| `/user/-/friends.json` | Social | Lista de amigos |

## Limitaciones

- Solo accede a los datos del usuario autenticado
- Requiere un dispositivo y una cuenta de Fitbit activos
- Los datos históricos dependen del tiempo de propiedad del dispositivo
- Algunas funciones pueden requerir la suscripción Fitbit Premium
- Los datos intradía (a nivel de minuto) pueden tener límites de tasa adicionales

## Licencia

BUSL 1.1

## Enlaces

- [Fitbit API Documentation](https://dev.fitbit.com/build/reference/web-api/)
- [Idiomark Documentation](https://docs.idiomark.org)
