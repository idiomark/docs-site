---
title: Idiomark | Caracterización de personalidad para IA
description: Un formato estandarizado para capturar, almacenar y usar rasgos de personalidad humana en la generación con IA. Crea personalidades de IA consistentes y portables.
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — Caracterización de personalidad para IA

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**El estándar que faltaba para la personalidad de IA.** Extrae tu voz desde cualquier plataforma, genera un único archivo `.idiomark` y úsalo con cualquier sistema de IA.

---

## ¿Qué es Idiomark?

**Idiomark** es un formato de archivo basado en JSON que describe:

- 🗣️ **Voz y tono** de una persona - Cómo se comunica
- 📝 **Patrones de escritura** - Estructura de las frases, uso de emojis, puntuación
- 🧠 **Conocimiento de dominio** - Áreas de experiencia y profundidad técnica
- 💭 **Valores y creencias** - Lo que le importa
- 🧠 **Estilo cognitivo** - Cómo piensa y resuelve problemas
- 🎭 **Estilo de comunicación** - Dinámicas sociales y patrones de interacción
- 🌊 **Rasgos de los Cinco Grandes** - Apertura, Responsabilidad, Extraversión, Amabilidad y Neuroticismo

### ¿Por qué Idiomark?

Los modelos de IA generan respuestas genéricas por defecto. Los archivos Idiomark dotan a la IA de **perfiles de personalidad duraderos y portables** que:

- ✅ Producen respuestas consistentes y reconocibles
- ✅ Capturan matices sutiles de la personalidad (condicionales, lenguaje absolutista, dinámicas sociales)
- ✅ Permiten la portabilidad de la personalidad entre distintos sistemas de IA
- ✅ Permiten versionado y experimentación sin romper la compatibilidad

---

## Inicio rápido

:::tip ¿Eres nuevo por aquí?
Empieza con la [Guía de inicio rápido](quickstart.md) para crear tu primer perfil de personalidad en menos de 5 minutos - ¡no necesitas experiencia previa!
:::

### Instalación

```bash
# Instalar la CLI
npm install -g @idiomark/cli

# O usarla dentro de un proyecto
npm install @idiomark/core
```

### Uso básico

```bash
# 1. Extraer una personalidad desde texto
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. Ver el perfil de personalidad
idiomark info my-personality.idiomark.json

# 3. Chatear con la personalidad
idiomark chat my-personality.idiomark.json

# 4. Iniciar un servidor de inferencia
idiomark serve my-personality.idiomark.json -p 3000
```

---

## Documentación

| Documento                        | Descripción                                        |
| -------------------------------- | -------------------------------------------------- |
| [Inicio rápido](quickstart.md)   | Ponte en marcha en 5 minutos                       |
| [Especificación](spec.md)        | Especificación completa del formato de archivo Idiomark |
| [Referencia de la CLI](cli.md)   | Documentación de la interfaz de línea de comandos  |
| [Guía del SDK](sdk.md)           | Uso programático                                   |
| [Adaptadores](adapters/index.md) | Construcción de adaptadores de plataforma a medida |

---

## Estructura del archivo Idiomark

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## Estrategia de versionado: núcleo V1 + beta V2

:::info Modelo de desarrollo en paralelo
Idiomark sigue un **desarrollo en paralelo al estilo Meta** - el núcleo estable y las características experimentales avanzan a la vez. Esto significa que puedes apoyarte en las características estables de V1 mientras, opcionalmente, exploras las capacidades más vanguardistas de V2.
:::

| Versión        | Estado         | Características                                                                       |
| -------------- | -------------- | ------------------------------------------------------------------------------------- |
| `1.x.x`        | **Estable**    | Dimensiones de personalidad del núcleo V1 (voz, patrones, dominios, valores, conocimiento) |
| `2.x.x-beta`   | **Beta**       | Núcleo V1 + dimensiones experimentales (Cinco Grandes, marcadores lingüísticos, patrones cognitivos) |
| `1.1.x`        | **Graduadas**  | Características de V2 probadas y promovidas al núcleo                                  |

**Principio clave:** Nunca rompas la compatibilidad. Las características de V2 son **opcionales** y **retrocompatibles**.

Consulta la [Guía de uso de V2](v2-usage.md) para ver la documentación completa de las características experimentales.

---

## Enlaces

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [Únete a la comunidad](https://discord.gg/idiomark)

---

<div align="center">

**Construido con 🤍 por gente que cree que la IA debería sonar como tú**

</div>
