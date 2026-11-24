# Contribuir a Idiomark

¡Gracias por tu interés en contribuir! Idiomark es un protocolo abierto y damos la bienvenida a contribuciones de la comunidad.

## Formas de contribuir

Aceptamos contribuciones en muchas formas:

- **Adaptadores** - Construye integraciones para plataformas nuevas (¡gana bounties!)
- **Documentación** - Mejora las guías y los ejemplos
- **Reportes de bugs** - Ayúdanos a encontrar y arreglar problemas
- **Solicitudes de características** - Sugiere mejoras
- **Revisión de código** - Revisa pull requests
- **Comunidad** - Ayuda a otros usuarios

### Contribuidores de adaptadores

¿Quieres construir un adaptador? Consulta:

- **[Guía de contribución de adaptadores](./contributing-adapters.md)** - Guía paso a paso para construir adaptadores
- **[Estándares de calidad de adaptadores](./adapter-quality.md)** - Criterios de calidad y lista de verificación
- **[Bounties](https://idiomark.org/bounties)** - Gana dinero construyendo adaptadores
- **[Hall of Fame](https://idiomark.org/hall-of-fame)** - Mira quién está contribuyendo

## Inicio rápido

1. Haz un fork del repositorio
2. Clona tu fork: `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. Instala las dependencias: `pnpm install`
4. Haz tus cambios
5. Envía un pull request

## Desarrollo

### Requisitos previos

- Node.js 18+
- pnpm 9+

### Configuración

```bash
# Instalar las dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Ejecutar las pruebas
pnpm test

# Compilar todos los paquetes
pnpm build
```

### Estructura del proyecto

```
idiomark/
├── packages/
│   ├── cli/          # Interfaz de línea de comandos
│   ├── core/         # Lógica central de extracción/validación
│   ├── sdk/          # SDK para desarrolladores
│   └── adapters/     # Adaptadores de plataforma (Twitter, GitHub, etc.)
├── docs/             # Especificación del protocolo
├── examples/         # Archivos .idiomark de ejemplo
└── turbo.json        # Configuración del monorepo
```

## Pautas de contribución

### Estilo de código

- Usa TypeScript para todo el código nuevo
- Sigue el estilo de código existente
- Añade comentarios JSDoc para las exportaciones
- Mantén las funciones pequeñas y enfocadas

### Mensajes de commit

Usa conventional commits:

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### Enviar cambios

1. Crea una rama nueva: `git checkout -b feature/my-feature`
2. Haz tus cambios
3. Escribe pruebas para la funcionalidad nueva
4. Asegúrate de que todas las pruebas pasan: `pnpm test`
5. Envía un pull request

## Reportar issues

Al reportar issues, incluye por favor:

- Versión de Idiomark
- Versión de Node.js
- Sistema operativo
- Pasos para reproducirlo
- Comportamiento esperado
- Comportamiento actual

## Documentación

- **[Guía de inicio rápido](./quickstart.md)** - Empieza en 5 minutos
- **[Especificación del protocolo](./spec.md)** - Especificación completa del protocolo
- **[Implementación de adaptadores](./adapters-guide.md)** - Cómo funcionan los adaptadores
- **[Documentación del SDK](./sdk.md)** - Guía del SDK para desarrolladores
- **[Ejemplos](./examples.md)** - Ejemplos de uso
- **[FAQ](./faq.md)** - Preguntas frecuentes

## Flujo de contribución de adaptadores

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. **Explora** [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) para ver los adaptadores disponibles
2. **Reclama** comentando en el issue o usando la CLI
3. **Implementa** siguiendo [contributing-adapters.md](./contributing-adapters.md)
4. **Prueba** para asegurar una cobertura >80%
5. **Envía** un PR con la [plantilla de adaptadores](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)
6. **Revisión** con los maintainers (se requieren 2+ aprobaciones)
7. **Merge** y recibe el pago del bounty

## Hall of Fame

Los principales contribuidores son reconocidos en el [Hall of Fame](https://idiomark.org/hall-of-fame). ¡Construye un adaptador para aparecer en la lista!

## Licencia

Al contribuir, aceptas que tus contribuciones se licenciarán bajo la Business Source License 1.1.
