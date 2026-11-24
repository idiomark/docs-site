---
title: Discourse
sidebar_label: Discourse
---

# @idiomark/adapter-discourse

Idiomark 추출을 위한 Discourse 어댑터입니다. API를 통해 포럼 게시물을 가져옵니다.

## 사용법

```typescript
import { DiscourseAdapter } from '@idiomark/adapter-discourse'

const adapter = new DiscourseAdapter({
  apiUrl: 'https://forum.example.com',
  username: 'username',
  apiKey: 'your-api-key' // optional
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 라이선스

BUSL 1.1
