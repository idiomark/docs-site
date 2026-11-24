---
sidebar_position: 3
---

# Instalación

Pon Idiomark en marcha en tu máquina.

---

## Requisitos previos

- **Node.js** 20.0 o superior
- **pnpm**, **npm** o **yarn**

---

## Instalar la CLI

### Instalación global (recomendada)

Instala la CLI de Idiomark globalmente para usar el comando `idiomark` desde cualquier lugar:

```bash npm2yarn
npm install -g @idiomark/cli
```

Verifica la instalación:

```bash
idiomark --version
```

### Instalación en un proyecto

Instala como dependencia del proyecto:

```bash npm2yarn
npm install @idiomark/cli
```

Y ejecútala con:

```bash
npx idiomark --version
```

---

## Instalar el SDK Core

Para uso programático, instala el paquete core:

```bash npm2yarn
npm install @idiomark/core
```

---

## Paquetes de adaptadores

Idiomark usa adaptadores para extraer la personalidad de distintas plataformas. Instálalos según lo necesites:

| Adaptador | Paquete | Descripción |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | Extraer de tweets |
| GitHub | `@idiomark/adapter-github` | Extraer de issues, PRs y comentarios |
| Reddit | `@idiomark/adapter-reddit` | Extraer de posts y comentarios |
| Personalizado | Ver la [Guía de adaptadores](adapters-guide.md) | Crea el tuyo propio |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## Próximos pasos

- [Guía de inicio rápido](quickstart.md) - Tu primera extracción de personalidad
- [Referencia de la CLI](cli.md) - Todos los comandos de la CLI
- [Guía del SDK](sdk.md) - Uso programático
- [Adaptadores](adapters-guide.md) - Construcción de adaptadores a medida

---

## Resolución de problemas {#troubleshooting}

### `idiomark: command not found`

1. Asegúrate de que instalaste globalmente: `npm install -g @idiomark/cli`
2. Comprueba que el directorio global bin de npm está en tu PATH
3. Prueba `npx @idiomark/cli --version` para probarlo sin instalarlo

### Errores de permisos

En sistemas Unix, puede que necesites `sudo` para las instalaciones globales:

```bash
sudo npm install -g @idiomark/cli
```

O usa un gestor de versiones de node como `nvm` o `fnm` para evitar sudo.
