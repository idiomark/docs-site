---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Substack 适配器，用于 Idiomark 数据提取。通过 RSS 获取 newsletter 文章。

## 用法

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
