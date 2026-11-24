---
title: Goodreads
sidebar_label: Goodreads
---

# @idiomark/adapter-goodreads

Idiomark 추출을 위한 Goodreads 어댑터입니다. 독서 리뷰와 독서 활동을 가져옵니다.

**참고**: Goodreads API는 지원 중단(deprecated)되었습니다. 이 어댑터는 웹 스크래핑을 사용하며 예고 없이 작동이 중단될 수 있습니다.

## 사용법

```typescript
import { GoodreadsAdapter } from '@idiomark/adapter-goodreads'

const adapter = new GoodreadsAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
