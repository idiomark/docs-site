---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

WhatsApp 适配器，用于 Idiomark（个性压缩协议）系统。本适配器从 WhatsApp 聊天导出中提取个性相关数据，包括消息内容、时间戳、沟通模式和群组互动。

## 关于 WhatsApp 访问

WhatsApp **没有**提供访问聊天记录的公开 API。本适配器支持多种变通方案：

1. **邮件聊天导出**（推荐）- 直接从 WhatsApp 导出聊天
2. **数据库导出** - 使用第三方工具从 WhatsApp 备份中提取
3. **未来：会话文件** - 使用 whatsapp-web.js 或类似库（计划中）

## 安装

```bash
npm install @idiomark/adapter-whatsapp
```

## 获取你的聊天数据

### 方法 1：邮件聊天导出（推荐）

导出 WhatsApp 聊天记录最简单的方式：

1. 在手机上打开 WhatsApp
2. 打开你想导出的聊天
3. 点击三点菜单（Android）或聊天名称（iOS）
4. 选择 **更多** 或 **聊天信息**
5. 选择 **导出聊天**
6. 选择 **不含媒体**（推荐用于个性分析）
7. 将文件通过邮件发送给自己，或保存到云存储

导出的将是一个 `.txt` 文件，消息格式如下：
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### 方法 2：多次导出

为了获得更好的个性分析效果，请导出多个对话：
- 与亲密朋友/家人的私聊
- 你活跃参与的群聊
- 工作/职业相关的对话

将所有导出的 `.txt` 文件放在同一个目录中。

### 方法 3：数据库导出（高级）

使用 [WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) 或类似工具：

1. 从手机备份你的 WhatsApp 数据
2. 使用工具将消息提取为 JSON 格式
3. 保存导出文件供本适配器使用

*注意：数据库导出支持计划在未来的更新中提供。*

## 用法

### 基本用法 - 单个聊天导出

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// 身份验证（加载并解析导出文件）
await adapter.authenticate()

// 使用默认选项获取所有消息
const content = await adapter.fetchData()

// 提取原始文本用于个性分析
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### 高级用法 - 多个聊天目录

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // 包含 .txt 文件的目录
})

await adapter.authenticate()

// 使用自定义选项获取数据
const content = await adapter.fetchData({
  limit: 500,              // 最大消息数
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// 获取统计信息
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### 分析沟通模式

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// 访问个性相关模式
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### 处理特定数据

```typescript
// 获取所有聊天
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// 获取所有联系人
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// 获取特定聊天的消息
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// 仅获取你发送的消息
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## 数据来源

适配器从以下方面提取个性信号：

### 1. 消息内容
- 你发送的所有消息的文本内容
- 语言模式和词汇
- 情感表达（表情符号、感叹号）
- 提问式 vs 陈述式表达
- 缩写和俚语的使用

### 2. 时间模式
- 你最活跃的时段
- 星期偏好
- 消息频率随时间的变化
- 响应时间（在群聊场景中）

### 3. 沟通风格
- 平均消息长度
- 表情符号使用的频率和类型
- 标点符号模式
- 提问行为
- 回复/转发行为

### 4. 社交模式
- 活跃对话数量
- 群聊 vs 单聊比例
- 每个联系人的沟通量
- 聊天发起模式

### 5. 个人资料信息
- 状态消息
- 关于/个人简介文本
- 头像选择（仅元数据）

## 检测到的个性信号

适配器捕捉以下个性相关信号：

### 沟通风格
- **直接程度**：直接陈述 vs 提问的比例
- **表达性**：表情符号使用频率
- **正式程度**：缩写使用、句子结构
- **情感基调**：感叹号、情感词汇

### 时间模式
- **作息类型**：早起型/夜猫型（基于消息时间）
- **规律性**：规律的消息模式 vs 零星发送
- **响应性**：消息回复模式

### 社交行为
- **外向性**：对话数量、消息量
- **群体倾向**：单聊 vs 群聊偏好
- **主动性**：发起对话 vs 回应对方

### 内容模式
- **话题**：来自使用的词语和短语
- **自我披露**：个人信息的分享
- **支持性**：鼓励性回复、有帮助的消息

## 导出格式支持

### 支持的格式

| 格式 | 扩展名 | 状态 | 备注 |
|--------|-----------|--------|-------|
| 邮件聊天导出 | `.txt` | ✅ 支持 | 主要方式 |
| JSON 数据库导出 | `.json` | 🚧 计划中 | v1.1 提供 |
| Crypt12 备份 | `.db` | 🚧 计划中 | v1.2 提供 |
| whatsapp-web.js 会话 | `.json` | 🚧 计划中 | v2.0 提供 |

### WhatsApp 导出文件格式

适配器期望标准的 WhatsApp 邮件导出格式：

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**关键特性：**
- 日期格式：M/D/YY 或 M/D/YYYY
- 时间格式：H:MM:SS AM/PM
- 作者名后跟冒号
- 系统消息会被自动过滤

## 配置选项

### 身份验证类型

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // local-export 使用：文件或目录路径
  sessionPath?: string     // session-file 使用：已保存会话的路径
  phoneNumber?: string     // qr-code/paired 使用：要关联的手机号
  clientId?: string        // 可选：会话标识符
}
```

### 获取选项

```typescript
interface FetchOptions {
  limit?: number           // 最多获取的消息数
  startDate?: Date         // 日期范围起始
  endDate?: Date           // 日期范围结束
  includeReplies?: boolean // 包含引用/回复的消息
}
```

## 输出格式

### 原始内容结构

每条消息会被转换为：

```typescript
{
  id: string              // 唯一消息 ID
  type: 'message' | 'reply'
  text: string            // 消息文本内容
  created_at: string      // ISO 时间戳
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

### 适配器输出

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

## 错误处理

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

## 示例

### 完整个性提取

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // 获取最近 6 个月的消息
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // 使用 Idiomark 提取器进行分析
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

### 对比沟通风格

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

### 分析随时间变化的聊天活跃度

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // 按一天中的小时分组
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

 // 找出高峰时段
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

## API 参考

### 方法

| 方法 | 描述 |
|--------|-------------|
| `authenticate()` | 加载并验证导出数据 |
| `fetchData(options)` | 以 RawContent 形式获取消息 |
| `normalize(raw)` | 转换为 NormalizedContent |
| `extractRawText(options)` | 获取文本 + 沟通模式 |
| `getChats()` | 获取所有会话元数据 |
| `getContacts()` | 获取所有联系人 |
| `getChatMessages(chatId)` | 获取特定聊天的消息 |
| `getMyMessages()` | 仅获取用户发送的消息 |
| `getStatistics()` | 获取整体统计信息 |
| `healthCheck()` | 检查适配器状态 |
| `reset()` | 清除缓存数据 |
| `dispose()` | 清理资源 |

## 限制

1. **无实时访问**：仅支持导出的数据，不能连接实时 WhatsApp
2. **需要手动导出**：用户必须手动导出聊天
3. **不含媒体**：不分析媒体文件（仅文本）
4. **单向分析**：目前仅分析你发送的消息，不分析收到的消息
5. **响应时间**：准确的响应时间计算需要连续的消息
6. **加密**：端到端加密意味着无法进行服务端访问

## 隐私与安全

- 所有处理都在你的本机本地完成
- 不会向外部服务器发送任何数据
- 导出文件仅包含你自己的消息（你已将这些消息分享给了联系人）
- 分析前考虑移除敏感信息
- 尊重聊天中其他人的隐私

## 路线图

### v1.1（计划中）
- JSON 数据库导出格式支持
- 联系人分组与关系分析
- 情感分析集成

### v1.2（计划中）
- Crypt12 备份文件支持
- 多语言检测
- 主题聚类

### v2.0（未来）
- whatsapp-web.js 集成实现实时访问
- 实时监控
- 群组专项分析
- 机器人检测

## 参与贡献

欢迎贡献！感兴趣的领域：
- 更多导出格式的解析器
- 增强的模式检测算法
- 特定语言分析的改进
- 大型导出文件的性能优化

贡献指南请参见 Idiomark 主仓库。

## 许可证

BUSL 1.1

## 链接

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [WhatsApp 导出指南](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)（未来集成）

## 致谢

本适配器与标准的 WhatsApp 邮件导出格式配合使用。WhatsApp 是 WhatsApp Inc. 的商标。
