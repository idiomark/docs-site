---
title: Primeros pasos | Idiomark
description: Aprende a instalar y usar Idiomark para crear, almacenar y sincronizar perfiles de personalidad de IA entre plataformas y dispositivos.
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark - Guía de primeros pasos

¡Bienvenido a Idiomark! Esta guía te ayudará a ponerte en marcha con perfiles que transportan personalidad para aplicaciones de IA.

---

## ¿Qué es Idiomark?

Idiomark (Protocolo de Personalidad Transportable) es un estándar universal para almacenar, sincronizar y usar perfiles de personalidad de IA. Un archivo Idiomark contiene:

- **Voz** - Cómo habla alguien (tono, estilo)
- **Patrones** - Hábitos de comunicación (uso de emojis, longitud de frases, puntuación)
- **Dominios** - Áreas de experiencia (programación, diseño, etc.)
- **Valores** - Creencias y asociaciones
- **Conocimiento** - Temas y menciones frecuentes

### ¿Por qué usar Idiomark?

| Caso de uso | Beneficio |
|----------|---------|
| **Chatbots de IA** | Voz de marca consistente en todos los canales |
| **NPCs de videojuegos** | Personajes memorables con estilos de diálogo únicos |
| **Asistentes virtuales** | IA personalizada que conoce tus preferencias |
| **Creación de contenido** | Genera artículos, posts y correos con tu voz |
| **Gemelos digitales** | Preserva e interactúa con perfiles de personalidad |

---

## Instalación

:::note Requisitos previos
Antes de instalar Idiomark, asegúrate de tener:
- **Node.js 18+** instalado (compruébalo con `node --version`)
- **pnpm 9+** o npm (compruébalo con `pnpm --version`)
- Una **API key de OpenAI** o un proveedor de LLM compatible para las funciones de generación
:::

### Opción 1: Usar la CLI (recomendada la primera vez)

:::tip Recomendado para principiantes
La CLI es la forma más sencilla de explorar Idiomark. Ofrece comandos interactivos para extraer, ver y usar perfiles de personalidad sin escribir código.
:::

```bash
# Instalar la CLI de Idiomark globalmente
npm install -g @idiomark/cli

# O usando pnpm
pnpm add -g @idiomark/cli

# Verificar la instalación
idiomark --version
```

### Opción 2: Usarlo en tu proyecto

```bash
# Instalar el paquete core
npm install @idiomark/core

# O con pnpm
pnpm add @idiomark/core
```

---

## Tu primer archivo Idiomark

¡Creemos tu primer perfil de personalidad!

### Paso 1: Extraer una personalidad

```bash
# Extraer de Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extraer de GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extraer de texto en crudo
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### Paso 2: Ver tu archivo Idiomark

```bash
idiomark view your-profile.idiomark
```

Esto mostrará tu perfil de personalidad en un formato legible:

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Usar tu personalidad

### Generar respuestas

```bash
# Modo de chat interactivo
idiomark chat your-profile.idiomark

# Prompt único
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### En tu código

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Cargar la personalidad
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generar una respuesta
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## Almacenamiento en la nube y sync

### Almacenar en la nube

```bash
# Configurar la API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Subir tu personalidad
idiomark push your-profile.idiomark
```

### Sincronizar entre dispositivos

```bash
# Activar el sync
idiomark sync enable

# Descargar los últimos cambios
idiomark pull

# Subir tus cambios
idiomark push
```

---

## Integración móvil

### App de iOS

```swift
import IdiomarkSDK

// Cargar la personalidad
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generar una respuesta
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### App de Android

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Cargar la personalidad
val file = IdiomarkSDK.load("your-profile-id")

// Generar una respuesta
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## Próximos pasos

### Aprender más

- 📖 [Documentación completa](./intro.md)
- 🔌 [Referencia de la API](./api-reference.md)
- 📱 [Guía del SDK](./sdk.md)

### Explorar

- 🔗 **Ejemplos**: Explora el directorio [examples/](examples/)
- 🌐 **Comunidad**: Únete a nuestro [Discord](https://discord.gg/idiomark)

### Construir

- 🏗️ **Adaptadores de plataforma**: Crea adaptadores para tus plataformas favoritas
- 🔌 **Integraciones**: Añade Idiomark a tus herramientas existentes
- 🎮 **Aplicaciones**: Construye apps y juegos potenciados por Idiomark

---

## Flujos de trabajo habituales

### Flujo 1: Crear y usar una personalidad

```bash
# 1. Extraer la personalidad
idiomark extract twitter --handle @user --output user.idiomark

# 2. Subirla a la nube
idiomark push user.idiomark

# 3. Usarla en tu app
idiomark ask user.idiomark "Introduce yourself"
```

### Flujo 2: Colaboración en equipo

```bash
# 1. Crear un equipo
idiomark teams create "My Team" --tier pro

# 2. Invitar miembros
idiomark teams invite user@example.com --role admin

# 3. Compartir la personalidad
idiomark teams share user.idiomark --scope team

# 4. Los miembros ya pueden usarla
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### Flujo 3: Verificar identidad

```bash
# 1. Generar claves de identidad
idiomark identity generate

# 2. Emitir un claim de propiedad
idiomark identity claim twitter --handle @user

# 3. Verificar el claim
idiomark identity verify claim-id

# 4. Consultar la puntuación de confianza
idiomark identity trust your-did
```

---

## Resolución de problemas {#troubleshooting}

:::warning Problemas comunes y soluciones
La mayoría de los problemas de instalación se deben a la configuración del PATH o a dependencias ausentes. Si encuentras errores, prueba estos pasos en orden:
1. Verifica que Node.js y pnpm están correctamente instalados
2. Usa `npx @idiomark/cli` como alternativa a la instalación global
3. Comprueba que tus API keys están bien establecidas con `idiomark config get apiKey`
:::

### "Command not found: idiomark"

```bash
# Instalar la CLI globalmente
npm install -g @idiomark/cli

# O usar npx
npx @idiomark/cli --help
```

### "Invalid API key"

```bash
# Establecer tu API key
idiomark config set apiKey YOUR_API_KEY

# Verificar
idiomark config get apiKey
```

### "Personality not found"

```bash
# Consultar las personalidades disponibles
idiomark list

# Asegúrate de usar el ID correcto
idiomark view personality-id
```

---

## Obtener ayuda {#getting-help}

- 📖 [Documentación](./intro.md)
- 💬 [Comunidad de Discord](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [Soporte por email](mailto:support@idiomark.protocol)

---

**¡Feliz construcción de personalidades! 🎉**
