---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Gmail 适配器，用于 Idiomark。本适配器从 Gmail 账户中提取邮件通信、会话串、草稿和组织模式，用于个性分析。

## 功能特性

- **邮件提取**：获取已发送邮件、已接收邮件和草稿
- **会话串分析**：分析邮件会话串中的对话模式
- **标签组织**：提取用户自定义标签，用于分析组织偏好
- **个性信号**：检测沟通模式、写作风格和互动偏好
- **OAuth2 身份验证**：与 Gmail API 的安全身份验证
- **速率限制**：遵守 Gmail 每天 250 个配额单位的限制

## 安装

```bash
pnpm install @idiomark/adapter-gmail
```

## 身份验证

本适配器需要 Gmail OAuth2 访问令牌。你需要：

1. 在 [Google Cloud Console](https://console.cloud.google.com/) 创建项目
2. 启用 Gmail API
3. 创建 OAuth 2.0 凭据
4. 获取访问令牌

### 配置 OAuth2

请按照 [Gmail API 身份验证指南](https://developers.google.com/gmail/api/quickstart/nodejs) 配置 OAuth2 身份验证。

## 用法

### 基本用法

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// 使用 OAuth2 访问令牌初始化
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// 身份验证（可选 - 首次请求时会自动进行）
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// 获取用于个性分析的数据
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// 规范化内容
const normalized = content.map(item => adapter.normalize(item))
```

### 高级用法

```typescript
// 获取特定类型的内容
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

// 提取个性信号
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### 解析邮件内容

```typescript
// 解析单封邮件以进行详细分析
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## API 参考

### GmailAdapter

#### 构造函数

```typescript
constructor(auth: GmailAuth)
```

**参数：**
- `auth.accessToken`：用于 Gmail API 的 OAuth2 访问令牌
- `auth.userId`：用户 ID（默认：`'me'`，表示已认证用户）

#### 方法

##### `authenticate()`

与 Gmail 进行身份验证并获取用户资料。

```typescript
async authenticate(): Promise<boolean>
```

**返回：** 认证成功返回 `true`，否则返回 `false`

##### `fetchData(options)`

获取用于个性分析的所有相关数据。

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**参数：**
- `options.limit`：最多获取的条目数（默认：100）
- `options.startDate`：过滤邮件的起始日期
- `options.endDate`：过滤邮件的结束日期
- `options.includeReplies`：是否包含已接收邮件（默认：true）

**返回：** 原始内容条目数组

##### `fetchMessages(options)`

按可选查询条件获取邮件。

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**查询示例：**
- `in:sent` - 已发送文件夹中的邮件
- `in:inbox` - 收件箱中的邮件
- `is:unread` - 未读邮件
- `has:attachment` - 带附件的邮件
- `from:example@gmail.com` - 来自特定发件人的邮件
- `subject:important` - 主题包含特定关键词的邮件

##### `fetchThreads(options)`

获取邮件会话串用于对话分析。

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

获取草稿邮件。

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

获取所有用户自定义标签。

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

解析 Gmail 邮件并提取结构化内容。

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**返回：** 解析后的内容，包括：
- `from`：发件人邮箱地址
- `to`：收件人邮箱地址
- `cc`：抄送收件人
- `bcc`：密送收件人
- `subject`：邮件主题
- `bodyPlain`：纯文本正文
- `bodyHtml`：HTML 正文
- `date`：发送日期
- `signature`：检测到的邮件签名
- `attachments`：附件信息

##### `extractPersonalitySignals(messages, threads)`

从 Gmail 内容中提取个性信号。

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**返回：** 个性信号，包括：
- `communicationPatterns`：回复时间、邮件频率、时间偏好
- `writingStyle`：问候/结束语模式、正式程度、典型篇幅
- `interactionPatterns`：收件人、回复/转发频率
- `topicPreferences`：常见主题、关键词、领域

##### `healthCheck()`

检查适配器健康状态与 API 连通性。

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

获取当前指标与配额使用情况。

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

重置缓存数据。

```typescript
async reset(): Promise<void>
```

##### `dispose()`

释放资源。

```typescript
async dispose(): Promise<void>
```

## 检测到的个性信号

### 沟通模式

- **邮件频率**：用户发送邮件的频率
- **时间段偏好**：通常在什么时间发送邮件
- **星期偏好**：哪几天最活跃
- **平均回复时间**：回复邮件所需的时间

### 写作风格

- **问候模式**：常用问候语（Hi、Hello、Dear 等）
- **结束语模式**：常用结束语（Regards、Thanks 等）
- **签名使用**：检测到的邮件签名
- **正式程度**：正式、随意或混合
- **典型篇幅**：邮件长度的最小值、最大值和平均值

### 互动模式

- **直接收件人**：经常直接发送邮件的对象
- **抄送对象**：经常被抄送的人
- **回复频率**：回复邮件 vs 主动发起邮件的频率
- **转发频率**：转发邮件的频率
- **会话发起**：用户是发起对话还是加入对话

### 主题偏好

- **主题**：常见的邮件主题
- **常用关键词**：频繁使用的词语
- **域名**：经常联系的组织的邮箱域名

## 速率限制

Gmail API 的配额限制为**每个用户每天 250 个配额单位**。不同操作消耗的配额不同：

| 操作 | 配额消耗 |
|-----------|------------|
| 获取单封邮件 | 1 |
| 列出邮件 | 1-100 |
| 获取会话串 | 10 |
| 列出会话串 | 1-100 |
| 获取草稿 | 5 |
| 列出草稿 | 1-100 |
| 获取附件 | 5 |
| 获取标签 | 1 |

本适配器自动跟踪配额使用情况，并在接近限制时发出警告。如果配额耗尽，你需要等到（太平洋时间）午夜配额重置。

## 错误处理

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

## 类型

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // 默认：'me'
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

完整结构请参见上文"检测到的个性信号"部分。

## Gmail 查询参考

适配器支持 Gmail 的搜索语法来过滤邮件：

| 查询 | 描述 |
|-------|-------------|
| `in:sent` | 已发送文件夹中的邮件 |
| `in:inbox` | 收件箱中的邮件 |
| `is:unread` | 未读邮件 |
| `is:read` | 已读邮件 |
| `is:starred` | 已加星标的邮件 |
| `has:attachment` | 带附件的邮件 |
| `from:email@example.com` | 来自特定发件人 |
| `to:email@example.com` | 发给特定收件人 |
| `subject:keyword` | 主题包含关键词 |
| `after:YYYY/MM/DD` | 特定日期之后 |
| `before:YYYY/MM/DD` | 特定日期之前 |
| `label:label-name` | 带特定标签的邮件 |

更多搜索运算符请参见 [Gmail 搜索运算符文档](https://support.google.com/mail/answer/7190)。

## 隐私与安全

- 本适配器需要 OAuth2 身份验证 - 切勿共享访问令牌
- 邮件内容可能包含敏感信息
- 在分析他人邮件之前务必获得适当同意
- 存储前考虑对敏感信息进行匿名化或脱敏
- 遵守适用的隐私法律（GDPR、CCPA 等）

## 参与贡献

欢迎贡献！详情请阅读主仓库的 [Idiomark 贡献指南](../contributing.md)。

## 许可证

BUSL 1.1

## 链接

- [Gmail API 文档](https://developers.google.com/gmail/api/guides/)
- [Gmail API 参考](https://developers.google.com/gmail/api/reference/rest)
- [Idiomark 文档](../)
- [适配器开发指南](../adapter-framework.md)
