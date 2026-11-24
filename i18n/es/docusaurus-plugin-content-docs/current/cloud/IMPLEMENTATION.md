# Resumen de implementación de Idiomark Cloud

**Fecha:** 2026-02-19
**Estado:** V1 completada

---

## Visión general

Idiomark Cloud proporciona infraestructura de identidad autosoberana para Idiomark. Los usuarios son dueños de sus claves criptográficas y pueden autenticarse en cualquier plataforma de IA con una única identidad.

---

## Arquitectura

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## Componentes construidos

### 1. API del backend (`packages/api`)

| Componente | Archivo | Descripción |
|-----------|------|-------------|
| Generación de identidad | `lib/identity.ts` | Generación de claves Ed25519, firma y verificación |
| Registro por adaptador | `routes/api/auth/adapter-signup.ts` | Creación de cuentas basada en OAuth |
| Autenticación por challenge | `routes/api/auth/challenge.ts` | Autenticación por challenge-respuesta |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | Flujo real de GitHub OAuth |
| Servicio de perfiles | `services/profile.service.ts` | Operaciones CRUD para perfiles |

### 2. Frontend web (`web/app/cloud`)

| Página | Ruta | Descripción |
|------|-------|-------------|
| Dashboard | `/cloud` | Registro por adaptador con estado de la extensión |
| Dashboard | `/cloud/dashboard` | Gestor del callback de OAuth |
| Profile | `/cloud/profile` | Ver/editar el perfil de personalidad |
| Account | `/cloud/account` | Gestión de identidad y adaptadores |
| Layout | `layout.tsx` | Navegación compartida con logout |

### 3. Extensión de navegador (`packages/browser-extension`)

| Componente | Descripción |
|-----------|-------------|
| `cloud-api.ts` | Cliente de API con autenticación por challenge-respuesta |
| `background.ts` | Worker en segundo plano de la extensión |
| `idiomark-web.ts` | Content script para la comunicación con la aplicación web |

### 4. Documentación (`docs/cloud`)

| Documento | Descripción |
|----------|-------------|
| `README.md` | Guía de usuario |
| `API.md` | Integración para desarrolladores |
| `DEVELOPER.md` | Implementación técnica |
| `SECURITY.md` | Medidas de seguridad |

---

## Funciones de seguridad

### Autenticación

| Función | Implementación |
|---------|---------------|
| Identidad autosoberana | Claves Ed25519 generadas en el cliente |
| Almacenamiento de la clave privada | chrome.storage de la extensión de navegador |
| Challenge-respuesta | Autenticación sin contraseñas |
| Sesiones JWT | Caducidad de 7 días |
| Logout | Borra la sesión y redirige al inicio |

### Medidas de protección

| Función | Implementación |
|---------|---------------|
| Confirmación de borrado | Debe escribirse "DELETE MY IDENTITY" |
| Conmutador de JSON en bruto | Oculto por defecto |
| Validación de origen | Solo orígenes autorizados para postMessage |
| Cookies de sesión | httpOnly, secure en producción |

---

## Flujos de usuario

### Registro de un usuario nuevo

```
1. El usuario visita /cloud
2. Hace clic en el adaptador de GitHub
3. Se redirige a GitHub OAuth
4. Autoriza en GitHub
5. Se redirige a /cloud/dashboard
6. Identidad creada, sesión almacenada
7. La extensión recibe la identidad vía postMessage
```

### Usuario recurrente

```
1. El usuario visita /cloud
2. La extensión se detecta y muestra el estado "connected"
3. La extensión se autentica automáticamente vía challenge-respuesta
4. El perfil se sincroniza desde la Cabinet API
```

### Creación de perfil

```
1. El usuario visita /cloud/profile (sin perfil)
2. Hace clic en "Create Profile"
3. Se redirige a /extract
4. Selecciona plataformas y se autentica
5. Se extrae la personalidad
6. El perfil se guarda en la nube
```

---

## Variables de entorno

### Backend (`packages/api/.env`)

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### Frontend (`web/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## Esquema de la base de datos

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | Crear cuenta mediante OAuth |
| POST | `/api/v1/auth/challenge` | Obtener un challenge para firmar |
| POST | `/api/v1/auth/verify-challenge` | Verificar un challenge firmado |
| GET | `/api/v1/auth/me` | Obtener el usuario actual |
| POST | `/api/v1/auth/logout` | Finalizar la sesión |
| GET | `/api/v1/auth/oauth/github` | Iniciar GitHub OAuth |
| GET | `/api/v1/auth/oauth/github/callback` | Callback de OAuth |

### Perfiles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | Listar los perfiles del usuario |
| POST | `/api/v1/profiles` | Crear un perfil |
| GET | `/api/v1/profiles/:id` | Obtener el perfil |
| PUT | `/api/v1/profiles/:id` | Actualizar el perfil |
| DELETE | `/api/v1/profiles/:id` | Eliminar el perfil |
| POST | `/api/v1/profiles/:id/share` | Generar un token de compartición |

---

## Comunicación con la extensión

### Tipos de mensaje

| Tipo | Dirección | Descripción |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → Extensión | Comprobar si está instalada |
| `Idiomark_EXTENSION_READY` | Extensión → Web | Estado de la extensión |
| `Idiomark_IDENTITY_TRANSFER` | Web → Extensión | Enviar la identidad tras OAuth |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | Extensión → Web | Resultado de la transferencia |
| `Idiomark_REQUEST_SYNC` | Web → Extensión | Activar la sincronización del perfil |
| `Idiomark_SYNC_RESULT` | Extensión → Web | Resultado de la sincronización |

---

## Limitaciones conocidas

| Limitación | Estado | Plan |
|------------|--------|------|
| Solo GitHub OAuth | Actual | Añadir Twitter, Discord, etc. |
| Sin límites de tasa | TODO | Añadir antes de producción |
| Almacén de challenges en memoria | Actual | Sustituir por Redis |
| Sin 2FA | Futuro | Q2 2026 |
| Sin interfaz de gestión de sesiones | Futuro | Ver/revocar sesiones |

---

## Pruebas

### Pruebas unitarias

```bash
cd packages/api && pnpm test
```

### Pruebas E2E

```bash
cd web && pnpm e2e cloud
```

### Pruebas manuales

1. Arranca la API: `cd packages/api && pnpm dev`
2. Arranca la web: `cd web && pnpm dev`
3. Visita: http://localhost:3001/cloud
4. Haz clic en GitHub → completa OAuth
5. Verifica que el dashboard muestra la información del usuario

---

## Checklist de despliegue

- [ ] Configurar la GitHub OAuth App
- [ ] Definir las variables de entorno
- [ ] Ejecutar las migraciones de la base de datos
- [ ] Habilitar HTTPS
- [ ] Configurar los orígenes de CORS
- [ ] Preparar Redis para los challenges
- [ ] Añadir límites de tasa
- [ ] Configurar el logging

---

## Historial de commits

| SHA | Descripción |
|-----|-------------|
| `437d131` | Challenge-based authentication |
| `55e5d5a` | Cloud nav link |
| `a4cb3ad` | Cloud dashboard page |
| `c0788f0` | Extension identity storage |
| `e726621` | Simplified popup UI |
| `982517f` | Integration tests |
| `4d4eb92` | Match main site aesthetic |
| `9097814` | Raw JSON toggle |
| `e5ab0c2` | Logout + delete confirmation |
| `cf5d8c0` | Frontend redesign |

---

## Próximos pasos

1. **OAuth real**: añadir Twitter, Discord, Bluesky
2. **Límites de tasa**: proteger los endpoints de autenticación
3. **Redis**: sustituir el almacén de challenges en memoria
4. **2FA**: autenticación de dos factores
5. **Gestión de sesiones**: ver/revocar sesiones
6. **Registro de auditoría**: seguimiento de eventos de seguridad
