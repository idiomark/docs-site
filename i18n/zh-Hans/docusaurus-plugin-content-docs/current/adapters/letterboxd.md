---
title: Letterboxd
sidebar_label: Letterboxd
---

# @idiomark/adapter-letterboxd

Letterboxd 适配器，用于 Idiomark 数据提取。通过网页抓取获取影评。

## 用法

```typescript
import { LetterboxdAdapter } from '@idiomark/adapter-letterboxd'

const adapter = new LetterboxdAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
