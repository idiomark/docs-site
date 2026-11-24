---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Epic Games 适配器，用于 Idiomark 数据提取。获取游戏库数据。

**注意**：Epic Games 需要通过 Epic Games 启动器进行复杂的 OAuth 身份验证。

## 用法

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 许可证

BUSL 1.1
