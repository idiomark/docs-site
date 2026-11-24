# Arquitectura del flujo OAuth de Idiomark

## Propósito

Idiomark está diseñado para la **autosoberanía digital**: los usuarios extraen SUS PROPIOS datos de personalidad mediante autenticación OAuth oficial. Esto NO es una herramienta de scraping.

## Patrones de autenticación

### 1. OAuth 2.0 (recomendado para la autosoberanía)

**Flujo:**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Platform   │         │     User    │
│   (Web UI)  │         │   (GitHub,   │         │  (Browser)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Click                     │                  2. Redirect
      "Connect"                      │                  to platform
              │                            │                 login
              ▼                            │
    Generate                       ◄────────────────────────┘
   state+nonce
      & redirect
       to
    platform
       │
       │
    3. Store
     state
   (session)
       │
       │
    4. Redirect
    user with:
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     User logs in           │
│     & grants permission     │
│     to YOUR OWN account     │
└────────────┬────────────────┘
             │
   5. Platform
    redirects
   back with:
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   Idiomark receives callback      │
│   - Verify state           │
│   - Exchange code for token │
│   - Store token securely    │
└────────────┬────────────────┘
             │
   6. Use token
   to fetch
   AUTHENTICATED
   USER'S OWN
   DATA
```

**Puntos clave:**
- El usuario concede acceso a **SU PROPIA CUENTA**
- El token da acceso únicamente a los **datos del usuario autenticado**
- Idiomark no puede obtener datos de otros usuarios
- El alcance (scope) es explícito (p. ej., `read:org`, `read:user`)

---

### 2. Token de bot (Discord, Slack, Telegram)

**Patrón:**
```
User creates bot on platform → Gets bot token → Invites bot to THEIR servers
```

**Acceso:**
- El bot solo puede acceder a **servidores/canales donde ha sido invitado**
- El bot no puede acceder a servidores sin invitación
- El bot solo ve los mensajes de esos servidores

**Seguridad:**
- El token del bot debe ser un **secreto del lado del servidor** (nunca expuesto en código cliente)
- El usuario debe invitar al bot por sí mismo (Idiomark no puede invitarlo automáticamente)

---

### 3. Importación de archivos locales (Signal, WhatsApp)

**Patrón:**
```
User exports data from platform → Uploads .idiomark/.db file → Parser reads local file
```

**Acceso:**
- Lee **solo el archivo exportado localmente**
- No se requiere acceso a ninguna API
- El usuario proporciona el archivo explícitamente

**Seguridad:**
- El procesamiento ocurre **únicamente en el cliente**
- No se envían datos a ningún servidor externo
- El archivo se descarta después del análisis

---

### 4. Cookies de sesión/scraping (TikTok, Behance)

**Patrón:**
```
User provides session cookies → Scrapes public profile → Fragile, may violate ToS
```

**Acceso:**
- **Solo datos públicos** (lo que cualquiera puede ver)
- Frágil (las cookies caducan, las plataformas bloquean scrapers)
- Puede violar los Términos de Servicio de la plataforma

**Aviso:**
- No recomendado para uso serio
- Usar solo cuando no exista una API oficial
- Marcar claramente como "scraping" en la interfaz

---

## Lista de verificación de implementación

### Para cada adaptador OAuth

- [ ] Registrar la app OAuth en el portal de desarrolladores de la plataforma
- [ ] Configurar el redirect URI: `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] Guardar `client_id` y `client_secret` en variables de entorno
- [ ] Implementar el parámetro state para prevenir CSRF
- [ ] Almacenar los tokens de acceso de forma segura (cookies httpOnly o base de datos cifrada)
- [ ] Soporte de refresh token (si la plataforma lo proporciona)
- [ ] Gestionar la expiración de tokens de forma elegante
- [ ] Proporcionar un botón de "desconexión" para revocar el acceso

### Requisitos de seguridad

- **Nunca** almacenar tokens en localStorage (vulnerable a XSS)
- **Nunca** exponer `client_secret` en código del lado cliente
- **Siempre** usar HTTPS para los callbacks de OAuth
- **Siempre** validar el parámetro state en el callback
- **Siempre** usar PKCE (Proof Key for Code Exchange) para clientes públicos

---

## URLs OAuth específicas por plataforma

### GitHub
- **Auth URL:** `https://github.com/login/oauth/authorize`
- **Token URL:** `https://github.com/login/oauth/access_token`
- **Scopes:** `read:user`, `read:org`, `repo` (para repositorios privados)
- **Docs:** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **Auth URL:** `https://twitter.com/i/oauth2/authorize`
- **Token URL:** `https://api.twitter.com/2/oauth2/token`
- **Scopes:** `tweet.read`, `users.read`, `like.read`
- **Docs:** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **Auth URL:** `https://www.reddit.com/api/v1/authorize`
- **Token URL:** `https://www.reddit.com/api/v1/access_token`
- **Scopes:** `read`, `identity`, `history`, `subscribe`
- **Docs:** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **Auth URL:** `https://discord.com/oauth2/authorize`
- **Token URL:** `https://discord.com/api/oauth2/token`
- **Scopes:** Específicos del bot (`identify`, `guilds`, `messages.read`)
- **Docs:** https://discord.com/developers/docs/topics/oauth2

---

## Ejemplo: gestor de callback (Next.js App Router)

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Handle errors
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Verify state (CSRF protection)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Exchange code for token
  const token = await exchangeCodeForToken(params.platform, code)

  // Store token securely (httpOnly cookie)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/'
  })

  return response
}
```

---

## Estrategia de almacenamiento de tokens

### Recomendado: sesión del lado del servidor

```
┌─────────────────────────────────────┐
│  OAuth Callback                 │
│  - Exchange code for token       │
│  - Create encrypted session       │
│  - Return httpOnly cookie        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Subsequent API Requests         │
│  - Cookie sent automatically    │
│  - Server decrypts session      │
│  - Server makes API call       │
│  - Returns data to client      │
└─────────────────────────────────────┘
```

### No recomendado: almacenamiento en el cliente

```
❌ localStorage - Vulnerable to XSS
❌ sessionStorage - Vulnerable to XSS
❌ URL params - Logged in access logs
```

---

## Declaración de privacidad y ética

**Idiomark está diseñado para:**
- ✅ Usuarios que extraen SU PROPIA huella digital
- ✅ Crear perfiles de personalidad portables
- ✅ Autosoberanía sobre los datos personales

**Idiomark NO está diseñado para:**
- ❌ Extraer datos públicos de otros
- ❌ Vigilancia o verificaciones de antecedentes
- ❌ Acceder a datos privados sin consentimiento
- ❌ Inteligencia competitiva

**Los usuarios deben:**
- Extraer datos únicamente de cuentas que les pertenezcan
- Tener permiso explícito para los datos a los que acceden
- Respetar los Términos de Servicio de las plataformas
- Cumplir las leyes de protección de datos (GDPR, CCPA)

---

*Última actualización: 2025-02-12*
