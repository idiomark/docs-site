---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Quora 适配器，用于 Idiomark 数据提取。通过网页抓取获取回答内容。

## 用法

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
