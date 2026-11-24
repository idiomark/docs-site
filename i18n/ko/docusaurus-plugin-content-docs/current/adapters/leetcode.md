---
title: Leetcode
sidebar_label: Leetcode
---

# @idiomark/adapter-leetcode

Idiomark 추출을 위한 LeetCode 어댑터입니다. GraphQL API를 통해 해결한 문제를 가져옵니다.

## 사용법

```typescript
import { LeetcodeAdapter } from '@idiomark/adapter-leetcode'

const adapter = new LeetcodeAdapter({
  username: 'username'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 100 })
```

## 라이선스

BUSL 1.1
