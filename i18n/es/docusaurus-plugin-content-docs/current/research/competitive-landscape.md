# Idiomark: investigación del panorama competitivo
## Análisis de identidad digital y plataformas de gaming - febrero de 2026

**Propósito de la investigación:** Identificar el panorama competitivo, los enfoques técnicos y el posicionamiento estratégico de Idiomark como capa universal de identidad digital

---

## Resumen ejecutivo

| Categoría | Hallazgo clave | Oportunidad para Idiomark |
|-----------|--------------|---------------------|
| **Identidad de gaming** | Fragmentada entre 5 grandes jardines cerrados | **ALTA** - Capa unificada de logros/perfiles |
| **Verificación de identidad** | Impulsada por regulación (KYC de edad), específica por plataforma | **ALTA** - ZK proofs que preservan la privacidad |
| **Estándares multiplataforma** | RCS, eIDAS emergentes pero no enfocados en identidad | **MEDIA** - Idiomark como "JSON para la identidad" |
| **Soluciones existentes** | PlayTracker, Raptr, TrueKey - funciones fragmentadas | **MEDIA** - UX superior con partnerships de plataformas |

**EL VACÍO:** Ninguna solución actual resuelve el problema de la "identidad portable universal" en contextos de gaming, social, profesional Y creativo a la vez.

---

## Parte 1: Sistemas de identidad de las plataformas de gaming

### 1.1 Estado actual - análisis de "jardines cerrados"

| Plataforma | Usuarios (est.) | Acceso API | Capacidad de exportación | Multiplataforma | Portabilidad de identidad |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 450M+ | ✅ API abierta | ❌ Sin exportación oficial | ❌ | ❌ |
| **Xbox** | 100M+ | ✅ Xbox Live API | ❌ Los logros no se sincronizan | ❌ | ❌ |
| **PlayStation** | 50M+ | ⚠️ APIs no oficiales | ❌ Trofeos aislados | ❌ | ❌ |
| **Nintendo** | 50M+ (Switch) | ⚠️ Sin API pública | ❌ Solo friend codes | ❌ | ❌ |
| **Epic Games** | 80M+ | ✅ Epic Games API | ✅ Los logros se sincronizan | ❌ | ❌ |
| **Fortnite** | 400M+ | Vía Epic | ✅ Perfil unificado | ✅ | ✅ |

**Insights clave:**
- **Epic Games es la más progresista** - Ofrece logros multiplataforma, perfil unificado, vinculación de cuentas en Fortnite, Rocket League y Fall Guys
- **Steam/Xbox/PSN no tienen incentivo** para interoperar - cada plataforma quiere lock-in
- **Nintendo es la más cerrada** - Los friend codes de Switch son manuales, sin API, sin intención multiplataforma
- **La fragmentación de logros es el punto de dolor** - Un juego de más de 100 horas cuyos logros no se trasladan

### 1.2 Presión regulatoria (2026)

**Requisitos de verificación de edad:**
- **UK**: Xbox implementando verificación de edad (cumplimiento del Online Safety Act)
- **US**: Se espera que PlayStation exija verificación de ID para 2026
- **EU**: Integración obligatoria de la cartera de identidad digital eIDAS 2.0 para mayo de 2026

**Impacto en Idiomark:** El cumplimiento normativo se convierte en característica, no en bug.
- Idiomark puede ofrecer **"Identidad con Edad Verificada"** con ZK proofs que preservan la privacidad
- Las integraciones de plataforma deben soportar el cumplimiento regional
- Oportunidad de asociarse con servicios de verificación de edad (Yoti, Veriff, Onfido)

### 1.3 Análisis de métodos de verificación

| Método | Privacidad | Verificabilidad | Soporte de plataforma | Complejidad de implementación |
|---------|-----------|----------------|---------------------|
| **OAuth de plataforma** | Baja | Alta | Media | OAuth + llamada API para verificar |
| **Verificación con clave API** | Media | Alta | Baja | Almacenar clave, hacer petición firmada |
| **Prueba criptográfica** | Alta | Alta | Alta | ZK-SNARKs, credenciales verificables |
| **Recuperación social** | Media | Media | Media | Contactos de confianza que avalan la identidad |
| **Biométrico** | Baja | Alta | Muy alta | Integración de hardware, preocupaciones de privacidad |
| **Análisis estadístico** | Alta | Baja | Baja | Detección de anomalías basada en ML |

**Recomendado para Idiomark:** Soportar múltiples métodos, dejar que los usuarios elijan su compromiso privacidad vs. conveniencia

### 1.4 Soluciones multiplataforma existentes (competidores)

**PlayTracker (playtracker.net)**
```
Features: Cross-platform game tracking, unified profile
Platforms: 50+ including Steam, Xbox, PS, Nintendo, Epic
Limitations: No identity verification, basic achievements only
Strength: Comprehensive platform coverage
Weakness: No verification layer, not a "standard"
Revenue Model: Freemium + advertising
```

**Raptr (exophase.com)**
```
Features: Cross-platform achievement tracking, statistics
Platforms: Steam, Xbox, PlayStation, Nintendo, Epic, Stadia, Riot
Strengths: Detailed stats, historical tracking
Weakness: Read-only (no write capability), complex UI
```

**TrueKey (McAfee)**
```
Features: Password manager, secure storage, digital wallet
Platforms: Chrome extension, mobile apps, desktop apps
Strengths: Encrypted storage, brand recognition
Weakness: Not an identity layer, no personality/social portability
```

**Ventaja competitiva de Idiomark:**
- ✅ Verificación de identidad integrada
- ✅ Estructuras de datos de logros nativas de gaming
- ✅ Capa de personalidad para generación con IA (único)
- ✅ Extensión de navegador + móvil + API
- ✅ Optimización de prompts específicos por plataforma

### 1.5 El caso "Epic Games" - campeón oculto

**Por qué Epic podría ser la cuña:**

```
┌─────────────────────────────────────────────────────────────────┐
│                  FORTNITE DATA FLOW                          │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Epic Account │  │ Console A │  │ Console B │     │
│  │ (400M users)  │  │ (PS5)     │  │ (Xbox)        │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
│                                                                      │
│         │ All Unified via Epic Account                            │
│         │                                                           │
│   Single Identity:                                              │
│   - Username (portable)                                        │
│   - Friends list (portable)                                    │
│   - Achievements (portable)                                    │
│   - Stats (portable)                                          │
│   - In-game purchases (portable)                                 │
│         │                                                           │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │              CROSS-PLATFORM IDENTITY LAYER             │     │
│   │                                                           │
│   │  If Idiomark exists here:                                   │     │
│   │  - Gaming identity claims automatically populated                  │     │
│   │  - Achievements from all platforms unified                    │     │
│   │  - Personality-based matchmaking recommendations                 │     │
│   │  - Verified identity (no doxxing, real proof)                │     │
│   │                                                           │
│   └──────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

**Por qué esto importa para Idiomark:**
- Los 400M de usuarios de Epic ya tienen identidad unificada
- El juego multiplataforma de Fortnite es prueba de la demanda
- Rocket League y Fall Guys comparten el mismo sistema de cuentas
- **Idiomark podría integrarse con Epic como proveedor principal de identidad de gaming**
- Ningún competidor tiene esta posición de cuña

---

## Parte 2: Infraestructura de verificación de identidad

### 2.1 Estándares emergentes (2026)

**eIDAS 2.0 (Cartera de Identidad Digital Europea)**
- **Obligatorio**: Todos los estados miembros de la UE deben ofrecer la EU Digital Identity Wallet para 2026
- **Capacidad**: Almacenar y compartir credenciales de identidad (como DNI digitales)
- **Relevancia**: Los claims de identidad de Idiomark podrían almacenarse como credenciales verificables
- **Oportunidad de integración**: Construir una cartera compatible con eIDAS para usuarios de la UE

**OpenID para credenciales verificables**
- **Febrero de 2026**: OpenID Foundation lanzando tests de conformidad
- **Estándar**: Credenciales de identidad digital interoperables
- **Caso de uso**: Verificación de edad, prueba de identidad, portabilidad de cuentas
- **Aplicación en Idiomark**: Cada claim de identidad se convierte en una credencial verificable

**Identificadores descentralizados (DIDs)**
- **Estándar W3C**: Los identificadores descentralizados están listos para producción
- **Preservan la privacidad**: Pruebas de conocimiento cero sin revelar los datos subyacentes
- **Caso de uso**: Verificación anónima que el usuario puede revelar selectivamente

**mDocs (licencia de conducir móvil)**
- **Estandarización**: Estándar global para licencias de conducir móviles
- **Relevancia**: Verificación de edad en gaming, verificación de ID
- **Aplicación en Idiomark**: Almacenar la licencia/ID de gaming como credencial verificable

### 2.2 Arquitectura técnica para la verificación

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Idiomark IDENTITY VERIFICATION SERVICE              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐      │
│  │  VERIFICATION ENGINE                                        │      │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Platform    │  │ Third-Party   │  │ Cryptographic │  │      │
│  │  │ Verification│  │ Attestation    │  │ ZK Proofs    │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              VERIFICATION METHODS                            │      │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │      │
│  │  │ OAuth +       │  │ API Key         │  │ Social        │  │      │
│  │  │ API Call      │  │ Signed Request   │  │ Recovery      │  │      │
│  │  └─────────────────┘  └─────────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  Supported Platforms:                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │  STEAM │ XBOX │ PLAYSTATION │ EPIC │ NINTENDO │       │      │
│  │ ✅       │ ✅   │ ⚠️           │ ✅    │  🚧    │      │
│  │ OAuth   │ OAuth │ Unofficial     │ OAuth  │ Manual    │       │      │
│  └──────────────────────────────────────────────────────────────┘      │      │
│                                                                 │
│  User Chooses Verification Method Per-Platform                   │
└─────────────────────────────────────────────────────────────────────────┘
```

**Jerarquía de verificación:**
1. **Criptográfica** (máxima confianza) - Atestaciones firmadas por la plataforma
2. **OAuth + API de plataforma** (alta confianza) - Verificación directa por API
3. **Recuperación social** (confianza media) - Avales de contactos de confianza
4. **Estadística** (baja confianza) - Detección de fraude basada en ML

---

## Parte 3: Oportunidades de estándares y protocolos

### 3.1 Dónde encaja Idiomark en el panorama de estándares

| Estándar | Foco | Encaje de Idiomark | Oportunidad |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | Cartera de identidad digital UE | ✅ Almacenar claims como credenciales verificables | |
| **OpenID** | Credenciales verificables | ✅ Formato estándar de claim de identidad | |
| **W3C DID** | Identificadores descentralizados | ✅ DID como URI de identidad del usuario | |
| **mDocs** | Identidad móvil | ✅ Verificación de edad/ID en gaming | |
| **RCS** | Comunicación enriquecida | ❌ No directamente relevante | |
| **ActivityPub** | Fediverso | ⚠️ Futuro - grafo social descentralizado | |
| **OAuth 2.0** | Autorización | ✅ Ya lo usamos para autenticación de plataformas | |

**Posicionamiento estratégico:**
- **"Personalidad como identidad"** - Presentar Idiomark como protocolo de identidad, no solo prompts de IA
- **"Identidad verificada"** - Cada claim tiene opción de prueba criptográfica
- **"Credenciales portables"** - Exportar como VC estándar (Verifiable Credential)
- **"Privacidad primero"** - El usuario controla qué datos se comparten

### 3.2 Estrategia de extensión del protocolo

**Extensión del esquema Idiomark actual:**
```json
{
  "idiomark": "2.0.0",

  // Existing
  "personality": { ... },
  "personality_v2": { ... },

  // NEW: Identity Layer
  "identity": {
    "claims": [
      {
        "type": "gaming",
        "platform": "steam",
        "identifier": "765611980123456",
        "verified": false,
        "proof": null,
        "confidence": 0.95,
        "source": "user_provided"
      },
      {
        "type": "gaming",
        "platform": "xbox",
        "identifier": "NeonRider42",
        "verified": true,
        "proof": {
          "method": "oauth_xbox_live",
          "signature": "base64...",
          "timestamp": "2026-02-11T12:00:00Z"
        },
        "confidence": 1.0,
        "source": "platform_verified"
      }
    ],

    // Verification metadata
    "verification_methods": {
      "steam": ["oauth", "api_key"],
      "xbox": ["oauth"],
      "playstation": ["api_key", "third_party"],
      "nintendo": ["manual", "friend_code"],
      "epic": ["oauth"]
    },

    // Privacy controls
    "privacy": {
      "share_with": ["public", "friends", "team"],
      "selective_disclosure": {
        "gaming_achievements": true,
        "gaming_friends": true,
        "social_posts": true,
        "professional_history": true
      }
    }
  }
}
```

---

## Parte 4: Recomendaciones estratégicas

### 4.1 Prioridades de go-to-market

**Fase 1: Cuña de gaming (meses 1-6)**
1. **Integración con Epic Games** (máxima prioridad)
   - Partnership OAuth para identidad de gaming unificada
   - Sync de logros como prueba de identidad
   - Gestión multiplataforma de listas de amigos
   - 400M de usuarios existentes para incorporar

2. **Adaptador de Steam** (alta prioridad)
   - La plataforma de gaming PC más usada
   - Documentación de API oficial disponible
   - Insignia: "Steam Verified"

3. **Integración con Xbox Live** (prioridad media)
   - Requisitos de verificación de edad crecientes en 2026
   - APIs oficiales disponibles
   - Gamertag como identificador portable

4. **Comunidad de PlayStation** (prioridad media)
   - Aprovechar las APIs comunitarias existentes (psn-api, psnawp)
   - Sync de trofeos incluso sin soporte oficial
   - Tracking de trofeos generado por usuarios

**Fase 2: Capa de verificación de identidad (meses 4-9)**
1. **Sistema de ZK proofs** (I+D)
   - Implementar zk-SNARKs para verificación que preserve la privacidad
   - Soportar Bulletproofs, Groth16, PLONK
   - Investigación: ¿qué protocolo encaja mejor con la identidad de gaming?

2. **Servicio de verificación OAuth**
   - Servidor de autenticación de plataformas
   - Gestión y refresco de tokens
   - Emisión de credenciales verificadas

3. **Red de recuperación social**
   - Red de confianza de usuarios verificados
   - Sistema de avales para claims de identidad
   - Resistencia Sybil vía grafo social

**Fase 3: Cumplimiento de estándares (meses 10-12)**
1. **Integración eIDAS**
   - Soporte de la EU Digital Identity Wallet
   - Almacenar la verificación de edad como credencial verificable
   - Cumplimiento del mandato UE de 2026

2. **OpenID Foundation**
   - Implementar OpenID Connect para autenticación
   - Soporte de proveedores de identidad interoperables

---

### 4.2 Declaración de posicionamiento competitivo

**Idiomark NO es:**
- ❌ Solo otra librería de prompts de personalidad para IA
- ❌ Un simple framework de adaptadores
- ❌ Una herramienta de desarrollo para generar perfiles

**Idiomark ES:**
- ✅ El estándar que falta para la identidad digital portable
- ✅ Identidad de gaming unificada en todas las plataformas
- ✅ Verificación que preserva la privacidad con ZK proofs
- ✅ Inyección de personalidad con IA y claims de identidad verificables
- ✅ Sincronización de logros y amigos multiplataforma
- ✅ Extensión de navegador + SDK móvil + sync en la nube + API

**Propuesta de valor única:**
> "Tu identidad digital completa - personalidad, logros, conexiones sociales y verificación - en un único archivo portable que funciona dondequiera que juegas, creas y te comunicas."

---

## Parte 5: Riesgos de implementación

### 5.1 Riesgos técnicos

| Riesgo | Probabilidad | Impacto | Mitigación |
|-------|--------------|--------|--------------|
| **Cambios en las APIs de plataforma** | HIGH | Los usuarios pierden la verificación | Estrategia de fallback multi-adaptador |
| **Vulnerabilidades en ZK proofs** | MEDIUM | Suplantación de identidad | Auditorías por criptógrafos expertos |
| **Explotación de la recuperación social** | MEDIUM | Avales falsos | Despliegue gradual, rate limiting |
| **Robo de tokens OAuth** | LOW | Claim de identidad | Tokens de vida corta, rotación de refresh |
| **Pérdida de claves** | CRITICAL | Identidad perdida | Recuperación social, claves hardware, firma por umbral |

### 5.2 Riesgos de negocio

| Riesgo | Probabilidad | Impacto | Mitigación |
|-------|--------------|--------|--------------|
| **Rechazo de Epic Games** | MEDIUM | Bloqueo en plataforma clave de gaming | Alternativa: empezar con otras plataformas, aportar valor |
| **Violaciones de los ToS de plataformas** | MEDIUM | Adaptador baneado | Monitoreo de ToS, degradación elegante |
| **Cambios regulatorios** | LOW | Carga de cumplimiento | Monitoreo legal, arquitectura adaptable |
| **Adopción de usuarios** | HIGH | Los usuarios no cambian | Valor del tier gratuito, efectos de red |

---

## Parte 6: Métricas de éxito y KPIs

### 6.1 Ventajas competitivas alcanzadas

| Ventaja | Cómo medirlo |
|-----------|----------------|--------------|
| **Primera identidad portable** | Archivos Idiomark creados + exportados | Número de archivos Idiomark con claims de identidad |
| **Primera verificación de gaming** | Plataformas integradas con verificación | Usuarios verificados de Steam/Xbox/Epic |
| **Sync multiplataforma** | Usuarios sincronizando entre dispositivos | % de usuarios con 2+ dispositivos |
| **Interoperabilidad de identidad** | Transferencias exitosas entre plataformas | Número de claims de identidad multiplataforma resueltos |

### 6.2 Métricas de diferenciación

| Métrica | Objetivo (6 meses) | Objetivo (12 meses) |
|----------|----------------|------------------|
| **Identidades de gaming verificadas** | 10K | 50K |
| **Plataformas integradas con verificación** | 3 | 6 |
| **MAU de la extensión de navegador** | 5K | 25K |
| **Instalaciones del SDK móvil** | 2K | 15K |
| **Contratos empresariales** | 5 | 25 |
| **Adopción por desarrolladores** | 100 | 500 |
| **Claims de identidad verificados vía ZK** | N/A | 1K+ |

---

## Parte 7: Análisis de la ventaja del first-mover

### 7.1 Ventana de oportunidad

**Cerrándose diciembre de 2026 - principios de 2027:**
- Fecha límite de cumplimiento de eIDAS 2.0 acercándose
- OpenID para credenciales verificables entrando en producción
- Plataformas de gaming acelerando la verificación de edad
- Despliegues de la EU Digital Identity Wallet

**Por qué Idiomark debe actuar ahora:**
1. **Batallas de estándares en camino** - Otros SÍ crearán protocolos de identidad
2. **Partnerships de plataformas** - Epic, Steam, Xbox no esperarán a un "estándar"
3. **Vientos regulatorios a favor** - La verificación de edad se vuelve obligatoria
4. **Expectativas de usuarios crecientes** - "¿Por qué no puedo usar mi Steam ID en todas partes?"

### 7.2 Acciones inmediatas recomendadas

| Prioridad | Acción | Propietario | Plazo |
|-----------|--------|---------|--------------|
| **P0** | Registrar patente provisional de "Sistema de identidad digital portable" | Semana 1 | Revisión legal |
| **P0** | Contactar a Epic Games para partnership estratégico | Semana 2 | Deck de negocio |
| **P0** | Comenzar el desarrollo de adaptadores de Steam/Xbox | Semana 2 | Recursos de ingeniería |
| **P1** | Implementar sistema básico de ZK proofs | Semana 4 | I+D |
| **P1** | Lanzar beta cerrada de Idiomark Identity Cloud | Semana 6 | 100 usuarios |
| **P1** | Publicar hoja de ruta de integración OpenID/eIDAS | Semana 6 | Posicionamiento público |
| **P2** | Comenzar la exploración de APIs comunitarias de PlayStation | Semana 8 | Construcción comunitaria |

---

## Conclusión

**La oportunidad:**
Las plataformas de gaming son jardines cerrados fragmentados SIN incentivo para interoperar. Idiomark como la "capa universal de identidad" les aporta:
- Tracking unificado de logros/trofeos (beneficio para los usuarios)
- Identidad verificada que funciona entre plataformas (reduce el cheating)
- Matchmaking basado en personalidad (mejor experiencia)
- Perfil de gaming portable (viaja con el usuario)

**El riesgo de la inacción:**
- Epic Games puede lanzar su propio sistema unificado
- Steam/Xbox pueden añadir funciones de identidad
- Los nuevos estándares (eIDAS, OpenID) podrían excluir a Idiomark
- Los requisitos regulatorios crearán cargas de cumplimiento

**El camino a seguir:**
1. **Cuña gaming-first** - Establecer Idiomark como capa de identidad de gaming PRIMERO
2. **Partnerships de plataformas** - Epic Games, Steam, Xbox para integraciones oficiales
3. **Verificación que preserva la privacidad** - ZK proofs como diferenciador frente a competidores
4. **Participación en estándares** - Unirse a los grupos de trabajo de eIDAS y OpenID Foundation
5. **Cumplimiento normativo** - Construir verificación de edad/ID para cumplir los requisitos de 2026-2027

**Idiomark se convierte en: "El TCP/IP de la identidad digital" - el protocolo estándar para personalidad e identidad digital portable, verificable y unificada.**

---

*Fuentes:*
- [Steam Web API Documentation](https://steamcommunity.com/dev)
- [Xbox Live API Documentation](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [PlayStation Trophies API (Community)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [eIDAS Specification](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [zk-SNARK research](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
