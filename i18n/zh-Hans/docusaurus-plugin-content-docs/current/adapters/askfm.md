---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Ask.fm 适配器，用于 Idiomark 数据提取。通过网页抓取获取问答内容。

## 用法

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
