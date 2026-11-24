# Ejemplos de Idiomark

Ejemplos prácticos y copiables para usar Idiomark.

---

## Ejemplo de inicio rápido

### Usar el archivo de demostración

La forma más rápida de entender Idiomark es explorar el archivo de demostración incluido con el proyecto.

```bash
# Ir al directorio de ejemplos
cd E:/dev/projects/idiomark/examples

# Ver el archivo de personalidad de demostración
cat demo.idiomark
```

**Salida esperada** (truncada):

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_demo_example",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Demo Developer",
      "type": "human",
      "sources": ["github", "twitter", "reddit"]
    }
  },
  "personality": {
    "voice": {
      "tone": {
        "primary": "casual",
        "secondary": "humorous",
        "confidence": 0.87
      },
      "formality": 0.25,
      "humor": 0.75,
      "sarcasm": 0.55,
      "enthusiasm": 0.82,
      "directness": 0.65
    },
    "domains": [
      { "name": "javascript", "confidence": 0.95 },
      { "name": "typescript", "confidence": 0.89 },
      { "name": "react", "confidence": 0.86 }
    ],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.94 },
      { "name": "type_safety", "sentiment": "positive", "confidence": 0.82 }
    ]
  }
}
```

### Validar el archivo de demostración

```bash
# Validar la estructura del archivo de demostración
idiomark validate examples/demo.idiomark
```

**Salida esperada**:

```
Idiomark Validator

Valid Idiomark file

File Details:
  Version:     1.0.0
  Entity ID:   idiomark_demo_example
  Created:     2026-02-10T00:00:00Z
  Sources:     github, twitter, reddit

All checks passed!
```

### Ver la información del archivo de demostración

```bash
# Mostrar información detallada sobre la personalidad de demostración
idiomark info examples/demo.idiomark
```

**Salida esperada**:

```
Idiomark File Info

Metadata:
  Version:        1.0.0
  ID:            idiomark_demo_example
  Created:       2026-02-10T00:00:00Z
  Last Updated:  2026-02-10T00:00:00Z

Entity:
  Name:         Demo Developer
  Type:         human
  Sources:      github, twitter, reddit

Personality:
  Voice:
    Tone:          casual (87%)
    Formality:     25%
    Humor:         75%
    Sarcasm:       55%
    Enthusiasm:    82%
    Directness:    65%

  Domains:
    javascript (95%)
    typescript (89%)
    react (86%)

  Values:
    open_source (94%)
    type_safety (82%)
    simplicity (79%)
```

---

## Ejemplos de la CLI

### Flujo completo: de la extracción a la inferencia

#### 1. Instalar la CLI

```bash
npm install -g @idiomark/cli
```

#### 2. Configurar la autenticación

```bash
# Configurar las variables de entorno
export TWITTER_BEARER_TOKEN="your_token_here"
export GITHUB_TOKEN="your_token_here"
```

O crea un archivo de configuración en `~/.idiomarkrc`:

```json
{
  "twitter": {
    "bearerToken": "your_token_here"
  },
  "github": {
    "token": "your_token_here"
  }
}
```

#### 3. Extraer tu personalidad

```bash
# Extraer solo de Twitter
idiomark extract --twitter -o me.idiomark

# Extraer de múltiples fuentes
idiomark extract --twitter --github --reddit -o me.idiomark

# Tamaño de muestra personalizado (más datos = mejor análisis)
idiomark extract --github --sample-size 5000 -o me.idiomark

# Salida detallada para depuración
idiomark extract --twitter -v -o me.idiomark
```

**Salida esperada**:

```
Idiomark Extractor

Authenticating with Twitter...
Fetching tweets...
✓ Fetched 1000 tweets
✓ Fetched 250 replies
✓ Fetched 180 quote tweets

Analyzing personality...
✓ Voice analysis complete
✓ Pattern detection complete
✓ Domain extraction complete
✓ Value inference complete

Personality blueprint saved to me.idiomark

Extraction Summary:
  Sources:        twitter
  Posts analyzed: 1000
  Timeframe:      90 days
  Confidence:     87.5%

Personality Preview:
  Primary tone:   casual
  Formality:      0.30
  Humor:          0.80
  Enthusiasm:     0.70
```

#### 4. Validar tu archivo

```bash
# Validación básica
idiomark validate me.idiomark

# Validación estricta (comprueba todos los campos)
idiomark validate me.idiomark --strict
```

#### 5. Servir tu personalidad

```bash
# Iniciar el servidor de inferencia local
idiomark serve me.idiomark

# Puerto personalizado
idiomark serve me.idiomark --port 8080

# Usar otro modelo
idiomark serve me.idiomark --model claude-3-opus
```

**Salida esperada**:

```
Idiomark Inference Server

Server starting...

Server Details:
  URL:       http://localhost:3000
  Model:     gpt-4
  Personality: casual

API Endpoints:
  POST   /generate          Generate response with personality
  GET    /health           Health check
  GET    /personality      View loaded personality

Example:
  curl -X POST http://localhost:3000/generate \
    -H "Content-Type: application/json" \
    -d '{"message": "Hello!"}'

Server ready at http://localhost:3000
```

#### 6. Generar respuestas

```bash
# En otra terminal, prueba la inferencia
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is your favorite programming language?"}'
```

**Respuesta esperada**:

```json
{
  "response": "Oh, that's like asking me to pick my favorite child! But if I'm being real, I've been spending a ton of time with TypeScript lately. The type safety just hits different when you're working on larger projects. Plus, the tooling around it has gotten so good. What about you?",
  "personality": {
    "tone": "casual",
    "confidence": 0.87
  },
  "model": "gpt-4",
  "tokensUsed": 45
}
```

---

## Integración con el SDK

### Node.js/TypeScript

#### Instalación

```bash
npm install @idiomark/sdk
# o
pnpm add @idiomark/sdk
# o
yarn add @idiomark/sdk
```

#### Uso básico

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

// Inicializar el cliente
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: "gpt-4",
});

// Cargar un archivo de personalidad
const personality = require("./demo.idiomark");

// Generar una respuesta
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality,
});

console.log(result.response);
```

#### Con variables de entorno

Crea un archivo `.env`:

```bash
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

Y úsalo en tu código:

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient(); // Usa las variables de entorno
```

#### Implementación de un chatbot

```typescript
import { IdiomarkClient } from "@idiomark/sdk";
import personality from "./brand-personality.idiomark";

const client = new IdiomarkClient();

async function chat(message: string): Promise<string> {
  const result = await client.generate({
    message,
    personality,
    temperature: 0.8,
  });

  return result.response;
}

// Uso
console.log(await chat("What's your return policy?"));
```

#### Bot de atención al cliente

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  model: "gpt-4",
});

const brandPersonality = require("./wendys-personality.idiomark");

async function customerService(query: string): Promise<string> {
  const result = await client.generate({
    message: query,
    personality: brandPersonality,
    temperature: 0.5, // Temperatura más baja para consistencia
    maxTokens: 300, // Respuestas más cortas para atención al cliente
  });

  return result.response;
}
```

#### Generador de contenido

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

async function generateTweet(
  topic: string,
  personality: IdiomarkFile,
): Promise<string> {
  const result = await client.generate({
    message: `Write a tweet about ${topic}`,
    personality,
    temperature: 0.9, // Más alto para creatividad
    maxTokens: 100, // Límite de Twitter
  });

  return result.response;
}
```

#### Múltiples personalidades

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient();

const personalities = {
  professional: require("./prof.idiomark"),
  casual: require("./casual.idiomark"),
  sarcastic: require("./sarcasm.idiomark"),
};

async function respond(message: string, tone: string): Promise<string> {
  const personality = personalities[tone] || personalities.casual;

  const result = await client.generate({
    message,
    personality,
  });

  return result.response;
}
```

#### Integración con Next.js

Crea `app/api/chat/route.ts`:

```typescript
import { IdiomarkClient } from "@idiomark/sdk";
import personality from "@/lib/brand-personality.idiomark";

const client = new IdiomarkClient();

export async function POST(req: Request) {
  const { message } = await req.json();

  const result = await client.generate({
    message,
    personality,
  });

  return Response.json({ response: result.response });
}
```

#### Integración con Express

```typescript
import express from "express";
import { IdiomarkClient } from "@idiomark/sdk";

const app = express();
const client = new IdiomarkClient();

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const personality = req.app.locals.personality;

  const result = await client.generate({
    message,
    personality,
  });

  res.json({ response: result.response });
});
```

#### Manejo de errores

```typescript
import { IdiomarkClient, IdiomarkError } from "@idiomark/sdk";

const client = new IdiomarkClient();

try {
  const result = await client.generate({
    message: "Hello",
    personality: invalidData, // Archivo Idiomark inválido
  });
} catch (error) {
  if (error instanceof IdiomarkError) {
    console.error("Idiomark Error:", error.code, error.message);

    if (error.code === "INVALID_PERSONALITY") {
      // Manejar personalidad inválida
    } else if (error.code === "API_ERROR") {
      // Manejar error de la API
    }
  }
}
```

---

## Uso de la API

### Ejemplos de la API REST

#### Iniciar el servidor web

```bash
cd E:/dev/projects/idiomark/web
npm install
npm run dev
```

El servidor arrancará en `http://localhost:3000`

#### 1. Lanzar la extracción

```bash
curl -X POST http://localhost:3000/api/extract \
  -H "Content-Type: application/json" \
  -d '{
    "platforms": ["twitter", "github"],
    "sampleSize": 1000,
    "filename": "my-personality"
  }'
```

**Respuesta esperada**:

```json
{
  "jobId": "job_1234567890_abc123",
  "status": "processing"
}
```

#### 2. Consultar el estado del job

```bash
# Comprobar si el job está completo
curl http://localhost:3000/api/jobs/job_1234567890_abc123
```

**Respuesta en procesamiento**:

```json
{
  "status": "processing",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z"
}
```

**Respuesta completada**:

```json
{
  "status": "completed",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z",
  "result": {
    "idiomark": "1.0.0",
    "id": "idiomark_xyz789",
    "personality": {
      /* datos completos de personalidad */
    }
  }
}
```

**Respuesta fallida**:

```json
{
  "status": "failed",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z",
  "error": "Authentication failed: Invalid Twitter credentials"
}
```

#### 3. Consultar con lógica de reintentos (JavaScript)

```javascript
async function pollJobStatus(jobId) {
  const maxAttempts = 60;
  const pollInterval = 2000; // 2 segundos

  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(`http://localhost:3000/api/jobs/${jobId}`);
    const data = await response.json();

    if (data.status === "completed") {
      return data.result;
    }

    if (data.status === "failed") {
      throw new Error(data.error);
    }

    // Esperar antes de volver a consultar
    await new Promise((resolve) => setTimeout(resolve, pollInterval));
  }

  throw new Error("Job timed out");
}

// Uso
const result = await pollJobStatus("job_1234567890_abc123");
console.log("Extraction complete!", result);
```

#### 4. OAuth con Twitter

```bash
# Iniciar el flujo de OAuth de Twitter
curl -X POST http://localhost:3000/api/oauth/twitter
```

**Respuesta esperada**:

```json
{
  "authUrl": "https://twitter.com/i/oauth2/authorize?client_id=xxx&redirect_uri=xxx&response_type=code&scope=tweet.read%20users.read&state=xxx&code_challenge=xxx&code_challenge_method=plain",
  "state": "random_state_string"
}
```

Luego abre la `authUrl` en un navegador para autorizar.

#### 5. OAuth con GitHub

```bash
# Iniciar el flujo de OAuth de GitHub
curl -X POST http://localhost:3000/api/oauth/github
```

**Respuesta esperada**:

```json
{
  "authUrl": "https://github.com/login/oauth/authorize?client_id=xxx&redirect_uri=xxx&scope=read:user%20repo&state=xxx",
  "state": "random_state_string"
}
```

---

## Ejemplos específicos por plataforma

### Extracción de Twitter

#### Configuración

```bash
# Establece tu Bearer Token de la API de Twitter
export TWITTER_BEARER_TOKEN="your_token_here"
```

#### Extraer de Twitter

```bash
# Extracción básica de Twitter
idiomark extract --twitter -o me.idiomark

# Con tamaño de muestra personalizado
idiomark extract --twitter --sample-size 2000 -o me.idiomark

# Modo detallado para ver qué se está obteniendo
idiomark extract --twitter -v -o me.idiomark
```

#### Qué se extrae

- Tweets originales (no retweets)
- Respuestas a otros usuarios
- Quote tweets
- Likes (opcional)

#### Pautas sobre el tamaño de muestra

| Tamaño de muestra | Periodo    | Calidad                          |
| ----------- | ---------- | ---------------------------- |
| 100         | ~1 semana  | Baja - patrones básicos      |
| 500         | ~1 mes     | Media - voz aceptable        |
| 1,000       | ~3 meses   | Buena - personalidad clara   |
| 2,500+      | ~6+ meses  | Excelente - patrones matizados |

#### Filtros específicos de Twitter

```bash
# Excluir respuestas (solo contenido original)
idiomark extract --twitter --exclude-replies -o me.idiomark

# Incluir solo tweets técnicos (filtrados por hashtags)
idiomark extract --twitter --hashtags "#coding,#programming" -o me.idiomark

# Rango de fechas específico
idiomark extract --twitter --from "2024-01-01" --to "2024-12-31" -o me.idiomark
```

### Extracción de GitHub

#### Configuración

```bash
# Establece tu Personal Access Token de GitHub
export GITHUB_TOKEN="your_token_here"
```

#### Extraer de GitHub

```bash
# Extracción básica de GitHub
idiomark extract --github -o me.idiomark

# Incluir repositorios privados
idiomark extract --github --include-private -o me.idiomark

# Solo organizaciones específicas
idiomark extract --github --orgs "vercel,facebook" -o me.idiomark
```

#### Qué se extrae

- Comentarios en issues
- Revisiones y comentarios de pull requests
- Posts de discusiones
- Archivos README (para experiencia de dominio)
- Mensajes de commit (opcional)

#### Opciones específicas de GitHub

```bash
# Extraer solo de repositorios específicos
idiomark extract --github --repos "idiomark,my-project" -o me.idiomark

# Excluir comentarios de bots
idiomark extract --github --exclude-bots -o me.idiomark

# Relevancia mínima de código (filtra comentarios casuales)
idiomark extract --github --min-relevance 0.7 -o me.idiomark
```

### Extracción de Reddit

#### Configuración

```bash
# Reddit usa OAuth para datos privados
export REDDIT_CLIENT_ID="your_client_id"
export REDDIT_CLIENT_SECRET="your_client_secret"
```

#### Extraer de Reddit

```bash
# Extracción básica de Reddit
idiomark extract --reddit -o me.idiomark

# Subreddits específicos
idiomark extract --reddit --subreddits "programming,typescript" -o me.idiomark

# Incluir tanto posts como comentarios
idiomark extract --reddit --include-comments -o me.idiomark
```

#### Qué se extrae

- Posts enviados
- Comentarios en posts de otros
- Contenido votado positivamente (opcional)

---

## Ejemplos avanzados

### Implementación de un adaptador personalizado

```typescript
import { PlatformAdapter, NormalizedContent } from "@idiomark/core";

interface LinkedInAuth {
  accessToken: string;
  userId: string;
}

export class LinkedInAdapter implements PlatformAdapter {
  readonly name = "linkedin";
  private auth: LinkedInAuth;

  constructor(auth: LinkedInAuth) {
    this.auth = auth;
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch("https://api.linkedin.com/v2/me", {
        headers: {
          Authorization: `Bearer ${this.auth.accessToken}`,
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options;

    // Obtener los posts de LinkedIn
    const response = await fetch(
      `https://api.linkedin.com/v2/ugcPosts?q=authors&authors=List(${this.auth.userId})&count=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${this.auth.accessToken}`,
        },
      },
    );

    const data = await response.json();
    return data.elements || [];
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: "post",
      text: raw.text.text,
      timestamp: raw.created.created,
      author: {
        id: raw.author,
        username: raw.author,
        name: raw.author,
      },
      metrics: {
        likes: raw.totalShares || 0,
        shares: 0,
        replies: 0,
      },
      raw: raw,
    };
  }
}

// Uso
import { IdiomarkExtractor } from "@idiomark/core";

const extractor = new IdiomarkExtractor({
  sources: ["linkedin"],
  sampleSize: 500,
});

extractor.registerAdapter(
  "linkedin",
  new LinkedInAdapter({
    accessToken: process.env.LINKEDIN_TOKEN,
    userId: "your-linkedin-id",
  }),
);

const result = await extractor.extract();
```

### Opciones de filtrado

```bash
# Filtrar por tipo de contenido
idiomark extract --twitter --content-types "tweet,reply" -o me.idiomark

# Filtrar por idioma
idiomark extract --twitter --languages "en,es" -o me.idiomark

# Filtrar por engagement mínimo
idiomark extract --twitter --min-likes 10 -o me.idiomark

# Excluir menciones de usuarios específicos
idiomark extract --twitter --exclude-mentions "bot1,spam2" -o me.idiomark
```

### Procesamiento por lotes

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient();

async function processBatch(personalities: IdiomarkFile[], messages: string[]) {
  const results: Record<string, string[]> = {};

  for (const personality of personalities) {
    results[personality.metadata.entity.name] = [];

    for (const message of messages) {
      const result = await client.generate({
        message,
        personality,
        temperature: 0.7,
      });

      results[personality.metadata.entity.name].push(result.response);
    }
  }

  return results;
}

// Uso
const personalities = [
  require("./personality1.idiomark"),
  require("./personality2.idiomark"),
  require("./personality3.idiomark"),
];

const messages = [
  "What's your favorite programming language?",
  "How do you handle errors?",
  "What's your coding style?",
];

const results = await processBatch(personalities, messages);
console.log(results);
```

### Creación de personalidades a medida

A veces quieres crear una personalidad sin extracción. Aquí tienes cómo:

```json
{
  "idiomark": "1.0.0",
  "id": "custom_assistant",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Helpful Assistant",
      "type": "bot",
      "sources": []
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 0,
      "timeframe": {
        "from": "2026-02-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "manual"
  },
  "personality": {
    "voice": {
      "tone": {
        "primary": "professional",
        "secondary": "friendly",
        "confidence": 1.0
      },
      "formality": 0.7,
      "humor": 0.3,
      "sarcasm": 0.1,
      "enthusiasm": 0.6,
      "directness": 0.8
    },
    "patterns": {
      "sentence_length": {
        "mean": 15.0,
        "stddev": 5.0
      },
      "paragraph_length": {
        "mean": 2.0,
        "stddev": 1.0
      },
      "emoji_usage": {
        "frequency": "low",
        "top_emojis": ["👍", "🙏"],
        "position": "end"
      },
      "punctuation": {
        "exclamation_frequency": 0.1,
        "question_frequency": 0.2,
        "ellipsis_usage": "none"
      },
      "capitalization": {
        "all_caps_frequency": 0.0,
        "random_caps": false
      }
    },
    "domains": [
      {
        "name": "general_assistance",
        "confidence": 1.0,
        "evidence": ["manual_configuration"]
      }
    ],
    "values": [
      {
        "name": "helpfulness",
        "sentiment": "positive",
        "confidence": 1.0
      },
      {
        "name": "accuracy",
        "sentiment": "positive",
        "confidence": 1.0
      }
    ],
    "knowledge": {
      "frequent_terms": ["help", "assist", "answer"],
      "mentions": {
        "people": [],
        "projects": [],
        "organizations": []
      },
      "topics": {
        "primary": ["general"],
        "secondary": []
      }
    }
  },
  "signature": "manual"
}
```

### Respuestas en streaming (próximamente)

```typescript
// El streaming estará disponible en la v1.1.0
const stream = await client.generateStream({
  message: "Tell me a story about programming",
  personality,
});

for await (const chunk of stream) {
  process.stdout.write(chunk);
}
```

---

## Ejemplos de resolución de problemas

### Problemas comunes y soluciones

#### Problema: la autenticación de Twitter falla

```bash
# Comprueba que tu token está establecido
echo $TWITTER_BEARER_TOKEN

# Verifica que el token funciona
curl -X GET "https://api.twitter.com/2/users/me" \
  -H "Authorization: Bearer $TWITTER_BEARER_TOKEN"
```

#### Problema: límites de peticiones de GitHub

```bash
# Comprueba el estado del límite de peticiones
curl -X GET "https://api.github.com/rate_limit" \
  -H "Authorization: token $GITHUB_TOKEN"

# Solución: usa autenticación para límites más altos (5000/h vs 60/h)
export GITHUB_TOKEN="your_token_here"
```

#### Problema: archivo Idiomark inválido

```bash
# Valida tu archivo
idiomark validate my.idiomark --strict

# Errores comunes:
# - Campos requeridos ausentes
# - Valores de confianza fuera del rango 0-1
# - Formatos de fecha inválidos (deben ser ISO 8601)
```

#### Problema: puntuaciones de confianza bajas

```bash
# Solución: aumenta el tamaño de muestra para un mejor análisis
idiomark extract --twitter --sample-size 5000 -o me.idiomark

# O combina múltiples fuentes
idiomark extract --twitter --github --reddit -o me.idiomark
```

---

## Buenas prácticas

### 1. Selección del tamaño de muestra

```bash
# ❌ Demasiado pequeño - resultados inexactos
idiomark extract --twitter --sample-size 50 -o me.idiomark

# ✅ Bien - mínimo viable
idiomark extract --twitter --sample-size 500 -o me.idiomark

# ✅ Mejor - buena precisión
idiomark extract --twitter --sample-size 1500 -o me.idiomark

# ✅ Lo mejor - precisión máxima
idiomark extract --twitter --github --reddit --sample-size 3000 -o me.idiomark
```

### 2. Combinación de fuentes

```bash
# ❌ Fuente única - perspectiva limitada
idiomark extract --twitter -o me.idiomark

# ✅ Múltiples fuentes - visión holística
idiomark extract --twitter --github --reddit -o me.idiomark
```

### 3. Actualizaciones periódicas

```bash
# Actualiza tu personalidad trimestralmente
idiomark extract --twitter --github --reddit --sample-size 2000 -o me-q1.idiomark
idiomark extract --twitter --github --reddit --sample-size 2000 -o me-q2.idiomark
```

### 4. Haz copia de seguridad de tu personalidad

```bash
# Guarda siempre copias de seguridad
cp me.idiomark me-backup-$(date +%Y%m%d).idiomark
```

---

## Recursos adicionales

- [Referencia de la CLI](cli.md) - Referencia completa de comandos de la CLI
- [Guía del SDK](sdk.md) - Documentación completa del SDK
- [Documentación de la API](api-reference.md) - Referencia de la API REST
- [Guía de adaptadores](adapters-guide.md) - Construye adaptadores de plataforma a medida
- [Especificación del protocolo](spec.md) - Especificación del formato de archivo Idiomark

---

**¿Necesitas ayuda?** Abre un issue en [github.com/idiomark](https://github.com/idiomark)
