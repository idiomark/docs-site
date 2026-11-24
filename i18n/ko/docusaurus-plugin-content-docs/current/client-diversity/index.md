---
sidebar_position: 1
title: 클라이언트 다양성
description: 모든 프로그래밍 언어로 Idiomark 클라이언트를 만들기
---

# 클라이언트 다양성

Idiomark는 다중 언어, 다중 구현 채택을 위해 설계되었습니다. 이 섹션은 모든 프로그래밍 언어로 규격에 부합하는 클라이언트를 만들기 위해 필요한 모든 것을 다룹니다.

## 왜 클라이언트 다양성인가요?

클라이언트 다양성은 건강한 프로토콜 생태계에 필수적입니다:

- **탈중앙화**: 여러 독립적인 구현이 단일 장애 지점을 방지합니다
- **복원력**: 한 클라이언트의 버그가 모든 사용자에게 영향을 주지 않습니다
- **혁신**: 서로 다른 팀이 서로 다른 접근 방식을 실험할 수 있습니다
- **신뢰**: 사용자는 자신의 가치와 요구사항에 맞는 클라이언트를 선택할 수 있습니다

## 빠른 시작

### 1. 스키마 확보

권위 있는 JSON Schema 정의는 `spec/` 디렉터리에 있습니다:

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. 파일 유효성 검사

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. 적합성(Conformance) 테스트 실행

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## 문서 섹션

### [프로토콜 사양](/format)

다음을 포함한 Idiomark 파일 형식의 필드별 상세 문서:
- 타입 정의
- 필수 vs 선택 필드
- 유효성 검사 규칙
- 다양한 언어의 예제

### 적합성 테스팅

공식 테스트 스위트 대비 구현을 검증하는 방법:
- 테스트 벡터 형식
- 적합성 스위트 실행
- 자신만의 테스트 러너 만들기

### 인증 프로그램

구현을 공식적으로 인증받으세요:
- 인증 등급 (Bronze, Silver, Gold)
- 제출 절차
- 인증된 클라이언트 레지스트리

### 구현 가이드

Idiomark 클라이언트를 만들기 위한 단계별 가이드:
- 언어별 예제
- 모범 사례
- 흔한 함정

## 현재 인증된 클라이언트

| 구현 | 언어 | 등급 | 저장소 |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | Official | [GitHub](https://github.com/idiomark/idiomarkengine) |

인증된 구현의 전체 레지스트리는 곧 제공될 예정입니다.

## 시작하기

1. [사양](/format) 읽기
2. 구현 가이드 따라하기
3. 적합성 스위트 실행
4. 인증 받기
