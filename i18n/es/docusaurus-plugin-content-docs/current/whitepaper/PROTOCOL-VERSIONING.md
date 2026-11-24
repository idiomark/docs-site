---
title: Guía de versionado del protocolo
sidebar_label: Guía de versionado
description: Cómo gestiona Idiomark las versiones y extensiones del protocolo
---

# Guía de versionado del protocolo

Este documento explica cómo gestiona Idiomark las versiones, extensiones y documentación para garantizar claridad, estabilidad y extensibilidad.

## Visión general

Idiomark sigue un **modelo de versionado de doble vía** inspirado en estándares de la industria como los RFC de la IETF, los PEP de Python y los EIP de Ethereum:

1. **Versiones del protocolo núcleo** - La especificación fundacional de Idiomark (versionado semántico)
2. **Propuestas de mejora de Idiomark (PEPs)** - Extensiones y variantes del protocolo núcleo

## Versionado del protocolo núcleo

### Versionado semántico

El Idiomark núcleo usa [Versionado Semántico 2.0.0](https://semver.org/):

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (v1.0 → v2.0): Cambios disruptivos en la especificación núcleo
- **MINOR** (v1.0 → v1.1): Adiciones de características compatibles hacia atrás
- **PATCH** (v1.0.0 → v1.0.1): Correcciones de bugs compatibles hacia atrás

### Ciclo de vida de las versiones

Cada versión major/minor sigue este ciclo de vida:

```
Draft → Review → Stable → Superseded → Deprecated
```

| Estado         | Descripción                        | Nivel de soporte    |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | En desarrollo activo               | Solo experimental   |
| **Review**     | Completa en características, buscando feedback | Pruebas beta |
| **Stable**     | Lista para producción, recomendada | Soporte completo    |
| **Superseded** | Reemplazada por una versión más nueva | Solo mantenimiento |
| **Deprecated** | Fin de vida anunciado              | Solo correcciones de seguridad |

### Versiones actuales

| Versión  | Estado     | Lanzada    | Fecha EOL  |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Propuestas de mejora de Idiomark (PEPs)

### ¿Qué es un PEP?

Un **PEP** es un documento de diseño que:

- Extiende el protocolo núcleo de Idiomark para casos de uso específicos
- Mantiene compatibilidad hacia atrás con la especificación núcleo
- Declara qué versión(es) del protocolo núcleo requiere
- Tiene su propia versión y ciclo de vida independientes

### Numeración de los PEPs

Los PEPs se numeran secuencialmente empezando por 0:

- **PEP-0**: Idiomark-Fun (Viral/Experimental)
- **PEP-1**: IdiomarkD (Extensión de desarrollo)
- **PEP-2**: IdiomarkH (Extensión de salud) [Draft]
- **PEP-3**: IdiomarkA (Extensión de analítica) [Draft]

### Estructura de un PEP

Cada PEP sigue esta plantilla:

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### Flujo de estados de un PEP

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| Estado        | Descripción                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Trabajo en progreso, no listo para revisión          |
| **Review**    | Propuesta completa buscando feedback de la comunidad |
| **Final**     | Especificación aceptada y finalizada                 |
| **Active**    | Final + implementación de referencia mantenida activamente |
| **Withdrawn** | El autor retiró la propuesta                         |
| **Rejected**  | La comunidad rechazó la propuesta                    |

### Tipos de PEP

| Tipo                | Propósito                   | Ejemplo              |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | Nuevas características/extensiones | IdiomarkD, IdiomarkH |
| **Informational**   | Patrones de diseño, directrices | Guía de buenas prácticas |
| **Process**         | Cambios en la gobernanza de Idiomark | El propio proceso de PEPs |

## Estrategia de control de versiones

### Para el protocolo núcleo

**Estructura del repositorio:**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**Regla de inmutabilidad:**

- Una vez que una versión se marca **Stable**, sus archivos de especificación son **inmutables**
- Las correcciones de bugs van en documentos de erratas, no en la especificación original
- Los cambios disruptivos requieren una nueva versión major

### Para los PEPs

**Estructura del repositorio:**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**Versionado:**

- Cada PEP tiene su propia versión (p. ej., IdiomarkD v1.2)
- Los PEPs declaran compatibilidad con versiones del protocolo núcleo
- Ejemplo: `requires: Idiomark v1.0+` significa "funciona con v1.0 y posteriores"

## Navegación de la documentación

### Estructura del menú en Docusaurus

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### Estructura de URLs

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## Cómo proponer una nueva extensión {#how-to-propose-a-new-extension}

### 1. Revisa los PEPs existentes

Antes de crear un nuevo PEP, revisa las propuestas existentes para evitar duplicación.

### 2. Redacta tu PEP

Usa la [plantilla de PEP](./peps/template.md) para estructurar tu propuesta.

### 3. Envíalo a revisión

Abre un pull request con tu borrador del PEP en `docs/whitepaper/peps/`.

### 4. Feedback de la comunidad

Interactúa con el feedback e itera sobre tu propuesta.

### 5. Aprobación final

Una vez alcanzado el consenso, el PEP pasa a estado **Final**.

## Ejemplos del mundo real

### El enfoque de Ethereum

- **Yellow Paper**: Especificación del protocolo núcleo
- **EIPs**: Extensiones y mejoras
  - EIP-20: Token Standard
  - EIP-721: NFT Standard
  - EIP-1559: Fee Market

### El enfoque de Python

- **Especificación del lenguaje**: Python núcleo
- **PEPs**: Propuestas de mejora
  - PEP-8: Style Guide
  - PEP-484: Type Hints
  - PEP-3156: Async/Await

### El enfoque HTTP/IETF

- **RFCs núcleo**: HTTP/1.1 (RFC 2616), HTTP/2 (RFC 7540)
- **RFCs de extensión**: WebSockets (RFC 6455), CORS (RFC 6454)

## Beneficios de este modelo

✅ **Un único whitepaper canónico** - Sin confusión sobre "qué whitepaper de Idiomark"
✅ **Mecanismo claro de extensiones** - PEPs para variantes y casos de uso
✅ **Control de versiones profesional** - Versionado semántico para estabilidad
✅ **Escalabilidad** - Fácil añadir nuevas extensiones sin saturar la documentación núcleo
✅ **Alineación con la industria** - Sigue patrones probados de protocolos importantes

## FAQ

### P: ¿Es IdiomarkD un protocolo separado?

**R:** No. IdiomarkD es una **extensión** del protocolo núcleo de Idiomark (PEP-1). Añade características específicas de desarrollo manteniéndose totalmente compatible con Idiomark v1.0.

### P: ¿Puedo usar Idiomark v1.0 e IdiomarkD juntos?

**R:** ¡Sí! IdiomarkD requiere Idiomark v1.0+ y lo extiende. Puedes usar las características núcleo de Idiomark junto a las características de IdiomarkD.

### P: ¿Qué pasa cuando se lance Idiomark v2.0?

**R:** Idiomark v1.0 pasa a estado **Superseded** pero sigue soportado. Las extensiones (PEPs) declararán compatibilidad con v2.0 a medida que se actualicen.

### P: ¿Cómo sé qué versión usar?

**R:** Usa la última versión **Stable** del protocolo núcleo (actualmente v1.0). Para extensiones, elige los PEPs que se ajusten a tu caso de uso.

### P: ¿Puedo crear mi propio PEP?

**R:** ¡Por supuesto! Sigue el [proceso de propuesta de PEPs](#how-to-propose-a-new-extension) para enviar tu extensión a revisión de la comunidad.

## Documentación relacionada

- [Especificación del protocolo núcleo](./v1/specification.md)
- [Plantilla de PEP](./peps/template.md)
- [Guía de contribución](../contributing.md)
- [Hoja de ruta](../roadmap.md)

---

**Última actualización:** 2026-02-14  
**Estado:** Documento vivo  
**Mantenedores:** Idiomark Core Team
