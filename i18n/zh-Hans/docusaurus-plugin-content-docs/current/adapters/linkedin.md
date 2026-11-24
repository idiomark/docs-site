---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

LinkedIn 适配器，用于 Idiomark 数据提取。

## 功能特性

- **用户资料**：职业头衔、摘要、专长、职位、工作经历
- **帖子**：带媒体附件的长文内容
- **评论**：嵌套式讨论
- **人脉**：职业网络联系人

## 身份验证

使用 OAuth 2.0 与访问令牌。

## 速率限制

- **请求**：每天 500 次（因端点而异）
- **窗口**：按天
- **文档**：https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## 用法

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 包含职业信息的用户资料 |
| `post` | 富文本内容的 LinkedIn 帖子 |
| `comment` | 评论与讨论 |

## 许可证

BUSL 1.1
