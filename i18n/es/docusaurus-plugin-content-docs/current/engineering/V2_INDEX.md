# Índice de documentación de Idiomark V2

**Versión**: 1.0.0 | **Última actualización**: 2026-02-11

---

## Descripción general

Este directorio contiene documentación completa de las funcionalidades experimentales de Idiomark V2. V2 introduce dimensiones de personalidad basadas en psicolingüística que se ejecutan en paralelo con la V1 estable.

**Enlaces rápidos**:

- [Guía de inicio rápido](../v2-usage.md) - Guía de V2 para usuarios
- [Visión general de la estrategia](./v2-strategy.md) - Filosofía de desarrollo estilo Meta

---

## Documentación central de V2

### Para usuarios

| Documento                     | Descripción             | Audiencia              |
| ----------------------------- | ---------------------- | --------------------- |
| [V2_USAGE.md](../v2-usage.md) | Cómo usar las funcionalidades de V2 | Usuarios finales, desarrolladores |
| FAQ                           | Preguntas comunes sobre V2    | Todos los usuarios             |

### Para desarrolladores

| Documento                            | Descripción             | Audiencia                   |
| ------------------------------------ | ----------------------- | -------------------------- |
| [V2_MIGRATION.md](./V2_MIGRATION.md) | Guía de migración de API/SDK | Desarrolladores que integran Idiomark |
| [API.md](./api.md)                   | Referencia completa de la API  | Usuarios de la API                  |

---

## Documentación de ingeniería

### Documentos estratégicos

| Documento                              | Descripción                                | Estado      |
| -------------------------------------- | ------------------------------------------ | ----------- |
| [V2_STRATEGY.md](./v2-strategy.md)     | Filosofía de desarrollo paralelo estilo Meta | ✅ Completo |
| [V2_ROADMAP.md](./V2_ROADMAP.md)       | Cronograma de implementación e hitos     | ✅ Completo |
| [V2_GRADUATION.md](./V2_GRADUATION.md) | Criterios para graduar de V2 a V1              | ✅ Completo |

### Documentos de implementación

| Documento                                      | Descripción                             | Estado      |
| ---------------------------------------------- | --------------------------------------- | ----------- |
| [V2_RESEARCH_MAP.md](./V2_RESEARCH_MAP.md)     | Fundamentos de investigación de cada dimensión | ✅ Completo |
| [V2_TESTING.md](./V2_TESTING.md)               | Estrategia de testing y validación         | ✅ Completo |
| [V2_PERFORMANCE.md](./V2_PERFORMANCE.md)       | Presupuestos de rendimiento y benchmarks      | ✅ Completo |
| [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) | Escenarios de error y alternativas           | ✅ Completo |

---

## Dimensiones de personalidad de V2

| Dimensión               | Fundamento de investigación            | Estado | Graduación objetivo |
| ----------------------- | -------------------------------------- | ------ | ----------------- |
| **Big Five (OCEAN)**    | Costa & McCrae (1992)                  | Beta   | 2026-05           |
| **Marcadores lingüísticos** | LIWC (Pennebaker 2015)             | Beta   | 2026-06           |
| **Estilo de comunicación** | Norton (1983), investigación sobre preguntas | Beta | 2026-07       |
| **Patrones cognitivos** | Literatura sobre estilos cognitivos    | Beta   | 2026-08           |
| **Patrones emocionales** | Investigación sobre inteligencia emocional | Beta | 2026-09      |
| **Dinámicas sociales**  | Investigación en psicología social     | Beta   | 2026-10           |

---

## Relaciones entre documentos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 DOCUMENTATION MAP                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ STRATEGY LAYER                                                    │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_STRATEGY   │───▶│V2_ROADMAP   │───▶│V2_GRADUATION│      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ IMPLEMENTATION LAYER                                              │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │RESEARCH_MAP  │───▶│TESTING       │───▶│PERFORMANCE   │      │   │
│  │  │              │    │              │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────┐           │   │
│  │  │ERROR_HANDLING                                      │           │   │
│  │  └──────────────────────────────────────────────────────┘           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                              │                                         │
│                              ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ USAGE LAYER                                                      │   │
│  │                                                                  │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │   │
│  │  │V2_USAGE      │    │V2_MIGRATION │    │API Reference │      │   │
│  │  │(Users)       │    │(Developers)  │    │              │      │   │
│  │  └──────────────┘    └──────────────┘    └──────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Referencia rápida

### Empezar con V2

**Para usuarios**:

1. Lee [V2_USAGE.md](../v2-usage.md)
2. Prueba el flag `--experimental` en el CLI
3. Consulta [V2_STRATEGY.md](./v2-strategy.md) para la filosofía

**Para desarrolladores**:

1. Lee [V2_MIGRATION.md](./V2_MIGRATION.md)
2. Consulta [API.md](./api.md) como referencia
3. Revisa [V2_ERROR_HANDLING.md](./V2_ERROR_HANDLING.md) para las mejores prácticas

**Para contribuidores**:

1. Empieza por [V2_STRATEGY.md](./v2-strategy.md)
2. Revisa [V2_ROADMAP.md](./V2_ROADMAP.md) para el cronograma
3. Consulta [V2_TESTING.md](./V2_TESTING.md) para la validación

---

## Estado de la documentación

| Documento            | Última actualización | Estado de revisión |
| -------------------- | ------------ | ------------- |
| V2_STRATEGY.md       | 2026-02-11   | ✅ Aprobado   |
| V2_ROADMAP.md        | 2026-02-11   | ✅ Aprobado   |
| V2_RESEARCH_MAP.md   | 2026-02-11   | ✅ Aprobado   |
| V2_TESTING.md        | 2026-02-11   | ✅ Aprobado   |
| V2_PERFORMANCE.md    | 2026-02-11   | ✅ Aprobado   |
| V2_MIGRATION.md      | 2026-02-11   | ✅ Aprobado   |
| V2_GRADUATION.md     | 2026-02-11   | ✅ Aprobado   |
| V2_ERROR_HANDLING.md | 2026-02-11   | ✅ Aprobado   |
| V2_INDEX.md          | 2026-02-11   | ✅ Aprobado   |

---

## Contribuir a la documentación de V2

Al actualizar la documentación de V2:

1. **Mantén los docs sincronizados** - Si actualizas la implementación, actualiza todos los docs relacionados
2. **Control de versiones** - Añade número de versión y fecha a cada documento
3. **Referencias cruzadas** - Enlaza entre documentos relacionados
4. **Ejemplos** - Incluye ejemplos de código para todos los cambios de la API
5. **Ciclo de revisión** - Los docs se revisan cada dos semanas durante el desarrollo de V2

---

## Contacto

- **Incidencias de documentación**: [GitHub Issues](https://github.com/idiomark/issues)
- **PRs de documentación**: [GitHub PRs](https://github.com/idiomark/pulls)
- **Preguntas**: [Discord](https://discord.gg/idiomark)

---

**Mantenedor del índice**: Equipo de Documentación de Idiomark
**Última actualización**: 2026-02-11
**Próxima revisión**: 2026-03-11
