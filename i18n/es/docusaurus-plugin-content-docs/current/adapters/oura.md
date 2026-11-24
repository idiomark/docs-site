---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Adaptador de Oura Ring para la extracción de Idiomark (Personality Compute Protocol).

## Características

- **Información personal**: perfil básico de usuario y datos demográficos
- **Datos de sueño**: puntuaciones diarias de sueño, fases (REM, profundo, ligero), eficiencia
- **Datos de actividad**: puntuaciones diarias de actividad, pasos, calorías, horas de pie
- **Readiness**: puntuaciones diarias de preparación basadas en el sueño y la recuperación
- **Frecuencia cardíaca**: FC en reposo, HRV y patrones diarios de frecuencia cardíaca
- **Sesiones de sueño**: datos detallados de sesiones de sueño con métricas de HRV
- **Entrenamientos**: detección de entrenamientos automática y manual
- **Tags**: notas y etiquetas del usuario asociadas a eventos de salud

## Tipos de datos

| Tipo de dato | Descripción | Perspectivas de personalidad |
|-----------|-------------|---------------------|
| Sueño diario | Puntuación de sueño, eficiencia, fases | Autodisciplina, patrones de sueño |
| Actividad diaria | Pasos, calorías, movimiento | Niveles de energía, patrones de actividad |
| Readiness | Puntuación de recuperación y preparación | Autoconocimiento, gestión del estrés |
| Frecuencia cardíaca | FC en reposo, HRV, patrones | Conciencia de la salud física |
| Entrenamientos | Sesiones de ejercicio | Orientación a objetivos, disciplina fitness |
| Tags | Notas del usuario | Patrones de autorreflexión |

## Autenticación

Este adaptador usa autenticación OAuth2 con personal access token contra la Oura API v3.

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### Obtención de access tokens

1. Crea una app de Oura en https://cloud.ouraring.com/oauth/applications
2. Completa el flujo OAuth para obtener un access token
3. Los tokens caducan; implementa la lógica de refresh token

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
  limit: 90,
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

Oura aplica límites de tasa según el nivel de suscripción:
- **Nivel gratuito**: peticiones limitadas por día
- **Nivel de membresía**: límites más altos según el nivel de suscripción

Este adaptador implementa límites de tasa y esperará al acercarse a los límites.

## Análisis de personalidad

El adaptador de Oura proporciona perspectivas sobre:

- **Conciencia de salud**: seguimiento del sueño, monitorización de HRV, objetivos de actividad
- **Autodisciplina**: horarios de sueño constantes, rutinas de entrenamiento
- **Patrones de estrés**: puntuaciones de readiness, tendencias de HRV en el tiempo
- **Ritmo circadiano**: consistencia en la hora de acostarse, patrones de despertar
- **Conciencia de recuperación**: cómo responde el usuario al estrés físico
- **Fijación de objetivos**: metas de actividad, objetivos de sueño
- **Autosupervisión**: uso de tags, comportamiento de seguimiento de la salud

## Cobertura de la API

| Endpoint | Acceso | Tipo de dato |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Perfil | Datos del perfil de usuario |
| `/usercollection/daily_sleep` | Sueño | Puntuaciones diarias de sueño |
| `/usercollection/daily_activity` | Actividad | Puntuaciones diarias de actividad |
| `/usercollection/daily_readiness` | Readiness | Puntuaciones diarias de preparación |
| `/usercollection/heartrate` | Frecuencia cardíaca | Datos diarios de HRV y FC |
| `/usercollection/workout` | Entrenamientos | Sesiones de entrenamiento |
| `/usercollection/tag` | Tags | Notas/etiquetas del usuario |

## Limitaciones

- Solo accede a los datos del usuario autenticado
- Requiere un dispositivo Oura Ring y una cuenta activa
- Parte de los datos puede estar limitada según el nivel de suscripción
- La disponibilidad de datos históricos depende del tiempo de propiedad del dispositivo
- Se requiere la Oura API v3; este adaptador usa la versión más reciente

## Licencia

BUSL 1.1

## Enlaces

- [Oura API Documentation](https://cloud.ouraring.com/docs/authentication)
- [Idiomark Documentation](https://docs.idiomark.org)
