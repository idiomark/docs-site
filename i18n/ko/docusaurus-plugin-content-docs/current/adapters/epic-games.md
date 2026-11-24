---
title: Epic-games
sidebar_label: Epic-games
---

# @idiomark/adapter-epic-games

Idiomark 추출을 위한 Epic Games 어댑터입니다. 게임 라이브러리 데이터를 가져옵니다.

**참고**: Epic Games는 Epic Games Launcher를 통한 복잡한 OAuth 인증을 요구합니다.

## 사용법

```typescript
import { EpicGamesAdapter } from '@idiomark/adapter-epic-games'

const adapter = new EpicGamesAdapter({
  accessToken: 'your-access-token'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 라이선스

BUSL 1.1
