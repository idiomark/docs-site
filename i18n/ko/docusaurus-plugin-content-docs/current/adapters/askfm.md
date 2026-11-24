---
title: Askfm
sidebar_label: Askfm
---

# @idiomark/adapter-askfm

Idiomark 추출을 위한 Ask.fm 어댑터입니다. 웹 스크래핑을 통해 Q&A를 가져옵니다.

## 사용법

```typescript
import { AskfmAdapter } from '@idiomark/adapter-askfm'

const adapter = new AskfmAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
