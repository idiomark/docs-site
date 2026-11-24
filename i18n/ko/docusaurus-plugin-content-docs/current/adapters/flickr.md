---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Idiomark 추출을 위한 Flickr 어댑터입니다.

## 기능

- **사진**: 사용자 업로드와 메타데이터
- **댓글**: 토론과 참여
- **즐겨찾기**: 저장한 사진
- **앨범**: 정리된 사진 모음
- **그룹**: 커뮤니티 참여
- **태그**: 사진 메타데이터와 분류

## 인증

OAuth 1.0a와 키를 사용합니다.

## 레이트 리밋

- **요청**: 시간당 3,600회 (인증 시)
- **문서**: https://www.flickr.com/services/api/

## 사용법

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `photo` | 사용자 업로드 |
| `comment` | 토론과 참여 |
| `favorite` | 저장한 사진 |
| `album` | 사진 모음 |

## 라이선스

BUSL 1.1
