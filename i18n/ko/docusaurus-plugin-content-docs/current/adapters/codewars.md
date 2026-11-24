---
title: Codewars
sidebar_label: Codewars
---

# @idiomark/adapter-codewars

Idiomark 추출을 위한 Codewars 어댑터입니다. 완료한 챌린지와 사용자 통계를 가져옵니다.

## 사용법

```typescript
import { CodewarsAdapter } from '@idiomark/adapter-codewars'

const adapter = new CodewarsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 라이선스

BUSL 1.1
