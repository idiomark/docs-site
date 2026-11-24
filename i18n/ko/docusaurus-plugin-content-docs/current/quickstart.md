---
title: 빠른 시작 | Idiomark
description: 5분 만에 Idiomark를 시작하세요. CLI와 SDK로 AI 성격 프로필을 추출, 생성, 사용합니다.
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Idiomark 빠른 시작

5분 만에 Idiomark를 시작하세요.

## 사전 요구 사항

:::note 시작하기 전에
다음이 설치되어 있는지 확인하세요:
- **Node.js 18+** (LTS 권장)
- **pnpm 9+** (또는 이에 상응하는 npm)

다음으로 확인할 수 있습니다: `node --version && pnpm --version`
:::

## 설치

```bash
# CLI를 전역으로 설치
npm install -g @idiomark/cli

# Or use with pnpm
pnpm add -g @idiomark/cli
```

## 첫 번째 Idiomark 파일

<Tabs>
  <TabItem value="demo" label="데모 파일 사용" default>

```bash
# 저장소 클론 (또는 demo.idiomark 다운로드)
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# 데모 파일 검증
idiomark validate examples/demo.idiomark

# 성격 정보 보기
idiomark info examples/demo.idiomark

# 추론 서버 시작
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="직접 추출하기">

```bash
# 자신의 플랫폼에서 추출
idiomark extract --twitter --github --output me.idiomark

# 자신의 성격 보기
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="브라우저 확장 ⭐">

:::tip 코드가 필요 없습니다!
브라우저 확장은 Idiomark를 가장 빠르게 체험할 수 있는 방법입니다. 코드를 한 줄도 쓰지 않고 ChatGPT와 Claude에 성격을 직접 주입할 수 있습니다. 빠른 실험에 완벽합니다!
:::

```bash
# 확장 빌드
cd packages/browser-extension
pnpm install
pnpm run build

# Chrome에서 로드: chrome://extensions/ → Developer Mode → Load Unpacked → select "dist"
# Firefox에서 로드: about:debugging → Load Temporary Add-on → select "dist/manifest.json"
```

그다음:
1. [chat.openai.com](https://chat.openai.com) 또는 [claude.ai](https://claude.ai)로 이동
2. Idiomark 확장 아이콘 클릭
3. 성격 선택 (또는 .idiomark 파일 가져오기)
4. 채팅 시작. 이제 AI 응답에 성격이 담깁니다!

전체 문서는 [브라우저 확장 가이드](browser-extension.md)를 참고하세요.

  </TabItem>
</Tabs>

## 추론 서버 테스트

```bash
# 서버 시작
idiomark serve examples/demo.idiomark

# 다른 터미널에서 테스트
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# 헬스 체크
curl http://localhost:3000/health

# 로드된 성격 보기
curl http://localhost:3000/personality
```

## SDK 사용법

```bash
# 새 프로젝트 생성
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# SDK 설치
pnpm add @idiomark/sdk

# index.js 생성
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# 실행
node index.js
```

## 다음 단계

- [CLI 레퍼런스](cli.md) 읽기
- [SDK 가이드](sdk.md) 살펴보기
- [Idiomark 파일 형식](format.md) 이해하기
- [어댑터 빌드](./adapters-guide.md) 방법 배우기

## 문제 해결

:::warning 흔한 오류의 빠른 해결책
문제가 발생하면 가장 가능성 높은 해결책은 다음과 같습니다:
- **명령을 찾을 수 없음**: `npm install -g @idiomark/cli`로 전역 설치하거나 `npx @idiomark/cli` 사용
- **모듈 오류**: 워크스페이스를 연결하기 위해 모노레포 루트에서 `pnpm install` 실행
- **검증 실패**: 상세한 오류 메시지는 `idiomark validate --strict` 사용
- **포트 충돌**: 3000 포트가 사용 중이면 다른 포트 지정: `idiomark serve demo.idiomark -p 3001`
:::

### "idiomark: command not found"
- 전역으로 설치했는지 확인: `npm install -g @idiomark/cli`
- PATH가 올바르게 설정되어 있는지 확인
- 대신 `npx idiomark` 시도

### "Cannot find module '@idiomark/core'"
- 모노레포 루트에 있는지 확인
- 워크스페이스를 연결하기 위해 `pnpm install` 실행

### 검증 오류
- 상세한 오류 메시지는 `idiomark validate --strict` 실행
- .idiomark 파일이 [명세](spec.md)와 일치하는지 확인
