# Idiomark Cloud - Documentación para usuarios

Tu identidad, en todas partes. Idiomark Cloud proporciona identidad autosoberana para perfiles de personalidad de IA.

## Visión general

Idiomark Cloud te permite crear una única cuenta con cualquier proveedor OAuth y usar después esa identidad en todas las plataformas de IA. Tu perfil de personalidad viaja contigo.

### Características principales

- **Una cuenta, muchos adaptadores**: conéctate mediante GitHub, X, Discord o Bluesky
- **Identidad autosoberana**: tus claves son tuyas, no nuestras
- **Sin contraseñas**: tu cuenta conectada ES tu identidad
- **Perfiles portátiles**: exporta tu personalidad a cualquier IA

---

## Primeros pasos {#getting-started}

### Crea tu cuenta

1. Visita [cloud.idiomark.org](https://cloud.idiomark.org)
2. Haz clic en tu adaptador preferido (GitHub, X, Discord, etc.)
3. Autoriza el acceso con el proveedor
4. Tu identidad se crea automáticamente

> **Nota:** Tu clave privada se genera localmente y se envía UNA sola vez durante el registro. Guárdala de forma segura; no podemos recuperarla.

---

## Panel de control

La página principal de la nube muestra los adaptadores disponibles y permite conectar cuentas nuevas.

### Conexión de adaptadores

1. Haz clic en el botón de cualquier adaptador
2. Completa la autorización OAuth
3. Tu adaptador queda vinculado

---

## Página de perfil {#profile-page}

Consulta y gestiona tu perfil de personalidad en `/cloud/profile`.

### Qué verás

| Sección | Descripción |
|---------|-------------|
| **Voice** | Tu estilo de comunicación (tono, formalidad, humor) |
| **Domains** | Tus áreas de especialización con puntuaciones de confianza |
| **Values** | Los temas que te importan, con su sentimiento |
| **Raw JSON** | Vista técnica (oculta por defecto) |

### Acciones

- **Share**: genera un enlace compartible a tu perfil
- **Download**: exporta tu perfil como JSON

### Seguridad

- El JSON en bruto está oculto por defecto (haz clic en "Show" para mostrarlo)
- Trátalo como si fuera una contraseña: muéstralo solo cuando sea necesario

---

## Página de cuenta {#account-page}

Gestiona tu identidad y los adaptadores conectados en `/cloud/account`.

### Tu identidad

Muestra:
- Tu ID de usuario único
- Cuándo se creó tu identidad
- Tu clave pública (segura de compartir)

### Adaptadores conectados

Consulta qué proveedores están vinculados a tu cuenta:
- Ver el estado de cada conexión
- Conectar adaptadores adicionales
- Desconectar adaptadores

### Zona de peligro

**Eliminar identidad**: elimina permanentemente tu cuenta y todos tus datos.

> **Advertencia:** Esta acción es irreversible. Debes escribir `DELETE MY IDENTITY` para confirmar.

---

## Funciones de seguridad

### Cierre de sesión

Haz clic en **Logout** en la barra de navegación para finalizar tu sesión.

### Protección contra borrado

Eliminar tu identidad requiere escribir exactamente la frase `DELETE MY IDENTITY` para evitar borrados accidentales.

### Conmutador de JSON en bruto

Los datos del perfil en formato JSON están ocultos por defecto. Haz clic en "Show" solo cuando necesites la vista técnica.

---

## Preguntas frecuentes

### ¿Qué ocurre si pierdo mi clave privada?

Tu clave privada se genera durante el registro y se te envía UNA sola vez. Si la pierdes:
- Aún puedes iniciar sesión mediante tu adaptador conectado
- No podrás demostrar criptográficamente la propiedad de tu identidad
- Considera crear una identidad nueva y transferir tu perfil

### ¿Puedo tener varias identidades?

Sí, pero cada identidad requiere una cuenta independiente con un adaptador o correo distinto.

### ¿Mis datos de personalidad están cifrados?

Los datos del perfil se almacenan de forma segura. Para máxima privacidad, considera ejecutar Idiomark localmente.

### ¿Qué adaptadores están disponibles?

Actualmente disponibles:
- GitHub
- X (Twitter)
- Discord
- Bluesky
- Mastodon (próximamente)
- LinkedIn (próximamente)
- Reddit (próximamente)

---

## ¿Necesitas ayuda?

- [Documentación](/)
- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- [Comunidad de Discord](https://discord.gg/idiomark)
