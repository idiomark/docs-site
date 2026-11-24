# CLI generadora de adaptadores de Idiomark - Guía de usuario

## Resumen {#overview}

La CLI generadora de adaptadores de Idiomark es una herramienta de línea de comandos totalmente funcional que genera adaptadores nuevos con un trabajo manual mínimo. El usuario ejecuta un comando y obtiene un esqueleto de adaptador funcional.

## Instalación

La CLI forma parte del paquete `@idiomark/cli`:

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## Comandos disponibles

### 1. Crear un adaptador nuevo

```bash
idiomark adapter create <name> [options]
```

**Opciones:**
- `-t, --template <type>` - Plantilla del adaptador (rest, graphql, scrape, rss, email, forum)
- `-a, --auth <type>` - Tipo de autenticación (oauth2, bearer, apikey, none)
- `-b, --base-url <url>` - URL base de la API
- `-d, --docs <url>` - URL de la documentación de la API
- `-o, --output <path>` - Directorio de salida
- `-D, --description <text>` - Descripción del adaptador
- `-i, --interactive` - Modo interactivo con preguntas guiadas

**Ejemplo:**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**Qué genera:**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (con el enlace a la documentación de la API)
└── src/
    ├── index.ts (implementación del adaptador)
    ├── types.ts (tipos de TypeScript)
    ├── api.ts (cliente de la API)
    └── config.ts (configuración)
```

### 2. Validar un adaptador

```bash
idiomark adapter validate <name>
```

**Opciones:**
- `-s, --strict` - Modo de validación estricta

**Comprobaciones:**
- Implementa la interfaz BaseAdapter correctamente
- Tiene tipos de TypeScript adecuados
- Exporta las funciones requeridas
- El README está completo
- Compila sin errores

### 3. Probar un adaptador

```bash
idiomark adapter test <name> [options]
```

**Opciones:**
- `-m, --mock` - Usar datos simulados (por defecto)
- `-l, --live` - Realizar llamadas reales a la API
- `-u, --username <user>` - Probar con un usuario específico

### 4. Listar adaptadores

```bash
idiomark adapter list
```

**Muestra:**
- Todos los adaptadores instalados
- Su estado (working, deprecated, experimental)
- Disponibilidad de la API
- Información de límites de peticiones

### 5. Información de un adaptador

```bash
idiomark adapter info <name>
```

**Muestra información detallada:**
- Descripción
- Enlaces a la documentación de la API
- Configuración de autenticación
- Límites de peticiones
- Ejemplo de uso

## Plantillas de adaptadores {#adapter-templates}

### API REST
La mejor opción para APIs REST tradicionales con endpoints.

### GraphQL
La mejor opción para APIs GraphQL con soporte de query/mutation.

### Web scraper
La mejor opción para plataformas sin APIs públicas. Incluye medidas anti-detección.

### Feed RSS/Atom
La mejor opción para blogs, sitios de noticias y feeds.

### Email/Boletines
La mejor opción para servidores de correo y boletines (IMAP/POP3).

### Foros/Comunidades
La mejor opción para foros de discusión y plataformas comunitarias.

## Flujo de trabajo de ejemplo

1. **Crea un adaptador nuevo:**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **Ve al directorio del adaptador:**
```bash
cd packages/adapters/reddit
```

3. **Instala las dependencias:**
```bash
npm install
```

4. **Implementa los métodos del adaptador en `src/index.ts`**

5. **Compila el adaptador:**
```bash
npm run build
```

6. **Valida el adaptador:**
```bash
idiomark adapter validate reddit
```

7. **Prueba el adaptador:**
```bash
idiomark adapter test reddit --live
```

## Características del código generado

Todos los adaptadores generados incluyen:
- Soporte completo de TypeScript con definiciones de tipos
- Manejo de errores adecuado
- Límites de peticiones (donde aplique)
- Soporte de caché
- Manejo de autenticación (OAuth2, Bearer, API Key o ninguna)
- Ejemplo de uso en el README
- Configuración de compilación con tsup
- Plantillas de archivos de prueba

## Modo interactivo

Para una experiencia guiada, usa la opción interactiva:

```bash
idiomark adapter create myadapter --interactive
```

Se te preguntará por:
- El tipo de plantilla del adaptador
- El tipo de autenticación
- La URL base de la API
- La URL de la documentación
- La descripción
- El directorio de salida

## Estructura del proyecto

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Comandos principales de adaptadores
│   ├── generators/
│   │   ├── rest-generator.ts   # Generador de APIs REST
│   │   ├── graphql-generator.ts # Generador GraphQL
│   │   ├── scrape-generator.ts  # Generador de web scrapers
│   │   ├── rss-generator.ts     # Generador de feeds RSS
│   │   ├── email-generator.ts   # Generador de email
│   │   └── forum-generator.ts   # Generador de foros
│   ├── validators/
│   │   └── adapter-validator.ts # Validación de adaptadores
│   ├── utils/
│   │   └── test-runner.ts       # Ejecución de pruebas
│   └── index.ts                # Punto de entrada de la CLI
└── package.json
```

## Contribuir

Para añadir una nueva plantilla de adaptador:

1. Crea un nuevo archivo generador en `src/generators/`
2. Implementa la función `generate[Template]Adapter`
3. Añádelo al objeto de generadores en `commands/adapter.ts`
4. Actualiza el texto de ayuda de la CLI

## Licencia

BUSL 1.1
