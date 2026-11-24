---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Adaptador de Notion para la extracción de Idiomark (Personality Compute Protocol).

## Características

- **Perfil de usuario**: información básica del usuario
- **Páginas**: todas las páginas con sus títulos y contenido
- **Bases de datos**: colecciones de datos estructurados
- **Contenido de páginas**: contenido completo de las páginas, incluido texto, encabezados, listas, tareas, bloques de código
- **Elementos de bases de datos**: elementos almacenados en bases de datos (diarios, notas, etc.)
- **Contenido de bloques**: bloques de contenido individuales (párrafos, encabezados, listas, callouts, citas, código)

## Tipos de datos

| Tipo de dato | Descripción | Perspectivas de personalidad |
|-----------|-------------|---------------------|
| Páginas | Documentos con títulos y contenido | Estilo organizativo, temas de interés |
| Contenido de páginas | Texto completo y estructura de las páginas | Estilo de escritura, patrones de expresión |
| Bases de datos | Colecciones de datos estructurados | Preferencias organizativas |
| Elementos de bases de datos | Entradas individuales de bases de datos | Hábitos de diario, estilo de toma de notas |
| Bloques | Bloques de contenido (texto, listas, tareas) | Estilo de comunicación, gestión de tareas |

## Autenticación

Este adaptador usa autenticación OAuth2 con la Notion API.

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### Obtención de tokens de acceso

1. Crea una integración en https://www.notion.so/my-integrations
2. Obtén el token de acceso (Internal Integration Token)
3. Comparte tus páginas/bases de datos con la integración

## Uso

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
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

Notion aplica límites de tasa:
- **Límite de peticiones**: 3 peticiones por segundo

Este adaptador implementa límites de tasa con reintentos automáticos.

## Análisis de personalidad

El adaptador de Notion proporciona perspectivas sobre:

- **Estilo de escritura**: patrones de lenguaje, vocabulario, expresión
- **Organización**: preferencia de estructura (páginas frente a bases de datos, jerarquías)
- **Gestión de tareas**: uso de tareas, patrones de casillas, finalización de tareas
- **Autorreflexión**: frecuencia del diario, profundidad de la reflexión
- **Planificación**: fijación de metas, hábitos de planificación de proyectos
- **Creatividad**: uso de distintos tipos de contenido, expresión creativa
- **Toma de notas**: organización de la información, estilo de gestión del conocimiento
- **Intereses**: temas y asuntos en páginas y bases de datos

## Cobertura de la API

| Endpoint | Acceso | Tipo de dato |
|----------|--------|-----------|
| `/users/me` | Profile | Perfil de usuario |
| `/search` | Search | Páginas y bases de datos |
| `/blocks/{id}/children` | Content | Bloques de contenido de páginas |
| `/databases/{id}/query` | Database | Elementos de bases de datos |

## Tipos de contenido soportados

El adaptador extrae texto de:

- **Bloques de texto**: párrafos y texto plano
- **Encabezados**: cabeceras H1, H2, H3 (estructura jerárquica)
- **Listas**: listas con viñetas y numeradas
- **Tareas**: elementos con casilla (seguimiento de tareas)
- **Citas**: citas en bloque
- **Callouts**: cajas de callout destacadas
- **Código**: bloques de código con etiquetas de lenguaje
- **Conmutadores**: secciones de contenido plegables
- **Separadores**: separadores de página

## Limitaciones

- Solo accede al contenido compartido con la integración
- La integración debe recibir acceso explícito a las páginas/bases de datos
- Las páginas privadas no compartidas con la integración no serán accesibles
- Los límites de tasa exigen un uso cuidadoso en workspaces grandes
- El contenido anidado complejo puede requerir múltiples llamadas a la API

## Licencia

BUSL 1.1

## Enlaces

- [Notion API Documentation](https://developers.notion.com/)
- [Idiomark Documentation](https://docs.idiomark.org)
