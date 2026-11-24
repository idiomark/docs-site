---
title: Vrchat
sidebar_label: Vrchat
---

# Adaptador de VRChat

Adaptador de Idiomark para extraer datos de personalidad de los perfiles de usuario, mundos e interacciones sociales de VRChat.

## Características

- 🥽 **Perfiles de usuario** - Extrae la bio y la información del perfil
- 🌍 **Historial de mundos** - Analiza los mundos visitados y las preferencias
- 💬 **Análisis de chat** - Procesa los mensajes de chat y los patrones de comunicación
- 👥 **Actividad de amigos** - Sigue las conexiones sociales
- 🎭 **Intereses de avatares** - Entiende la expresión creativa a través de los avatares
- 📊 **Perspectivas de personalidad** - Estilo de juego, social frente a individual, creatividad

## Instalación

```bash
npm install @idiomark/adapter-vrchat
```

## Uso

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Uso con la CLI

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## Autenticación

### Token de autenticación

1. Inicia sesión en VRChat en tu navegador
2. Abre Developer Tools → Application → Local Storage
3. Localiza el valor `authToken`
4. Copia el valor del token

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### Nota de seguridad

**Advertencia**: Trata tu token de autenticación de VRChat como una contraseña. Nunca lo subas a un sistema de control de versiones.

## Señales de personalidad extraídas

### Análisis del estilo de juego

| Estilo | Indicadores |
|--------|-------------|
| **Social** | Mundos sociales, instancias de convivencia |
| **Gamer** | Mundos de juego, instancias competitivas |
| **Explorador** | Alta diversidad de mundos, exploración |
| **Aficionado a los avatares** | Cambios frecuentes de avatar, mundos de avatares |

### Análisis de valores

- **Sociabilidad** - Basada en el número de amigos y las visitas a mundos sociales
- **Creatividad** - Personalización de avatares y creación de mundos
- **Liderazgo** - Organización de comunidad, eventos
- **Exploración** - Diversidad de mundos y descubrimiento
- **Gaming técnico** - Hardware de VR y discusiones técnicas

### Intereses

- Géneros de mundos favoritos
- Mundos más visitados
- Preferencias de avatar
- Conexiones sociales

## Opciones de configuración

| Opción | Tipo | Por defecto | Descripción |
|--------|------|----------|-------------|
| `authToken` | string | required | Token de autenticación de la VRChat API |
| `apiKey` | string | undefined | Clave de API opcional |
| `limit` | number | 100 | Máximo de actividades a obtener |
| `includeWorlds` | boolean | true | Incluir el historial de visitas a mundos |
| `includeFriends` | boolean | false | Incluir la actividad de amigos |
| `includeChat` | boolean | false | Incluir el historial de chat |
| `startDate` | Date | undefined | Filtrar actividades desde esta fecha |
| `endDate` | Date | undefined | Filtrar actividades hasta esta fecha |

## Ejemplos

### Analizar las preferencias de mundos

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### Entender el juego social frente al individual

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Límites de tasa

- **100 peticiones por minuto**
- Reintentos automáticos con backoff exponencial cuando se alcanza el límite

## Licencia

BUSL 1.1
