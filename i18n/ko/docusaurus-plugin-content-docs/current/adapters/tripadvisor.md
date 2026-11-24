---
title: Tripadvisor
sidebar_label: Tripadvisor
---

# @idiomark/adapter-tripadvisor

Idiomark 추출을 위한 TripAdvisor 어댑터입니다. 웹 스크래핑을 통해 여행 리뷰를 가져옵니다.

## 사용법

```typescript
import { TripadvisorAdapter } from '@idiomark/adapter-tripadvisor'

const adapter = new TripadvisorAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
