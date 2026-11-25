# Idiomark SDK Guide

Developer guide for integrating Idiomark into your applications.

## Installation

```bash
npm install @idiomark/sdk
# or
pnpm add @idiomark/sdk
# or
yarn add @idiomark/sdk
```

## Quick Start

### Basic Usage

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

// Initialize the client (uses your LLM provider API key)
const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4'
})

// Load a personality file
const personality = require('./demo.idiomark')

// Generate a response
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality
})

console.log(result.response)
```

### With Environment Variables

```bash
# .env
OPENAI_API_KEY=your-key-here
```

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient() // Uses env vars
```

---

# Complete API Reference

## Packages

The Idiomark provides several npm packages for different use cases:

| Package | Description |
|---------|-------------|
| `@idiomark/sdk` | High-level API for personality-driven generation |
| `@idiomark/core` | Core functionality: schema, loader, reader, validator, generator, extractor |
| `@idiomark/inference` | Applies profiles to AI responses |
| `@idiomark/mcp` | MCP server for agents |
| `@idiomark/projectors` | Project profiles onto external systems |

---

## @idiomark/sdk

The high-level SDK package for personality-driven generation.

### IdiomarkClient

```typescript
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4'
})
```

#### Configuration Options

```typescript
interface IdiomarkClientOptions {
  /** LLM provider API key (or set a provider env var) */
  apiKey?: string

  /** LLM model to use (default: gpt-4) */
  model?: string
}
```

#### Methods

##### `generate(options: GenerateOptions): Promise<GenerateResponse>`

Generate a response with personality applied.

```typescript
const response = await client.generate({
  message: 'Hello!',
  personality: personalityFile,
  temperature: 0.7,
  maxTokens: 500
})

console.log(response.response)
console.log(response.tone)
console.log(response.confidence)
```

##### `setPersonality(personality: Personality): void`

Set active personality for subsequent responses.

```typescript
client.setPersonality(file.personality)
```

##### `clearPersonality(): void`

Clear the active personality.

```typescript
client.clearPersonality()
```

#### Generate Options

```typescript
interface GenerateOptions {
  /** User message to respond to */
  message: string
  /** Personality file */
  personality?: Personality
  /** Temperature: 0.0 - 1.0 (default: 0.7) */
  temperature?: number
  /** Max tokens (default: 500) */
  maxTokens?: number
  /** Include raw response data */
  includeRaw?: boolean
}
```

#### Generate Response

```typescript
interface GenerateResponse {
  /** Generated response text */
  response: string
  /** Tone used */
  tone: string
  /** Confidence score (0.0 - 1.0) */
  confidence: number
  /** Model used for generation */
  model: string
  /** Tokens used */
  tokensUsed?: number
  /** Generation time in ms */
  duration?: number
  /** Raw API response (if includeRaw=true) */
  raw?: unknown
}
```

### Prompt Generation Utilities

Standalone functions for generating personality-enhanced prompts.

```typescript
import { generatePrompt, generateSystemPrompt } from '@idiomark/sdk'
```

#### `generatePrompt(userQuery: string, idiomarkData: IdiomarkFile): string`

Generate a full prompt with personality injection.

```typescript
const prompt = generatePrompt("What's the best way to learn React?", personality)
// Returns detailed prompt with voice, patterns, domains, values
```

#### `generateSystemPrompt(idiomarkData: IdiomarkFile): string`

Generate a concise system prompt for chat completion APIs.

```typescript
const systemPrompt = generateSystemPrompt(personality)
// Returns: "You are an AI with a friendly tone. You communicate casually..."
```

---

## @idiomark/core

Core functionality for extraction, validation, and analysis.

### Extraction

```typescript
import {
  IdiomarkExtractor,
  extractFromTextString,
  extractFromTextStrings
} from '@idiomark/core'
```

| Export | Description |
|--------|-------------|
| `IdiomarkExtractor` | Main extractor class |
| `extractFromTextString(text)` | Extract from single text |
| `extractFromTextStrings(texts)` | Extract from multiple texts |

### Validation

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator()
const result = validator.validate(idiomarkFile)

if (!result.valid) {
  console.log('Errors:', result.errors)
}
```

### Analysis

```typescript
import {
  PersonalityAnalyzer,
  analyzeText,
  createTextSamples
} from '@idiomark/core'

// Text analysis
const result = await analyzeText(textSamples)
console.log(result.personality)
```

### Idiomark File Loading

```typescript
import {
  loadIdiomarkFile,
  listIdiomarkFiles,
  loadAllIdiomarkFiles,
  writeIdiomarkFile,
  deleteIdiomarkFile
} from '@idiomark/core'

// Load from file path
const file = await loadIdiomarkFile('./personality.idiomark')

// List all files
const files = await listIdiomarkFiles('./personalities')

// Write to file
await writeIdiomarkFile('./output.idiomark', idiomarkFile)
```

### Response Generation

```typescript
import {
  IdiomarkGenerator,
  createGenerator,
  generateResponse
} from '@idiomark/core'

const generator = createGenerator({ model: 'gpt-4' })
const response = await generator.generate({
  message: 'Hello!',
  personality: file.personality
})
```

### Idiomark Reader

```typescript
import { IdiomarkReader, loadReader, createReader } from '@idiomark/core'

const reader = await loadReader('./personality.idiomark')
const response = await reader.respond('What do you think?')
```

### Personality Prompt Building

```typescript
import {
  buildSystemPrompt,
  buildResponsePrompt,
  buildChatHistoryPrompt,
  buildSystemPromptV2,
  buildResponsePromptV2,
  buildResponsePromptFromIdiomarkFile
} from '@idiomark/core'

// V1 prompts
const system = buildSystemPrompt(personality)
const response = buildResponsePrompt(personality, userQuery)

// V2 enhanced prompts
const v2System = buildSystemPromptV2(personalityV2)
const v2Response = buildResponsePromptFromIdiomarkFile(idiomarkFile)
```

### Inference Server

```typescript
import { IdiomarkInferenceServer } from '@idiomark/core'

const server = new IdiomarkInferenceServer({
  port: 3000,
  model: 'gpt-4'
})

await server.start()
```

---

# Type Definitions

## Core Types

### IdiomarkFile

The main Idiomark file structure.

```typescript
interface IdiomarkFile {
  idiomark: string                     // Version: "1.0.0", "2.0.0-beta"
  id: string
  created: string                 // ISO timestamp
  updated: string                 // ISO timestamp
  metadata: IdiomarkMetadata
  personality: Personality        // V1 core (stable)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
  signature?: string
}
```

### IdiomarkMetadata

```typescript
interface IdiomarkMetadata {
  entity: {
    name?: string
    type: 'human' | 'brand' | 'bot' | 'fictional'
    sources: string[]
  }
  extraction: {
    date: string
    sample_size: number
    timeframe: {
      from: string
      to: string
    }
  }
  validator?: string
}
```

### Personality (V1)

```typescript
interface Personality {
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge
}
```

### Voice

```typescript
interface Voice {
  tone: {
    primary: string
    secondary?: string
    confidence: number  // 0.0 - 1.0
  }
  formality: number       // 0.0 - 1.0
  humor: number           // 0.0 - 1.0
  sarcasm: number         // 0.0 - 1.0
  enthusiasm: number      // 0.0 - 1.0
  directness: number      // 0.0 - 1.0
}
```

### Patterns

```typescript
interface Patterns {
  sentence_length: {
    mean: number
    stddev: number
  }
  paragraph_length?: {
    mean: number
    stddev: number
  }
  emoji_usage: {
    frequency: 'none' | 'low' | 'medium' | 'high'
    top_emojis: string[]
    position?: 'start' | 'end' | 'mixed'
  }
  punctuation: {
    exclamation_frequency: number
    question_frequency: number
    ellipsis_usage: 'none' | 'low' | 'medium' | 'high'
  }
  capitalization?: {
    all_caps_frequency: number
    random_caps: boolean
  }
}
```

### Domain, Value, Knowledge

```typescript
interface Domain {
  name: string
  confidence: number  // 0.0 - 1.0
  evidence?: string[]
}

interface Value {
  name: string
  sentiment: 'positive' | 'negative' | 'neutral'
  confidence: number
}

interface Knowledge {
  frequent_terms: string[]
  mentions: {
    people?: string[]
    projects?: string[]
    organizations?: string[]
  }
  topics: {
    primary: string[]
    secondary?: string[]
  }
}
```

## V2 Experimental Types

```typescript
interface PersonalityV2 extends Personality {
  // Big Five personality traits (OCEAN model)
  big_five?: BigFiveTraits

  // Linguistic markers from psycholinguistics
  linguistic_markers?: LinguisticMarkers

  // Communication style patterns
  communication_style?: CommunicationStyle

  // Cognitive patterns and thinking style
  cognitive_patterns?: CognitivePatterns

  // Emotional patterns
  emotional_patterns?: EmotionalPatterns

  // Social dynamics and interaction patterns
  social_dynamics?: SocialDynamics

  _meta?: PersonalityV2Meta
}
```

### BigFiveTraits

```typescript
interface BigFiveTraits {
  openness: number          // 0.0 - 1.0
  conscientiousness: number // 0.0 - 1.0
  extraversion: number      // 0.0 - 1.0
  agreeableness: number     // 0.0 - 1.0
  neuroticism: number       // 0.0 - 1.0
  confidence: number        // 0.0 - 1.0
}
```

### LinguisticMarkers

```typescript
interface LinguisticMarkers {
  pronouns?: {
    first_person_singular: number
    first_person_plural: number
    second_person: number
  }
  hedging?: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: string[]
    confidence: number
  }
  absolutist_language?: {
    frequency: number
    common_absolutes: string[]
  }
  concreteness?: {
    score: number       // -1.0 (concrete) to 1.0 (abstract)
    confidence: number
  }
}
```

### CommunicationStyle

```typescript
interface CommunicationStyle {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number  // -1.0 (task) to 1.0 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative' | 'competitive'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed' | 'comprehensive'
}
```

### CognitivePatterns

```typescript
interface CognitivePatterns {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic' | 'scientific' | 'artistic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven' | 'gut_instinct'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing' | 'filtering'
  learning_preference: 'theoretical' | 'hands_on' | 'observational' | 'experimental' | 'collaborative'
  problem_solving: {
    structured?: boolean
    iterative?: boolean
    lateral?: boolean
  }
}
```

### EmotionalPatterns

```typescript
interface EmotionalPatterns {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic' | 'skeptical'
  expressiveness: number
  emotional_contagion: number
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

### SocialDynamics

```typescript
interface SocialDynamics {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'delegative' | 'situational'
  status_orientation: number
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    targets_absurd: boolean
    taboo_topics: string[]
  }
}
```

## Error Types

```typescript
enum IdiomarkErrorCode {
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  INVALID_CONFIG = 'INVALID_CONFIG',
  NETWORK_ERROR = 'NETWORK_ERROR',
  AUTHENTICATION_FAILED = 'AUTHENTICATION_FAILED',
  RATE_LIMITED = 'RATE_LIMITED',
  INVALID_RESPONSE = 'INVALID_RESPONSE',
  TIMEOUT = 'TIMEOUT',
  UNKNOWN = 'UNKNOWN'
}

class IdiomarkError extends Error {
  readonly code: IdiomarkErrorCode
  readonly statusCode?: number
  readonly retryable: boolean

  static fromResponse(statusCode: number, message: string): IdiomarkError
  static network(error: Error): IdiomarkError
  static timeout(message?: string): IdiomarkError
}
```

---

# Error Handling

## Basic Error Handling

```typescript
import { IdiomarkClient, IdiomarkError, IdiomarkErrorCode } from '@idiomark/sdk'

const client = new IdiomarkClient()

try {
  const result = await client.generate({
    message: "Hello",
    personality: invalidData
  })
} catch (error) {
  if (error instanceof IdiomarkError) {
    console.error('Idiomark Error:', error.code, error.message)

    switch (error.code) {
      case IdiomarkErrorCode.INVALID_RESPONSE:
        console.log('Invalid personality data')
        break
      case IdiomarkErrorCode.AUTHENTICATION_FAILED:
        console.log('Check your LLM provider API key')
        break
      case IdiomarkErrorCode.RATE_LIMITED:
        console.log('Rate limited, retry later')
        break
      case IdiomarkErrorCode.NETWORK_ERROR:
        if (error.retryable) {
          console.log('Network error, will retry')
        }
        break
    }
  }
}
```

## Checking Retryability

```typescript
try {
  const response = await client.generate({ message: 'Hi', personality })
} catch (error) {
  if (error instanceof IdiomarkError) {
    if (error.retryable) {
      // Safe to retry this operation
      console.log('Operation can be retried')
    }
  }
}
```

---

# Advanced Usage Patterns

## Singleton Pattern

```typescript
// lib/idiomark.ts
import { IdiomarkClient } from '@idiomark/sdk'

let clientInstance: IdiomarkClient | null = null

export function getClient(): IdiomarkClient {
  if (!clientInstance) {
    clientInstance = new IdiomarkClient({
      apiKey: process.env.OPENAI_API_KEY
    })
  }
  return clientInstance
}

// Usage
import { getClient } from './lib/idiomark'

const client = getClient()
const response = await client.generate({ message: 'Hello', personality })
```

## Batch Operations

```typescript
import { loadIdiomarkFile } from '@idiomark/core'

// Batch load multiple personalities
const personalities = await Promise.all(
  ['./p1.idiomark', './p2.idiomark', './p3.idiomark'].map(loadIdiomarkFile)
)

// Batch generate responses
const messages = [
  'What is Idiomark?',
  'How does it work?',
  'Why open source?'
]

const responses = await Promise.all(
  messages.map(message =>
    client.generate({
      message,
      personality: personalities[0].personality,
      temperature: 0.7
    })
  )
)
```

## Custom Model Configuration

```typescript
const client = new IdiomarkClient({
  apiKey: process.env.ANTHROPIC_API_KEY,
  model: 'claude-3-opus',
})
```

---

# Best Practices

## 1. Cache Personality Files

```typescript
// BAD: Reload on every request
async function handleRequest(message: string) {
  const file = await loadIdiomarkFile('./brand.idiomark') // Slow!
  return await client.generate({ message, personality: file.personality })
}

// GOOD: Load once, reuse
let cachedPersonality: Personality | null = null

async function initialize() {
  const file = await loadIdiomarkFile('./brand.idiomark')
  cachedPersonality = file.personality
}

async function handleRequest(message: string) {
  return await client.generate({
    message,
    personality: cachedPersonality!
  })
}
```

## 2. Reuse SDK Instance

```typescript
// BAD: Create new client each time
async function chat(message: string) {
  const client = new IdiomarkClient() // Slow!
  return await client.generate({ message, personality })
}

// GOOD: Single instance
const client = new IdiomarkClient()

async function chat(message: string) {
  return await client.generate({ message, personality })
}
```

## 3. Set Appropriate Temperature

```typescript
// Customer service: Lower for consistency
const csResponse = await client.generate({
  message,
  personality: supportPersonality,
  temperature: 0.3  // More consistent, predictable
})

// Creative writing: Higher for creativity
const creativeResponse = await client.generate({
  message,
  personality: creativePersonality,
  temperature: 0.9  // More creative, varied
})
```

## 4. Handle Errors Gracefully

```typescript
async function safeGenerate(message: string): Promise<string> {
  try {
    const response = await client.generate({
      message,
      personality: defaultPersonality
    })
    return response.response
  } catch (error) {
    if (error instanceof IdiomarkError) {
      if (error.retryable) {
        // Log and potentially retry
        console.warn('Retryable error:', error.message)
      }
    }
    // Return fallback response
    return 'I apologize, but I encountered an error. Please try again.'
  }
}
```

## 5. Validate Input

```typescript
async function generateWithValidation(
  message: string,
  filePath: string
): Promise<GenerateResponse> {
  // Validate message
  if (!message || message.trim().length === 0) {
    throw new Error('Message cannot be empty')
  }

  if (message.length > 10000) {
    throw new Error('Message too long (max 10000 characters)')
  }

  // Load and validate personality exists
  const file = await loadIdiomarkFile(filePath)
  if (!file.personality) {
    throw new Error('Invalid personality file')
  }

  return await client.generate({
    message: message.trim(),
    personality: file.personality
  })
}
```

---

# Framework Integrations

## Next.js

### API Route

```typescript
// app/api/chat/route.ts
import { IdiomarkClient } from '@idiomark/sdk'
import { loadIdiomarkFile } from '@idiomark/core'
import personality from '@/lib/brand-personality.idiomark'

const client = new IdiomarkClient({ apiKey: process.env.OPENAI_API_KEY })

export async function POST(req: Request) {
  const { message } = await req.json()

  const result = await client.generate({
    message,
    personality,
  })

  return Response.json({ response: result.response })
}
```

## Express

```typescript
import express from 'express'
import { IdiomarkClient } from '@idiomark/sdk'
import personality from './brand-personality.idiomark'

const app = express()
app.use(express.json())

// Initialize client once
const client = new IdiomarkClient({ apiKey: process.env.OPENAI_API_KEY })

app.post('/chat', async (req, res) => {
  try {
    const { message } = req.body

    const result = await client.generate({
      message,
      personality,
    })

    res.json({ response: result.response })
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' })
  }
})
```

## Vite + Vue

```typescript
// src/lib/idiomark.ts
import { IdiomarkClient } from '@idiomark/sdk'
import personality from './brand-personality.idiomark'

export const client = new IdiomarkClient({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY
})

export async function chat(message: string): Promise<string> {
  const response = await client.generate({
    message,
    personality,
  })
  return response.response
}
```

```vue
<!-- src/components/Chat.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { client, chat } from '../lib/idiomark'

const message = ref('')
const response = ref('')
const loading = ref(false)

async function sendMessage() {
  loading.value = true
  try {
    response.value = await chat(message.value)
  } finally {
    loading.value = false
  }
}
</script>
```

## React

```typescript
// hooks/useIdiomark.ts
import { useState, useCallback } from 'react'
import { IdiomarkClient, GenerateResponse } from '@idiomark/sdk'
import personality from './brand-personality.idiomark'

const client = new IdiomarkClient({ apiKey: process.env.REACT_APP_OPENAI_API_KEY })

export function useIdiomark() {
  const respond = useCallback(async (
    message: string
  ): Promise<GenerateResponse> => {
    return await client.generate({ message, personality })
  }, [])

  return { respond }
}
```

---

# Performance Tips

## Parallel Requests

```typescript
// Load multiple files in parallel
import { loadIdiomarkFile } from '@idiomark/core'

const [p1, p2, p3] = await Promise.all([
  loadIdiomarkFile('./personality-1.idiomark'),
  loadIdiomarkFile('./personality-2.idiomark'),
  loadIdiomarkFile('./personality-3.idiomark')
])
```

## Debug Mode

Some surfaces of the tooling accept a debug flag to emit verbose logs during development. See the [CLI Reference](./cli.md) (`--verbose`) for command-level debugging.

---

# Examples

See the [examples](https://github.com/idiomark/idiomark/tree/main/examples) directory for full working examples.

## Complete Application Example

```typescript
import { IdiomarkClient, IdiomarkError, IdiomarkErrorCode } from '@idiomark/sdk'
import { loadIdiomarkFile } from '@idiomark/core'

class ChatBot {
  private client: IdiomarkClient
  private personality: Personality

  constructor(personalityPath: string) {
    this.client = new IdiomarkClient({
      apiKey: process.env.OPENAI_API_KEY,
      model: 'gpt-4'
    })
  }

  async start() {
    const file = await loadIdiomarkFile(this.personalityPath)
    this.personality = file.personality
    this.client.setPersonality(this.personality)
    console.log('ChatBot ready!')
  }

  async chat(message: string): Promise<string> {
    try {
      const response = await this.client.generate({
        message,
        personality: this.personality,
        temperature: 0.7,
        maxTokens: 500
      })

      return response.response
    } catch (error) {
      if (error instanceof IdiomarkError) {
        if (error.code === IdiomarkErrorCode.RATE_LIMITED) {
          return 'Please wait a moment and try again.'
        }
      }
      throw error
    }
  }
}

// Usage
async function main() {
  const bot = new ChatBot('./brand-personality.idiomark')
  await bot.start()

  const response = await bot.chat('Hello!')
  console.log(response)
}

main()
```
