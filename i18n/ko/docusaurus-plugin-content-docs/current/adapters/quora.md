---
title: Quora
sidebar_label: Quora
---

# @idiomark/adapter-quora

Idiomark 추출을 위한 Quora 어댑터입니다. 웹 스크래핑을 통해 답변을 가져옵니다.

## 사용법

```typescript
import { QuoraAdapter } from '@idiomark/adapter-quora'

const adapter = new QuoraAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
