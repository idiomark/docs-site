# 어댑터 커뮤니티 기여 빠른 참조

Idiomark에 어댑터를 기여하기 위한 빠른 참조 가이드입니다. 자세한 정보는 전체 문서를 참고하세요.

## 빠른 시작 (5분)

```bash
# 1. Choose an adapter from bounties.yaml
cat bounties.yaml | grep -A 5 "name: reddit"

# 2. Claim it (comment on GitHub issue or use CLI)
pnpm tsx scripts/bounty.ts claim reddit @yourusername

# 3. Generate adapter scaffold
pnpm cli generate adapter

# 4. Implement, test, and validate
cd packages/adapters/reddit
pnpm test
pnpm build
pnpm tsx ../../scripts/validate-adapter.ts reddit

# 5. Submit PR
git checkout -b adapter/reddit
git add .
git commit -m "feat: add Reddit adapter"
git push origin adapter/reddit
# Then create PR using the adapter template
```

## 필수 명령

```bash
# Bounty Management
pnpm tsx scripts/bounty.ts list                      # List all bounties
pnpm tsx scripts/bounty.ts claim <platform> <user>   # Claim a bounty
pnpm tsx scripts/bounty.ts complete <platform>       # Mark complete
pnpm tsx scripts/bounty.ts stats                     # Show statistics

# Adapter Development
pnpm cli generate adapter                            # Generate scaffold
pnpm test --filter @idiomark/adapter-<name>               # Run tests
pnpm build --filter @idiomark/adapter-<name>              # Build
pnpm typecheck --filter @idiomark/adapter-<name>          # Type check
pnpm lint --filter @idiomark/adapter-<name>               # Lint

# Validation
pnpm tsx scripts/validate-adapter.ts <name>          # Validate adapter
```

## 품질 체크리스트

제출 전에 다음을 확인하세요:

- [ ] `PlatformAdapter` 인터페이스 구현
- [ ] 모든 타입이 `types.ts`에 정의됨
- [ ] 속도 제한 구현됨
- [ ] 401, 429, 5xx에 대한 오류 처리
- [ ] 테스트 커버리지 >80%
- [ ] 예시가 포함된 README
- [ ] 하드코딩된 자격 증명 없음
- [ ] 경고 없이 빌드됨

## 파일 위치

```
E:/dev/projects/idiomark/
├── docs/
│   ├── contributing-adapters.md    # Full contribution guide
│   ├── adapter-quality.md          # Quality standards
│   └── adapters-guide.md           # Implementation details
├── bounties.yaml                   # Available bounties
├── HALL_OF_FAME.md                 # Top contributors
├── contributing.md                 # General contributing guide
├── packages/adapters/
│   ├── github/                     # Example adapter
│   ├── twitter/                    # Example adapter
│   └── registry.json               # Adapter registry
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── adapter_request.md      # Request new adapter
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── adapter.md              # PR template
│   └── workflows/
│       └── adapter-test.yml        # CI/CD tests
└── scripts/
    ├── bounty.ts                   # Bounty management
    └── validate-adapter.ts         # Validation tool
```

## 바운티 등급

| 우선순위    | 바운티 | 예시                        |
| ----------- | ------ | ------------------------------- |
| P0 (높음)   | $100+  | Reddit, YouTube, Stack Overflow |
| P1 (중간) | $50-99 | Medium, DEV.to, Bluesky         |
| P2 (낮음)    | $25-49 | Tumblr, Pinterest, Mastodon     |

## 코드 리뷰 타임라인

1. **초기 리뷰**: 영업일 기준 2-3일
2. **피드백 반영**: 1주일
3. **최종 리뷰**: 영업일 기준 2-3일
4. **병합**: 승인 2개 이상 후
5. **지급**: 7일 이내

## 도움 받기 {#getting-help}

- **문서**: [docs](./) 디렉터리 참고
- **이슈**: GitHub 이슈 생성
- **토론**: GitHub Discussions 사용
- **이메일**: info@idiomark.org

## 인정(Recognition)

기여자는 다음에서 인정받습니다:

- [Hall of Fame](https://idiomark.org/hall-of-fame) - 최상위 기여자
- 어댑터 README - 어댑터에 이름이 표기됨
- 배지 - GitHub 프로필용

---

**기여할 준비가 되셨나요? [바운티 페이지](https://idiomark.org/bounties)를 확인하고 오늘 어댑터를 클레임하세요!**
