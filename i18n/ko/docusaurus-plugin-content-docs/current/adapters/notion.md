---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Idiomark(Personality Compute Protocol) 추출을 위한 Notion 어댑터입니다.

## 기능

- **사용자 프로필**: 기본 사용자 정보
- **페이지**: 제목과 내용이 포함된 모든 페이지
- **데이터베이스**: 구조화된 데이터 모음
- **페이지 콘텐츠**: 텍스트, 제목, 리스트, 할 일, 코드 블록을 포함한 전체 페이지 콘텐츠
- **데이터베이스 항목**: 데이터베이스에 저장된 항목 (저널링, 노트 등)
- **블록 콘텐츠**: 개별 콘텐츠 블록 (단락, 제목, 리스트, 콜아웃, 인용, 코드)

## 데이터 타입

| 데이터 타입 | 설명 | 성격 인사이트 |
|-----------|-------------|---------------------|
| Pages | 제목과 내용이 있는 문서 | 정리 스타일, 관심 주제 |
| Page Content | 전체 페이지 텍스트와 구조 | 글쓰기 스타일, 표현 패턴 |
| Databases | 구조화된 데이터 모음 | 구성 선호도 |
| Database Items | 개별 데이터베이스 항목 | 저널링 습관, 노트 작성 스타일 |
| Blocks | 콘텐츠 블록 (텍스트, 리스트, 할 일) | 커뮤니케이션 스타일, 작업 관리 |

## 인증

이 어댑터는 Notion API와의 OAuth2 인증을 사용합니다.

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### 액세스 토큰 발급

1. https://www.notion.so/my-integrations 에서 인테그레이션 생성
2. 액세스 토큰 획득 (Internal Integration Token)
3. 인테그레이션에 페이지/데이터베이스 공유

## 사용법

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## 레이트 리밋

Notion은 레이트 리밋을 적용합니다:
- **요청 한도**: 초당 3회 요청

이 어댑터는 자동 재시도가 포함된 레이트 리밋을 구현합니다.

## 성격 분석

Notion 어댑터는 다음에 대한 인사이트를 제공합니다:

- **글쓰기 스타일**: 언어 패턴, 어휘, 표현
- **구성**: 구조 선호 (페이지 대 데이터베이스, 계층 구조)
- **작업 관리**: 할 일 사용, 체크박스 패턴, 작업 완료
- **자기 성찰**: 저널링 빈도, 성찰의 깊이
- **계획**: 목표 설정, 프로젝트 계획 습관
- **창의성**: 다양한 콘텐츠 타입 사용, 창의적 표현
- **노트 작성**: 정보 구성, 지식 관리 스타일
- **관심사**: 페이지와 데이터베이스의 주제와 테마

## API 커버리지

| 엔드포인트 | 접근 | 데이터 타입 |
|----------|--------|-----------|
| `/users/me` | Profile | 사용자 프로필 |
| `/search` | Search | 페이지와 데이터베이스 |
| `/blocks/{id}/children` | Content | 페이지 콘텐츠 블록 |
| `/databases/{id}/query` | Database | 데이터베이스 항목 |

## 지원되는 콘텐츠 타입

어댑터는 다음에서 텍스트를 추출합니다:

- **텍스트 블록**: 단락과 일반 텍스트
- **제목**: H1, H2, H3 헤더 (계층 구조)
- **리스트**: 불릿 리스트와 번호 리스트
- **할 일**: 체크박스 항목 (작업 추적)
- **인용**: 블록 인용
- **콜아웃**: 강조된 콜아웃 박스
- **코드**: 언어 태그가 있는 코드 블록
- **토글**: 접을 수 있는 콘텐츠 섹션
- **구분선**: 페이지 구분자

## 제한사항

- 인테그레이션에 공유된 콘텐츠만 접근 가능
- 페이지/데이터베이스에 명시적으로 접근 권한을 부여해야 함
- 인테그레이션에 공유되지 않은 비공개 페이지는 접근 불가
- 대규모 워크스페이스에서는 레이트 리밋 때문에 신중한 사용이 필요
- 복잡한 중첩 콘텐츠는 여러 번의 API 호출이 필요할 수 있음

## 라이선스

BUSL 1.1

## 링크

- [Notion API Documentation](https://developers.notion.com/)
- [Idiomark Documentation](https://docs.idiomark.org)
