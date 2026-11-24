# Extensión de navegador de Idiomark - Tareas pendientes

## ✅ Completado (solo local)
- [x] Detección de plataformas (ChatGPT, Claude, Perplexity)
- [x] Almacenamiento local de perfiles (chrome.storage.local)
- [x] Construcción del prompt de personalidad
- [x] Inyección de perfil vía content scripts
- [x] Indicador visual (badge del perfil activo)
- [x] Perfiles de muestra incluidos
- [x] Manejo de navegación SPA

## 🚧 Componentes pendientes

### Prioridad alta

#### 1. Backend de la API de Idiomark Cloud
**Estado:** bloqueado por el despliegue de la API externa
**Archivos:** ninguno (servicio nuevo)
**Esfuerzo:** 2-3 días

**Endpoints necesarios:**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**Stack tecnológico:** Fastify/Express + PostgreSQL + Redis

---

#### 2. Cifrado real (Libsodium)
**Estado:** solo plantilla
**Archivos:** `packages/browser-extension/src/services/cloud-api.ts`
**Esfuerzo:** 1 día

**Actual:**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**Necesario:**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. Soporte de la plataforma X (Twitter)
**Estado:** no iniciado
**Archivos:** hay que crear `src/content-scripts/x.ts`
**Esfuerzo:** 4-6 horas

**Particularidades de la plataforma:**
- Inyección en el compositor de tweets (no interfaz de chat)
- Manejo del límite de caracteres (280)
- Lógica de inserción de hashtags
- Selectores de UI diferentes (integración con Grok)

---

#### 4. Soporte de la plataforma Copilot
**Estado:** no iniciado
**Archivos:** hay que crear `src/content-scripts/copilot.ts`
**Esfuerzo:** 4-6 horas

**Particularidades de la plataforma:**
- Integración con el chat de Bing
- OAuth de cuenta Microsoft
- Estructura de contexto de conversación diferente

---

### Prioridad media

#### 5. UI del editor de perfiles
**Estado:** solo plantilla (popup.html existe pero es básico)
**Archivos:** `src/popup.ts`, `src/popup.html`, `src/popup.css`
**Esfuerzo:** 3-5 días

**Funcionalidades necesarias:**
- Sliders de personalidad en tiempo real (tono, formalidad, humor, etc.)
- Vista previa en vivo del prompt generado
- Constructor visual de rasgos
- Selector de emojis para los emojis principales
- Editor de dominios de conocimiento
- Editor del sentimiento de los valores

---

#### 6. Analíticas de uso
**Estado:** no iniciado
**Archivos:** `packages/browser-extension/src/services/analytics.ts`
**Esfuerzo:** 2-3 días

**Eventos a registrar:**
- Eventos de inyección de perfil
- Uso de plataformas (cuáles se usan más)
- Tasas de error
- Éxito/fallo de sincronización
- Creación/eliminación de perfiles

**Privacidad:** anónima, solo local (no se envían datos de usuario a servidores)

---

### Prioridad baja (deseable)

#### 7. Compartir/exportar perfiles
**Estado:** no iniciado
**Esfuerzo:** 2-3 días

**Funcionalidades:**
- Exportar el perfil como archivo .idiomark
- Copiar el enlace de compartición al portapapeles
- Código QR para importación móvil
- Toggle de perfil público/privado

---

#### 8. Publicación en Chrome Web Store
**Estado:** no listo
**Esfuerzo:** 1 semana

**Checklist:**
- [ ] Crear la ficha de la store (capturas, descripción)
- [ ] Pago de la tasa de desarrollador de $5
- [ ] Página de política de privacidad
- [ ] Términos de servicio
- [ ] Enviar a revisión
- [ ] Gestionar el proceso de revisión

---

## Asignación de agentes recomendada

**Agente 1: Backend de la API Cloud** (agente de propósito general)
- Construir el servidor de la API con Fastify/Express
- Implementar todos los endpoints
- Configuración del esquema de PostgreSQL
- Capa de caché con Redis
- Manejo de tokens OAuth

**Agente 2: Content script de la plataforma X** (agente de propósito general)
- Crear `src/content-scripts/x.ts`
- Implementar la detección del compositor de tweets
- Manejo del límite de caracteres
- Lógica de hashtags/menciones
- Probar la inyección en la interfaz de Grok

**Agente 3: Cifrado con Libsodium** (agente de propósito general)
- Reemplazar la codificación base64 por cifrado real
- Generar pares de claves
- Cifrar/descifrar perfiles
- Integrar con el cliente de la API Cloud

---

## Orden de ejecución

1. **Iniciar el Agente 1** (API Cloud) - Bloquea a los Agentes 2 y 3 (necesitan cifrado + API para compartir)
2. **Iniciar el Agente 2** (plataforma X) - Independiente
3. **Iniciar el Agente 3** (cifrado) - Después de que el Agente 1 tenga los endpoints de la API listos

---

## Estimación de tiempo

| Tarea | Esfuerzo | Dependencias |
|-------|----------|--------------|
| Backend de la API Cloud | 2-3 días | Ninguna |
| Soporte de la plataforma X | 4-6 horas | Ninguna |
| Cifrado con Libsodium | 1 día | API Cloud (para pruebas) |
| **Camino crítico total** | **~5-7 días** | |

---

*Listo para lanzar agentes. ¿Con cuál quieres que empiece?*
