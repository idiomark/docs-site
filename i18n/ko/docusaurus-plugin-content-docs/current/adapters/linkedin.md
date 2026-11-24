---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

Idiomark 추출을 위한 LinkedIn 어댑터입니다.

## 기능

- **사용자 프로필**: 직함, 요약, 전문 분야, 직책, 경력
- **포스트**: 미디어 첨부가 포함된 장문 콘텐츠
- **댓글**: 스레드형 토론
- **커넥션**: 전문 네트워크 연락처

## 인증

액세스 토큰으로 OAuth 2.0을 사용합니다.

## 레이트 리밋

- **요청**: 일일 500회 (엔드포인트에 따라 다름)
- **윈도우**: 일 단위
- **문서**: https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## 사용법

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 전문 정보가 포함된 사용자 프로필 |
| `post` | 리치 콘텐츠가 포함된 LinkedIn 포스트 |
| `comment` | 댓글과 토론 |

## 라이선스

BUSL 1.1
