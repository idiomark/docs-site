---
title: Wordpress
sidebar_label: Wordpress
---

# @idiomark/adapter-wordpress

Idiomark 추출을 위한 WordPress 어댑터입니다. REST API를 통해 WordPress 사이트의 포스트와 페이지를 가져옵니다.

## 기능

- **포스트**: 블로그 포스트와 아티클
- **페이지**: 정적 페이지
- **댓글**: 토론과 응답
- **미디어**: 이미지와 첨부 파일

## 인증

```typescript
import { WordPressAdapter } from '@idiomark/adapter-wordpress'

const adapter = new WordPressAdapter({
  siteUrl: 'https://example.com',
  username: 'api-user',
  appPassword: 'your-app-password'
})
```

## 사용법

```typescript
await adapter.authenticate()
const result = await adapter.getStructuredOutput({ limit: 50 })
```

## 라이선스

BUSL 1.1
