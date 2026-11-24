# Servicio de verificación de identidad de Idiomark
## Especificación de implementación - Sistema de pruebas ZK para verificación de identidad que preserva la privacidad

**Estado:** LISTO PARA IMPLEMENTACIÓN
**Prioridad:** P0 (Base crítica)
**Esfuerzo estimado:** 3-4 semanas
**Dependencias:** Ninguna (paquete nuevo)

---

## 1. Resumen

### Propósito

Construir un servicio de verificación de identidad que preserva la privacidad y que:
- Genere pruebas de conocimiento cero (ZK-SNARKs) para claims de identidad
- Realice atestación de plataformas (Steam, Xbox, Epic, etc.)
- Almacene metadatos de verificación con puntuación de confianza
- Ofrezca una API de validación de claims para otros servicios

### Por qué importa

- **Capa de confianza**: Los usuarios deben demostrar "Esta es mi cuenta de Steam" sin revelar datos sensibles
- **Anti-suplantación**: Las pruebas ZK previenen cuentas falsas y bots
- **Privacidad primero**: Demostrar afirmaciones sin revelar la información subyacente
- **Alianzas con plataformas**: Las plataformas de gaming necesitan verificación para integrar claims de Idiomark

---

## 2. Arquitectura del sistema

### Diagrama de componentes

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         IDENTITY VERIFICATION SERVICE                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  VERIFICATION ENGINE                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ ZK PROOFS   │  │ OPTIMISTIC    │  │ PROVING      │  │      │
│  │  │ (Privacy)   │  │ (Research)  │  │              │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PROOF STORAGE                          │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Encrypted at Rest  │  │ In-Memory     │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  CLAIM VALIDATION                    │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Input      │  │ Storage     │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PLATFORM ATTESTATION                │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Steam API  │  │ Xbox API    │  │ Epic API     │  │ Future   │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Componentes centrales

### 3.1 Motor de pruebas ZK

**Propósito:** Generar pruebas de conocimiento cero sin revelar los datos subyacentes

```typescript
interface ZKProofEngine {
  // Generar un ZK-SNARK para un claim de identidad
  generateProof(claim: IdentityClaim): Promise<IdentityProof>

  // Verificar la estructura de la prueba
  verifyProof(proof: IdentityProof): Promise<boolean>

  // Obtener los parámetros del circuito de prueba
  getProvingCircuit(claimType: string): CircuitConfig
}

interface CircuitConfig {
  circuitType: 'groth16' | 'plonk' | 'babyjub'
  proverAddress: string
}
```

**Decisiones clave:**
| Decisión | Opción | Justificación |
|-----------|---------|----------|
| **Tipo de circuito ZK** | Groth16 | Probado, battle-tested, generación de pruebas eficiente |
| **Backend de generación** | Mantener separado inicialmente | Se puede usar un servicio de generación más adelante |
| **Trusted setup** | Usar un servicio de ceremonia inicialmente | Migrar a auto-generación con el tiempo |

### 3.2 Almacenamiento de claims

**Propósito:** Almacenar y recuperar claims de identidad con metadatos

```typescript
interface ClaimStorage {
  // Almacenar un claim con su prueba ZK generada
  storeClaim(claim: IdentityClaim): Promise<string>

  // Recuperar claims de un usuario/perfil
  getClaims(userId: string, filter?: ClaimFilter): Promise<IdentityClaim[]>

  // Revocar un claim (emergencia)
  revokeClaim(claimId: string): Promise<void>

  // Buscar claims entre usuarios/plataformas
  searchClaims(query: string): Promise<IdentityClaim[]>
}
```

**Opciones de almacenamiento:**
- PostgreSQL (producción) - Consultas relacionales, transacciones ACID
- Redis (capa de caché) - Datos calientes, estado de sesión
- S3 (almacenamiento de blobs) - Archivos de prueba grandes

### 3.3 Atestación de plataformas

**Propósito:** Verificar claims de identidad contra las APIs oficiales de las plataformas

```typescript
interface PlatformAttestation {
  // Verificar un Steam ID
  verifySteamClaim(steamId: string): Promise<VerificationMetadata>

  // Verificar un gamertag de Xbox
  verifyXboxClaim(xboxId: string): Promise<VerificationMetadata>

  // Verificar trofeos de PlayStation (no oficial)
  verifyPlayStationClaim(psnId: string): Promise<VerificationMetadata>

  // Verificar una cuenta de Epic Games
  verifyEpicClaim(epicId: string): Promise<VerificationMetadata>
}
```

**Prioridad de implementación:**
1. **Steam** - OAuth + Web API (la más documentada)
2. **Xbox** - OAuth + API de Xbox Live
3. **Epic Games** - OAuth (¡cuña de 400M de usuarios!)
4. **PlayStation** - APIs comunitarias + seguimiento de trofeos

---

## 4. Especificación de la API

### 4.1 Endpoints REST

```
POST   /verify
Body: {
  "claim": {
    "type": "gaming",
    "platform": "steam",
    "identifier": "765611980123456"
  }
}
Response: {
  "proof_id": "proof_abc123",
  "verification_metadata": {
    "verified": true,
    "method": "oauth",
    "verified_at": "2026-02-11T12:00:00Z",
    "confidence": 0.95,
    "verifier": "steam-api"
  },
  "proof": {
    "type": "zk_snark",
    "value": "base64encodedproof...",
    "created_at": "2026-02-11T12:00:00Z"
  }
}

POST   /claims/{claimId}/revoke
Response: { success: true }

GET   /claims?userId={userId}&platform={platform}&verified={boolean}
Response: {
  "claims": [...],
  "page": 1,
  "total_pages": 10
}
```

### 4.2 Modelos de datos

```typescript
// Archivo Idiomark extendido con capa de identidad
interface ExtendedIdiomarkFile {
  // ...campos existentes...

  // Capa de identidad
  identity_claims: IdentityClaim[]

  // Metadatos de verificación
  verification?: {
    self_verified: boolean
    platform_verified: Record<string, VerificationMetadata>
    proof_cache: Map<string, IdentityProof>
  }
}

// Nueva estructura de claim
interface IdentityClaim {
  id: string                    // ID único del claim
  type: ClaimType            // gaming | social | professional | creative
  platform: string              // steam | xbox | playstation | etc.
  identifier: string            // ID específico de la plataforma
  verified?: boolean           // ¿Se ha verificado?
  proof?: IdentityProof         // Prueba criptográfica
  created_at: string           // Marca de tiempo ISO
  confidence: number            // 0.0 - 1.0
  metadata?: VerificationMetadata  // Detalles de la verificación
}
```

---

## 5. Hoja de ruta de implementación

### Semanas 1-2: Fundación

| Tarea | Estado | Entregable |
|-------|--------|------------|
| **Motor de pruebas ZK** | ⏳ TODO | Circuitos de generación de pruebas, integración Groth16 |
| **API de almacenamiento de claims** | ⏳ TODO | Operaciones CRUD, capa de caché |
| **Atestación de plataformas** | ⏳ TODO | Cliente OAuth de Steam, cliente de Xbox |
| **Paquete de tipos core** | ⏳ TODO | Definir todas las interfaces |

**Semanas 3-4: Servicio MVP**

| Tarea | Estado | Entregable |
|-------|--------|------------|
| **Servicio de pruebas ZK** | 🔨 IN PROGRESS | Generación básica de pruebas, backend de almacenamiento |
| **API de almacenamiento de claims** | 🚧 TODO | Endpoints REST con PostgreSQL |
| **Atestación de Steam** | 🚧 TODO | Flujo OAuth, importación de perfil |
| **Framework del servidor de API** | 🚧 TODO | Configuración de Express, middleware |

**Semanas 5-6: Integración**

| Tarea | Estado | Entregable |
|-------|--------|------------|
| **Atestación de Xbox** | 🚧 TODO | Cliente OAuth |
| **Atestación de Epic Games** | 🚧 TODO | Cliente OAuth |
| **Soporte de PlayStation** | 🚧 TODO | Integración con APIs comunitarias |

**Semanas 7-8: Pruebas y lanzamiento**

| Tarea | Estado | Entregable |
|-------|--------|------------|
| **Auditoría de seguridad** | ⏳ TODO | Revisión de terceros |
| **Beta privada** | 🚧 TODO | 100 usuarios, infraestructura lista |
| **Documentación** | ⏳ TODO | Documentación de la API, guías de integración |

---

## 6. Requisitos técnicos

### 6.1 Requisitos de pruebas ZK

| Requisito | Especificación |
|-------------|--------------|
| **Privacidad** | Pruebas de conocimiento cero - no revelan NADA de los datos subyacentes |
| **Solidez** | La prueba debe ser criptográficamente segura e infalsificable |
| **Eficiencia** | Generación de la prueba &lt; 2 segundos por claim |
| **Recursión** | Soporte de verificación y actualización de pruebas |

### 6.2 Rendimiento de la API

| Métrica | Objetivo |
|---------|--------|
| **Latencia** | &lt; 100ms (p95) |
| **Throughput** | 1000+ verificaciones/segundo |
| **Disponibilidad** | 99.9% |
| **Tasa de error** | &lt; 0.1% |

---

## 7. Consideraciones de seguridad

### 7.1 Modelo de amenazas

| Amenaza | Mitigación |
|---------|--------------|
| **Falsificación de pruebas** | Los parámetros ZK previenen la manipulación |
| **Claim stuffing** | Límites de peticiones por usuario/plataforma |
| **Ataques de replay** | Nonce + marcas de tiempo en las pruebas |
| **Ingeniería social** | Puntuación de confianza gradual, requerir evidencia de apoyo |

### 7.2 Cumplimiento

| Requisito | Implementación |
|-------------|--------------|
| **GDPR** | Consentimiento del usuario, derecho a la eliminación, exportación de datos |
| **KYC** | Verificación de edad antes de la atestación de plataformas |
| **SOC 2** | Auditoría de seguridad anual, pruebas de penetración |

---

## 8. Criterios de éxito

### 8.1 Funcionales

- [ ] Generar una prueba ZK-SNARK válida para un claim de prueba
- [ ] Almacenar un claim con metadatos de verificación
- [ ] Verificar identidad de Steam vía API
- [ ] Verificar identidad de Xbox vía API
- [ ] Completar la verificación de la prueba en menos de 2 segundos

### 8.2 Calidad

- [ ] Todas las pruebas pasan la validación criptográfica
- [ ] Las puntuaciones de confianza de verificación son precisas (±5%)
- [ ] Las atestaciones de plataformas coinciden con los resultados esperados
- [ ] Tasa de falsos positivos &lt; 0.01%

---

**Próximos pasos:**
1. Implementar el motor de pruebas ZK (usar snarkjs o similar)
2. Construir la API de almacenamiento de claims con PostgreSQL
3. Crear el cliente de atestación de Steam
4. Configurar el servidor Express con middleware

**Finalización estimada:** Semanas 6-7

---

*Preparado por: Claude (Anthropic)*
*Para: Implementación de Identidad Universal de Idiomark*
*Estado: LISTO PARA DESARROLLO*
