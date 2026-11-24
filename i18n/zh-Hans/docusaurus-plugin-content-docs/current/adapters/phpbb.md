---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

phpBB 适配器，用于 Idiomark 数据提取。通过网页抓取获取论坛帖子。

**注意**：phpBB 没有原生 API，因此本适配器使用网页抓取，在不同主题下可能会失效。

## 用法

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 许可证

BUSL 1.1
