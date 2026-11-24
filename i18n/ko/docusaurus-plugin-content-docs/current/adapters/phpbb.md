---
title: Phpbb
sidebar_label: Phpbb
---

# @idiomark/adapter-phpbb

Idiomark 추출을 위한 phpBB 어댑터입니다. 웹 스크래핑을 통해 포럼 게시물을 가져옵니다.

**참고**: phpBB는 네이티브 API가 없으므로, 이 어댑터는 웹 스크래핑을 사용하며 테마에 따라 작동이 중단될 수 있습니다.

## 사용법

```typescript
import { PhpbbAdapter } from '@idiomark/adapter-phpbb'

const adapter = new PhpbbAdapter({
  forumUrl: 'https://forum.example.com',
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
