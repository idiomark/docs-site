---
pep: XXXX
title: "[Title of the PEP]"
status: Draft
type: Standards Track
created: "[YYYY-MM-DD]"
requires: "Idiomark v[X.Y]+"
---

# Abstract

Un resumen breve (200 palabras como máximo) de lo que propone este PEP. Debe ser una descripción muy concisa de la extensión, su propósito y sus características clave.

# Motivation

Explica **por qué** se necesita esta extensión. ¿Qué problema resuelve? ¿Qué caso de uso aborda? ¿Qué hueco del protocolo Idiomark núcleo cubre?

Incluye:

- El planteamiento del problema
- Limitaciones o puntos de dolor actuales
- Quién se beneficia de esta extensión
- Escenarios del mundo real donde se necesita

# Specification

La especificación técnica de la extensión. Debe ser lo bastante detallada para implementaciones independientes.

Incluye:

- Nuevas estructuras de datos o campos
- Cambios o adiciones a la API
- Modificaciones del formato de archivo
- Cambios en el comportamiento del protocolo
- Puntos de integración con el Idiomark núcleo

Usa ejemplos de código, esquemas y diagramas donde resulten útiles.

## Esquema de ejemplo

```json
{
  "idiomark": "1.0.0",
  "personality": {
    // Core Idiomark fields
  },
  "extensions": {
    "pep-XXXX": {
      // Your extension fields
    }
  }
}
```

# Rationale

Explica las **decisiones de diseño** tomadas en esta propuesta:

- ¿Por qué este enfoque frente a alternativas?
- ¿Qué tradeoffs se consideraron?
- ¿Cómo encaja con la filosofía de Idiomark?
- ¿Qué principios de diseño guiaron esto?

# Backwards Compatibility

Describe cómo interactúa esta extensión con:

- El protocolo Idiomark núcleo
- Los PEPs existentes
- Las herramientas que no soportan esta extensión

Responde:

- ¿Es un cambio disruptivo?
- ¿Pueden las herramientas antiguas ignorar esta extensión con elegancia?
- ¿Necesitan migración los archivos Idiomark existentes?

# Reference Implementation

Enlaza a una implementación funcional que demuestre esta extensión:

- Repositorio de GitHub
- Paquete npm
- Ejemplos de código
- Aplicación demo

Si aún no está implementada, proporciona una hoja de ruta para la implementación.

# Security Considerations

Discute las posibles implicaciones de seguridad:

- Nuevos vectores de ataque introducidos
- Preocupaciones de privacidad
- Requisitos de validación de datos
- Cambios en el modelo de confianza

Si no hay implicaciones de seguridad, decláralo explícitamente: "Este PEP no introduce nuevas consideraciones de seguridad."

# Test Cases

Proporciona casos de test que validen la especificación:

- Ejemplos válidos
- Ejemplos inválidos
- Casos límite
- Tests de compatibilidad

# Open Issues

Lista cualquier cuestión sin resolver o área que necesite más discusión:

- [ ] Issue 1
- [ ] Issue 2

# Changelog

Registra los cambios principales de este PEP:

- **2026-02-14**: Borrador inicial

# Copyright

Este PEP está licenciado bajo la [Licencia MIT](https://opensource.org/licenses/MIT).

---

**Autores:** [Tu Nombre] (your.email@example.com)  
**Discusiones:** [Enlace al hilo de discusión]  
**Estado:** Draft
