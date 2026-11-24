---
title: Substack
sidebar_label: Substack
---

# @idiomark/adapter-substack

Idiomark 추출을 위한 Substack 어댑터입니다. RSS를 통해 뉴스레터 포스트를 가져옵니다.

## 사용법

```typescript
import { SubstackAdapter } from '@idiomark/adapter-substack'

const adapter = new SubstackAdapter({
  username: 'publication-name'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
