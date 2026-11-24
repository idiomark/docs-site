# Idiomark - 운영 런북

> **마지막 업데이트**: 2026-02-11
> **유지보수**: 운영 팀
> **온콜**: @idiomark-on-call

:::note 예정된 도구

이 페이지에서 설명하는 `idiomark-ops` 운영 CLI는 **계획 단계로 아직 출시되지 않았습니다**. 아래 명령어는 목표 인터페이스를 문서화한 것입니다.

:::


## 목차

1. [개요](#overview)
2. [알림 및 모니터링](#alerting--monitoring)
3. [인시던트 대응](#incident-response)
4. [일반 운영](#common-operations)
5. [배포](#deployment)
6. [스케일링 절차](#scaling-procedures)
7. [백업 및 복구](#backup--recovery)
8. [보안 인시던트](#security-incidents)

---

## 개요 {#overview}

이 런북은 Idiomark 인프라의 운영 절차를 담고 있습니다. 프로덕션 인시던트에 대응하는 온콜 엔지니어를 위해 설계되었습니다.

### 인프라 구성 요소

| 구성 요소 | 용도 | 소유자 |
|------------|-----------|--------|
| **Web API** | 추출 및 분석 엔드포인트 | 백엔드 팀 |
| **Worker Pool** | 비동기 작업 처리 | 플랫폼 팀 |
| **Cache Layer** | Redis 캐싱 | 데이터 팀 |
| **Database** | 메타데이터 저장 | 데이터 팀 |
| **CDN** | 정적 자산 전달 | 인프라 팀 |
| **Monitoring** | 메트릭과 알림 | SRE 팀 |

### 환경

| 환경 | URL | 용도 |
|-------------|------|---------|
| **프로덕션** | api.idiomark.org | 실제 트래픽 |
| **스테이징** | staging-api.idiomark.org | 사전 프로덕션 테스트 |
| **개발** | dev.idiomark.org | 기능 개발 |

### 서비스 상태

- **상태 페이지**: https://status.idiomark.org
- **인시던트 대시보드**: https://grafana.idiomark.org/d/incidents
- **에러 버짓**: https://grafana.idiomark.org/d/error-budget

---

## 알림 및 모니터링 {#alerting--monitoring}

### 알림 채널

| 채널 | 용도 | 에스컬레이션 |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | P0 인시던트 | 즉시 (5분) |
| `#idiomark-alerts-high` | P1 인시던트 | 15분 |
| `#idiomark-alerts-info` | P2+ 인시던트 | 1시간 |
| `on-call@idiomark.org` | 이메일 / SMS | 크리티컬 전용 |

### 알림 심각도 수준

| 심각도 | 대응 시간 | 예시 |
|----------|---------------|----------|
| **P0 - 크리티컬** | 5분 | 전체 서비스 중단 |
| **P1 - 높음** | 15분 | 상당한 성능 저하 |
| **P2 - 중간** | 1시간 | 부분적 성능 저하 |
| **P3 - 낮음** | 다음 영업일 | 사소한 문제 |

### 핵심 메트릭

#### SLO 지표

| 메트릭 | SLO | 알림 임계값 |
|--------|------|----------------|
| **API 가용성** | 99.9% | 99.5% 미만 (P1) |
| **API 지연 (p95)** | 500ms 미만 | 1000ms 초과 (P1) |
| **API 지연 (p99)** | 1000ms 미만 | 2000ms 초과 (P2) |
| **에러율** | 0.1% 미만 | 0.5% 초과 (P1) |
| **Worker Queue 깊이** | 1000 미만 | 5000 초과 (P2) |

#### 비즈니스 메트릭

| 메트릭 | 목표 | 알림 임계값 |
|--------|---------|----------------|
| **추출 성공률** | 95% 초과 | 90% 미만 (P2) |
| **분석 정확도** | 신뢰도 0.8 초과 | 평균 0.7 미만 (P2) |
| **어댑터 헬스** | 100% | 어댑터 하나라도 비정상 (P2) |

### 대시보드

1. **메인 대시보드**: https://grafana.idiomark.org/d/main
   - 요청률, 지연, 에러
   - 어댑터 헬스
   - 큐 깊이

2. **LLM 사용량**: https://grafana.idiomark.org/d/llm
   - 토큰 소비
   - 비용 추적
   - 제공자 헬스

3. **캐시 성능**: https://grafana.idiomark.org/d/cache
   - 히트율
   - 메모리 사용량
   - 퇴거율

---

## 인시던트 대응 {#incident-response}

### 인시던트 수명 주기

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### 1단계: 감지 및 확인

**시점**: PagerDuty / Slack 알림 발생

**조치**:
1. Slack에서 알림 확인(acknowledge)
2. 인시던트 채널 참여: `#idiomark-incident-{timestamp}`
3. 영향도에 따라 심각도 설정
4. 인시던트 티켓 생성: https://idiomark.org/incidents/new

**심각도 평가**:

| 기준 | 심각도 |
|----------|-----------|
| 전체 서비스 중단, 모든 사용자 영향 | P0 |
| 주요 성능 저하, 대부분의 사용자 영향 | P1 |
| 부분적 성능 저하, 일부 사용자 영향 | P2 |
| 사소한 문제, 우회 방법 존재 | P3 |

### 2단계: 트리아지

**목표**: 범위와 영향 파악

**체크리스트**:
- [ ] 알림이 오탐이 아닌지 확인
- [ ] 영향받는 사용자 파악 (전체 / 일부)
- [ ] 상태 페이지에서 최근 변경 사항 확인
- [ ] 에러율 급증 상관관계 검토
- [ ] 최근 배포 확인

**명령어**:

```bash
# Check recent deployments
idiomark-ops deployments recent

# Check error logs
idiomark-ops logs --since 1h --level error

# Check service health
idiomark-ops health --all

# Compare with baseline
idiomark-ops metrics compare --baseline 24h-ago
```

### 3단계: 대응

**목표**: 서비스 복구 또는 우회 방법 구현

**결정 트리**:

```
Is the issue recent (< 1 hour)?
├─ Yes: Can we rollback last deployment?
│   ├─ Yes: Rollback → Verify → Document
│   └─ No: Continue investigation
└─ No: Continue investigation

Is a specific component failing?
├─ Yes: Can we restart the component?
│   ├─ Yes: Restart → Monitor → Document
│   └─ No: Check component-specific runbook
└─ No: Check dependency health

Is the issue related to external dependencies?
├─ Yes: Check provider status pages
│   ├─ Provider outage: Wait / Enable fallback
│   └─ Provider degradation: Enable caching
└─ No: Deep dive investigation required
```

**일반적인 완화 조치**:

```bash
# Rollback deployment
idiomark-ops deployments rollback <version>

# Restart service
idiomark-ops services restart --service api

# Enable maintenance mode
idiomark-ops maintenance enable --reason "Investigating issues"

# Scale up workers
idiomark-ops workers scale --replicas 10

# Clear cache (if cache corruption suspected)
idiomark-ops cache flush --all
```

### 4단계: 해결

**목표**: 서비스 복구 확인

**검증 체크리스트**:
- [ ] 주요 메트릭 정상 복귀
- [ ] 에러율이 임계값 이하
- [ ] 발생 중인 알림 없음
- [ ] 샘플 요청 성공
- [ ] 내부 스모크 테스트 통과

**명령어**:

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### 5단계: 사후 조치

**목표**: 교훈을 얻고 재발 방지

**조치**:
1. 타임라인으로 인시던트 티켓 업데이트
2. 포스트모템 문서 초안 작성
3. 포스트모템 회의 일정 잡기 (P0/P1인 경우)
4. 후속 작업 생성
5. 새 절차가 발견되면 런북 업데이트

**포스트모템 템플릿**:

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## 일반 운영 {#common-operations}

### 헬스 체크

#### 모든 서비스 확인

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### 특정 서비스 확인

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### 로그 접근

#### 최근 로그

```bash
# Last 100 lines
idiomark-ops logs tail

# Filter by level
idiomark-ops logs tail --level error

# Filter by service
idiomark-ops logs tail --service api

# Since specific time
idiomark-ops logs tail --since 1h
```

#### 로그 검색

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### 메트릭 접근

#### 현재 메트릭

```bash
# API metrics
idiomark-ops metrics api

# Output:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# Worker metrics
idiomark-ops metrics workers

# Output:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### 이력 메트릭

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### 캐시 작업

#### 캐시 통계 보기

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### 캐시 플러시

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### 캐시 워밍

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### 어댑터 운영

#### 어댑터 헬스 확인

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### 어댑터 테스트

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### 어댑터 비활성화/활성화

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## 배포 {#deployment}

### 배포 프로세스

#### 배포 전 체크리스트

- [ ] CI에서 모든 테스트 통과
- [ ] 코드 리뷰 및 승인 완료
- [ ] Changelog 업데이트
- [ ] 활성 P0/P1 인시던트 없음
- [ ] 스테이징 배포 검증 완료
- [ ] 롤백 계획 문서화

#### 배포 명령어

```bash
# Deploy to staging
idiomark-ops deploy --env staging --version 1.2.3

# Verify staging
idiomark-ops test smoke --env staging

# Deploy to production
idiomark-ops deploy --env production --version 1.2.3

# Monitor deployment
idiomark-ops deployments status --env production
```

#### 배포 검증

```bash
# Check version
curl https://api.idiomark.org/version

# Run smoke tests
idiomark-ops test smoke --env production

# Check error rate
idiomark-ops metrics errors --since 5m

# Rollback if issues
idiomark-ops deployments rollback --env production
```

### 배포 전략

#### 롤링 배포 (기본)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**프로세스**: 한 번에 2개 레플리카 교체, 헬스 검증, 계속 진행.

**소요 시간**: 10개 레플리카 기준 약 5분

**롤백**: 2분

#### 블루-그린 배포

```bash
idiomark-ops deploy --strategy blue-green
```

**프로세스**: 새 인프라에 배포, 검증, 트래픽 전환.

**소요 시간**: 약 10분

**롤백**: 즉시 (트래픽 전환)

#### 카나리 배포

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**프로세스**: 트래픽의 10%에 배포, 모니터링, 점진적 증가.

**소요 시간**: 약 30분 (모니터링 포함)

**롤백**: 즉시 (비율 조정)

---

## 스케일링 절차 {#scaling-procedures}

### 수평 확장

#### API 서버 스케일링

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### 워커 스케일링

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### 수직 확장

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### 데이터베이스 스케일링

#### 읽기 레플리카

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### 커넥션 풀링

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### 캐시 스케일링

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## 백업 및 복구 {#backup--recovery}

### 백업 일정

| 데이터 유형 | 빈도 | 보존 |
|------------|------------|------------|
| **Database** | 매시간 | 30일 |
| **Cache** | 매일 | 7일 |
| **Logs** | 지속적 | 90일 |
| **Idiomark Files** | 온디맨드 | 영구 (사용자 소유) |

### 백업 작업

#### 백업 생성

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### 백업 목록

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### 복구 절차

#### 데이터베이스 복구

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### 캐시 복구

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### 재해 복구

**시나리오**: 리전 전체 장애

```bash
# Activate DR region
idiomark-ops dr activate --region eu-west-1

# Verify DR environment
idiomark-ops health check --region eu-west-1

# Switch DNS
idiomark-ops dns switch --region eu-west-1

# Monitor
idiomark-ops metrics watch --region eu-west-1
```

---

## 보안 인시던트 {#security-incidents}

### 인시던트 분류

| 유형 | 대응 시간 | 에스컬레이션 |
|------|---------------|-------------|
| **데이터 유출** | 즉시 | C-Suite, 법무 |
| **무단 접근** | 15분 | 보안 팀 리드 |
| **DDoS 공격** | 5분 | CTO, 인프라 리드 |
| **취약점 공개** | 24시간 | 보안 팀 |

### 보안 대응 절차

#### 활성 공격

```bash
# Enable incident mode
idiomark-ops security incident-mode enable --reason "Active attack detected"

# Block malicious IPs
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# Enable rate limiting
idiomark-ops security rate-limit --threshold 10/minute

# Enable CAPTCHA
idiomark-ops security captcha enable

# Scale for DDoS resilience
idiomark-ops scale api --replicas 100
```

#### 데이터 유출 대응

1. **봉쇄** (0-30분)
   - 영향받는 시스템 식별
   - 영향받는 시스템 격리
   - 증거 보존

2. **조사** (30분 - 24시간)
   - 유출 범위 파악
   - 영향받는 데이터 식별
   - 영향 평가

3. **통지** (24-72시간)
   - 법무 검토
   - 사용자 통지
   - 규제 보고 (필요 시)

4. **복구 조치** (1-7일)
   - 취약점 패치
   - 모니터링 강화
   - 정책 업데이트

### 보안 감사

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## 런북 유지보수

### 업데이트 시점

이 런북을 업데이트해야 할 때:
- 주요 인시던트 이후
- 새 절차가 추가될 때
- 아키텍처가 변경될 때
- 분기별 검토

### 업데이트 프로세스:

1. 브랜치 생성: `runbook/update-{date}`
2. 관련 섹션 편집
3. `runbook` 라벨로 PR 제출
4. 리뷰 및 승인
5. 머지 및 배포

---

## 긴급 연락처

| 역할 | 이름 | 연락처 |
|-------|-------|----------|
| **온콜 엔지니어** | [Name] | +1 (555) XXX-XXXX |
| **엔지니어링 리드** | [Name] | +1 (555) XXX-XXXX |
| **CTO** | [Name] | +1 (555) XXX-XXXX |
| **법무** | legal@idiomark.org | legal@idiomark.org |

### 외부 연락처

| 서비스 | 연락처 |
|---------|----------|
| **클라우드 제공자** | AWS Support: 1-800-XXX-XXXX |
| **CDN 제공자** | Cloudflare: support@cloudflare.com |
| **LLM 제공자 - Anthropic** | support@anthropic.com |
| **LLM 제공자 - OpenAI** | support@openai.com |

---

**이 런북에 대한 질문은 다음으로 문의:** info@idiomark.org
