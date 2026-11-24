---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

Outlook/Microsoft 365 适配器，用于 [Idiomark](https://github.com/your-repo/idiomark)。本适配器通过 Microsoft Graph API 从 Microsoft 365 获取数据，用于个性分析。

## 功能特性

- **邮件分析**：获取带完整内容和元数据的已发送、已接收和草稿邮件
- **日历洞察**：检索日历事件、会议和预约
- **联系人网络**：导入包含职业和个人信息的联系人
- **任务管理**：分析 Outlook 任务和 Microsoft Todo 条目
- **丰富元数据**：提取类别、标记、重要性级别等

## 个性信号

本适配器从以下方面提取个性相关数据：

### 邮件写作风格
- **正式程度**：字数、句子结构和标点符号模式
- **回复模式**：邮件频率、回复时间和会话串行为
- **语气分析**：主题行、问候语和落款
- **组织习惯**：文件夹、类别和规则的使用

### 日历组织
- **规划跨度**：事件提前多长时间安排
- **时间偏好**：偏好的会议时间和日期
- **会议模式**：一对一 vs 群组会议的频率
- **守时性**：会议出席和响应模式

### 任务管理
- **完成率**：已完成任务与活跃任务的比例
- **优先级处理**：高/中/低优先级任务的分布
- **执行力**：任务时效与逾期模式
- **组织风格**：类别和提醒的使用

### 沟通偏好
- **直接程度**：邮件长度和复杂度
- **网络规模**：联系人数量与分布
- **职业 vs 个人**：工作与个人关系的平衡
- **响应速度**：平均响应时间

## 安装

```bash
npm install @idiomark/adapter-outlook
# 或者
pnpm add @idiomark/adapter-outlook
# 或者
yarn add @idiomark/adapter-outlook
```

## 身份验证

本适配器使用 OAuth 2.0 访问令牌与 Microsoft Graph API 进行身份验证。

### 获取访问令牌

1. **注册你的应用**：在 [Azure Portal](https://portal.azure.com/)
   - 进入 Azure Active Directory > App registrations
   - 创建新的注册
   - 记录应用程序（客户端）ID

2. **配置 API 权限**：
   - 添加 Microsoft Graph 权限
   - 委托权限（用于用户数据）：
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - 或者用于服务间调用的应用程序权限

3. **获取访问令牌**，使用你偏好的 OAuth 流程：
   - 授权码流程（推荐用于 Web 应用）
   - 客户端凭据流程（用于后台服务）
   - 设备码流程（用于 CLI 工具）

### 使用适配器

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // 将自动获取
  tenantId: 'optional-tenant-id'  // 用于多租户场景
})

// 身份验证
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## 用法

### 基本用法

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// 使用默认选项获取数据
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// 提取带个性洞察的原始文本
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

### 高级选项

```typescript
const options: OutlookFetchOptions = {
  // 常规选项
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook 特有选项
  includeSentEmails: true,      // 获取已发送邮件
  includeReceivedEmails: true,   // 获取已接收邮件
  includeCalendar: true,         // 获取日历事件
  includeContacts: true,         // 获取联系人
  includeTasks: true,            // 获取 Outlook 任务
  includeTodo: true,             // 获取 Microsoft Todo 条目
  includeDrafts: false,          // 包含草稿邮件
  folderNames: [],               // 特定邮件文件夹
  categories: []                 // 按类别过滤
}

const data = await adapter.fetchData(options)
```

### 单独获取数据

你也可以获取特定类型的数据：

```typescript
// 仅获取已发送邮件
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 获取日历事件
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 获取联系人
const contacts = await adapter.fetchContacts({
  limit: 200
})

// 获取任务
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 获取收件箱规则（组织模式）
const rules = await adapter.fetchInboxRules()

// 获取类别（用户如何组织信息）
const categories = await adapter.fetchCategories()
```

### 健康检查

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### 获取指标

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

## 返回的数据

每个数据条目包括：

- **id**: 唯一标识符
- **type`: 内容类型（email、event、contact、task、todo）
- **text**: 用于分析的文本内容
- **created_at**: 创建时间戳
- **author**: 作者信息
- **metrics**: 互动指标（如果可用）
- **metadata**: 平台特定的元数据

### 邮件元数据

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

### 事件元数据

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // 分钟
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### 任务元数据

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

## 个性洞察

适配器自动计算个性洞察：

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

## 速率限制

Microsoft Graph API 的速率限制较为宽松：
- **委托权限**：每 10 分钟 20,000 次请求
- **应用程序权限**：每 10 分钟 10,000 次请求

本适配器通过以下方式自动处理速率限制：
- 接近限制时进行请求节流
- 按指数退避自动重试
- 正确处理 429（请求过多）响应

## 错误处理

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // 处理认证错误
  } else if (error.message.includes('rate limit')) {
    // 适配器会自动处理这种情况
  } else {
    console.error('Error:', error)
  }
}
```

## API 参考

### `OutlookAdapter`

#### 构造函数

```typescript
constructor(auth: OutlookAuth)
```

#### 方法

- **`authenticate(): Promise<boolean>`** - 与 Microsoft Graph API 进行身份验证
- **`fetchData(options): Promise<RawContent[]>`** - 获取所有数据
- **`normalize(raw): NormalizedContent`** - 将内容规范化为标准格式
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - 提取带个性洞察的文本
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - 获取用户资料
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - 获取已发送邮件
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - 获取已接收邮件
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - 获取草稿邮件
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - 获取日历事件
- **`fetchContacts(options): Promise<OutlookContact[]>`** - 获取联系人
- **`fetchTasks(options): Promise<OutlookTask[]>`** - 获取任务
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - 获取待办事项
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - 获取收件箱规则
- **`fetchCategories(): Promise<OutlookCategory[]>`** - 获取类别
- **`healthCheck(): Promise<object>`** - 检查适配器健康状态
- **`getMetrics(): object`** - 获取使用指标
- **`reset(): Promise<void>`** - 重置缓存数据
- **`dispose(): Promise<void>`** - 释放资源

## 类型定义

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

## 示例

### 示例 1：分析邮件写作风格

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// 仅获取已发送邮件用于写作风格分析
const emails = await adapter.fetchSentEmails({ limit: 200 })

// 计算写作指标
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### 示例 2：日历组织分析

```typescript
// 获取过去一年的日历事件
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// 分析会议模式
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### 示例 3：任务完成率

```typescript
// 获取任务
const tasks = await adapter.fetchTasks({ limit: 100 })

// 计算完成率
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Microsoft Graph API 文档

- [Microsoft Graph API 概述](https://docs.microsoft.com/graph/overview)
- [邮件 API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [日历 API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [联系人 API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [任务 API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [身份验证](https://docs.microsoft.com/graph/auth/auth-concepts)

## 许可证

BUSL 1.1

## 参与贡献

欢迎贡献！提交 PR 前请先阅读贡献指南。

## 支持

如有问题和疑问：
- GitHub Issues：[创建 issue](https://github.com/your-repo/idiomark/issues)
- 文档：[Idiomark 文档](https://docs.idiomark.org)
