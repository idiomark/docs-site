---
sidebar_position: 3
---

# 설치

내 컴퓨터에서 Idiomark를 실행합니다.

---

## 사전 요구 사항

- **Node.js** 20.0 이상
- **pnpm**, **npm**, 또는 **yarn**

---

## CLI 설치

### 전역 설치 (권장)

Idiomark CLI를 전역 설치하면 어디서든 `idiomark` 명령을 사용할 수 있습니다:

```bash npm2yarn
npm install -g @idiomark/cli
```

설치 확인:

```bash
idiomark --version
```

### 프로젝트 설치

프로젝트 의존성으로 설치:

```bash npm2yarn
npm install @idiomark/cli
```

그리고 다음으로 실행:

```bash
npx idiomark --version
```

---

## 코어 SDK 설치

프로그래밍 방식으로 사용하려면 코어 패키지를 설치하세요:

```bash npm2yarn
npm install @idiomark/core
```

---

## 어댑터 패키지

Idiomark는 어댑터를 사용해 다양한 플랫폼에서 성격을 추출합니다. 필요한 것을 설치하세요:

| 어댑터 | 패키지 | 설명 |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | 트윗에서 추출 |
| GitHub | `@idiomark/adapter-github` | 이슈, PR, 댓글에서 추출 |
| Reddit | `@idiomark/adapter-reddit` | 게시물과 댓글에서 추출 |
| 커스텀 | [어댑터 가이드](adapters-guide.md) 참고 | 직접 만들기 |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## 다음 단계

- [빠른 시작 가이드](quickstart.md) - 첫 성격 추출
- [CLI 레퍼런스](cli.md) - 모든 CLI 명령
- [SDK 가이드](sdk.md) - 프로그래밍 방식 사용
- [어댑터](adapters-guide.md) - 커스텀 어댑터 만들기

---

## 문제 해결 {#troubleshooting}

### `idiomark: command not found`

1. 전역으로 설치했는지 확인: `npm install -g @idiomark/cli`
2. npm 전역 bin 디렉터리가 PATH에 있는지 확인
3. 설치 없이 테스트하려면 `npx @idiomark/cli --version` 시도

### 권한 오류

Unix 시스템에서는 전역 설치에 `sudo`가 필요할 수 있습니다:

```bash
sudo npm install -g @idiomark/cli
```

또는 `nvm`이나 `fnm` 같은 node 버전 관리자를 사용해 sudo를 피하세요.
