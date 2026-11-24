---
title: Signal
sidebar_label: Signal
---

# Idiomark Signal 适配器

一个 Idiomark（个性采集协议）适配器，用于从 Signal Desktop 的本地 SQLite 数据库中提取个性信号。

## 概述

Signal 没有提供公开 API，因此本适配器直接读取 Signal Desktop 使用的本地 SQLite 数据库。这样可以基于以下内容进行全面的个性分析：

- 消息内容和时间模式
- 沟通风格和消息长度
- 表情反应和响应模式
- 引用/回复行为
- 群聊 vs 单聊的动态
- 编辑行为和消息润色
- 表情符号使用模式

## 前提条件

### 安装 Signal Desktop

你必须安装 [Signal Desktop](https://signal.org/download/) 并与你的 Signal 账号同步。适配器从 Signal Desktop 创建的本地数据库文件中读取数据。

### 数据库位置

Signal Desktop 将其 SQLite 数据库存储在以下位置：

| 平台 | 路径 |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## 安装

```bash
npm install @idiomark/adapter-signal
# 或者
pnpm add @idiomark/adapter-signal
# 或者
yarn add @idiomark/adapter-signal
```

### 依赖

本适配器使用 `better-sqlite3` 访问数据库，该库需要原生编译。你可能需要安装构建工具：

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## 用法

### 基本用法

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// 查找默认的 Signal 数据库路径
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// 创建适配器实例
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // 可选：你的手机号
})

// 身份验证（验证数据库文件）
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// 获取消息和会话
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// 规范化内容用于 Idiomark 分析
const normalized = content.map(c => adapter.normalize(c))

// 提取个性信号
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// 获取结构化输出
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// 清理资源
await adapter.dispose()
```

### 使用便捷函数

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

### 获取数据库信息

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// 自动检测数据库
const dbPath = findSignalDatabasePath()

// 获取数据库信息
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## 获取选项

```typescript
interface SignalFetchOptions {
  // 包含单聊（一对一对话）
  includeDirectMessages?: boolean  // 默认：true

  // 包含群聊会话
  includeGroupMessages?: boolean   // 默认：true

  // 包含快拍（Story）回复
  includeStories?: boolean         // 默认：false

  // 在数据中包含表情反应
  includeReactions?: boolean        // 默认：true

  // 包含附件元数据
  includeAttachments?: boolean      // 默认：true

  // 包含引用/回复信息
  includeQuotes?: boolean           // 默认：true

  // 包含消息编辑
  includeEdits?: boolean            // 默认：true

  // 每个会话的最大消息数
  maxMessagesPerConversation?: number  // 默认：1000

  // 按会话 ID 过滤
  conversationIds?: string[]

  // 按日期范围过滤
  startDate?: Date
  endDate?: Date

  // 最小消息长度（用于过滤噪音）
  minMessageLength?: number         // 默认：1

  // 包含已过期/阅后即焚的消息
  includeExpiredMessages?: boolean  // 默认：false
}
```

## 输出结构

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // 消息文本数组
  metadata: {
    sampleSize: number              // 内容条目总数
    timeframe: {
      from: string                  // ISO 日期字符串
      to: string                    // ISO 日期字符串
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

## 提取的个性信号

适配器提取以下个性信号：

### 语音表达
- **表情符号使用**：使用表情符号的频率和类型
- **常用短语**：重复出现的 2-3 词短语
- **消息模式**：长度、时间和结构

### 沟通风格
- **消息数量**：发送/接收的消息总数
- **回复行为**：引用/回复的频率
- **编辑频率**：消息被润色的频率
- **反应模式**：发出和收到表情反应的情况

### 兴趣与社交动态
- **话题**：常见的讨论主题
- **联系人**：最常联系的人
- **活跃模式**：该用户最活跃的时间

## 错误处理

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

## PlatformAdapter 实现

本适配器实现了完整的 `PlatformAdapter` 接口：

- **authenticate()**：验证数据库文件存在且可访问
- **fetchData(options)**：检索消息、会话和资料数据
- **normalize(raw)**：将原始 Signal 内容转换为 Idiomark 格式
- **healthCheck()**：检查数据库连通性
- **reset()**：清除缓存并重新打开连接
- **dispose()**：关闭数据库连接
- **getMetrics()**：返回适配器统计信息

## 隐私注意事项

**重要**：本适配器从你的本地 Signal 数据库读取个人通信数据。请注意：

1. **敏感内容**：消息可能包含个人、私密或敏感信息
2. **联系人信息**：联系人的电话号码和姓名可被访问
3. **媒体元数据**：包含共享媒体的相关信息
4. **数据库锁定**：读取期间可能需要关闭 Signal Desktop

### 建议

- 只分析你有权访问的数据
- 考虑个性分析的伦理影响
- 安全地存储生成的 Idiomark 文件
- 未经同意不要分享原始消息内容

## 故障排查

### 找不到数据库

```
Error: Signal database not found at /path/to/db.sqlite
```

**解决方案**：确保 Signal Desktop 已安装且至少使用过一次。检查数据库路径是否与你平台上的实际路径一致。

### 数据库被锁定

```
Error: Database is locked
```

**解决方案**：运行适配器前关闭 Signal Desktop，或者复制数据库文件后再读取副本。

### 原生模块构建错误

```
Error: Cannot find module 'better-sqlite3'
```

**解决方案**：重新构建原生依赖：

```bash
npm rebuild better-sqlite3
```

### 找不到消息

如果没有返回任何消息，请检查：
1. 数据库文件来自正确的 Signal Desktop 安装
2. 你的 Signal 账号中有消息（新安装的账号可能为空）
3. 日期范围过滤包含了实际的消息日期

## 许可证

BUSL 1.1 - 详见 LICENSE 文件

## 参与贡献

欢迎贡献！提交 PR 前请先阅读贡献指南。

## 相关包

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - Idiomark 核心协议类型和工具
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Idiomark 提取 CLI 工具

## 支持

如有问题、疑问或想参与贡献，请访问 [Idiomark 仓库](https://github.com/idiomark/idiomarkengine)。
