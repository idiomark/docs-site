---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Adaptador de Whoop para la extracción de Idiomark (Personality Compute Protocol).

## Características

- **Perfil de usuario**: información básica del usuario y datos demográficos
- **Ciclos diarios**: puntuaciones de esfuerzo (strain), recuperación y sueño de cada día
- **Datos de sueño**: fases del sueño detalladas (REM, profundo, ligero), frecuencia respiratoria, ciclos de sueño
- **Entrenamientos**: sesiones de ejercicio con puntuaciones de esfuerzo, zonas de frecuencia cardíaca y gasto energético
- **Entradas de diario**: registros del usuario sobre fatiga, estrés, dolor y comportamientos
- **Métricas corporales**: seguimiento del peso, porcentaje de grasa corporal, masa magra e IMC

## Tipos de datos

| Tipo de dato | Descripción | Perspectivas de personalidad |
|-----------|-------------|---------------------|
| Ciclos | Puntuaciones diarias de esfuerzo/recuperación | Gestión del estrés, patrones de recuperación |
| Sueño | Fases del sueño, eficiencia, HRV | Disciplina del sueño, autoconocimiento |
| Entrenamientos | Esfuerzo de la actividad, frecuencia cardíaca, energía | Orientación a objetivos, disciplina fitness |
| Diario | Fatiga, estrés y dolor autoinformados | Autorreflexión, conciencia emocional |
| Cuerpo | Tendencias de peso y composición corporal | Conciencia de salud, imagen corporal |

## Autenticación

Este adaptador usa autenticación OAuth2 con la Whoop API.

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### Obtención de tokens de acceso

1. Registra tu aplicación en el Whoop Developer Portal
2. Completa el flujo OAuth2 para obtener un token de acceso
3. El token incluye el user_id para las peticiones a la API

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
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

Whoop aplica límites de tasa:
- **Límite de peticiones**: aproximadamente 1.000 peticiones cada 15 minutos

Este adaptador implementa límites de tasa y espera cuando se acercan a los límites.

## Análisis de personalidad

El adaptador de Whoop proporciona perspectivas sobre:

- **Disciplina de recuperación**: puntuaciones de recuperación constantes, escucha del propio cuerpo
- **Gestión del estrés**: cómo responde el usuario a periodos de alto esfuerzo
- **Orientación a objetivos**: constancia en los entrenamientos, objetivos de esfuerzo
- **Autoconocimiento**: uso del diario, informes precisos de fatiga/estrés
- **Conciencia de salud**: optimización del sueño, seguimiento corporal
- **Orientación al rendimiento**: gestión del esfuerzo, equilibrio de la carga de entrenamiento
- **Regulación emocional**: patrones de seguimiento del estrés y el dolor

## Cobertura de la API

| Endpoint | Acceso | Tipo de dato |
|----------|--------|-----------|
| `/users/profile/basic` | Profile | Datos del perfil de usuario |
| `/cycles/users/{id}/cycles` | Cycles | Esfuerzo/recuperación/sueño diarios |
| `/activities/sleep/users/{id}/sleeps` | Sleep | Datos detallados del sueño |
| `/activities/workouts/users/{id}/workouts` | Workouts | Sesiones de ejercicio |
| `/metrics/body/users/{id}/body` | Body | Composición corporal |
| `/journal-service/journal/users/{id}/journalEntries` | Journal | Entradas del diario del usuario |

## Limitaciones

- Solo accede a los datos del usuario autenticado
- Requiere una membresía de Whoop activa
- La disponibilidad de datos históricos depende de la antigüedad de la cuenta
- Algunas métricas pueden no estar disponibles para todos los usuarios (p. ej., composición corporal)

## Licencia

BUSL 1.1

## Enlaces

- [Whoop API Documentation](https://developer.whoop.com/)
- [Idiomark Documentation](https://docs.idiomark.org)
