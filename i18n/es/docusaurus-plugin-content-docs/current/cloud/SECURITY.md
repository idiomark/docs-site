# Idiomark Cloud - Notas de seguridad

Consideraciones de seguridad y protecciones implementadas.

## Modelo de amenazas {#threat-model}

### Contra qué nos protegemos

| Amenaza | Mitigación |
|--------|------------|
| Toma de control de cuentas | Claves autosoberanas, autenticación exclusivamente OAuth |
| Borrado accidental de datos | Confirmación por escritura para acciones destructivas |
| Secuestro de sesión | Cookies httpOnly, flag secure |
| Acceso no autorizado | Caducidad del JWT, funcionalidad de logout |
| Divulgación de información | Datos sensibles ocultos por defecto |

### Contra qué no nos protegemos (todavía)

| Amenaza | Estado | Plan |
|--------|--------|------|
| Proveedor OAuth comprometido | Parcial | Añadir 2FA |
| Acceso físico al dispositivo | Sin protección | Añadir confianza de dispositivo |
| Ingeniería social | Parcial | Educación del usuario |

---

## Medidas de seguridad implementadas {#implemented-security-measures}

### 1. Identidad autosoberana

Los usuarios son dueños de sus claves criptográficas:
- La **clave privada** se genera en el cliente
- La **clave privada** se envía al servidor UNA sola vez durante el registro
- La **clave privada** se guarda en la extensión de navegador del usuario
- El servidor solo almacena la **clave pública**

```
┌─────────────────────────────────────────────────┐
│                    SIGNUP                        │
│                                                  │
│  Browser genera el par de claves Ed25519        │
│  Private key ──────────────────────────────┐    │
│                                             │    │
│  Public key ──► Enviada al servidor        │    │
│  Private key ──► Devuelta al usuario UNA vez │   │
│                       │                        │
│                       ▼                        │
│  Server almacena: SOLAMENTE public_key        │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 2. Autenticación por challenge-respuesta

Los usuarios recurrentes demuestran su identidad sin enviar secretos:

```
1. El navegador solicita un challenge
2. El servidor devuelve una cadena aleatoria
3. El navegador firma con la clave privada
4. El servidor verifica con la clave pública almacenada
5. Se emite el JWT si la verificación tiene éxito
```

**Por qué es importante:**
- No se transmite ninguna contraseña
- La clave privada nunca sale del navegador
- El challenge previene ataques de repetición

### 3. Botón de cierre de sesión

Los usuarios pueden terminar su sesión:
- Situado en la barra de navegación
- Borra la cookie de sesión
- Redirige a la página principal
- Requiere autenticarse de nuevo

### 4. Protección contra eliminación de identidad

Eliminar una identidad requiere:
1. Hacer clic en "Delete Identity"
2. Escribir exactamente: `DELETE MY IDENTITY`
3. El botón se habilita solo cuando el texto coincide
4. Hacer clic en "Delete Forever"

**Justificación:**
- Previene clics accidentales
- Obliga a tomar una decisión consciente
- Patrón estándar (GitHub, AWS)

### 5. JSON en bruto oculto por defecto

Los datos del perfil en formato JSON:
- Ocultos tras el conmutador "Show/Hide"
- Como ver una contraseña
- Reduce la exposición accidental de datos

### 6. Validación de entradas

Todas las entradas del usuario se validan:
- Lista blanca de proveedores OAuth
- Formato de la cadena de challenge
- Formato de la firma

---

## Clasificación de los datos

### Datos públicos
- Datos de personalidad del perfil (voice, domains, values)
- Clave pública
- Nombre de usuario/nombre visible

### Datos privados
- Clave privada (propiedad del usuario, nunca almacenada en el servidor tras el registro)
- Tokens OAuth
- Cookies de sesión

### Operaciones sensibles
- Eliminar la identidad
- Desconectar un adaptador
- Exportar el perfil

---

## Recomendaciones de seguridad para los usuarios {#security-recommendations-for-users}

### Qué hacer
✅ Guarda tu clave privada de forma segura (gestor de contraseñas)
✅ Usa un gestor de contraseñas para tus cuentas OAuth
✅ Cierra sesión en equipos compartidos
✅ Revisa periódicamente los adaptadores conectados

### Qué no hacer
❌ Compartir tu clave privada
❌ Usar la cuenta en equipos públicos/compartidos sin cerrar sesión
❌ Conectar cuentas OAuth en las que no confíes
❌ Ignorar actividad sospechosa

---

## Reportar problemas de seguridad {#reporting-security-issues}

¿Has encontrado una vulnerabilidad? Por favor, repórtala de forma responsable:

1. **No** abras un issue público
2. Correo: security@idiomark.org
3. Incluye:
   - Descripción de la vulnerabilidad
   - Pasos para reproducirla
   - Impacto potencial
   - Tu información de contacto

Respondemos en un plazo de 48 horas y divulgamos las correcciones públicamente después de dar a los usuarios tiempo para actualizarse.

---

## Checklist de seguridad

Antes de desplegar a producción:

- [ ] Todos los endpoints requieren autenticación (excepto los públicos)
- [ ] Los secretos JWT son robustos y se rotan
- [ ] Solo HTTPS
- [ ] Cookies httpOnly para las sesiones
- [ ] Límites de tasa en los endpoints de autenticación
- [ ] Validación de entradas en todos los endpoints
- [ ] Los mensajes de error no filtran información
- [ ] Registro de eventos de seguridad
- [ ] Tiempo de espera de sesión configurado
- [ ] 2FA disponible (futuro)

---

## Mejoras de seguridad recientes

| Fecha | Mejora |
|------|-------------|
| 2026-02-18 | Añadido botón de logout |
| 2026-02-18 | El borrado requiere confirmación por escritura |
| 2026-02-18 | JSON en bruto oculto tras un conmutador |
| 2026-02-18 | Autenticación por challenge-respuesta |

---

## Hoja de ruta de seguridad

### Q1 2026
- [ ] Autenticación de dos factores
- [ ] Confianza/seguimiento de dispositivos
- [ ] Interfaz de gestión de sesiones
- [ ] Registro de auditoría

### Q2 2026
- [ ] Soporte de claves hardware (YubiKey)
- [ ] Autenticación biométrica
- [ ] Detección de actividad sospechosa
