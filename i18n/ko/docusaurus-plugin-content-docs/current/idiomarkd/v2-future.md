# IdiomarkD v2 - 진화 패턴 (향후 작업)

**상태:** 계획됨 - 미구현

이 문서는 git 히스토리를 통해 시간에 따른 코드 **진화**를 분석하기 위해 계획된 v2 기능을 설명합니다.

---

## v1 vs v2

| 기능 | v1 (현재) | v2 (계획됨) |
|---------|--------------|-------------|
| **입력** | 정적 코드 파일 | Git 히스토리, 커밋, PR |
| **분석** | 코드를 어떻게 작성하는가 | 코드를 어떻게 변경하는가 |
| **지표** | 함수 길이, 네이밍 | 체인지, PR 크기, 응답 시간 |
| **사용 사례** | 행동 프로필 | 진화 패턴 |

---

## 계획된 기능

### 1. 커밋 패턴 감지

개발자가 시간에 걸쳐 커밋을 어떻게 구성하는지입니다.

**지표:**
- **점진적 vs 빅뱅** - 작은 점진적 커밋 vs 하나로 뭉친 커밋
- **커밋 빈도** - 일/주당 커밋 수
- **시간대 패턴** - 언제 커밋하는가?
- **메시지 스타일** - 서술형 vs 간결한 커밋 메시지

**예시 패턴:**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. 체인지(Churn) 분석

개발자가 얼마나 자주 파일을 수정하는지입니다.

**지표:**
- **커밋당 변경된 파일** - 집중적 vs 산탄적
- **되돌리기 빈도** - 얼마나 자주 revert하는가
- **당일 재수정** - 나중에 고치는 패턴
- **파일 핫스팟** - 어떤 파일이 가장 많이 수정되는가

**예시 패턴:**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. PR/이슈 협업 스타일

개발자가 코드 리뷰와 이슈 추적에서 어떻게 상호작용하는지입니다.

**지표:**
- **PR 크기** - PR당 변경된 줄 수
- **리뷰 응답성** - 댓글에 응답하는 시간
- **셀프 리뷰 비율** - 자신의 PR을 직접 리뷰하는 빈도
- **Draft PR 빈도** - 공개하고 진행 vs 초안으로 시작

**예시 패턴:**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. 수정 소요 시간

개발자가 이슈와 버그를 얼마나 빨리 처리하는지입니다.

**지표:**
- **첫 응답까지의 시간** - 인지 속도
- **해결까지의 시간** - 완전한 수정 속도
- **버그 재오픈률** - 수정 품질
- **우선순위 이동** - 높은 영향도의 이슈를 먼저 처리하는가?

**예시 패턴:**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. 코드 리뷰 진화

리뷰 스타일이 시간에 따라 어떻게 변하는지입니다.

**지표:**
- **리뷰 철저함** - 시간에 따른 리뷰당 댓글 수
- **톤 변화** - 더 엄격해지는가, 덜 엄격해지는가?
- **자잘한 지적** - 자주 제기되는 문제
- **패턴 인식** - 반복되는 문제를 잡아내는가?

**예시 패턴:**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## 기술적 구현

### 필요한 의존성

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### 새로운 PEP: `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### API 엔드포인트

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## 데이터 소스

| 소스 | 접근 방법 | 제공하는 것 |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | 커밋 히스토리, 타임스탬프 |
| **Git Diff** | `git show` | 커밋당 파일 변경 |
| **GitHub API** | `/repos/{owner}/{repo}/pulls` | PR 메타데이터, 리뷰 |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | 이슈 활동 |

---

## 프라이버시 & 권한

**범위:** 공개 저장소의 **공개** 활동만 분석합니다.

**분석하지 않는 것:**
- 비공개 저장소 (인증 없이는 접근 불가)
- 삭제된 브랜치/PR (역사적 한계)
- 비공개 기여자의 커밋 내용
- 커밋 메시지의 민감한 데이터 (이메일, 토큰)

**옵트아웃:** 사용자는 특정 저장소나 기간을 제외할 수 있습니다.

---

## v1에서의 마이그레이션 경로

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## 타임라인

**목표:** v1 출시 및 검증 이후 (2026년 2분기)

**전제 조건:**
1. v1 API가 안정화되고 프로덕션에 배포됨
2. v1 행동 정확도에 대한 사용자 피드백
3. GitHub API 속도 제한 전략 검증 완료
4. git 히스토리 캐싱을 위한 스토리지 결정

---

## 함께 보기

- [v1 문서](./) - 현재 정적 분석 기능
- [API 참조](/packages/idiomarkd/API_REFERENCE)
- 연구 계획 (진행 중)
