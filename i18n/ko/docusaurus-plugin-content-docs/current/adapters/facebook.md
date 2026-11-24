---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Idiomark 추출을 위한 Facebook 어댑터입니다. Graph API를 통해 포스트와 댓글을 가져옵니다.

## 인증

적절한 권한을 가진 OAuth 액세스 토큰이 필요합니다.

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## 라이선스

BUSL 1.1
