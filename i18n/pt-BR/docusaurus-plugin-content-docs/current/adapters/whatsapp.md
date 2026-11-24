---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

Adaptador WhatsApp para o sistema Idiomark (Personality Compression Protocol). Este adaptador extrai dados relevantes de personalidade de exportações de chats do WhatsApp, incluindo conteúdo de mensagens, timestamps, padrões de comunicação e interações em grupos.

## Sobre o Acesso ao WhatsApp

O WhatsApp **não** fornece uma API pública para acessar o histórico de chats. Este adaptador suporta múltiplas alternativas:

1. **Exportação de Chat por E-mail** (Recomendado) - Exporte chats diretamente do WhatsApp
2. **Exportação de Banco de Dados** - Usando ferramentas de terceiros para extrair de backups do WhatsApp
3. **Futuro: Arquivos de Sessão** - Usando whatsapp-web.js ou bibliotecas similares (planejado)

## Instalação

```bash
npm install @idiomark/adapter-whatsapp
```

## Obtendo Seus Dados de Chat

### Método 1: Exportação de Chat por E-mail (Recomendado)

A forma mais fácil de exportar seus chats do WhatsApp:

1. Abra o WhatsApp no seu celular
2. Abra o chat que deseja exportar
3. Toque no menu de três pontos (Android) ou no nome do chat (iOS)
4. Selecione **Mais** ou **Infos do chat**
5. Selecione **Exportar conversa**
6. Escolha **Sem mídia** (recomendado para análise de personalidade)
7. Envie o arquivo por e-mail para você mesmo ou salve em armazenamento na nuvem

A exportação será um arquivo `.txt` com as mensagens neste formato:
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### Método 2: Múltiplas Exportações

Para uma melhor análise de personalidade, exporte múltiplas conversas:
- Chats pessoais com amigos/família próximos
- Chats de grupo em que você é ativo
- Conversas de trabalho/profissionais

Coloque todos os arquivos `.txt` exportados em um único diretório.

### Método 3: Exportação de Banco de Dados (Avançado)

Usando ferramentas como o [WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) ou similares:

1. Faça backup dos seus dados do WhatsApp do celular
2. Use a ferramenta para extrair as mensagens para o formato JSON
3. Salve a exportação para uso com este adaptador

*Observação: O suporte à exportação de banco de dados está planejado para uma atualização futura.*

## Uso

### Uso Básico — Exportação de Chat Único

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// Authenticate (loads and parses the export)
await adapter.authenticate()

// Fetch all messages with default options
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### Uso Avançado — Diretório com Múltiplos Chats

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // Directory with .txt files
})

await adapter.authenticate()

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of messages
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Get statistics
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### Analisando Padrões de Comunicação

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// Access personality-relevant patterns
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### Trabalhando com Dados Específicos

```typescript
// Get all chats
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// Get all contacts
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// Get messages from a specific chat
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// Get only messages sent by you
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## Fontes de Dados

O adaptador extrai sinais de personalidade de:

### 1. Conteúdo das Mensagens
- Conteúdo de texto de todas as mensagens enviadas por você
- Padrões de linguagem e vocabulário
- Expressões emocionais (emojis, pontos de exclamação)
- Padrões de pergunta vs. afirmação
- Uso de abreviações e gírias

### 2. Padrões Temporais
- Horário do dia em que você é mais ativo
- Preferências de dia da semana
- Frequência de mensagens ao longo do tempo
- Tempos de resposta (em contextos de grupo)

### 3. Estilo de Comunicação
- Tamanho médio das mensagens
- Frequência e tipos de emojis usados
- Padrões de pontuação
- Comportamento de fazer perguntas
- Comportamento de resposta/encaminhamento

### 4. Padrões Sociais
- Número de conversas ativas
- Proporção entre grupos e chats individuais
- Volume de comunicação por contato
- Padrões de início de conversas

### 5. Informações de Perfil
- Mensagens de status
- Texto sobre/bio
- Escolhas de foto de perfil (apenas metadados)

## Sinais de Personalidade Detectados

O adaptador captura estes sinais relevantes de personalidade:

### Estilo de Comunicação
- **Diretividade**: Proporção de afirmações diretas vs. perguntas
- **Expressividade**: Frequência de uso de emojis
- **Formalidade**: Uso de abreviações, estrutura de frases
- **Tom Emocional**: Pontos de exclamação, palavras emocionais

### Padrões Temporais
- **Cronotipo**: Matutino/noturno (baseado nos horários das mensagens)
- **Consistência**: Padrões regulares de mensagens vs. esporádicos
- **Capacidade de Resposta**: Padrões de resposta às mensagens

### Comportamento Social
- **Extroversão**: Número de conversas, volume de mensagens
- **Orientação a Grupos**: Preferência por chats individuais vs. grupos
- **Iniciativa**: Iniciar conversas vs. responder

### Padrões de Conteúdo
- **Tópicos**: A partir de palavras e frases usadas
- **Autorrevelação**: Compartilhamento de informações pessoais
- **Prestatividade**: Respostas encorajadoras, mensagens úteis

## Suporte a Formatos de Exportação

### Formatos Suportados

| Formato | Extensão | Status | Notas |
|--------|-----------|--------|-------|
| Exportação de Chat por E-mail | `.txt` | ✅ Suportado | Método principal |
| Exportação de Banco em JSON | `.json` | 🚧 Planejado | Para v1.1 |
| Backup Crypt12 | `.db` | 🚧 Planejado | Para v1.2 |
| Sessão whatsapp-web.js | `.json` | 🚧 Planejado | Para v2.0 |

### Formato do Arquivo de Exportação do WhatsApp

O adaptador espera o formato padrão de exportação por e-mail do WhatsApp:

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**Características Principais:**
- Formato de data: M/D/AA ou M/D/AAAA
- Formato de hora: H:MM:SS AM/PM
- Nome do autor seguido de dois pontos
- Mensagens do sistema são filtradas automaticamente

## Opções de Configuração

### Tipos de Autenticação

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### Opções de Busca

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## Formato de Saída

### Estrutura do Conteúdo Bruto

Cada mensagem é convertida para:

```typescript
{
  id: string              // Unique message ID
  type: 'message' | 'reply'
  text: string            // Message text content
  created_at: string      // ISO timestamp
  author: {
    id: string
    username: string
    name: string
  }
  metadata: {
    chatId: string
    isFromMe: boolean
    isQuoted: boolean
    isQuestion: boolean
    exclamationCount: number
    emojiCount: number
    emojis: string[]
    hourOfDay: number
    dayOfWeek: number
    messageLength: number
    wordCount: number
  }
}
```

### Saída do Adaptador

```typescript
interface WhatsAppAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    communicationPatterns?: {
      messageFrequency: {
        daily: number
        hourly: Record<number, number>
      }
      avgResponseTime: number
      avgMessageLength: number
      emojiUsage: number
      activeHours: Record<number, number>
    }
  }
}
```

## Tratamento de Erros

```typescript
import { WhatsAppAdapterError } from '@idiomark/adapter-whatsapp'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof WhatsAppAdapterError) {
    switch (error.code) {
      case 'FILE_NOT_FOUND':
        console.error('Export file not found:', error.message)
        break
      case 'INVALID_EXPORT_FORMAT':
        console.error('Invalid WhatsApp export format')
        break
      case 'PARSE_ERROR':
        console.error('Failed to parse export:', error.details)
        break
      case 'AUTH_FAILED':
        console.error('Authentication failed')
        break
      case 'UNSUPPORTED_FORMAT':
        console.error('This format is not yet supported')
        break
    }
  }
}
```

## Exemplos

### Extração Completa de Personalidade

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // Get last 6 months of messages
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: 'WhatsApp User',
      type: 'human',
      sources: ['whatsapp']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return {
    idiomark,
    communicationPatterns: metadata.communicationPatterns
  }
}
```

### Comparar Estilos de Comunicação

```typescript
async function compareCommunicationStyles(
  user1Path: string,
  user2Path: string
) {
  const [user1, user2] = await Promise.all([
    analyzeUser(user1Path),
    analyzeUser(user2)
  ])

  return {
    user1: {
      avgMessageLength: user1.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user1.metadata.communicationPatterns?.emojiUsage,
      activeHours: user1.metadata.communicationPatterns?.activeHours
    },
    user2: {
      avgMessageLength: user2.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user2.metadata.communicationPatterns?.emojiUsage,
      activeHours: user2.metadata.communicationPatterns?.activeHours
    }
  }
}

async function analyzeUser(path: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath: path })
  await adapter.authenticate()
  return adapter.extractRawText({ limit: 1000 })
}
```

### Analisar Atividade de Chats ao Longo do Tempo

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // Group by hour of day
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

  // Find peak hours
  const sortedHours = Array.from(hourlyActivity.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return {
    totalMessages: stats.totalMessages,
    myMessages: stats.myMessages,
    dateRange: stats.dateRange,
    peakHours: sortedHours,
    hourlyDistribution: Object.fromEntries(hourlyActivity)
  }
}
```

## Referência da API

### Métodos

| Método | Descrição |
|--------|-------------|
| `authenticate()` | Carrega e valida os dados de exportação |
| `fetchData(options)` | Busca mensagens como RawContent |
| `normalize(raw)` | Converte para NormalizedContent |
| `extractRawText(options)` | Obtém texto + padrões de comunicação |
| `getChats()` | Obtém metadados de todas as conversas |
| `getContacts()` | Obtém todos os contatos |
| `getChatMessages(chatId)` | Obtém mensagens de um chat específico |
| `getMyMessages()` | Obtém apenas mensagens enviadas pelo usuário |
| `getStatistics()` | Obtém estatísticas gerais |
| `healthCheck()` | Verifica o status do adaptador |
| `reset()` | Limpa os dados em cache |
| `dispose()` | Libera os recursos |

## Limitações

1. **Sem Acesso em Tempo Real**: Funciona apenas com dados exportados, não com o WhatsApp ao vivo
2. **Exportação Manual Necessária**: O usuário precisa exportar os chats manualmente
3. **Sem Mídia**: Arquivos de mídia não são analisados (apenas texto)
4. **Direção Única**: Atualmente analisa apenas mensagens enviadas POR você, não recebidas
5. **Tempos de Resposta**: O cálculo preciso do tempo de resposta requer mensagens consecutivas
6. **Criptografia**: A criptografia ponta a ponta significa que não há acesso no lado do servidor

## Privacidade & Segurança

- Todo o processamento acontece localmente na sua máquina
- Nenhum dado é enviado a servidores externos
- Arquivos de exportação contêm apenas as suas próprias mensagens (você já as compartilhou com seus contatos)
- Considere remover informações sensíveis antes da análise
- Respeite a privacidade das outras pessoas nos seus chats

## Roadmap

### v1.1 (Planejado)
- Suporte ao formato de exportação de banco em JSON
- Agrupamento de contatos e análise de relacionamentos
- Integração de análise de sentimento

### v1.2 (Planejado)
- Suporte a arquivos de backup Crypt12
- Detecção de múltiplos idiomas
- Agrupamento de tópicos

### v2.0 (Futuro)
- Integração com whatsapp-web.js para acesso ao vivo
- Monitoramento em tempo real
- Análise específica por grupo
- Detecção de bots

## Contribuindo

Contribuições são bem-vindas! Áreas de interesse:
- Parsers adicionais para formatos de exportação
- Algoritmos aprimorados de detecção de padrões
- Melhorias de análise específicas por idioma
- Otimizações de performance para exportações grandes

Consulte o repositório principal do Idiomark para as diretrizes de contribuição.

## Licença

BUSL 1.1

## Links

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Guia de Exportação do WhatsApp](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (integração futura)

## Agradecimentos

Este adaptador funciona com o formato padrão de exportação por e-mail do WhatsApp. WhatsApp é uma marca registrada da WhatsApp Inc.
