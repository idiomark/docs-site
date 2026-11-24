---
title: Xenforo
sidebar_label: Xenforo
---

# @idiomark/adapter-xenforo

Idiomark 추출을 위한 XenForo 어댑터입니다. 웹 스크래핑을 통해 포럼 게시물을 가져옵니다.

**참고**: XenForo는 사용자 포스트에 대한 공개 API가 없으므로, 이 어댑터는 웹 스크래핑을 사용합니다.

## 사용법

```typescript
import { XenforoAdapter } from '@idiomark/adapter-xenforo'

const adapter = new XenforoAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
