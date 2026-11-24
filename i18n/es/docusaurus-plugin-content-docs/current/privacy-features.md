# Funciones de privacidad de Idiomark explicadas

> **Para personas normales, no para criptógrafos.**

---

## Por qué importan las funciones de privacidad

Idiomark gestiona tu **perfil de personalidad**: quién eres, cómo te comunicas, qué valoras. Esto es información sensible. Si alguien accede a ella, te conoce mejor que tus amigos.

Estas funciones de privacidad garantizan:
1. Que el código que instalas es realmente el código que publicamos
2. Que incluso si te hackean, tus conversaciones pasadas permanecen secretas
3. Que tus datos de sincronización están cifrados de extremo a extremo: ni siquiera nuestros servidores pueden leerlos

---

## Función 1: Builds reproducibles

### El problema

Descargas `@idiomark/core` desde npm. El código en GitHub parece seguro. Pero...

**¿Cómo sabes que el paquete de npm fue realmente compilado a partir de ese código de GitHub?**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

Alguien podría:
- Hackear el servidor de compilación
- Colar código que roba tus datos
- Publicar el paquete "envenenado"

Nunca lo sabrías. Parece legítimo. Mismo número de versión. Mismo editor. Pero no es lo que hay en GitHub.

### La solución

Piénsalo como una **receta**:

1. **Todo el mundo usa exactamente la misma receta**: misma temperatura de horno, mismos ingredientes, mismos tiempos
2. **Todo el mundo obtiene exactamente el mismo resultado**: 100 personas la hornean, 100 pasteles idénticos
3. **Publicamos una "huella" (fingerprint)**: un resumen matemático de cómo debe ser el resultado
4. **Tú verificas localmente**: horneala tú mismo y compara las huellas

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### Cómo usarla

```bash
# Verify a specific package
idiomark verify @idiomark/core

# Output:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### Más ejemplos

```bash
# Verify with detailed file listing
idiomark verify @idiomark/core --verbose

# Output:
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# Verify multiple packages
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# For development: verify against local build
idiomark verify @idiomark/core --local
```

#### Qué ocurre cuando falla la verificación

```bash
idiomark verify @idiomark/core

# Output:
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

Si la verificación falla, **no uses el paquete**: algo va mal.

### Contra qué protege

| Amenaza | ¿Protegido? |
|--------|------------|
| Un hacker modifica código en npm | ✅ Sí |
| Servidor de compilación comprometido | ✅ Sí |
| Empleado malicioso de npm | ✅ Sí |
| Ataque man-in-the-middle | ✅ Sí |
| Que tú modifiques tu propio código | ❌ No (eso corre de tu cuenta) |

---

## Función 2: Confidencialidad directa (forward secrecy)

### El problema

La mayoría del cifrado usa **una sola clave** para todo. Como una llave de casa.

```
Your Key ──opens──> All your messages, forever
```

Si alguien roba tu clave:
- ✅ Puede leer los mensajes de **hoy**
- ✅ Puede leer los mensajes de **mañana**
- ✅ Puede leer los mensajes **de hace 5 años**

**Una clave = todo lo que dijiste queda expuesto.**

### La solución

En lugar de una clave, usa **una clave nueva para cada mensaje**. Y luego destrúyela.

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

Ahora, si alguien roba tu dispositivo:

- ✅ Puede leer los mensajes de **hoy** (la clave actual existe)
- ❌ NO puede leer lo de ayer (clave eliminada)
- ❌ NO puede leer lo del mes pasado (clave eliminada)
- ❌ NO puede leer lo del año pasado (clave eliminada)

**El pasado permanece secreto. Eso es la confidencialidad "hacia adelante".**

### Pero, ¿cómo descifra la otra persona?

Buena pregunta. Aquí está la magia:

1. Tú y tu amigo comparten una **semilla secreta** (intercambiada de forma segura, una sola vez)
2. Ambos pueden **hacer crecer el mismo árbol de claves** a partir de esa semilla
3. Cuando necesitas la clave #5, ambos la generan desde la semilla: no hay que enviar nada
4. Tras usar la clave #5, ambos la eliminan
5. Cuando necesitas la clave #6, ambos la generan de la misma manera

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

Es como si ambos tuvierais la misma receta. Cada uno puede hornear la "clave #5" cuando la necesite. Pero una vez usada, la receta dice "tírala". Un hacker que roba la receta **hoy** no puede averiguar cómo eran las "claves #1 a la #1000", porque esas se hornearon, se usaron y se tiraron.

### Contra qué protege

| Amenaza | ¿Protegido? |
|--------|------------|
| Dispositivo robado hoy | ✅ Los mensajes pasados están a salvo |
| Contraseña comprometida | ✅ Los mensajes pasados están a salvo |
| El gobierno incauta el portátil | ✅ Los mensajes pasados están a salvo |
| La clave actual se filtra | ✅ Solo se exponen los mensajes actuales |
| Alguien graba tráfico cifrado durante años y luego obtiene la clave | ✅ Aún no puede descifrar el tráfico antiguo |

### Resumen visual

```
WITHOUT Forward Secrecy:
═══════════════════════

Key compromised ──────────────────────────────────> 🔴 ALL messages exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Exposed:   [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]  😱


WITH Forward Secrecy:
════════════════════

Key compromised ──────────────────────────────────> 🟡 Only NOW exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Keys:      [del] [del] [del] [del] [del] [del] [active]
Exposed:                                    [Jul] only  😌
```

---

## Función 3: Sincronización segura

### El problema

Quieres sincronizar tu perfil de Idiomark entre dispositivos. Pero...

**¿Cómo sincronizar sin revelar tus datos al servidor?**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

La sincronización tradicional: el servidor lo ve todo. Aunque esté cifrado "en reposo", el servidor puede descifrarlo cuando lo necesite.

### La solución

**Cifrado de extremo a extremo con confidencialidad directa.**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

Además, cada mensaje de sincronización usa una clave distinta. Así que incluso si:
- Hackean el servidor
- Roban tu dispositivo
- Alguien graba todo el tráfico

...tus sincronizaciones pasadas permanecen secretas.

### Cómo funciona

Cuando dos dispositivos quieren sincronizar:

1. **Se dan la mano**: intercambian claves públicas (seguras de compartir públicamente)
2. **Derivan secretos compartidos**: ambos dispositivos calculan las mismas claves de cifrado
3. **Cada sincronización usa una clave nueva**: las claves antiguas se eliminan tras su uso
4. **El servidor solo reenvía mensajes**: no puede descifrar nada

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### Contra qué protege

| Amenaza | ¿Protegido? |
|--------|------------|
| El servidor lee tus datos | ✅ Sí |
| Hackean el servidor | ✅ Las sincronizaciones pasadas están a salvo |
| Roban tu dispositivo | ✅ Las sincronizaciones pasadas están a salvo |
| Se graba el tráfico de red | ✅ No se puede descifrar después |
| Administrador del servidor malicioso | ✅ No puede leer tus datos |

---

## TL;DR

| Función | En palabras sencillas | Por qué importa |
|---------|---------------|----------------|
| **Builds reproducibles** | Verifica que nadie manipuló el código que descargaste | Confiar en el software que ejecutas |
| **Confidencialidad directa** | Si te hackean hoy, tu pasado permanece secreto | Tu historial está protegido |
| **Sincronización segura** | Tus datos de sincronización están cifrados de extremo a extremo con confidencialidad directa | Ni siquiera el servidor puede leer tus datos |

---

## Para desarrolladores: usar Secure Sync

Idiomark Sync ahora incluye sincronización cifrada de extremo a extremo con confidencialidad directa. Así se usa:

### Configurar una sesión segura

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice (initiator) creates an offer
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// Send offer to Bob (via any channel - it's safe to share)
sendToBob(offer)

// Bob (responder) accepts the offer
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// Send answer back to Alice
sendToAlice(answer)

// Alice completes the handshake
await aliceSession.completeHandshake(answer)

// Now both can send encrypted messages!
```

### Enviar datos cifrados

```typescript
// Alice sends a sync update
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob receives and decrypts
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### Por qué esto es seguro

1. **Cada mensaje usa una clave distinta**: aunque alguien consiga una clave, no puede leer los otros mensajes
2. **Las claves se eliminan tras su uso**: los mensajes pasados no pueden descifrarse
3. **El servidor nunca ve texto en claro**: solo blobs cifrados
4. **El estado de la sesión puede guardarse**: pero se cifra con tu propia clave

### Guardar el estado de la sesión

```typescript
// Save session for later (encrypt with your own key)
const savedState = await aliceSession.exportState('my-secret-password')

// Later, restore the session
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// Continue where you left off
const encrypted = await newSession.send({ ... })
```

### Qué ocurre bajo el capó

```
Alice                                          Bob
  │                                              │
  │───── Offer (public key) ────────────────────>│
  │                                              │
  │<──── Answer (public key) ───────────────────│
  │                                              │
  │    Both derive SAME encryption keys         │
  │    from the exchanged public keys           │
  │                                              │
  │───── Encrypted Message #1 ─────────────────>│
  │       (Key A, then delete Key A)            │
  │                                              │
  │<──── Encrypted Message #2 ─────────────────│
  │       (Key B, then delete Key B)            │
  │                                              │
```

Incluso si alguien graba todos los mensajes cifrados Y luego roba tu dispositivo, **no puede** descifrar los mensajes antiguos: esas claves ya no existen.

---

## Para desarrolladores

Si quieres los detalles técnicos:

- **Builds reproducibles**: [ADR-011](/engineering/adr#adr-011)
- **Confidencialidad directa**: [ADR-012](/engineering/adr#adr-012)

---

*¿Preguntas? Abre un issue en GitHub o únete a nuestro Discord.*
