---
title: Propuestas de mejora de Idiomark (PEPs)
sidebar_label: Resumen de PEPs
description: Extensiones y variantes del Idiomark núcleo
---

# Propuestas de mejora de Idiomark (PEPs)

Las Propuestas de mejora de Idiomark (PEPs) son documentos de diseño que extienden el Idiomark núcleo para casos de uso, dominios o comunidades específicas. Cada PEP mantiene la compatibilidad hacia atrás con la especificación núcleo mientras añade características especializadas.

## ¿Qué es un PEP?

Un **PEP** es:

- ✅ Una **extensión** del Idiomark núcleo
- ✅ **Compatible hacia atrás** con Idiomark v1.0+
- ✅ **Versionado independientemente** de la especificación núcleo
- ✅ **Impulsado por la comunidad** y abierto a propuestas

Un PEP **no** es:

- ❌ Un reemplazo del protocolo núcleo
- ❌ Un cambio disruptivo de Idiomark
- ❌ Una especificación propietaria o cerrada

## PEPs activos {#active-peps}

### Standards Track

Estos PEPs definen nuevas características y extensiones del protocolo:

| PEP                 | Título      | Estado | Descripción                                                   |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | Herramienta viral de acuñación de personalidad para GitHub/Twitter |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | Extensión de desarrollo (estilo de código, flujo de trabajo, herramientas) |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | Extensión de salud (comunicación con pacientes, alfabetización sanitaria) |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | Extensión de analítica (seguimiento temporal, métricas comparativas) |

### Informational

Estos PEPs aportan directrices y buenas prácticas:

| PEP | Título          | Estado | Descripción                           |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | Best Practices | -      | Directrices para la implementación de Idiomark |
| TBD | Security Guide | -      | Consideraciones de seguridad para herramientas Idiomark |

## Definiciones de estado de los PEPs

| Estado        | Significado                                          |
| ------------- | ---------------------------------------------------- |
| **Draft**     | Trabajo en progreso, no listo para producción        |
| **Review**    | Propuesta completa buscando feedback de la comunidad |
| **Final**     | Especificación aceptada y finalizada                 |
| **Active**    | Final + implementación de referencia mantenida activamente |
| **Withdrawn** | El autor retiró la propuesta                         |
| **Rejected**  | La comunidad rechazó la propuesta                    |

## Cómo usar los PEPs

### Para usuarios

**Elige los PEPs según tu caso de uso:**

- 🎮 **¿Construyendo una herramienta viral?** → Usa el PEP-0 (Idiomark-Fun)
- 💻 **¿App orientada a desarrolladores?** → Usa el PEP-1 (IdiomarkD)
- 🏥 **¿Aplicación de salud?** → Usa el PEP-2 (IdiomarkH) [Draft]
- 📊 **¿Plataforma de analítica?** → Usa el PEP-3 (IdiomarkA) [Draft]

**Los PEPs son modulares** - puedes combinar varios PEPs en un solo perfil:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### Para desarrolladores

**Implementar soporte de PEPs:**

1. **Empieza con el Idiomark núcleo** - Implementa primero Idiomark v1.0
2. **Añade las extensiones PEP** - Parsea los campos `extensions.<pep-name>`
3. **Degradación elegante** - Ignora los PEPs desconocidos
4. **Valida los esquemas** - Usa validadores específicos de cada PEP

**Ejemplo:**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## Proponer un nuevo PEP

¿Tienes una idea para una extensión de Idiomark? Así es como proponerla:

### 1. Revisa los PEPs existentes

Revisa los [PEPs activos](#active-peps) para evitar duplicación.

### 2. Usa la plantilla

Empieza con la [plantilla de PEP](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md) para estructurar tu propuesta.

### 3. Redacta tu PEP

Incluye:

- **Abstract** - ¿Qué problema resuelve?
- **Specification** - Detalles técnicos y esquema
- **Rationale** - ¿Por qué este enfoque?
- **Backwards Compatibility** - ¿Cómo interactúa con el Idiomark núcleo?
- **Reference Implementation** - Código funcional que demuestre la extensión

### 4. Envíalo a revisión

Abre un pull request en el [repositorio de Idiomark](https://github.com/idiomark/idiomarkengine) con tu borrador del PEP.

### 5. Feedback de la comunidad

Interactúa con el feedback, itera sobre tu propuesta y atiende las preocupaciones.

### 6. Aprobación final

Una vez alcanzado el consenso, tu PEP pasa a estado **Final**.

## Gobernanza de los PEPs

### ¿Quién puede proponer un PEP?

**¡Cualquiera!** Los PEPs son impulsados por la comunidad. Si tienes un caso de uso que el protocolo núcleo no cubre, propone una extensión.

### ¿Quién aprueba los PEPs?

El **Idiomark Core Team** revisa las propuestas con la participación de la comunidad. Criterios de aprobación:

- ✅ Resuelve un problema real
- ✅ Mantiene la compatibilidad hacia atrás
- ✅ Tiene una implementación de referencia (o un camino claro hacia ella)
- ✅ No duplica PEPs existentes
- ✅ Sigue los principios de diseño de Idiomark

### ¿Pueden rechazarse los PEPs?

Sí. Motivos habituales de rechazo:

- ❌ Rompe la compatibilidad hacia atrás
- ❌ Demasiado estrecho/específico (mejor como herramienta, no como PEP)
- ❌ Duplica funcionalidad existente
- ❌ Carece de apoyo de la comunidad
- ❌ Preocupaciones de seguridad/privacidad

## Principios de diseño para los PEPs

Todos los PEPs deben seguir estos principios:

### 1. Compatibles hacia atrás

Los PEPs **no deben** romper las implementaciones Idiomark existentes. Las herramientas que no soporten un PEP deberían poder:

- Parsear los campos Idiomark núcleo
- Ignorar la extensión PEP con elegancia
- Funcionar sin los datos del PEP

### 2. Namespaced

Los PEPs viven en el campo `extensions` con un namespace único:

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. Versionados independientemente

Cada PEP tiene su propia versión, independiente del Idiomark núcleo:

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. Declarar requisitos

Los PEPs deben declarar qué versión(es) del Idiomark núcleo requieren:

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. Conscientes de la privacidad

Los PEPs deberían:

- Minimizar la recopilación de datos sensibles
- Soportar opt-in/opt-out
- Habilitar la portabilidad de datos
- Documentar las implicaciones de privacidad

## Preguntas frecuentes

### P: ¿Puedo usar varios PEPs juntos?

**R:** ¡Sí! Los PEPs están diseñados para ser composables. Un solo perfil puede incluir múltiples extensiones.

### P: ¿Qué pasa si dos PEPs entran en conflicto?

**R:** Los PEPs deberían diseñarse para evitar conflictos. Si surgen conflictos, el proceso de gobernanza de PEPs los resolverá.

### P: ¿Puedo crear un PEP privado para mi empresa?

**R:** Sí, pero no será un PEP "oficial". Puedes usar el campo `extensions` con tu propio namespace (p. ej., `extensions.acme-corp`).

### P: ¿Cómo sé qué PEPs soporta una herramienta?

**R:** Las herramientas deberían documentar su soporte de PEPs. Busca insignias como:

- ✅ Soporta Idiomark v1.0
- ✅ Soporta PEP-1 (IdiomarkD)
- ⚠️ Soporte parcial de PEP-3 (IdiomarkA)

### P: ¿Puede un PEP pasar a formar parte del protocolo núcleo?

**R:** ¡Sí! Si un PEP gana adopción generalizada, puede promocionarse a la especificación núcleo en una futura versión major (p. ej., Idiomark v2.0).

## Documentación relacionada

- [Especificación del protocolo núcleo](/whitepaper/v1/specification) - La especificación base de Idiomark
- [Guía de contribución](/contributing) - Cómo contribuir a Idiomark

## Participa

- 💬 **Discute los PEPs** - Únete al [Discord de Idiomark](https://discord.gg/idiomark)
- 📝 **Propón un PEP** - Abre un PR con tu propuesta
- 🐛 **Reporta problemas** - Archiva bugs sobre los PEPs existentes
- ⭐ **Estrella en GitHub** - Muestra tu apoyo

---

**Última actualización:** 2026-02-14  
**Mantenedores:** Idiomark Core Team
