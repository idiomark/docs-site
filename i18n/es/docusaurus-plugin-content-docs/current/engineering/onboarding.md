# Idiomark - Guía de onboarding para desarrolladores

> **Última actualización**: 2026-02-11
> **¡Bienvenido al equipo de Idiomark!**

## Tabla de contenidos

1. [Bienvenida](#welcome)
2. [Día 1: Configuración](#day-1-setup)
3. [Semana 1: Fundamentos](#week-1-foundation)
4. [Semana 2: Primera contribución](#week-2-first-contribution)
5. [Mes 1: Competencia](#month-1-proficiency)
6. [Recursos](#resources)
7. [Obtener ayuda](#getting-help)

---

## Bienvenida {#welcome}

¡Estamos encantados de que te unas al equipo de Idiomark! Esta guía te ayudará a ponerte al día de forma rápida y cómoda.

### ¿Qué es Idiomark?

Idiomark es un estándar abierto para representar la personalidad y el estilo de comunicación humanos en aplicaciones de IA. Piénsalo como:

- **"OAuth para la personalidad"** - Una forma estándar de representar la personalidad
- **"RSS para feeds de personalidad"** - Perfiles de personalidad portables
- **"ActivityPub para la personalidad"** - Datos de personalidad federados

### Nuestra misión

> "Democratizar el modelado de la personalidad para las aplicaciones de IA"

Creemos que la personalidad debería ser:

- **Portable** - Lleva tu personalidad entre servicios de IA
- **Transparente** - Entiende cómo te percibe la IA
- **Controlable** - Decide qué compartir y con quién

### Nuestra cultura

| Valor                   | Qué significa                               |
| ------------------------ | ------------------------------------------- |
| **Por defecto, abierto** | Construir para uso público, no herramientas internas |
| **Enviar con confianza** | Tests, docs y pulido antes de hacer merge   |
| **Aprender en público**  | Compartir avances, fallos y aprendizajes    |
| **Respetar la agencia del usuario** | La privacidad y el control del usuario son innegociables |

---

## Día 1: Configuración {#day-1-setup}

### 1. Configuración del entorno (30 minutos)

#### Requisitos previos

Asegúrate de tener:

| Herramienta | Versión mínima | Comprobar con    |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | Última          | `code --version` |

#### Instalar pnpm (si aún no lo tienes)

```bash
npm install -g pnpm
```

### 2. Clonar el repositorio (5 minutos)

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. Entorno de desarrollo (15 minutos)

#### Instalar extensiones de VS Code

Instala estas extensiones para la mejor experiencia de desarrollo:

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Configurar los hooks de Git

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. Primer build (10 minutos)

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. Ejecutar los tests (5 minutos)

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. Configurar las API keys (5 minutos)

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ Checklist del día 1

- [ ] Entorno de desarrollo configurado
- [ ] Repositorio clonado y dependencias instaladas
- [ ] Todos los paquetes compilan correctamente
- [ ] Todos los tests pasan
- [ ] Extensiones de VS Code instaladas
- [ ] Slack unido
- [ ] Acceso a GitHub confirmado

---

## Semana 1: Fundamentos {#week-1-foundation}

### Objetivo: entender la arquitectura del código

### Día 1: Visión general de la arquitectura

**Lectura** (1 hora):

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - Visión general del proyecto
2. [PRD.md](../prd.md) - Requisitos del producto
3. [adapter-framework.md](../adapter-framework.md) - Cómo funcionan los adaptadores

**Actividad** (1 hora):

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**Entregable**: crea un diagrama que muestre la relación entre los paquetes.

### Día 2: Análisis profundo del paquete central

**Lectura** (1 hora):

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Estructuras de datos
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - Lógica principal de extracción
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - Integración con LLM

**Actividad** (2 horas):

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**Ejercicio**: crea una extracción simple desde texto:

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

Ejecútalo: `node --loader ts-node/esm test-file.ts`

### Día 3: Framework de adaptadores

**Lectura** (1 hora):

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - Clase base
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - Implementación de ejemplo
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - Descubrimiento

**Actividad** (2 horas):

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**Ejercicio**: añade registro de depuración al adaptador de GitHub:

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### Día 4: Uso del CLI

**Lectura** (30 minutos):

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - Documentación del CLI
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - Implementación de comandos

**Actividad** (2,5 horas):

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**Ejercicio**: crea un perfil personalizado:

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### Día 5: Interfaz web

**Lectura** (30 minutos):

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - Visión general de la aplicación web
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - Componentes de UI

**Actividad** (1 hora):

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**Ejercicio**: haz un cambio en la UI:

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ Checklist de la semana 1

- [ ] Arquitectura comprendida (diagrama creado)
- [ ] Código del paquete central revisado
- [ ] Framework de adaptadores comprendido
- [ ] Comandos del CLI probados
- [ ] Interfaz web explorada
- [ ] Primer cambio de código hecho y probado

---

## Semana 2: Primera contribución {#week-2-first-contribution}

### Objetivo: hacer tu primera contribución significativa

### Día 1: Elegir un issue

**Buenos primeros issues**:

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**Criterios para el primer issue**:

- Alcance pequeño (completable en menos de 4 horas)
- Requisitos bien definidos
- Tiene criterios de aceptación
- No está en el camino crítico

### Día 2-3: Implementación

**Flujo de trabajo**:

1. **Crear la rama**

```bash
git checkout -b feature/your-issue-number
```

2. **Hacer los cambios**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **Ejecutar los tests**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **Comprobación de tipos**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### Día 4: Revisión de código

**Antes de enviar**:

- [ ] Todos los tests pasan
- [ ] La cobertura no ha disminuido
- [ ] Sin errores de lint
- [ ] Documentación actualizada (si es necesario)
- [ ] Changelog actualizado

**Crear el PR**:

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### Día 5: Atender los comentarios

**Proceso**:

1. Revisar los comentarios en el PR
2. Hacer los cambios solicitados
3. Pushear a la misma rama
4. Solicitar revisión de nuevo
5. Atender cualquier comentario restante

**¡Merge!** 🎉

### ✅ Checklist de la semana 2

- [ ] Issue elegido y comprendido
- [ ] Implementación completada
- [ ] Tests añadidos/actualizados
- [ ] PR creado y aprobado
- [ ] Cambios fusionados

---

## Mes 1: Competencia {#month-1-proficiency}

### Objetivo: convertirte en un contribuidor productivo

### Semanas 3-4: Profundizar el conocimiento

#### Elegir un área de enfoque

**Enfoque del equipo central**:

- Integración de LLM e ingeniería de prompts
- Mejoras de la precisión del análisis
- Optimización de rendimiento

**Enfoque del equipo de adaptadores**:

- Implementaciones de adaptadores nuevos
- Fiabilidad de los adaptadores
- Gestión de límites de tasa

**Enfoque del equipo web**:

- Mejoras de UI/UX
- Actualizaciones en tiempo real
- Visualización

**Enfoque del equipo de plataforma**:

- Escalabilidad de la infraestructura
- Automatización de despliegues
- Monitoreo y alertas

#### Planificación del sprint

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### Objetivos del mes 1

#### Habilidades técnicas

- [ ] Navegar el monorepo con soltura
- [ ] Entender la arquitectura de adaptadores
- [ ] Implementar funcionalidades nuevas
- [ ] Depurar problemas de forma independiente

#### Habilidades de proceso

- [ ] Crear PRs de alta calidad
- [ ] Revisar los PRs de otros
- [ ] Participar en discusiones de diseño
- [ ] Documentar las decisiones

#### Entregables

- [ ] 3-5 issues completados
- [ ] 1-2 issues revisados
- [ ] 1 ADR creado (si aplica)
- [ ] 1 artículo de blog o dev log (opcional)

---

## Recursos {#resources}

### Documentación

| Documento                 | Propósito               | Ubicación                                                    |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | Requisitos del producto | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | Desarrollo de adaptadores | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | Referencia de la API    | [docs/engineering/API.md](./api.md)                          |
| **Engineering Standards** | Calidad del código      | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | Decisiones de arquitectura | [docs/engineering/ADRS.md](./adr.md)                      |

### Herramientas

| Herramienta            | Propósito           | Enlace                                               |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | Alojamiento de código | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | Seguimiento de issues | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Preguntas y discusiones | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | Comunicación diaria | [your-org].slack.com                                 |
| **Notion**             | Documentación       | https://notion.so/idiomark                       |
| **Figma**              | Mockups de diseño   | https://figma.com/file/idiomark                  |

### Recursos de aprendizaje

**Recursos externos**:

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## Obtener ayuda {#getting-help}

### Cuándo preguntar

| Tipo de pregunta          | Dónde preguntar   | Respuesta esperada   |
| ------------------------- | ----------------- | -------------------- |
| **Duda rápida de sintaxis** | Slack #dev        | < 1 hora             |
| **Pregunta de arquitectura** | GitHub Discussion | < 24 horas           |
| **Reporte de bug**        | GitHub Issue      | Triaje en 48 horas   |
| **Solicitud de funcionalidad** | GitHub Discussion | Discusión comunitaria |
| **Bloqueo de onboarding** | Slack #onboarding | < 2 horas            |
| **Incidente de producción** | Ingeniero de guardia | < 15 minutos      |

### Hacer buenas preguntas

**Plantilla**:

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### Horario de oficina

| Sesión                           | Hora                 | Tema               |
| -------------------------------- | -------------------- | ------------------ |
| **New Contributor Office Hours** | Miércoles 2-3pm PT   | Ayuda de onboarding |
| **Architecture Office Hours**    | Jueves 10-11am PT    | Discusiones de diseño |
| **Bug Triage**                   | Viernes 9-10am PT    | Triaje de issues   |

### Programa de mentoría

**Para contribuidores nuevos**:

1. Solicita un mentor en `#onboarding`
2. Programa sesiones 1:1
3. Obtén apoyo de revisión de código
4. Puntos de control de progreso a las 2 semanas, 1 mes y 3 meses

**Para mentores**:

- Reunirse semanalmente con el aprendiz
- Revisar juntos los primeros PRs
- Ayudar a navegar el código
- Dar feedback de crecimiento

---

## Flujo de trabajo de desarrollo

### Flujo diario

1. **Mañana**
   - Revisar las notificaciones de Slack
   - Revisar los issues de GitHub asignados
   - Planificar el trabajo del día

2. **Desarrollo**
   - Crear/cambiar a la rama de funcionalidad
   - Escribir código + tests
   - Ejecutar los tests con frecuencia

3. **Antes de terminar el día**
   - Pushear el trabajo a GitHub
   - Crear/actualizar el PR si está listo
   - Actualizar el estado del issue

### Flujo de Git

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### Formato de mensajes de commit

```
<type>: <subject>

<body>

<footer>
```

**Tipos**: feat, fix, docs, refactor, test, chore

**Ejemplos**:

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## Tareas habituales

### Ejecutar el proyecto

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### Depuración

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### Trabajar con adaptadores

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## Próximos pasos

Tras el onboarding, deberías:

1. **Unirte a un equipo** - Central, Adaptadores, Web o Plataforma
2. **Elegir un área de enfoque** - Profundizar la experiencia en un área
3. **Contribuir con regularidad** - Apunta a 1-2 PRs por semana
4. **Participar en discusiones** - Arquitectura, diseño, planificación
5. **Mentorizar a otros** - Ayudar a los contribuidores nuevos (tras 3 meses)

---

## Crecimiento profesional

### Progresión

| Nivel            | Criterios                                  | Plazo      |
| ---------------- | ------------------------------------------ | ---------- |
| **Contribuidor** | 1+ PRs fusionados                          | -          |
| **Colaborador**  | 5+ PRs fusionados, revisor activo          | 3 meses    |
| **Mantenedor**   | 20+ PRs fusionados, autor de ADR, revisor  | 6 meses    |
| **Lead**         | Experto del dominio, tech lead en funcionalidades mayores | 12+ meses |

### Desarrollo de habilidades

**Habilidades técnicas**:

- Dominio de TypeScript
- Buenas prácticas de Node.js
- Integración de LLM
- Diseño de APIs
- Diseño de sistemas

**Habilidades blandas**:

- Redacción técnica
- Revisión de código
- Mentoría
- Comunicación
- Liderazgo

---

**¡Bienvenido de nuevo! Nos alegra que estés aquí.** 🚀

**¿Preguntas?** Escribe en `#onboarding` o envía un email a eng@idiomark.org
