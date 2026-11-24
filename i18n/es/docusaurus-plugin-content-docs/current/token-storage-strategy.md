# Estrategia de almacenamiento de tokens

**Fecha:** 2026-02-12
**Estado:** Especificación técnica
**Aplica a:** Idiomark Connect, adaptadores, aplicaciones web

## Resumen ejecutivo

Este documento define la estrategia de almacenamiento de tokens para las aplicaciones de Idiomark. El enfoque recomendado es un **modelo híbrido**: usar almacenamiento seguro en el backend con tokens de sesión de vida corta en el frontend.

**Principio clave:** Nunca almacenar tokens de acceso de larga vida ni refresh tokens en el localStorage del navegador. Usa el backend como una bóveda de tokens segura.

---

## Modelo de amenazas {#threat-model}

### Contra qué nos protegemos

| Amenaza | Descripción | Nivel de riesgo |
|--------|-------------|------------|
| **Ataques XSS** | Scripts maliciosos leen el localStorage | ALTO |
| **Ataques CSRF** | Falsificación de peticiones entre sitios | MEDIO |
| **Robo físico del dispositivo** | Acceso no autorizado al dispositivo | MEDIO |
| **Ataques MITM** | Intercepción de red (mitigada por HTTPS) | BAJO |
| **Amenaza interna** | Empleado/administrador comprometido | BAJO |

### Qué protegemos

- **Tokens OAuth de plataformas** (Twitter, GitHub, Discord, etc.)
- **Claves de API de Idiomark Connect**
- **Refresh tokens** para acceso de larga duración
- **Sesiones de autenticación de usuarios**

---

## Comparativa: localStorage vs. almacenamiento en backend

### localStorage / sessionStorage

#### Ventajas
- Implementación sencilla
- No requiere infraestructura de backend
- Reduce la carga del servidor
- Lectura/escritura rápidas

#### Desventajas
- **Accesible desde cualquier JavaScript** (vulnerabilidad XSS)
- Sin caducidad automática (requiere limpieza manual)
- Sin cifrado por defecto
- Compartido entre subdominios (posible fuga)
- No se puede revocar de forma centralizada
- Limitado a ~5-10MB

### Almacenamiento seguro en backend

#### Ventajas
- **Protegido contra XSS** (el JavaScript no puede acceder)
- Capacidad de revocación centralizada
- Permite cifrado en reposo
- Capacidades de registro de auditoría
- Soporta rotación segura de tokens
- Funciona entre dispositivos

#### Desventajas
- Requiere infraestructura adicional
- Añade latencia a las operaciones con tokens
- Implementación más compleja
- Requiere una gestión de sesiones segura

---

## Estrategia recomendada: enfoque híbrido

### Arquitectura {#architecture}

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  httpOnly Cookie │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - 15 min TTL    │                       │
│  │  No sensitive   │      │  - HttpOnly      │                       │
│  │  tokens stored  │      │  - Secure        │                       │
│  │  in memory only │      │  - SameSite      │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Token Vault)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Secure Storage                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Platform    │ │ Platform    │ │ Idiomark Connect         │   │   │
│  │  │ Tokens      │ │ Refresh     │ │ API Keys            │   │   │
│  │  │ (encrypted) │ │ Tokens      │ │ (encrypted)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Encryption at rest (AES-256)                             │   │
│  │  - Token rotation on refresh                               │   │
│  │  - Centralized revocation                                   │   │
│  │  - Audit logging                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Token Proxy Layer                           │   │
│  │  GET  /api/tokens/:platform   → Returns proxied request      │   │
│  │  POST /api/tokens/:platform  → Stores new token             │   │
│  │  DEL  /api/tokens/:platform  → Revokes token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### Tipos de tokens y ubicaciones de almacenamiento

| Tipo de token | Ubicación de almacenamiento | TTL | Estrategia de rotación |
|------------|------------------|-----|-------------------|
| **Access Token** (plataforma) | Backend cifrado | 1-2 horas | Auto-refresco con refresh token |
| **Refresh Token** (plataforma) | Backend cifrado | 30-90 días | Rotar al usar |
| **Clave de API** (Idiomark) | Backend cifrado | Sin caducidad | Rotación manual |
| **Token de sesión** (auth de usuario) | Cookie httpOnly | 15 minutos | Refrescar con actividad |
| **Token CSRF** | Validador respaldado por servidor | Por sesión | Regenerar en operaciones sensibles |

---

## Directrices de implementación {#implementation-guidelines}

### 1. Frontend (navegador)

```typescript
// ✅ GOOD: No sensitive tokens stored
// Session handled by httpOnly cookie
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // Sends session cookie
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ BAD: Never do this
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. Backend (bóveda de tokens)

```typescript
// Secure token storage interface
interface TokenVault {
  // Store encrypted token
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // Retrieve token for API proxying
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // Revoke all tokens for user
  revokeAll(userId: string): Promise<void>

  // Rotate refresh token
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// Encryption at rest
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. Patrón de proxy de tokens

```typescript
// Frontend requests data through our backend
// Backend adds the stored token to the outbound request
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // Retrieve stored token
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // Make request to Twitter with token
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. Gestión de sesiones

```typescript
// httpOnly cookie configuration
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // Not accessible to JavaScript
    secure: true,        // HTTPS only
    sameSite: 'strict',  // CSRF protection
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/'
  },
  rolling: true,         // Reset expiration on activity
  resave: false,
  saveUninitialized: false
}))
```

---

## Lista de verificación de seguridad

### Para desarrollo
- [ ] Sin tokens de acceso en localStorage o sessionStorage
- [ ] Sin tokens en URLs ni parámetros de consulta
- [ ] Cookies de sesión httpOnly y seguras
- [ ] Tokens CSRF en operaciones que modifican estado
- [ ] HTTPS obligatorio en producción

### Para el backend
- [ ] Tokens cifrados en reposo (AES-256 o mejor)
- [ ] Credenciales de base de datos separadas de las credenciales de la app
- [ ] Rotación de tokens implementada
- [ ] Endpoint de revocación centralizada
- [ ] Registro de auditoría para operaciones con tokens

### Para el flujo OAuth
- [ ] Usar PKCE (Proof Key for Code Exchange)
- [ ] Parámetro state para prevenir CSRF
- [ ] Validar el redirect_uri
- [ ] Usar URLs de redirección seguras y aleatorias
- [ ] Códigos de autorización de vida corta

---

## Consideraciones específicas por plataforma

### Twitter/X
- Tokens de acceso: 2 horas
- Requiere rotación de refresh token
- Tiene requisitos de seguridad adicionales para la API v2

### GitHub
- Tokens de acceso: válidos hasta su revocación (sin caducidad automática)
- Almacenar en backend con caducidad manual (30 días recomendado)
- Soporta scopes de token

### Discord
- Tokens de acceso: ~7 días
- Refresh tokens: 30 días
- Requiere almacenamiento de token de webhook para aplicaciones de bots

---

## Ruta de migración

### Estado actual (si se usa localStorage)
1. **Inmediato**: añadir endpoints de almacenamiento de tokens en el backend
2. **Migrar**: migrar en bloque los tokens existentes al backend
3. **Obsoleto**: añadir avisos para el acceso a localStorage
4. **Eliminar**: eliminar la gestión de tokens en localStorage

### Cronograma
| Fase | Duración | Acción |
|-------|----------|--------|
| 1 | Inmediata | Construir la bóveda de tokens en el backend |
| 2 | 1 semana | Implementar el flujo OAuth con almacenamiento en backend |
| 3 | 2 semanas | Migrar a los usuarios existentes |
| 4 | 1 mes | Marcar el patrón localStorage como obsoleto |
| 5 | 2 meses | Eliminar las rutas de código que usan localStorage |

---

## Recomendaciones para Idiomark Connect

### Principio central
> **"El navegador es un entorno no confiable. Todas las credenciales sensibles deben almacenarse en el servidor con identificadores de sesión de vida corta."**

### Prioridad de implementación
1. **Fase 1** (MVP): bóveda de tokens en backend con sesiones httpOnly
2. **Fase 2**: rotación de tokens y revocación centralizada
3. **Fase 3**: sincronización multi-dispositivo con copia de seguridad cifrada
4. **Fase 4**: módulo de seguridad hardware (HSM) para enterprise

### Casos de uso aceptables para localStorage
| Tipo de dato | ¿localStorage OK? | Notas |
|-----------|------------------|-------|
| ID de sesión (referencia de token) | ✅ Sí | Solo referencia no sensible |
| Preferencias del usuario | ✅ Sí | Ajustes no sensibles |
| Estado de la UI | ✅ Sí | Estado temporal de la UI |
| Tokens de acceso | ❌ NO | Usar backend |
| Refresh tokens | ❌ NO | Usar backend |
| Claves de API | ❌ NO | Usar backend |
| Contraseñas | ❌ NO | Nunca almacenar |

---

## Referencias

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*Versión del documento: 1.0*
*Última actualización: 2026-02-12*
