---
title: Letterboxd
sidebar_label: Letterboxd
---

# @idiomark/adapter-letterboxd

Idiomark 추출을 위한 Letterboxd 어댑터입니다. 웹 스크래핑을 통해 영화 리뷰를 가져옵니다.

## 사용법

```typescript
import { LetterboxdAdapter } from '@idiomark/adapter-letterboxd'

const adapter = new LetterboxdAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
