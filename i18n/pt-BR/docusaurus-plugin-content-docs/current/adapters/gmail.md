---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Adaptador Gmail para o Idiomark. Este adaptador extrai comunicações por e-mail, threads, rascunhos e padrões de organização de contas do Gmail para análise de personalidade.

## Recursos

- **Extração de E-mails**: Busca e-mails enviados, recebidos e rascunhos
- **Análise de Threads**: Analisa threads de e-mail em busca de padrões de conversação
- **Organização por Labels**: Extrai labels definidas pelo usuário para análise de preferências organizacionais
- **Sinais de Personalidade**: Detecta padrões de comunicação, estilo de escrita e preferências de interação
- **Autenticação OAuth2**: Autenticação segura com a API do Gmail
- **Rate Limiting**: Respeita o limite de 250 unidades de cota por dia do Gmail

## Instalação

```bash
pnpm install @idiomark/adapter-gmail
```

## Autenticação

Este adaptador requer um access token OAuth2 do Gmail. Você precisará:

1. Criar um projeto no [Google Cloud Console](https://console.cloud.google.com/)
2. Habilitar a Gmail API
3. Criar credenciais OAuth 2.0
4. Obter um access token

### Configurando o OAuth2

Siga o [guia de autenticação da Gmail API](https://developers.google.com/gmail/api/quickstart/nodejs) para configurar a autenticação OAuth2.

## Uso

### Uso Básico

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// Initialize with OAuth2 access token
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// Authenticate (optional - will happen automatically on first request)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Normalize content
const normalized = content.map(item => adapter.normalize(item))
```

### Uso Avançado

```typescript
// Fetch specific types of content
const sentMessages = await adapter.fetchMessages({
  query: 'in:sent',
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

const threads = await adapter.fetchThreads({
  query: 'in:inbox',
  limit: 20
})

const drafts = await adapter.fetchDrafts({ limit: 10 })

const labels = await adapter.fetchLabels()

// Extract personality signals
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### Parsing do Conteúdo de Mensagens

```typescript
// Parse individual message for detailed analysis
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## Referência da API

### GmailAdapter

#### Construtor

```typescript
constructor(auth: GmailAuth)
```

**Parâmetros:**
- `auth.accessToken`: Access token OAuth2 para a Gmail API
- `auth.userId`: ID do usuário (padrão: `'me'` para o usuário autenticado)

#### Métodos

##### `authenticate()`

Autentica com o Gmail e busca o perfil do usuário.

```typescript
async authenticate(): Promise<boolean>
```

**Retorna:** `true` se a autenticação foi bem-sucedida, `false` caso contrário

##### `fetchData(options)`

Busca todos os dados relevantes para análise de personalidade.

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**Parâmetros:**
- `options.limit`: Número máximo de itens a buscar (padrão: 100)
- `options.startDate`: Data inicial para filtrar mensagens
- `options.endDate`: Data final para filtrar mensagens
- `options.includeReplies`: Se deve incluir mensagens recebidas (padrão: true)

**Retorna:** Array de itens de conteúdo bruto

##### `fetchMessages(options)`

Busca mensagens com query opcional.

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**Exemplos de Query:**
- `in:sent` - Mensagens na pasta Enviados
- `in:inbox` - Mensagens na Caixa de Entrada
- `is:unread` - Mensagens não lidas
- `has:attachment` - Mensagens com anexos
- `from:example@gmail.com` - Mensagens de um remetente específico
- `subject:important` - Mensagens com assunto específico

##### `fetchThreads(options)`

Busca threads de e-mail para análise de conversações.

```typescript
async fetchThreads(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailThread[]>
```

##### `fetchDrafts(options)`

Busca e-mails em rascunho.

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

Busca todas as labels definidas pelo usuário.

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Faz o parsing de uma mensagem do Gmail para extrair conteúdo estruturado.

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**Retorna:** Conteúdo parseado incluindo:
- `from`: Endereço de e-mail do remetente
- `to`: Endereços de e-mail dos destinatários
- `cc`: Destinatários em CC
- `bcc`: Destinatários em BCC
- `subject`: Assunto do e-mail
- `bodyPlain`: Corpo em texto plano
- `bodyHtml`: Corpo em HTML
- `date`: Data de envio
- `signature`: Assinatura detectada
- `attachments`: Informações de anexos

##### `extractPersonalitySignals(messages, threads)`

Extrai sinais de personalidade do conteúdo do Gmail.

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**Retorna:** Sinais de personalidade incluindo:
- `communicationPatterns`: Tempos de resposta, frequência de e-mails, preferências de horário
- `writingStyle`: Padrões de saudação/despedida, nível de formalidade, tamanho típico
- `interactionPatterns`: Destinatários, frequência de resposta/encaminhamento
- `topicPreferences`: Assuntos comuns, palavras-chave, domínios

##### `healthCheck()`

Verifica a saúde do adaptador e a conectividade com a API.

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

Obtém as métricas atuais e o uso de cota.

```typescript
getMetrics(): {
  quotaUsed: number
  quotaLimit: number
  quotaRemaining: number
  requests: number
  resetTime: string
}
```

##### `reset()`

Limpa os dados em cache.

```typescript
async reset(): Promise<void>
```

##### `dispose()`

Libera os recursos.

```typescript
async dispose(): Promise<void>
```

## Sinais de Personalidade Detectados

### Padrões de Comunicação

- **Frequência de E-mails**: Com que frequência o usuário envia e-mails
- **Preferências de Horário**: Quando os e-mails são tipicamente enviados
- **Preferências de Dia da Semana**: Quais dias são mais ativos
- **Tempo Médio de Resposta**: Tempo levado para responder e-mails

### Estilo de Escrita

- **Padrões de Saudação**: Frases comuns de saudação (Hi, Hello, Dear, etc.)
- **Padrões de Despedida**: Frases comuns de encerramento (Regards, Thanks, etc.)
- **Uso de Assinatura**: Assinaturas de e-mail detectadas
- **Nível de Formalidade**: formal, casual ou misto
- **Tamanho Típico**: Tamanho mínimo, máximo e médio dos e-mails

### Padrões de Interação

- **Destinatários Diretos**: Pessoas para quem costuma escrever diretamente
- **Destinatários em CC**: Pessoas frequentemente colocadas em CC
- **Frequência de Resposta**: Com que frequência o usuário responde vs. inicia
- **Frequência de Encaminhamento**: Com que frequência o usuário encaminha e-mails
- **Início de Threads**: Se o usuário inicia ou entra em conversas

### Preferências de Tópicos

- **Assuntos**: Assuntos comuns de e-mail
- **Palavras-chave Comuns**: Palavras frequentemente usadas
- **Domínios**: Organizações frequentemente contatadas

## Rate Limiting

A Gmail API tem um limite de cota de **250 unidades de cota por dia por usuário**. Diferentes operações consomem quantidades diferentes de cota:

| Operação | Custo de Cota |
|-----------|------------|
| Get message | 1 |
| List messages | 1-100 |
| Get thread | 10 |
| List threads | 1-100 |
| Get draft | 5 |
| List drafts | 1-100 |
| Get attachment | 5 |
| Get labels | 1 |

Este adaptador acompanha automaticamente o uso de cota e avisa quando o limite está próximo. Se a cota se esgotar, será preciso aguardar até a meia-noite (Horário do Pacífico) para a cota ser reiniciada.

## Tratamento de Erros

```typescript
try {
  const content = await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error.message.includes('quota exhausted')) {
    console.error('Gmail quota exhausted. Please try again tomorrow.')
  } else if (error.message.includes('Authentication failed')) {
    console.error('Invalid or expired access token')
  } else {
    console.error('Error fetching Gmail data:', error.message)
  }
}
```

## Tipos

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // Default: 'me'
}
```

### GmailProfile

```typescript
interface GmailProfile {
  emailAddress: string
  messagesTotal: number
  threadsTotal: number
  historyId: string
}
```

### GmailMessage

```typescript
interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  historyId: string
  internalDate: string
  payload?: GmailMessagePayload
  sizeEstimate: number
}
```

### GmailThread

```typescript
interface GmailThread {
  id: string
  historyId: string
  messages: GmailMessage[]
}
```

### GmailPersonalitySignals

Veja a seção "Sinais de Personalidade Detectados" acima para a estrutura completa.

## Referência de Queries do Gmail

O adaptador suporta a sintaxe de busca do Gmail para filtrar mensagens:

| Query | Descrição |
|-------|-------------|
| `in:sent` | Mensagens na pasta Enviados |
| `in:inbox` | Mensagens na Caixa de Entrada |
| `is:unread` | Mensagens não lidas |
| `is:read` | Mensagens lidas |
| `is:starred` | Mensagens com estrela |
| `has:attachment` | Mensagens com anexos |
| `from:email@example.com` | De um remetente específico |
| `to:email@example.com` | Para um destinatário específico |
| `subject:keyword` | Assunto contém palavra-chave |
| `after:YYYY/MM/DD` | Após uma data específica |
| `before:YYYY/MM/DD` | Antes de uma data específica |
| `label:label-name` | Mensagens com uma label específica |

Para mais operadores de busca, consulte a [documentação de operadores de busca do Gmail](https://support.google.com/mail/answer/7190).

## Privacidade e Segurança

- Este adaptador requer autenticação OAuth2 — nunca compartilhe access tokens
- O conteúdo dos e-mails pode conter informações sensíveis
- Sempre obtenha o consentimento adequado antes de analisar os e-mails de alguém
- Considere anonimizar ou redigir informações sensíveis antes do armazenamento
- Siga as leis de privacidade aplicáveis (GDPR, CCPA, etc.)

## Contribuindo

Contribuições são bem-vindas! Leia as [diretrizes de contribuição do Idiomark](../contributing.md) para detalhes.

## Licença

BUSL 1.1

## Links

- [Documentação da Gmail API](https://developers.google.com/gmail/api/guides/)
- [Referência da Gmail API](https://developers.google.com/gmail/api/reference/rest)
- [Documentação do Idiomark](../)
- [Guia de Desenvolvimento de Adaptadores](../adapter-framework.md)
