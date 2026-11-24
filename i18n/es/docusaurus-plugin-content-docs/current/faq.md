# FAQ de Idiomark

Preguntas frecuentes sobre Idiomark.

---

## Tabla de contenidos

1. [Preguntas generales](#general-questions)
2. [Preguntas técnicas](#technical-questions)
3. [Privacidad y seguridad](#privacy--security)
4. [Integración](#integration)
5. [Negocio](#business)
6. [Resolución de problemas](#troubleshooting)

---

## Preguntas generales {#general-questions}

### ¿Qué es Idiomark?

**Idiomark** es un estándar abierto para extraer, estructurar y estandarizar la personalidad y el estilo de comunicación humanos para aplicaciones de IA. Permite a los sistemas de IA comunicarse de una manera que coincida con tu voz única.

Piénsalo como:

- **OAuth** para la autorización de personalidad
- **RSS** para los feeds de personalidad
- **ActivityPub** para la federación de personalidad

### ¿Por qué necesito Idiomark?

La inferencia de IA actual está comoditizada. Tanto si usas OpenRouter, Anthropic como modelos open source, todos generan por defecto respuestas corporativas genéricas.

Idiomark resuelve el **problema de la personalidad post-inferencia** mediante:

1. **Preservar tu voz** - Mantén tu estilo de comunicación en las interacciones con la IA
2. **Consistencia de marca** - Asegura que los agentes de IA representen tu marca correctamente
3. **Personalización a escala** - Despliega tu personalidad en múltiples servicios de IA simultáneamente
4. **Portabilidad** - Mueve tu personalidad entre proveedores sin reentrenamiento

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### ¿Es seguro Idiomark?

Sí. Idiomark está diseñado con principios de privacidad primero:

- **Local primero** - El procesamiento de datos ocurre en tu máquina
- **Sin almacenamiento en crudo** - Los datos en crudo de las plataformas no se almacenan permanentemente
- **Control del usuario** - Tu posees y controlas tu archivo `.idiomark`
- **Transparente** - Protocolo open source, auditable por cualquiera
- **Derecho a la eliminación** - Elimina tu archivo `.idiomark` en cualquier momento

### ¿Para quién es Idiomark?

- **Individuos** - Preserva tu voz personal en las interacciones con la IA
- **Creadores de contenido** - Mantén la consistencia de marca en el contenido generado por IA
- **Desarrolladores** - Añade capas de personalidad a aplicaciones de IA
- **Empresas** - Despliega una voz de marca consistente en la atención al cliente
- **Investigadores** - Estudia patrones de personalidad y estilos de comunicación

### ¿Cuál es la diferencia entre Idiomark y la ingeniería de prompts?

| Aspecto         | Ingeniería de prompts | Idiomark                       |
| --------------- | ------------------- | -------------------------- |
| **Método**      | Instrucciones manuales | Extracción de datos estructurada |
| **Consistencia** | Varía según el modelo | Independiente del modelo   |
| **Precisión**   | Subjetiva           | Métricas cuantificables    |
| **Escalabilidad** | Manual por prompt  | Un archivo, muchos usos    |
| **Portabilidad** | Específica del proveedor | Estándar universal     |

---

## Preguntas técnicas {#technical-questions}

### ¿Cómo funciona la extracción?

El proceso de extracción sigue tres etapas:

1. **Autenticación** - Flujo OAuth 2.0 hacia las plataformas autorizadas
2. **Recogida de datos** - Obtener posts, comentarios y reacciones recientes
3. **Análisis** - El procesamiento NLP extrae:
   - Dimensiones de voz (tono, formalidad, humor, sarcasmo)
   - Patrones de comunicación (longitud de frases, uso de emojis)
   - Dominios de conocimiento (temas, áreas de experiencia)
   - Valores y creencias (sentimiento sobre temas clave)

```bash
# Extracción con un solo comando
idiomark extract --twitter --github --output me.idiomark
```

### ¿Qué plataformas están soportadas?

| Plataforma  | Estado   | Tipos de datos               |
| ----------- | ------- | ---------------------------- |
| Twitter     | Planificado | Tweets, respuestas, likes |
| GitHub      | Planificado | Issues, PRs, comentarios, repos |
| Reddit      | Planificado | Posts, comentarios, upvotes |
| LinkedIn    | Hoja de ruta | Posts, comentarios       |
| Mastodon    | Hoja de ruta | Posts, boosts            |
| YouTube     | Hoja de ruta | Comentarios, transcripciones |
| Discord     | Hoja de ruta | Mensajes                 |
| Genérico/RSS | Planificado | Cualquier contenido basado en feeds |

¿Quieres añadir una plataforma? Consulta la [Guía de adaptadores](./adapters-guide.md).

### ¿Cuál es el formato del archivo .idiomark?

Un archivo `.idiomark` es un documento JSON que contiene datos de personalidad estructurados:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

Consulta [format.md](./format.md) para la documentación completa del esquema.

### ¿Cuántos datos se necesitan para una extracción precisa?

| Mínimo          | Recomendado  | Óptimo         |
| --------- | ----------- | ------------- |
| 500 palabras | 2,500 palabras | 10,000+ palabras |
| ~50 posts  | ~250 posts  | ~1,000+ posts |
| 1 mes      | 6 meses     | 12+ meses     |

Menos datos significan puntuaciones de confianza más bajas. El protocolo incluye métricas de confianza para todas las dimensiones de personalidad.

### ¿Puedo editar mi archivo .idiomark?

Sí. Los archivos `.idiomark` son JSON legible por humanos. Puedes ajustar los valores manualmente:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Ajustado desde 0.7
    }
  }
}
```

Tras editar, valida con:

```bash
idiomark validate my-file.idiomark
```

### ¿Cómo maneja Idiomark los distintos idiomas?

La especificación actual (v1.0.0) está diseñada principalmente para contenido en inglés. El soporte multilingüe está planificado para versiones futuras.

Para contenido que no esté en inglés:

- La extracción básica puede funcionar, pero la confianza será más baja
- Considera editar manualmente el archivo `.idiomark` tras la extracción
- Únete a la discusión sobre soporte multilingüe en el repo

### ¿Qué modelos de IA funcionan con Idiomark?

Idiomark es **independiente del modelo** por diseño. Funciona con cualquier modelo de IA que acepte system prompts o contexto:

| Modelo         | Método de integración | Probado |
| ------------ | ------------------ | ------- |
| GPT-4        | System prompt      | Sí      |
| GPT-3.5      | System prompt      | Sí      |
| Claude 3     | System prompt      | Sí      |
| Llama 2      | Prefijo de prompt  | Planificado |
| Mistral      | Prefijo de prompt  | Planificado |
| Modelos locales | Inyección de prompt | Sí |

---

## Privacidad y seguridad {#privacy--security}

### ¿A dónde van mis datos?

**A ningún sitio que tú no especifiques.**

- La extracción ocurre **localmente** en tu máquina
- El archivo `.idiomark` se almacena **localmente** por defecto
- Tú eliges dónde usar tu archivo de personalidad
- Los servicios en la nube opcionales requieren un consentimiento explícito

### ¿Es seguro OAuth?

Sí. Idiomark usa OAuth 2.0 estándar de la industria con las siguientes medidas de seguridad:

- **Scopes mínimos** - Solo solicita acceso de lectura al contenido público
- **Almacenamiento de tokens** - Los tokens se guardan localmente, nunca se envían a terceros
- **Revocable** - Revoca el acceso en cualquier momento desde la configuración de la plataforma

| Plataforma | Scopes requeridos                |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### ¿Puedo eliminar mi perfil?

Sí. Para eliminar completamente tus datos de Idiomark:

1. Elimina tu(s) archivo(s) `.idiomark`
2. Revoca los tokens de OAuth en la configuración de las plataformas
3. Limpia los datos cacheados en `~/.idiomark/`

```bash
# Eliminar todos los datos de Idiomark
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### ¿Qué hay de los mensajes privados?

Idiomark **nunca accede a los mensajes privados**. Solo se analiza el contenido público/publicado:

- Tweets (públicos)
- Issues/PRs de GitHub (públicos)
- Posts/comentarios de Reddit (públicos)
- Posts de blogs (públicos)

Las conversaciones privadas (DMs, repos privados) quedan excluidas.

### ¿Está cifrado mi archivo .idiomark?

Por defecto, los archivos `.idiomark` son JSON plano para legibilidad y portabilidad. Para aplicaciones sensibles:

- Cífralo en reposo usando tu método preferido
- Usa variables de entorno para las API keys
- Nunca hagas commit de archivos `.idiomark` en repos públicos

Versiones futuras pueden incluir soporte de cifrado integrado.

### ¿Puede otra persona usar mi archivo .idiomark?

Tu archivo `.idiomark` representa tu personalidad pública. Si lo compartes, otros podrían generar contenido con tu voz.

**Buenas prácticas:**

- Trata los archivos `.idiomark` como perfiles públicos de redes sociales
- No incluyas información sensible en los metadatos
- Considera marcas de agua o verificación de firma para uso comercial

---

## Integración {#integration}

### ¿Cómo uso Idiomark con modelos de IA?

#### Método CLI

```bash
idiomark serve me.idiomark --port 3000

# En otra terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### Método SDK (JavaScript)

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### Método SDK (Python)

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### ¿Ofrece Idiomark una API?

Sí. La API de inferencia de Idiomark está disponible para uso en producción:

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

Consulta [sdk.md](./sdk.md) para la documentación completa de la API.

### ¿Puedo usar Idiomark con prompts existentes?

Sí. Idiomark funciona como una **capa superpuesta al system prompt**:

```typescript
// Tu prompt existente
const systemPrompt = "You are a helpful coding assistant.";

// Mejorado con Idiomark
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

La personalidad de Idiomark aumenta tus instrucciones en lugar de reemplazarlas.

### ¿Cómo integro Idiomark en mi aplicación?

1. **CLI** - Usa el comando `idiomark serve` para desarrollo local
2. **SDK** - Instala `@idiomark/sdk` (JavaScript) o `idiomark-sdk` (Python)
3. **API** - Usa la API de inferencia alojada para producción
4. **A medida** - Implementa el protocolo directamente (ver [spec.md](spec.md))

### ¿Funciona Idiomark con agentes?

Sí. Idiomark es ideal para sistemas de agentes:

```typescript
// Ejemplo de AutoGPT
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // El agente se comunicará con la voz de la marca
});
```

### ¿Puedo combinar múltiples personalidades?

Sí. Mezcla varios archivos `.idiomark`:

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primaria, 30% secundaria
  },
);
```

---

## Negocio {#business}

### ¿Es gratuito Idiomark?

El **protocolo** es gratuito y open source (licencia MIT).

| Componente          | Precios                          |
| ------------------- | ----------------------------- |
| Herramienta CLI     | Gratuito                      |
| Especificación del protocolo | Gratuito             |
| SDK                 | Gratuito                      |
| API de inferencia   | Freemium (tier gratuito generoso) |
| Registro            | Freemium                      |
| Características empresariales | De pago             |

### ¿Puedo usar Idiomark comercialmente?

Sí. El protocolo está licenciado bajo MIT, que permite el uso comercial:

- Construye productos sobre Idiomark
- Revende servicios potenciados por Idiomark
- Crea extensiones propietarias
- No se requiere atribución (pero se agradece)

### ¿Qué hay del otro Idiomark?

Sí, sabemos que existe el otro. Vamos a quedarnos con el acrónimo.

Busca "Idiomark protocol" dentro de 6 meses. ¿Adivinas qué aparece primero?

### ¿Cuál es el modelo de negocio?

Siguiendo el manual de "Red Hat + Docker":

1. **Protocolo abierto** - Adopción comunitaria, crecimiento del ecosistema
2. **Infra propietaria** - Servicios gestionados por los que las empresas pagarán
3. **El estándar se convierte en foso** - Ventaja del primero en la capa de personalidad

**Fuentes de ingresos:**

- Extracción gestionada (GUI de un clic)
- Registro de personalidades (almacenamiento cifrado)
- API de inferencia (reparto de ingresos)
- Panel de analíticas (monitoreo de marca)
- Despliegues empresariales (white-label)

### ¿Puedo contribuir?

Sí. Consulta [contributing.md](./contributing.md) para las pautas.

Áreas que necesitan contribución:

- Adaptadores de plataforma
- Soporte de idiomas
- Implementaciones de SDK
- Mejoras de documentación

---

## Resolución de problemas {#troubleshooting}

### "idiomark: command not found"

**Causa:** La CLI no está instalada o no está en el PATH

**Soluciones:**

```bash
# Reinstalar globalmente
npm install -g @idiomark/cli

# O usar npx (sin instalación)
npx @idiomark/cli extract --twitter

# Verificar la instalación
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### "Cannot find module '@idiomark/core'"

**Causa:** Problema de enlaces de workspace en el monorepo

**Soluciones:**

```bash
# Desde la raíz del proyecto
pnpm install

# Recompilar todos los paquetes
pnpm build

# Verificar los enlaces
pnpm --filter @idiomark/cli exec idiomark --version
```

### "OAuth authorization failed"

**Causa:** El token de OAuth expiró o fue revocado

**Soluciones:**

```bash
# Limpiar los tokens cacheados
rm -rf ~/.idiomark/tokens/

# Re-autenticar
idiomark extract --twitter --github
```

### "Validation failed: confidence out of range"

**Causa:** La edición manual introdujo valores inválidos

**Soluciones:**

- Todas las puntuaciones 0-1 deben estar entre 0.0 y 1.0
- Las puntuaciones de confianza deben estar entre 0.0 y 1.0
- Ejecuta `idiomark validate --strict` para errores detallados

### "Rate limit exceeded"

**Causa:** Se alcanzó el límite de peticiones de la plataforma

**Soluciones:**

```bash
# Esperar a que el límite se restablezca
# Twitter: 3 horas, GitHub: 1 hora, Reddit: 1 minuto

# Reducir el tamaño de muestra
idiomark extract --twitter --sample-size 500

# Extraer de menos fuentes
idiomark extract --github  # en lugar de --twitter --github --reddit
```

### "Personality output doesn't match my voice"

**Causa:** Datos insuficientes o limitaciones del análisis

**Soluciones:**

```bash
# Aumentar el tamaño de muestra
idiomark extract --sample-size 5000

# Extraer de más plataformas
idiomark extract --twitter --github --reddit

# Ajustar manualmente el archivo .idiomark
# Edita la sección personality.voice y vuelve a validar
```

### "Server won't start on port 3000"

**Causa:** El puerto ya está en uso

**Soluciones:**

```bash
# Usar otro puerto
idiomark serve me.idiomark --port 3001

# O matar el proceso existente
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### Obtener más ayuda

- Revisa los [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- Únete al Discord (próximamente)
- Lee la [especificación completa](./spec.md)
- Consulta la [Referencia de la CLI](./cli.md) y la [Guía del SDK](./sdk.md)

---

¿Todavía tienes preguntas? [Abre un issue](https://github.com/idiomark/idiomarkengine/issues/new) o inicia una discusión.
