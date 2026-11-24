---
sidebar_position: 1
title: Diversidad de clientes
description: Construye clientes de Idiomark en cualquier lenguaje de programación
---

# Diversidad de clientes

Idiomark está diseñado para la adopción multi-lenguaje y multi-implementación. Esta sección cubre todo lo que necesitas para construir clientes conformes en cualquier lenguaje de programación.

## ¿Por qué la diversidad de clientes?

La diversidad de clientes es crítica para un ecosistema de protocolo saludable:

- **Descentralización**: Múltiples implementaciones independientes previenen puntos únicos de fallo
- **Resiliencia**: Los bugs de un cliente no afectan a todos los usuarios
- **Innovación**: Diferentes equipos pueden experimentar con diferentes enfoques
- **Confianza**: Los usuarios pueden elegir clientes que coincidan con sus valores y requisitos

## Inicio rápido

### 1. Obtén el esquema

Las definiciones autoritativas del JSON Schema están en el directorio `spec/`:

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. Valida un archivo

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. Ejecuta las pruebas de conformidad

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## Secciones de la documentación

### [Especificación del protocolo](/format)

Documentación detallada campo por campo del formato de archivo Idiomark, incluyendo:
- Definiciones de tipos
- Campos requeridos vs. opcionales
- Reglas de validación
- Ejemplos en varios lenguajes

### Pruebas de conformidad

Cómo validar tu implementación contra la suite de pruebas oficial:
- Formato de vectores de prueba
- Ejecución de la suite de conformidad
- Creación de tu propio runner de pruebas

### Programa de certificación

Obtén la certificación oficial de tu implementación:
- Niveles de certificación (Bronce, Plata, Oro)
- Proceso de envío
- Registro de clientes certificados

### Guía de implementación

Guía paso a paso para construir un cliente Idiomark:
- Ejemplos específicos por lenguaje
- Mejores prácticas
- Errores comunes

## Clientes certificados actualmente

| Implementación | Lenguaje | Nivel | Repositorio |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Oficial | [GitHub](https://github.com/idiomark/idiomarkengine) |

El registro completo de implementaciones certificados estará disponible pronto.

## Empieza

1. Lee la [Especificación](/format)
2. Sigue la Guía de implementación
3. Ejecuta la suite de Conformidad
4. Obtén la certificación
