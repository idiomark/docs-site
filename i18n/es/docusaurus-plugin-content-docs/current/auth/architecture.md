# Arquitectura de autenticación y cifrado

**Versión:** 1.0.0
**Última actualización:** 2025-02-13
**Estado:** Listo para producción

## Descripción general

Este documento describe la **arquitectura de autenticación y cifrado personalizada** de Idiomark. Optamos por construir desde cero en lugar de usar servicios gestionados (Clerk, NextAuth.js, Auth0) para obtener el máximo control, cumplimiento de seguridad e independencia a largo plazo.

### Decisiones de diseño clave

| Decisión | Justificación |
|----------|------------|
| **NextAuth.js v5 personalizado** | Control total sobre la gestión de sesiones, la implementación JWT y los puntos de integración OAuth |
| **Cifrado AES-256-GCM** | Cifrado autenticado estándar de la industria; compatible con el módulo crypto integrado de Node.js (sin problemas de dependencia con libsodium) |
| **Claves de cifrado por usuario** | Ni siquiera nosotros podemos leer los datos de los usuarios; cumplimiento GDPR/BIPA desde el diseño |
| **Migración de invitado a usuario** | Lanzamiento sin fricción: los usuarios extraen su personalidad como invitados y migran a una cuenta de pago sin problemas |
| **Redis para sesiones de invitado** | Sesiones rápidas basadas en TTL con expiración automática; compatible con limitación de tasa |
| **PostgreSQL para datos persistentes** | Cumplimiento ACID, soporte JSON, ecosistema maduro |

---

## Arquitectura del sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Flujo de datos

### Flujo de invitado (sin autenticación)

```
El usuario sube un archivo Idiomark
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### Flujo de registro (traspaso de invitado)

```
User Submits Signup Form
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### Flujo de usuario autenticado

```
User Logs In
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## Capas de seguridad

### Capa 1: Seguridad de red
- **Limitación de tasa**: por IP, específica por endpoint (Redis INCR)
- **CORS**: configurado para el dominio de producción
- **Cookies HTTPonly**: los tokens de sesión no son accesibles vía XSS
- **Flag Secure**: las cookies solo se envían por HTTPS (producción)

### Capa 2: Autenticación
- **Hash de contraseñas**: scrypt con N=16384, salida de 64 bytes
- **Tokens JWT**: expiración de 30 días, renovación continua cada 24 horas
- **Gestión de sesiones**: validación en el servidor, solo httpOnly
- **Soporte de MFA**: TOTP (RFC 6238) para 2FA

### Capa 3: Cifrado
- **Algoritmo**: AES-256-GCM (cifrado autenticado)
- **Gestión de claves**: claves por usuario (32 bytes, aleatorias)
- **IV/Nonce**: IV aleatorio de 96 bits por cada cifrado
- **Auth Tag**: etiqueta de autenticación de 128 bits (detección de manipulación)
- **Almacenamiento de claves**: claves cifradas en PostgreSQL (tabla user_encryption_keys)

### Capa 4: Protección de datos
- **Cumplimiento GDPR**: datos de usuario cifrados, exportables, eliminables
- **Cumplimiento BIPA**: datos biométricos cifrados, consentimiento registrado
- **Privacidad desde el diseño**: ni siquiera el servidor puede leer los datos de personalidad
- **Derecho al olvido**: DELETE /api/v1/profiles/:id elimina todos los datos

---

## Modelo de amenazas

| Amenaza | Mitigación |
|--------|------------|
| **Fuerza bruta sobre contraseñas** | Hash con scrypt (lento), limitación de tasa (5/hora) |
| **Secuestro de sesión** | Cookies httpOnly, SameSite=lax, validación JWT |
| **Robo de sesión por XSS** | httpOnly impide el acceso desde JavaScript, expiración corta del token |
| **Ataques CSRF** | Atributo de cookie SameSite, validación de token en cambios de estado |
| **Inyección SQL** | Consultas parametrizadas (PostgreSQL $1, $2, etc.) |
| **Fuga de datos** | Cifrado AES-256-GCM por usuario (una BD robada = inútil) |
| **Amenaza interna** | Claves por usuario; ni siquiera los administradores pueden descifrar los datos de usuario |
| **Ataques de repetición** | Expiración JWT, verificación TOTP con ventana de tiempo |
| **Ataques MITM** | Solo HTTPS, certificate pinning (producción) |

---

## Stack tecnológico

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **UI**: Tailwind CSS + componentes shadcn/ui
- **Estado**: React Context (hook useAuth)
- **Almacenamiento**: localStorage (sesiones de invitado)

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Fastify 4+
- **Base de datos**: PostgreSQL 16+ (vía @fastify/postgres)
- **Caché**: Redis 7+ (vía ioredis)
- **Criptografía**: módulo crypto integrado de Node.js (sin dependencias externas)

### Librerías
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## Cumplimiento normativo

### GDPR (Reglamento General de Protección de Datos)
- ✅ **Base legal**: consentimiento explícito en el registro (checkbox obligatorio)
- ✅ **Minimización de datos**: solo se almacenan los datos de personalidad
- ✅ **Derecho de acceso**: GET /api/v1/profiles devuelve los datos del usuario
- ✅ **Derecho a la portabilidad**: descarga del archivo .idiomark en cualquier momento
- ✅ **Derecho de supresión**: DELETE /api/v1/profiles/:id elimina todos los datos
- ✅ **Registro de consentimientos**: marcas de tiempo gdpr_consent_at, marketing_consent_at
- ✅ **Cifrado**: AES-256-GCM proporciona medidas de seguridad apropiadas

### BIPA (Biometric Information Privacy Act - Illinois)
- ✅ **Consentimiento por escrito**: checkbox explícito en el registro
- ✅ **Retención de datos**: el usuario puede eliminarlos en cualquier momento
- ✅ **Cifrado**: datos biométricos cifrados en reposo
- ✅ **Sin venta**: el consentimiento de marketing es opcional y se registra por separado
- ✅ **Sin divulgación**: el flag is_public es falso por defecto

### CCPA (California Consumer Privacy Act)
- ✅ **Derecho a saber**: la página /account muestra todos los datos almacenados
- ✅ **Derecho a eliminar**: opción de eliminación de cuenta
- ✅ **Derecho a excluirse**: checkbox de consentimiento de marketing
- ✅ **Sin venta**: los datos nunca se venden a terceros

---

## Documentación relacionada

- **Referencia de la API** - Todos los endpoints y esquemas
- [Documentación de seguridad](/SECURITY) - Análisis de seguridad detallado
- [Guía de despliegue](./deployment) - Configuración e instalación
- [Guía para desarrolladores](./developer) - Contribuir y extender

---

## Registro de cambios

| Versión | Fecha | Cambios |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Implementación inicial de autenticación personalizada |
