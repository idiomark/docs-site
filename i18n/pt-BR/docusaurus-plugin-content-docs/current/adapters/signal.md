---
title: Signal
sidebar_label: Signal
---

# Adaptador Signal para o Idiomark

Um adaptador do Idiomark (Personality Capture Protocol) para extrair sinais de personalidade do banco de dados SQLite local do Signal Desktop.

## Visão Geral

O Signal não fornece uma API pública, então este adaptador lê diretamente do banco de dados SQLite local usado pelo Signal Desktop. Isso permite uma análise de personalidade abrangente baseada em:

- Conteúdo e padrões de horário das mensagens
- Estilo de comunicação e tamanho das mensagens
- Reações e padrões de resposta
- Comportamento de citação/resposta
- Dinâmica entre grupos vs. mensagens diretas
- Comportamento de edição e refinamento de mensagens
- Padrões de uso de emojis

## Pré-requisitos

### Instalação do Signal Desktop

Você precisa ter o [Signal Desktop](https://signal.org/download/) instalado e sincronizado com sua conta Signal. O adaptador lê do arquivo de banco de dados local criado pelo Signal Desktop.

### Localização do Banco de Dados

O Signal Desktop armazena seu banco de dados SQLite nos seguintes locais:

| Plataforma | Caminho |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## Instalação

```bash
npm install @idiomark/adapter-signal
# or
pnpm add @idiomark/adapter-signal
# or
yarn add @idiomark/adapter-signal
```

### Dependências

Este adaptador usa `better-sqlite3` para acesso ao banco de dados, o que requer compilação nativa. Pode ser necessário instalar ferramentas de build:

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## Uso

### Uso Básico

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Find the default Signal database path
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// Create adapter instance
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // Optional: your phone number
})

// Authenticate (validates database file)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// Fetch messages and conversations
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// Normalize content for Idiomark analysis
const normalized = content.map(c => adapter.normalize(c))

// Extract personality signals
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// Get structured output
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// Clean up
await adapter.dispose()
```

### Usando a Função de Conveniência

```typescript
import { fetchSignalMessages, findSignalDatabasePath } from '@idiomark/adapter-signal'

const dbPath = findSignalDatabasePath()

if (dbPath) {
  const output = await fetchSignalMessages(dbPath, {
    includeDirectMessages: true,
    includeGroupMessages: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date(),
    minMessageLength: 10
  })

  console.log('Raw content:', output.rawContent)
  console.log('Statistics:', output.metadata.statistics)
}
```

### Obtendo Informações do Banco de Dados

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Auto-detect database
const dbPath = findSignalDatabasePath()

// Get database info
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## Opções de Busca

```typescript
interface SignalFetchOptions {
  // Include direct messages (1-on-1 conversations)
  includeDirectMessages?: boolean  // default: true

  // Include group conversations
  includeGroupMessages?: boolean   // default: true

  // Include story replies
  includeStories?: boolean         // default: false

  // Include reactions in the data
  includeReactions?: boolean        // default: true

  // Include attachment metadata
  includeAttachments?: boolean      // default: true

  // Include quote/reply information
  includeQuotes?: boolean           // default: true

  // Include message edits
  includeEdits?: boolean            // default: true

  // Maximum messages per conversation
  maxMessagesPerConversation?: number  // default: 1000

  // Filter by conversation IDs
  conversationIds?: string[]

  // Filter by date range
  startDate?: Date
  endDate?: Date

  // Minimum message length (to filter out noise)
  minMessageLength?: number         // default: 1

  // Include expired/disappeared messages
  includeExpiredMessages?: boolean  // default: false
}
```

## Estrutura de Saída

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // Array of message texts
  metadata: {
    sampleSize: number              // Total content items
    timeframe: {
      from: string                  // ISO date string
      to: string                    // ISO date string
    }
    sources: string[]               // ['signal']
    statistics: {
      messages: {
        totalMessages: number
        incomingMessages: number
        outgoingMessages: number
        editedMessages: number
        messagesWithReactions: number
        messagesWithAttachments: number
        messagesWithQuotes: number
        directMessages: number
        groupMessages: number
        averageMessageLength: number
        mostActiveConversations: Array<{
          conversationId: string
          name?: string
          messageCount: number
        }>
        hourlyDistribution: Array<{
          hour: number
          count: number
        }>
        dailyDistribution: Array<{
          day: number
          count: number
        }>
      }
      conversations: {
        totalConversations: number
        directConversations: number
        groupConversations: number
        activeConversations: number
        archivedConversations: number
        pinnedConversations: number
        totalUnreadMessages: number
      }
    }
  }
}
```

## Sinais de Personalidade Extraídos

O adaptador extrai os seguintes sinais de personalidade:

### Voz
- **Uso de Emojis**: Frequência e tipos de emojis usados
- **Frases Comuns**: Frases repetidas de 2-3 palavras
- **Padrões de Mensagens**: Tamanho, horário e estrutura

### Estilo de Comunicação
- **Contagem de Mensagens**: Total de mensagens enviadas/recebidas
- **Comportamento de Resposta**: Frequência de citações/respostas
- **Frequência de Edições**: Com que frequência as mensagens são refinadas
- **Padrões de Reações**: Dar e receber reações

### Interesses & Dinâmica Social
- **Tópicos**: Temas comuns de discussão
- **Contatos**: Pessoas mais frequentemente contatadas
- **Padrões de Atividade**: Quando a pessoa é mais ativa

## Tratamento de Erros

```typescript
import {
  SignalAdapterError,
  SignalDatabaseError,
  SignalAuthError,
  SignalConfigError
} from '@idiomark/adapter-signal'

try {
  const adapter = new SignalAdapter({ databasePath: '/path/to/db.sqlite' })
  await adapter.authenticate()
} catch (error) {
  if (error instanceof SignalAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof SignalDatabaseError) {
    console.error('Database error:', error.message, error.details)
  } else if (error instanceof SignalConfigError) {
    console.error('Configuration error:', error.message)
  } else {
    console.error('Unknown error:', error)
  }
}
```

## Implementação da PlatformAdapter

Este adaptador implementa a interface completa `PlatformAdapter`:

- **authenticate()**: Valida que o arquivo de banco de dados existe e está acessível
- **fetchData(options)**: Recupera mensagens, conversações e dados de perfil
- **normalize(raw)**: Converte o conteúdo bruto do Signal para o formato do Idiomark
- **healthCheck()**: Verifica a conectividade com o banco de dados
- **reset()**: Limpa o cache e reabre a conexão
- **dispose()**: Fecha a conexão com o banco de dados
- **getMetrics()**: Retorna estatísticas do adaptador

## Considerações de Privacidade

**Importante**: Este adaptador lê dados de comunicação pessoal do seu banco de dados Signal local. Esteja ciente de:

1. **Conteúdo Sensível**: Mensagens podem conter informações pessoais, privadas ou sensíveis
2. **Informações de Contato**: Números de telefone e nomes dos seus contatos são acessíveis
3. **Metadados de Mídia**: Informações sobre mídia compartilhada são incluídas
4. **Bloqueio do Banco de Dados**: Pode ser necessário fechar o Signal Desktop durante a leitura

### Recomendações

- Analise apenas dados que você tem permissão para acessar
- Considere as implicações éticas da análise de personalidade
- Armazene os arquivos Idiomark gerados com segurança
- Não compartilhe conteúdo bruto de mensagens sem consentimento

## Solução de Problemas

### Banco de Dados Não Encontrado

```
Error: Signal database not found at /path/to/db.sqlite
```

**Solução**: Garanta que o Signal Desktop esteja instalado e tenha sido usado pelo menos uma vez. Verifique se o caminho do banco de dados está correto para a sua plataforma.

### Banco de Dados Bloqueado

```
Error: Database is locked
```

**Solução**: Feche o Signal Desktop antes de executar o adaptador, ou faça uma cópia do arquivo de banco de dados para ler.

### Erros de Build de Módulo Nativo

```
Error: Cannot find module 'better-sqlite3'
```

**Solução**: Reconstrua as dependências nativas:

```bash
npm rebuild better-sqlite3
```

### Nenhuma Mensagem Encontrada

Se nenhuma mensagem for retornada, verifique:
1. O arquivo de banco de dados é da instalação correta do Signal Desktop
2. Sua conta Signal tem mensagens (instalações novas podem estar vazias)
3. Os filtros de intervalo de datas incluem as datas reais das mensagens

## Licença

BUSL 1.1 - Consulte o arquivo LICENSE para detalhes

## Contribuindo

Contribuições são bem-vindas! Leia as diretrizes de contribuição antes de enviar PRs.

## Pacotes Relacionados

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - Tipos e utilitários do protocolo Idiomark
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Ferramenta de CLI para extração do Idiomark

## Suporte

Para issues, perguntas ou contribuições, visite o [repositório do Idiomark](https://github.com/idiomark/idiomarkengine).
