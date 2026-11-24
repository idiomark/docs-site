# Idiomark Cloud - Integración con la API

Cómo se conecta el frontend a las APIs del backend.

## Arquitectura

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## Flujo de autenticación {#authentication-flow}

### Registro inicial

```
1. El usuario hace clic en el botón de un adaptador
2. El frontend llama a /api/v1/auth/adapter-signup
3. El backend genera un par de claves Ed25519
4. La clave privada se devuelve UNA sola vez al frontend
5. El usuario se autentica con el proveedor OAuth
6. El backend almacena la clave pública, el ID de usuario y el proveedor
7. Se emite el token JWT
```

### Usuario recurrente

```
1. El usuario hace clic en el botón de un adaptador
2. El frontend solicita un challenge a /api/v1/auth/challenge
3. El backend devuelve una cadena de challenge aleatoria
4. El frontend firma el challenge con la clave privada guardada
5. El frontend envía la firma a /api/v1/auth/verify-challenge
6. El backend verifica la firma contra la clave pública
7. Se emite el token JWT
```

## Endpoints de la API {#api-endpoints}

### Autenticación

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | Crear cuenta mediante OAuth |
| `/api/v1/auth/challenge` | POST | Obtener un challenge para firmar |
| `/api/v1/auth/verify-challenge` | POST | Verificar un challenge firmado |
| `/api/v1/auth/me` | GET | Obtener la información del usuario actual |
| `/api/v1/auth/logout` | POST | Finalizar la sesión |

### Perfiles

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | Listar los perfiles del usuario |
| `/api/v1/profiles` | POST | Crear un perfil nuevo |
| `/api/v1/profiles/:id` | GET | Obtener un perfil concreto |
| `/api/v1/profiles/:id` | PUT | Actualizar el perfil |
| `/api/v1/profiles/:id` | DELETE | Eliminar el perfil |
| `/api/v1/profiles/:id/share` | POST | Generar un token de compartición |

## Ejemplos de petición/respuesta

### Registro

**Petición:**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### Challenge

**Petición:**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**Respuesta:**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### Verificación del challenge

**Petición:**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**Respuesta:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Gestión de errores

Todos los errores siguen este formato:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Códigos de error habituales:

| Código | Descripción |
|------|-------------|
| `INVALID_PROVIDER` | Proveedor OAuth no compatible |
| `INVALID_CODE` | Código OAuth inválido o caducado |
| `CHALLENGE_EXPIRED` | El challenge ha caducado |
| `INVALID_SIGNATURE` | La verificación de la firma ha fallado |
| `USER_NOT_FOUND` | La clave pública no está asociada a ningún usuario |

## Uso del token

Incluye el JWT en la cabecera Authorization:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

El token caduca a los 7 días. Renuévalo reautenticándote mediante el flujo de challenge.
