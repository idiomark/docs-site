---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

Adaptador Outlook/Microsoft 365 para o [Idiomark](https://github.com/your-repo/idiomark). Este adaptador busca dados do Microsoft 365 usando a Microsoft Graph API para análise de personalidade.

## Recursos

- **Análise de E-mails**: Busca e-mails enviados, recebidos e rascunhos com conteúdo e metadados completos
- **Insights de Calendário**: Recupera eventos, reuniões e compromissos do calendário
- **Rede de Contatos**: Importa contatos com informações profissionais e pessoais
- **Gerenciamento de Tarefas**: Analisa tarefas do Outlook e itens do Microsoft Todo
- **Metadados Ricos**: Extrai categorias, flags, níveis de importância e mais

## Sinais de Personalidade

Este adaptador extrai dados relevantes de personalidade de:

### Estilo de Escrita de E-mails
- **Formalidade**: Contagem de palavras, estrutura de frases e padrões de pontuação
- **Padrões de Resposta**: Frequência de e-mails, tempos de resposta e comportamento de threads
- **Análise de Tom**: Assuntos, saudações e despedidas
- **Organização**: Uso de pastas, categorias e regras

### Organização do Calendário
- **Horizonte de Planejamento**: Com quanta antecedência os eventos são agendados
- **Preferências de Horário**: Horários e dias preferidos para reuniões
- **Padrões de Reunião**: Frequência de reuniões individuais vs. em grupo
- **Pontualidade**: Padrões de presença e resposta em reuniões

### Gerenciamento de Tarefas
- **Taxa de Conclusão**: Proporção de tarefas concluídas vs. ativas
- **Tratamento de Prioridades**: Distribuição de tarefas de alta/média/baixa prioridade
- **Follow-through**: Envelhecimento de tarefas e padrões de atraso
- **Estilo Organizacional**: Uso de categorias e lembretes

### Preferências de Comunicação
- **Diretividade**: Tamanho e complexidade dos e-mails
- **Tamanho da Rede**: Contagem e distribuição de contatos
- **Profissional vs. Pessoal**: Equilíbrio entre conexões de trabalho e pessoais
- **Capacidade de Resposta**: Tempos médios de resposta

## Instalação

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## Autenticação

Este adaptador usa access tokens OAuth 2.0 para autenticação com a Microsoft Graph API.

### Obtendo um Access Token

1. **Registre sua aplicação** no [Azure Portal](https://portal.azure.com/)
   - Navegue até Azure Active Directory > App registrations
   - Crie um novo registro
   - Anote o Application (client) ID

2. **Configure as permissões da API**:
   - Adicione permissões do Microsoft Graph
   - Permissões delegadas (para dados do usuário):
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - Ou permissões de aplicação para serviço-a-serviço

3. **Obtenha um access token** usando o fluxo OAuth de sua preferência:
   - Authorization Code Flow (recomendado para web apps)
   - Client Credentials Flow (para serviços em background)
   - Device Code Flow (para ferramentas de CLI)

### Usando o Adaptador

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // Will be fetched automatically
  tenantId: 'optional-tenant-id'  // For multi-tenant scenarios
})

// Authenticate
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## Uso

### Uso Básico

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// Fetch data with default options
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// Extract raw text with personality insights
const result = await adapter.extractRawText({
  limit: 200,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeSentEmails: true,
  includeReceivedEmails: true,
  includeCalendar: true,
  includeContacts: true,
  includeTasks: true,
  includeTodo: true
})

console.log(result.metadata.personalityInsights)
```

### Opções Avançadas

```typescript
const options: OutlookFetchOptions = {
  // General options
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook-specific options
  includeSentEmails: true,      // Fetch sent emails
  includeReceivedEmails: true,   // Fetch received emails
  includeCalendar: true,         // Fetch calendar events
  includeContacts: true,         // Fetch contacts
  includeTasks: true,            // Fetch Outlook tasks
  includeTodo: true,             // Fetch Microsoft Todo items
  includeDrafts: false,          // Include draft emails
  folderNames: [],               // Specific mail folders
  categories: []                 // Filter by categories
}

const data = await adapter.fetchData(options)
```

### Busca Individual de Dados

Você também pode buscar tipos específicos de dados:

```typescript
// Fetch only sent emails
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch calendar events
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch contacts
const contacts = await adapter.fetchContacts({
  limit: 200
})

// Fetch tasks
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch inbox rules (organizational patterns)
const rules = await adapter.fetchInboxRules()

// Fetch categories (how user organizes information)
const categories = await adapter.fetchCategories()
```

### Health Check

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### Obtendo Métricas

```typescript
const metrics = adapter.getMetrics()
console.log(metrics)
// {
//   requests: 45,
//   cacheHits: 1,
//   cacheMisses: 0,
//   retries: 0,
//   errors: 0,
//   avgLatency: 0
// }
```

## Dados Retornados

Cada item de dados inclui:

- **id**: Identificador único
- **type`: Tipo de conteúdo (email, event, contact, task, todo)
- **text**: Conteúdo de texto para análise
- **created_at**: Timestamp de criação
- **author**: Informações do autor
- **metrics**: Métricas de engajamento (quando disponíveis)
- **metadata**: Metadados específicos da plataforma

### Metadados de E-mail

```typescript
{
  subject: string
  importance: 'low' | 'normal' | 'high'
  isRead: boolean
  isDraft: boolean
  hasAttachments: boolean
  from: string
  sender: string
  toRecipients: string
  ccRecipients: string
  bccRecipients: string
  sentDateTime: string
  receivedDateTime: string
  conversationId: string
  webLink: string
  wordCount: number
  sentenceCount: number
}
```

### Metadados de Eventos

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // minutes
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### Metadados de Tarefas

```typescript
{
  title: string
  status: 'notStarted' | 'inProgress' | 'completed' | 'waitingOnOthers' | 'deferred'
  importance: string
  dueDateTime: string
  startDateTime: string
  completedDateTime: string
  hasAttachments: boolean
  isReminderOn: boolean
  recurrence: string
}
```

## Insights de Personalidade

O adaptador calcula automaticamente insights de personalidade:

```typescript
{
  emailStyle: {
    avgWordCount: 45,
    avgSentenceCount: 3,
    formalityScore: 0.7,
    responsePattern: 'frequent'  // 'frequent' | 'moderate' | 'selective'
  },
  calendarOrganization: {
    avgMeetingsPerDay: 3.2,
    preferredMeetingTimes: ['9:00', '10:00', '14:00'],
    planningHorizon: 'long-term'  // 'long-term' | 'medium-term' | 'short-term'
  },
  taskManagement: {
    completionRate: 85,
    priorityPattern: 'balanced',
    organizationalStyle: 'highly-organized'
  },
  communicationPreferences: {
    directness: 0.6,
    emailFrequency: 'moderate',
    contactNetworkSize: 234
  }
}
```

## Rate Limiting

A Microsoft Graph API tem rate limits generosos:
- **Permissões delegadas**: 20.000 requisições por 10 minutos
- **Permissões de aplicação**: 10.000 requisições por 10 minutos

Este adaptador trata o rate limiting automaticamente com:
- Throttling de requisições ao se aproximar dos limites
- Repetição automática com backoff exponencial
- Tratamento adequado das respostas 429 (Too Many Requests)

## Tratamento de Erros

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // Handle auth errors
  } else if (error.message.includes('rate limit')) {
    // The adapter handles this automatically
  } else {
    console.error('Error:', error)
  }
}
```

## Referência da API

### `OutlookAdapter`

#### Construtor

```typescript
constructor(auth: OutlookAuth)
```

#### Métodos

- **`authenticate(): Promise<boolean>`** - Autentica com a Microsoft Graph API
- **`fetchData(options): Promise<RawContent[]>`** - Busca todos os dados
- **`normalize(raw): NormalizedContent`** - Normaliza o conteúdo para o formato padrão
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - Extrai texto com insights de personalidade
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - Busca o perfil do usuário
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - Busca e-mails enviados
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - Busca e-mails recebidos
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - Busca rascunhos
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - Busca eventos do calendário
- **`fetchContacts(options): Promise<OutlookContact[]>`** - Busca contatos
- **`fetchTasks(options): Promise<OutlookTask[]>`** - Busca tarefas
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - Busca itens de todo
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - Busca regras de caixa de entrada
- **`fetchCategories(): Promise<OutlookCategory[]>`** - Busca categorias
- **`healthCheck(): Promise<object>`** - Verifica a saúde do adaptador
- **`getMetrics(): object`** - Obtém métricas de uso
- **`reset(): Promise<void>`** - Limpa os dados em cache
- **`dispose(): Promise<void>`** - Libera os recursos

## Definições de Tipos

```typescript
interface OutlookAuth {
  accessToken: string
  userId?: string
  tenantId?: string
}

interface OutlookFetchOptions extends FetchOptions {
  includeSentEmails?: boolean
  includeReceivedEmails?: boolean
  includeCalendar?: boolean
  includeContacts?: boolean
  includeTasks?: boolean
  includeTodo?: boolean
  includeDrafts?: boolean
  folderNames?: string[]
  categories?: string[]
}

interface OutlookAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    personalityInsights?: PersonalityInsights
  }
}
```

## Exemplos

### Exemplo 1: Analisar Estilo de Escrita de E-mails

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// Fetch only sent emails for writing style analysis
const emails = await adapter.fetchSentEmails({ limit: 200 })

// Calculate writing metrics
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### Exemplo 2: Análise de Organização do Calendário

```typescript
// Fetch calendar events for the past year
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// Analyze meeting patterns
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### Exemplo 3: Taxa de Conclusão de Tarefas

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Documentação da Microsoft Graph API

- [Visão Geral da Microsoft Graph API](https://docs.microsoft.com/graph/overview)
- [Mail API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [Calendar API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [Contacts API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [Tasks API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [Autenticação](https://docs.microsoft.com/graph/auth/auth-concepts)

## Licença

BUSL 1.1

## Contribuindo

Contribuições são bem-vindas! Leia nossas diretrizes de contribuição antes de enviar PRs.

## Suporte

Para issues e perguntas:
- GitHub Issues: [Criar uma issue](https://github.com/your-repo/idiomark/issues)
- Documentação: [Idiomark Docs](https://docs.idiomark.org)
