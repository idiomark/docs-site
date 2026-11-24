---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Stack Exchange 适配器，用于 Idiomark（个性压缩协议）。从 Stack Exchange 网络（Stack Overflow、Super User 等）提取用户个性数据，包括提问、回答、评论和声望（reputation）。

## 功能特性

- **用户资料**：声望、徽章、账号统计
- **提问**：标题、描述、标签、投票、回答
- **回答**：代码解决方案、讲解、采纳状态
- **评论**：技术讨论和澄清说明

## 身份验证

使用 API 密钥或 OAuth 2.0 身份验证。

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // 可选
  accessToken: 'your_access_token', // 可选
  accountId: 'user_account_id',
  site: 'stackoverflow' // 默认值，支持全部 170+ 站点
})

await adapter.authenticate()
```

## 速率限制

Stack Exchange 强制实施配额限制：
- **每天 300 次请求**（基于 IP）
- 带访问令牌的已认证应用可享有更高限额

适配器跟踪配额使用情况，并在接近限制时发出警告。

## 用法

```typescript
// 获取所有用户数据
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// 提取原始文本用于分析
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 用户声望、徽章和统计 |
| `question` | 带标签、投票和回答的提问 |
| `answer` | 带代码和采纳状态的回答 |
| `comment` | 技术评论与讨论 |

## 支持的站点

本适配器适用于全部 170+ 个 Stack Exchange 站点：
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- 以及 160+ 更多站点

## API 文档

- [Stack Exchange API](https://api.stackexchange.com/)
- [Stack Exchange API 文档](https://api.stackexchange.com/docs)

## 许可证

BUSL 1.1
