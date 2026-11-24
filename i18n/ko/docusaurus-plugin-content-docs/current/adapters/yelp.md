---
title: Yelp
sidebar_label: Yelp
---

# @idiomark/adapter-yelp

Idiomark 추출을 위한 Yelp 어댑터입니다. Yelp Fusion API를 통해 리뷰를 가져옵니다.

## 사용법

```typescript
import { YelpAdapter } from '@idiomark/adapter-yelp'

const adapter = new YelpAdapter({
  apiKey: 'your-api-key',
  userId: 'your-user-id'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
