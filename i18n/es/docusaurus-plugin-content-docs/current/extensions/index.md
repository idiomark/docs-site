---
title: Extensiones de Idiomark
sidebar_label: Vista general de extensiones
description: Guías de usuario para las extensiones de Idiomark implementadas
---

# Extensiones de Idiomark

Las extensiones son mejoras de Idiomark **implementadas** que extienden el protocolo central para casos de uso específicos. Cada extensión tiene su propia guía de usuario, referencia de API y ejemplos.

:::info PEP vs. Extensión

- **PEP** = el documento de gobernanza que propuso la extensión (ver [PEPs](/whitepaper/peps))
- **Extensión** = la funcionalidad implementada que realmente usas (esta sección)

:::

## Extensiones disponibles

| Extensión | PEP | Estado | Descripción |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Final | Herramienta viral de acuñación de personalidad para GitHub/Twitter |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Activa | Análisis de comportamiento de desarrolladores a partir de muestras de código |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Borrador | Extensión de salud (comunicación con pacientes) |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Borrador | Extensión de analítica (seguimiento temporal) |

## Uso de extensiones

Las extensiones son modulares y pueden combinarse en un solo perfil Idiomark:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Degradación elegante

Las herramientas que no soporten una extensión específica deben:
1. Analizar los campos centrales de Idiomark con normalidad
2. Ignorar los campos de extensión desconocidos
3. Funcionar sin los datos de la extensión

## Ciclo de vida de las extensiones

| Fase | Estado | Ubicación |
|-------|--------|----------|
| Idea | PEP en borrador | `whitepaper/peps/pep-XXXX.md` |
| Aprobada | PEP final | `whitepaper/peps/pep-XXXX.md` |
| Implementada | Activa | `extensions/{name}/` o `docs/{name}/` |
| Obsoleta | Retirada | Marcada en el índice de PEPs |

## Crear una extensión

1. **Propón** - Crea un PEP en `whitepaper/peps/`
2. **Construye** - Implementa la extensión en `packages/`
3. **Documenta** - Añade la guía de usuario en `extensions/{name}/` o `docs/{name}/`
4. **Publica** - Actualiza la barra lateral y haz el lanzamiento

## Relacionado

- [Vista general de PEPs](/whitepaper/peps) - Gobernanza y especificaciones
- [Catálogo de servicios](/service-catalog) - Ejecución de los servicios
- [Referencia de API](/api-reference) - Documentación de la API central
