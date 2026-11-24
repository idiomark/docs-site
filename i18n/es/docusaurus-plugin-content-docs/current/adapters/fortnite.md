---
title: Fortnite
sidebar_label: Fortnite
---

# Adaptador de Fortnite

Adaptador de Idiomark para extraer datos de personalidad de las estadísticas de jugadores y el historial de partidas de Fortnite.

## Características

- 🎯 **Estadísticas del jugador**: ratio K/D, tasa de victorias, partidas jugadas
- 🏆 **Historial de partidas**: partidas recientes con posición y rendimiento
- 📊 **Análisis de estilo de juego**: agresivo, estratégico, constructor, etc.
- 🎮 **Preferencias de modo**: preferencias Solo, Duo, Squad
- ⏱️ **Patrones de tiempo**: cuándo y cuánto juega el jugador
- 💡 **Perspectivas de personalidad**: trabajo en equipo, persistencia, creatividad, competitividad

## Instalación

```bash
npm install @idiomark/adapter-fortnite
```

## Uso

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### Uso con la CLI

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## Autenticación

### API Key

El adaptador de Fortnite usa APIs de trackers de terceros, ya que Epic Games no ofrece una API pública de estadísticas.

Opciones populares:

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. Regístrate para obtener una API key con el tracker que elijas
2. Usa la API key al crear el adaptador

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### Nota de seguridad

**Advertencia**: trata tu API key de Fortnite como una contraseña. Nunca la subas al control de versiones.

## Señales de personalidad extraídas

### Análisis del estilo de juego

| Estilo         | Rango K/D | Indicadores                        |
| -------------- | --------- | ---------------------------------- |
| **Agresivo**   | 3.0+      | Muchas eliminaciones, poca supervivencia |
| **Estratégico**| &lt;1.5   | Buenas posiciones, pocas muertes   |
| **Constructor**| 1.5-3.0   | Patrones de construcción creativos |
| **Equilibrado**| 1.5-3.0   | Mezcla de combate y construcción   |

### Análisis de valores

- **Competitividad**: basada en el ratio K/D y la tasa de victorias
- **Trabajo en equipo**: tasa de victorias en Duo/Squad frente a Solo
- **Pensamiento estratégico**: consistencia en posiciones de Top 10
- **Persistencia**: total de partidas jugadas y horas registradas
- **Creatividad**: actividad de construcción/edición detectada

### Intereses

- Modos de juego favoritos (Solo, Duo, Squad)
- Preferencias de armas (AR, escopeta, francotirador, etc.)
- Preferencias de mapa
- Intereses de playlists

## Opciones de configuración

| Opción            | Tipo    | Por defecto | Descripción                        |
| ----------------- | ------- | ----------- | ---------------------------------- |
| `apiKey`          | string  | required    | API key del servicio de tracker    |
| `accountName`     | string  | required    | Nombre de usuario del jugador o Epic ID |
| `platform`        | string  | 'epic'      | 'epic', 'psn', 'xbl' o 'switch'    |
| `trackerUrl`      | string  | undefined   | URL personalizada de la API del tracker |
| `limit`           | number  | 100         | Máximo de partidas a obtener       |
| `includeMatches`  | boolean | false       | Incluir el historial de partidas   |
| `includeSolo`     | boolean | true        | Incluir estadísticas del modo solo |
| `includeDuo`      | boolean | true        | Incluir estadísticas del modo duo  |
| `includeSquad`    | boolean | true        | Incluir estadísticas del modo squad |
| `includeCreative` | boolean | false       | Incluir estadísticas del modo creativo |
| `startDate`       | Date    | undefined   | Filtrar partidas desde esta fecha  |
| `endDate`         | Date    | undefined   | Filtrar partidas hasta esta fecha  |

## Ejemplos

### Analizar el rendimiento del jugador

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### Comparar juego en solo frente a equipo

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## Límites de tasa

- **60 peticiones por minuto** (varía según la API del tracker)
- Reintento automático con backoff exponencial al alcanzar el límite de tasa

## Notas

- Epic Games no ofrece una API pública de estadísticas de jugadores
- Este adaptador usa APIs de trackers de terceros que pueden tener sus propios límites de tasa
- La disponibilidad del historial de partidas depende del servicio de tracker
- Algunas plataformas (PSN, XBL) pueden tener acceso limitado a los datos

## Licencia

BUSL 1.1
