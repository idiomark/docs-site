# Idiomark - 서비스 카탈로그

**성격 추출을 위한 500개 이상 데이터 소스의 종합 카탈로그**

*Idiomark(Personality Compression Protocol)를 위해 생성됨*

---

## 목차

1. [소셜 미디어 (50+)](#1-social-media)
2. [개발자 플랫폼 (40+)](#2-developer-platforms)
3. [커뮤니케이션 플랫폼 (60+)](#3-communication-platforms)
4. [포럼과 커뮤니티 (50+)](#4-forums--communities)
5. [콘텐츠 제작 (40+)](#5-content-creation)
6. [리뷰와 평론 (30+)](#6-reviews--opinions)
7. [전문 네트워크 (20+)](#7-professional-networks)
8. [게이밍 (30+)](#8-gaming)
9. [음악과 엔터테인먼트 (20+)](#9-music--entertainment)
10. [생산성과 지식 (40+)](#10-productivity--knowledge)
11. [Q&A 사이트 (20+)](#11-qa-sites)
12. [데이팅 앱 (20+)](#12-dating-apps)
13. [중고 거래와 마켓플레이스 (20+)](#13-classifieds--marketplaces)
14. [교육 (20+)](#14-education)
15. [니치 및 아카이브 플랫폼 (100+)](#15-niche--archived-platforms)
16. [지역 플랫폼 (30+)](#16-regional-platforms)
17. [탈중앙화/Fediverse (20+)](#17-decentralizedfediverse)
18. [기타 카테고리 (30+)](#18-other-categories)

---

## 범례

| 기호 | 의미 |
|--------|---------|
| ✅ | 완전한 공식 API 이용 가능 |
| ⚠️ | 제한적/제약된 API |
| ❌ | 공식 API 없음 (스크래핑만 가능) |
| 🔄 | 지원 중단/서비스 종료 |
| P0 | 우선순위 0 - 최우선 구현 |
| P1 | 우선순위 1 - 중요 |
| P2 | 우선순위 2 - 있으면 좋음 |

---

## 1. 소셜 미디어 {#1-social-media}

### 글로벌 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | 트윗, 답글, 좋아요, 리트윗, 프로필 | 티어별 상이 | P0 |
| Facebook | ⚠️ | Graph API | 포스트, 댓글, 좋아요, 그룹, 페이지 | 상이 | P0 |
| Instagram | ⚠️ | Graph API | 포스트, 스토리, 댓글, 좋아요 | 비즈니스 계정만 | P0 |
| TikTok | ⚠️ | API | 영상, 댓글, 좋아요, 공유 | 제한됨 | P0 |
| LinkedIn | ✅ | OAuth 2.0 | 포스트, 댓글, 프로필, 커넥션 | 제한적 | P0 |
| Pinterest | ✅ | OAuth 2.0 | 핀, 보드, 댓글, 좋아요 | 1000/시간 | P1 |
| Snapchat | ❌ | N/A | 스토리, 메시지 | 스크래핑만 | P2 |
| Reddit | ✅ | OAuth 2.0 | 포스트, 댓글, 업보트, 서브레딧 활동 | 60/분 | P0 |
| Tumblr | ✅ | OAuth 2.0 | 포스트, 리블로그, 좋아요, 애스크 | 1000/일 | P1 |
| Flickr | ✅ | OAuth | 사진, 댓글, 즐겨찾기, 그룹 | 상이 | P1 |

### Twitter/X 대안

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | 포스트, 답글, 좋아요, 팔로우 | 공개 데이터 | P0 |
| Threads (Meta) | ✅ | Graph API | 포스트, 답글, 좋아요, 멘션 | 상이 | P0 |
| CounterSocial | ⚠️ | Mastodon API | 포스트, 댓글, 팔로우 | 엄격한 안티봇 | P2 |
| Spoutible | ⚠️ | API | 포스트, 댓글 | 보안 우려 | P2 |
| Cohost | ❌ | tRPC | 포스트, 댓글 | 비공식만 | P2 |
| Mastodon | ✅ | REST API | 툿, 답글, 부스트, 즐겨찾기 | 인스턴스별 | P0 |
| Post.news | ⚠️ | API | 포스트, 댓글 | 제한적 | P2 |
| Tribel | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Parler | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Gettr | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Truth Social | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Gab | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Hive Social | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Callin | ❌ | N/A | 오디오 포스트, 댓글 | 스크래핑만 | P2 |
| Rumble | ⚠️ | API | 영상, 댓글, 좋아요 | 제한적 | P1 |
| Locals | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |

### 지역별 소셜 미디어

상세 내용은 [지역 플랫폼](#16-regional-platforms) 섹션을 참고하세요.

---

## 2. 개발자 플랫폼 {#2-developer-platforms}

### 코드 호스팅과 협업

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Personal Token | 저장소, 커밋, 이슈, PR, 디스커션, gist | 5000/시간 | P0 |
| GitLab | ✅ | OAuth/Personal Token | 저장소, 커밋, 이슈, MR, 위키, 스니펫 | 상이 | P0 |
| Bitbucket | ✅ | OAuth | 저장소, 커밋, PR, 이슈 | 상이 | P1 |
| Gitea | ✅ | API | 저장소, 커밋, 이슈, PR | 셀프 호스팅 | P1 |
| Gogs | ✅ | API | 저장소, 커밋, 이슈 | 셀프 호스팅 | P1 |
| SourceForge | ✅ | API | 저장소, 다운로드, 티켓 | 상이 | P2 |
| Codeberg | ✅ | Gitea API | 저장소, 커밋, 이슈 | 제한적 | P1 |
| SourceHut | ✅ | API | 저장소, 커밋, 메일링 리스트 | API 기반 | P1 |
| Radicle | ✅ | P2P | 저장소, 커밋, 이슈 | P2P | P2 |
| Launchpad | ✅ | API | 저장소, 버그, 답변 | 상이 | P2 |

### 개발자 커뮤니티

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/API Key | 질문, 답변, 댓글, 평판 | 300/일 | P0 |
| Dev.to | ✅ | API | 포스트, 댓글, 좋아요, 팔로워 | 상이 | P1 |
| Hashnode | ✅ | GraphQL | 포스트, 댓글, 리액션 | 상이 | P1 |
| Hacker News | ✅ | Official/API | 포스트, 댓글, 업보트 | Firebase API | P0 |
| IndieHackers | ⚠️ | API | 포스트, 댓글, 좋아요 | 제한적 | P1 |
| Hacker Noon | ⚠️ | API | 아티클, 댓글, 태그 | 제한적 | P2 |
| CodeNewbie | ⚠️ | API | 포스트, 팟캐스트, 댓글 | 제한적 | P2 |
| DEV Community | ✅ | API | 포스트, 댓글, 태그 | 상이 | P1 |

### Stack Exchange 네트워크 (170+ 사이트)

| 사이트 카테고리 | API | 데이터 유형 | 우선순위 |
|---------------|-----|------------|----------|
| 프로그래밍 (Stack Overflow) | ✅ | 질문, 답변, 댓글 | P0 |
| 시스템 관리 (Server Fault) | ✅ | 질문, 답변, 댓글 | P1 |
| 파워 유저 (Super User) | ✅ | 질문, 답변, 댓글 | P1 |
| Ubuntu | ✅ | 질문, 답변, 댓글 | P1 |
| 수학 | ✅ | 질문, 답변, 댓글 | P1 |
| 물리학 | ✅ | 질문, 답변, 댓글 | P1 |
| 화학 | ✅ | 질문, 답변, 댓글 | P2 |
| 생물학 | ✅ | 질문, 답변, 댓글 | P2 |
| 철학 | ✅ | 질문, 답변, 댓글 | P2 |
| 음악 | ✅ | 질문, 답변, 댓글 | P2 |
| 게이밍 | ✅ | 질문, 답변, 댓글 | P2 |
| 영화와 TV | ✅ | 질문, 답변, 댓글 | P2 |
| SF | ✅ | 질문, 답변, 댓글 | P2 |
| 영어 | ✅ | 질문, 답변, 댓글 | P1 |
| 소프트웨어 엔지니어링 | ✅ | 질문, 답변, 댓글 | P0 |
| 컴퓨터 과학 | ✅ | 질문, 답변, 댓글 | P0 |
| 데이터 과학 | ✅ | 질문, 답변, 댓글 | P0 |
| 인공지능 | ✅ | 질문, 답변, 댓글 | P0 |
| Unix와 Linux | ✅ | 질문, 답변, 댓글 | P1 |
| Android | ✅ | 질문, 답변, 댓글 | P1 |
| WordPress | ✅ | 질문, 답변, 댓글 | P1 |
| Raspberry Pi | ✅ | 질문, 답변, 댓글 | P2 |
| Arduino | ✅ | 질문, 답변, 댓글 | P2 |
| Blender | ✅ | 질문, 답변, 댓글 | P2 |

**참고:** Stack Exchange API는 하나의 통합 API 엔드포인트를 통해 170개 이상의 모든 사이트에 접근할 수 있게 해줍니다.

---

## 3. 커뮤니케이션 플랫폼 {#3-communication-platforms}

### 이메일 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | 이메일, 스레드, 라벨, 초안 | 1 quota/초 | P0 |
| Outlook/Microsoft 365 | ✅ | Graph API OAuth | 이메일, 캘린더, 연락처 | 상이 | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | 이메일, 폴더 | IMAP 제한 | P1 |
| iCloud Mail | ⚠️ | IMAP | 이메일만 | IMAP 전용 | P2 |
| ProtonMail | ❌ | N/A | 공개 API 없음 | 브리지 전용 | P2 |
| Fastmail | ✅ | IMAP/JMAP | 이메일, 폴더 | JMAP API | P1 |
| AOL Mail | ✅ | IMAP | 이메일만 | IMAP 전용 | P2 |
| Mailchimp | ✅ | OAuth | 캠페인 이메일, 분석 | 상이 | P1 |

### 채팅과 메신저 앱

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Bot token | 메시지, 리액션, 접속 상태, 길드 활동 | 50/1s 글로벌 | P0 |
| Slack | ✅ | OAuth/Bot token | 메시지, 리액션, 파일, 스레드 | 티어별 상이 | P0 |
| Telegram | ✅ | Bot API | 메시지, 리액션, 채널, 그룹 | 30/1s | P0 |
| WhatsApp Business | ✅ | Business API | 메시지, 템플릿 | 1000/일 | P1 |
| Signal | ❌ | N/A | 공개 봇 API 없음 | 비공식만 | P2 |
| Viber | ✅ | Bot API | 메시지, 키보드, 리치 미디어 | 상이 | P2 |
| WeChat | ⚠️ | API | 메시지, 미니프로그램 | 중국 지역 | P1 |
| LINE | ✅ | Messaging API | 메시지, 리치 메뉴, 웹훅 | 상이 | P1 |
| KakaoTalk | ✅ | Plus Friend API | 메시지, 템플릿 | 한국 지역 | P2 |
| RCS | ⚠️ | Business Messaging | 메시지, 리치 카드 | 통신사 의존 | P2 |
| Kik | ✅ | Bot API | 메시지, 카드 | 상이 | P2 |
| Matrix | ✅ | Application Service | 메시지, 방, 접속 상태 | 페더레이션 | P0 |
| IRC | ✅ | Protocol | 메시지, 채널 | 네트워크별 | P1 |
| XMPP | ✅ | Protocol | 메시지, 접속 상태, 명부 | 페더레이션 | P1 |

### 팀 협업

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | 메시지, 채널, 파일, 회의 | 상이 | P0 |
| Google Chat | ✅ | OAuth | 메시지, 스페이스, 멤버 | 상이 | P1 |
| Webex | ✅ | API | 메시지, 방, 회의 | 상이 | P1 |
| Zoom | ✅ | API | 회의, 채팅, 녹화 | 상이 | P1 |
| Mattermost | ✅ | API | 메시지, 채널, 포스트 | 셀프 호스팅 | P1 |
| Rocket.Chat | ✅ | API | 메시지, 방, 리액션 | 셀프 호스팅 | P1 |
| Zulip | ✅ | API | 메시지, 스트림, 토픽 | 셀프 호스팅 | P2 |

---

## 4. 포럼과 커뮤니티 {#4-forums--communities}

### 포럼 소프트웨어 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | 포스트, 토픽, 사용자, 태그, 카테고리 | 상이 | P0 |
| phpBB | ⚠️ | Extensions/DB | 포스트, 토픽, 쪽지 | 플러그인 의존 | P1 |
| XenForo | ⚠️ | API add-ons | 포스트, 스레드, 대화 | 유료 애드온 | P1 |
| vBulletin | ⚠️ | API | 포스트, 스레드, 사용자 프로필 | 플러그인 의존 | P2 |
| MyBB | ⚠️ | Plugins | 포스트, 스레드, 쪽지 | 플러그인 의존 | P2 |
| Simple Machines (SMF) | ⚠️ | API | 포스트, 토픽, 멤버 | 플러그인 의존 | P2 |
| Invision Community | ✅ | API | 포스트, 토픽, 멤버, 프로필 | 상이 | P1 |
| Vanilla Forums | ✅ | API | 디스커션, 댓글, 카테고리 | 상이 | P1 |
| Flarum | ✅ | API | 포스트, 디스커션, 사용자 | REST API | P1 |
| NodeBB | ✅ | API | 포스트, 토픽, 사용자, 채팅 | REST API | P1 |
| bbPress | ⚠️ | WordPress | 포스트, 토픽, 답글 | WordPress API | P2 |

### 특화 포럼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | 포스트, 스레드, 프로필 | 제한적 | P1 |
| Unreal Engine Forums | ⚠️ | API | 포스트, 스레드, 답변 | 제한적 | P1 |
| Blender Artists | ⚠️ | phpBB | 포스트, 스레드, 갤러리 | 스크래핑만 | P2 |
| AWS Forums | ⚠️ | API | 포스트, 답글 | 스크래핑만 | P2 |
| GitHub Community | ✅ | API | 디스커션, 댓글 | GitHub API | P0 |
| GitLab Community | ✅ | API | 포스트, 댓글 | GitLab API | P0 |

### Reddit (확장)

| 서브레딧 카테고리 | API | 데이터 유형 | 우선순위 |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | 포스트, 댓글, 업보트 | P0 |
| r/todayilearned | ✅ | 포스트, 댓글, 업보트 | P1 |
| r/science | ✅ | 포스트, 댓글, 업보트 | P0 |
| r/IAmA | ✅ | 포스트, 댓글, AMA 응답 | P0 |
| r/explainlikeimfive | ✅ | 포스트, 댓글, 설명 | P1 |
| r/personalfinance | ✅ | 포스트, 댓글, 조언 | P1 |
| r/relationships | ✅ | 포스트, 댓글, 조언 | P1 |
| r/CasualConversation | ✅ | 포스트, 댓글 | P1 |
| r/TrueReddit | ✅ | 포스트, 댓글, 디스커션 | P1 |
| r/DepthHub | ✅ | 포스트, 댓글, 심층 탐구 | P1 |
| r/philosophy | ✅ | 포스트, 댓글, 토론 | P1 |
| r/politics | ✅ | 포스트, 댓글, 의견 | P0 |
| r/worldnews | ✅ | 포스트, 댓글, 시각 | P0 |
| r/technology | ✅ | 포스트, 댓글, 기술 논의 | P0 |
| r/programming | ✅ | 포스트, 댓글, 코드 논의 | P0 |
| r/gaming | ✅ | 포스트, 댓글, 게이밍 의견 | P1 |
| r/movies | ✅ | 포스트, 댓글, 리뷰 | P1 |
| r/books | ✅ | 포스트, 댓글, 리뷰 | P1 |
| r/music | ✅ | 포스트, 댓글, 음악 공유 | P1 |
| r/AskScience | ✅ | 포스트, 댓글, 전문가 답변 | P1 |

**참고:** Reddit API는 모든 서브레딧에 접근할 수 있게 해줍니다. 위 항목들은 성격 추출의 핵심 예시입니다.

---

## 5. 콘텐츠 제작 {#5-content-creation}

### 블로깅 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | REST API/OAuth | 포스트, 페이지, 댓글, 미디어, 사용자 | 상이 | P0 |
| WordPress.com | ✅ | REST API | 포스트, 댓글, 좋아요, 팔로우 | 상이 | P0 |
| Blogger | ✅ | OAuth 2.0 | 포스트, 댓글, 페이지, 사용자 | 상이 | P1 |
| Medium | ⚠️ | Integration token | 포스트, 퍼블리케이션, 클랩 | 제한적 | P1 |
| Substack | ❌ | N/A | 포스트, 댓글, 좋아요 | RSS/스크래핑만 | P1 |
| Ghost | ✅ | Content/Admin API | 포스트, 페이지, 태그, 작성자, 사용자 | 상이 | P1 |
| Tumblr | ✅ | OAuth 2.0 | 포스트, 리블로그, 좋아요, 애스크 | 1000/일 | P1 |
| TypePad | ⚠️ | JSON API | 포스트, 댓글 | 제한적 | P2 |
| Movable Type | ✅ | Data API | 포스트, 댓글, 트랙백 | 상이 | P2 |
| Squarespace | ❌ | N/A | 블로그 콘텐츠 | 스크래핑만 | P2 |
| Wix | ❌ | N/A | 블로그 콘텐츠 | 스크래핑만 | P2 |
| Weebly | ❌ | N/A | 블로그 콘텐츠 | 스크래핑만 | P2 |

### 영상 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/API Key | 영상, 댓글, 설명, 재생목록, 채널 정보 | 10,000 units/일 | P0 |
| Vimeo | ✅ | OAuth | 영상, 댓글, 좋아요, 채널 | 상이 | P1 |
| Dailymotion | ✅ | API Key | 영상, 댓글, 채널 | 상이 | P2 |
| Twitch | ✅ | OAuth | 스트림, VOD, 클립, 채팅 | 상이 | P0 |
| Facebook Video | ✅ | Graph API | 영상, 댓글, 리액션 | 상이 | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | 영상, 댓글 | 비즈니스만 | P0 |
| TikTok | ⚠️ | API | 영상, 댓글, 좋아요 | 제한됨 | P0 |
| PeerTube | ✅ | API | 영상, 댓글, 채널 | 인스턴스별 | P1 |
| BitChute | ❌ | N/A | 영상, 댓글 | 스크래핑만 | P2 |
| Rumble | ⚠️ | API | 영상, 댓글, 좋아요 | 제한적 | P1 |
| LBRY/Odysee | ✅ | SDK/API | 영상, 댓글, 팁 | P2 |

### 팟캐스트 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | Web API | 에피소드, 쇼, 재생목록 | 상이 | P0 |
| Apple Podcasts | ❌ | N/A | 쇼, 에피소드 | RSS/스크래핑만 | P1 |
| Google Podcasts | ⚠️ | RSS | 쇼, 에피소드 | RSS만 | P1 |
| SoundCloud Podcasts | ✅ | OAuth | 트랙, 댓글, 좋아요 | 상이 | P1 |
| Listen Notes | ✅ | API | 팟캐스트 데이터베이스, 에피소드 | 상이 | P2 |
| Podchaser | ✅ | API | 팟캐스트 데이터베이스, 리뷰 | 상이 | P2 |
| Podbean | ⚠️ | API | 에피소드, 분석 | 제한적 | P2 |
| Buzzsprout | ✅ | API | 에피소드, 통계 | 상이 | P2 |
| Libsyn | ✅ | API | 에피소드, 다운로드 통계 | 상이 | P2 |

### 사진 공유

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | 사진, 댓글, 좋아요 | 비즈니스만 | P0 |
| Flickr | ✅ | OAuth | 사진, 앨범, 댓글, 즐겨찾기 | 상이 | P1 |
| Imgur | ✅ | OAuth 2.0 | 이미지, 앨범, 댓글 | 상이 | P1 |
| 500px | 🔄 | SHUT DOWN | N/A | 2018년 API 폐쇄 | N/A |
| SmugMug | ✅ | OAuth | 사진, 갤러리, 키워드 | 구독자만 | P2 |
| DeviantArt | ⚠️ | Limited | 작품, 댓글, 즐겨찾기 | 제한된 접근 | P2 |
| Pixelfed | ✅ | Mastodon API | 사진, 앨범, 댓글 | ActivityPub | P1 |
| Unsplash | ✅ | API | 사진, 다운로드, 좋아요 | 5000/시간 | P2 |
| Pexels | ✅ | API | 사진, 영상 | 200/시간 | P2 |

---

## 6. 리뷰와 평론 {#6-reviews--opinions}

### 제품 리뷰

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | 제품 리뷰, 평점 | 스크래핑만 (보호됨) | P0 |
| Amazon Product Advertising | ⚠️ | API | 제품 정보, 제한된 리뷰 | 제한됨 | P1 |
| Yelp | ✅ | API Key | 비즈니스 정보, 리뷰, 평점 | 5000 API 호출/일 | P1 |
| TripAdvisor | ❌ | N/A | 호텔/레스토랑 리뷰 | 스크래핑만 | P1 |
| Google Reviews | ⚠️ | Places API | 비즈니스 리뷰, 평점 | 쿼터 기반 | P0 |
| Trustpilot | ⚠️ | API | 리뷰, 평점 | 비즈니스 접근만 | P1 |
| ConsumerAffairs | ❌ | N/A | 제품/서비스 리뷰 | 스크래핑만 | P2 |
| Sitejabber | ❌ | N/A | 웹사이트 리뷰 | 스크래핑만 | P2 |
| ResellerRatings | ❌ | N/A | 스토어 리뷰 | 스크래핑만 | P2 |

### 앱과 소프트웨어 리뷰

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | 앱 리뷰, 평점 | RSS 제한 | P1 |
| Google Play Store | ⚠️ | Scraping | 앱 리뷰, 평점 | 스크래핑만 | P1 |
| Steam | ✅ | Web API | 게임 리뷰, 댓글 | 100/5분 | P0 |
| G2 | ❌ | N/A | 소프트웨어 리뷰 | 스크래핑만 | P1 |
| Capterra | ❌ | N/A | 소프트웨어 리뷰 | 스크래핑만 | P1 |
| Software Advice | ❌ | N/A | 소프트웨어 리뷰 | 스크래핑만 | P2 |
| AlternativeTo | ✅ | API | 소프트웨어 대안, 리뷰 | 상이 | P1 |
| Product Hunt | ✅ | API | 제품 출시, 댓글, 업보트 | 상이 | P1 |
| Hacker News | ✅ | API | Show HN 포스트, 댓글 | 공식 API | P0 |

### 엔터테인먼트 리뷰

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | 영화 리뷰, 평점 | 제한됨 | P1 |
| Rotten Tomatoes | ⚠️ | API | 영화 리뷰, 평점 | 제한됨 | P1 |
| Letterboxd | ❌ | N/A | 영화 리뷰, 다이어리 | 스크래핑만 | P1 |
| Goodreads | 🔄 | Retired 2020 | 도서 리뷰 | API 없음 | P2 |
| StoryGraph | ⚠️ | API | 도서 리뷰, 평점 | 제한적 | P1 |
| Open Library | ✅ | JSON API | 도서 리뷰, 평점 | 공개 접근 | P1 |
| LibraryThing | ⚠️ | API | 도서 리뷰, 평점 | 멤버만 | P2 |
| RateYourMusic | ❌ | N/A | 음악 리뷰, 평점 | 스크래핑만 | P1 |
| BoardGameGeek | ✅ | XML API | 게임 리뷰, 평점 | 상이 | P2 |

### 로컬 비즈니스 리뷰

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | Places API | 비즈니스 리뷰, 사진 | 쿼터 기반 | P0 |
| Facebook Business | ✅ | Graph API | 페이지 리뷰, 평점 | 상이 | P0 |
| Foursquare | ✅ | API | 장소 팁, 사진, 좋아요 | 상이 | P2 |
| Swarm | ✅ | API | 체크인, 팁 | 상이 | P2 |
| Zomato | ✅ | API | 레스토랑 리뷰, 사진 | 상이 | P2 |
| OpenTable | ✅ | API | 레스토랑 리뷰 | 상이 | P2 |

---

## 7. 전문 네트워크 {#7-professional-networks}

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | 포스트, 댓글, 프로필, 커넥션 | 제한적 | P0 |
| Behance | ⚠️ | API | 프로젝트, 댓글, 어프리시에이션 | 제한적 | P1 |
| Dribbble | ✅ | v2 API | 샷, 프로젝트, 댓글, 좋아요 | 상이 | P1 |
| GitHub | ✅ | API | 저장소, 기여, gist, 프로필 | 5000/시간 | P0 |
| GitLab | ✅ | API | 저장소, 기여, 이슈, MR | 상이 | P0 |
| AngelList (Wellfound) | ❌ | N/A | 프로필, 지원서 | 제한된 접근 | P1 |
| Crunchbase | ✅ | API | 회사 정보, 투자, 인물 | 상이 | P1 |
| Product Hunt | ✅ | API | 제품, 댓글, 업보트 | 상이 | P1 |
| IndieHackers | ⚠️ | API | 제품, 스타트업 이야기 | 제한적 | P1 |
| Meetup | ✅ | GraphQL | 이벤트, RSVP, 멤버 프로필 | 상이 | P1 |
| ResearchGate | ❌ | N/A | 연구, 논문, 프로필 | 스크래핑만 | P1 |
| Academia.edu | ❌ | N/A | 논문, 프로필 | 스크래핑만 | P2 |
| Kaggle | ✅ | API | 커널, 디스커션, 데이터셋 | 상이 | P1 |
| Xing | ⚠️ | API | 프로필, 포스트, 댓글 | 독일/유럽 | P2 |
| Viadeo | ❌ | N/A | 전문 프로필 | 스크래핑만 | P2 |

---

## 8. 게이밍 {#8-gaming}

### 게임 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Web API key | 프로필, 업적, 게임 라이브러리, 리뷰, 친구 | 100/5분 | P0 |
| Xbox Live | ✅ | Xbox Services API | 프로필, 업적, 게임 클립, 소셜 | 상이 | P1 |
| PlayStation Network | ❌ | Unofficial | 트로피, 프로필, 활동 | 리버스 엔지니어링 | P1 |
| Nintendo Switch | ⚠️ | Unofficial | 프로필, 게임 활동 | 리버스 엔지니어링 | P1 |
| Epic Games | ✅ | API | 친구, 업적, 스토어 데이터 | 상이 | P1 |
| Discord | ✅ | Bot token | 프로필, 활동, 메시지, 서버 | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | 게임 라이브러리, 업적 | 클라이언트 기반 | P1 |
| Ubisoft Connect | ❌ | N/A | 프로필, 업적 | 스크래핑만 | P2 |
| EA Play/Origin | ❌ | N/A | 프로필, 업적 | 스크래핑만 | P2 |
| Battle.net | ❌ | N/A | 프로필, 업적 | 스크래핑만 | P1 |

### 라이브 게이밍

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | 스트림, VOD, 클립, 채팅, 채널 포인트 | 상이 | P0 |
| Kick | ✅ | API | 스트림, 채팅, 채널 정보 | 성장 중 | P1 |
| YouTube Gaming | ✅ | Data API | 라이브 스트림, 채팅, VOD | 10,000 units/일 | P0 |
| Facebook Gaming | ✅ | Graph API | 스트림, 채팅 | 상이 | P1 |
| Trovo | ⚠️ | API | 스트림, 채팅 | 제한적 | P2 |

### 게이밍 커뮤니티

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Discord Servers | ✅ | Bot token | 메시지, 리액션, 음성 활동 | 50/1s | P0 |
| Steam Community | ✅ | Web API | 프로필 댓글, 그룹 디스커션, 리뷰 | 100/5분 | P0 |
| Steam Discussions | ✅ | Web API | 포럼 포스트, 댓글 | 100/5분 | P1 |
| Reddit r/gaming | ✅ | API | 포스트, 댓글, 디스커션 | 60/분 | P0 |
| ResetEra | ❌ | N/A | 포럼 포스트, 스레드 | 스크래핑만 | P2 |
| NeoGAF | ❌ | N/A | 포럼 포스트, 스레드 | 스크래핑만 | P2 |
| GameFAQs | ❌ | N/A | 게임 공략, 리뷰, 포럼 | 스크래핑만 | P2 |

### 게임별 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Minecraft (서버) | ⚠️ | Various | 서버 상태, 플레이어 채팅 | 서버 의존 | P2 |
| Roblox | ⚠️ | API | 프로필, 친구, 게임 활동 | 제한적 | P1 |
| Fortnite | ❌ | N/A | 통계, 리플레이 | 스크래핑만 | P2 |
| League of Legends | ⚠️ | API | 전적, 채팅, 통계 | 제한적 | P1 |
| Valorant | ⚠️ | API | 전적, 통계 | 제한적 | P1 |
| Overwatch | ⚠️ | API | 프로필, 통계, 커리어 | 제한적 | P2 |

---

## 9. 음악과 엔터테인먼트 {#9-music--entertainment}

### 음악 스트리밍

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | 재생목록, 트랙, 아티스트, 청취 이력, 최근 재생 | 상이 | P0 |
| Apple Music | ✅ | JWT/OAuth | 라이브러리, 재생목록, 재생 이력 | 상이 | P0 |
| YouTube Music | ✅ | Data API | 재생목록, 좋아요, 댓글 | 10,000 units/일 | P0 |
| Last.fm | ✅ | API | 스크로블, 좋아하는 트랙, 태그 | 5 요청/초 | P1 |
| Deezer | ✅ | OAuth | 재생목록, 트랙, 즐겨찾기 | 상이 | P1 |
| Tidal | ✅ | API | 재생목록, 즐겨찾기 | 상이 | P2 |
| SoundCloud | ⚠️ | OAuth | 트랙, 재생목록, 댓글, 좋아요 | 제한됨 | P1 |
| Bandcamp | ⚠️ | API | 컬렉션, 위시리스트, 댓글 | 제한적 | P1 |
| Pandora | ⚠️ | API | 스테이션, 북마크, 피드백 | 파트너만 | P2 |
| Napster | ⚠️ | API | 재생목록, 즐겨찾기 | 파트너만 | P2 |

### 음악 탐색과 공유

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | 컬렉션, 위시리스트, 평점, 리스트 | 1000/분 | P1 |
| MusicBrainz | ✅ | XML/Web Service | 평점, 태그, 컬렉션 | 1 요청/초 | P1 |
| RateYourMusic | ❌ | N/A | 평점, 리뷰, 리스트 | 스크래핑만 | P1 |
| Album of the Year | ❌ | N/A | 평점, 리뷰 | 스크래핑만 | P2 |
| Setlist.fm | ✅ | API | 셋리스트, 콘서트 | 상이 | P2 |
| Setlist.fm | ✅ | API | 콘서트 참석, 셋리스트 | 상이 | P2 |

---

## 10. 생산성과 지식 {#10-productivity--knowledge}

### 노트와 지식 관리

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | 데이터베이스 항목, 페이지, 블록, 댓글 | 상이 | P0 |
| Obsidian | ⚠️ | Plugin API | 노트, 볼트, 링크 | 로컬만 | P1 |
| Obsidian Publish | ❌ | N/A | 공개 노트 | 스크래핑만 | P1 |
| Roam Research | ⚠️ | API | 블록, 페이지, 그래프 | 제한적 | P1 |
| Evernote | ✅ | OAuth | 노트, 노트북, 태그 | 상이 | P1 |
| OneNote | ✅ | Graph API | 페이지, 섹션, 노트북 | 상이 | P1 |
| Bear | ❌ | N/A | 노트 | 로컬/스크래핑만 | P2 |
| Apple Notes | ⚠️ | Local API | 노트, 폴더 | 로컬만 | P2 |
| Google Keep | ✅ | REST API | 노트, 라벨, 알림 | 상이 | P1 |
| Simplenote | ✅ | API | 노트, 태그 | 상이 | P2 |
| Joplin | ✅ | API | 노트, 노트북, 태그 | 셀프 호스팅 | P2 |
| Logseq | ⚠️ | Plugin API | 블록, 페이지, 그래프 | 로컬만 | P2 |
| Athens | ⚠️ | API | 그래프, 블록 | 리서치 프로젝트 | P2 |

### 프로젝트 관리

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/API Token | 보드, 리스트, 카드, 댓글, 투표 | 상이 | P1 |
| Asana | ✅ | OAuth 2.0 | 작업, 프로젝트, 댓글, 스토리 | 상이 | P1 |
| Jira | ✅ | OAuth/API Token | 이슈, 댓글, 작업 로그 | 상이 | P1 |
| Monday.com | ✅ | API | 보드, 아이템, 업데이트 | 상이 | P1 |
| ClickUp | ✅ | API | 작업, 댓글, 문서 | 상이 | P1 |
| Notion (databases) | ✅ | OAuth | 작업, 데이터베이스, 댓글 | 상이 | P1 |
| Airtable | ✅ | API/Base token | 레코드, 댓글, 뷰 | 상이 | P1 |
| Smartsheet | ✅ | API | 시트, 행, 토론 | 상이 | P2 |
| Basecamp | ✅ | API | 메시지, 댓글, 할 일 | 상이 | P2 |
| Todoist | ✅ | OAuth | 작업, 댓글, 프로젝트 | 상이 | P2 |
| Microsoft To Do | ✅ | Graph API | 작업, 리스트 | 상이 | P2 |

### 위키와 지식 베이스

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | 문서 개정, 토론, 사용자 기여 | 500 요청/분 | P0 |
| Fandom | ✅ | MediaWiki API | 문서 개정, 토론, 댓글 | 상이 | P1 |
| Confluence | ✅ | OAuth/API | 페이지, 블로그, 댓글 | 상이 | P1 |
| GitLab Wiki | ✅ | API | 위키 페이지, 개정 | 상이 | P1 |
| GitHub Wiki | ✅ | API | 위키 페이지, 개정 | 5000/시간 | P0 |
| Notion (wiki) | ✅ | OAuth | 페이지, 데이터베이스, 댓글 | 상이 | P1 |
| XWiki | ✅ | REST API | 페이지, 댓글, 첨부 파일 | 셀프 호스팅 | P2 |
| PBworks | ✅ | API | 페이지, 개정, 댓글 | 상이 | P2 |
| WikiSpaces | 🔄 | Shut Down | N/A | N/A | N/A |
| BookStack | ✅ | API | 페이지, 챕터, 댓글 | 셀프 호스팅 | P2 |

---

## 11. Q&A 사이트 {#11-qa-sites}

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Stack Exchange Network | ✅ | OAuth/API Key | 170개 이상 사이트의 질문, 답변, 댓글 | 300/일 | P0 |
| Quora | ❌ | N/A | 질문, 답변, 업보트 | 스크래핑만 | P1 |
| Reddit (Q&A subs) | ✅ | OAuth | 질문, 답변, AMA | 60/분 | P0 |
| Yahoo Answers | 🔄 | Shut Down | N/A | 아카이브만 | P2 |
| Answers.com | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| Ask MetaFilter | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| Fluther | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| Answerbase | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| Blurtit | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| Answerbag | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| WikiAnswers | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |
| FunAdvice | ❌ | N/A | 라이프스타일 질문, 답변 | 스크래핑만 | P2 |
| HealthTap | ⚠️ | API | 의료 질문, 의사 답변 | 파트너만 | P2 |
| TED Conversations | ❌ | N/A | Q&A 토론 | 스크래핑만 | P2 |
| Gutefrage.net | ❌ | N/A | 독일어 Q&A | 스크래핑만 | P2 |
| Askville | 🔄 | Retired | N/A | N/A | N/A |

---

## 12. 데이팅 앱 {#12-dating-apps}

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | 프로필 소개, 메시지 | 리버스 엔지니어링만 | P2 |
| Bumble | ❌ | N/A | 프로필 소개, 프롬프트 | 리버스 엔지니어링만 | P2 |
| Hinge | ❌ | N/A | 프로필 소개, 좋아요, 댓글 | 리버스 엔지니어링만 | P2 |
| OkCupid | ❌ | N/A | 프로필, 답변, 에세이 | 리버스 엔지니어링만 | P2 |
| Match.com | ❌ | N/A | 프로필, 에세이 | 리버스 엔지니어링만 | P2 |
| Plenty of Fish | ❌ | N/A | 프로필, 포럼 포스트 | 리버스 엔지니어링만 | P2 |
| Grindr | ❌ | N/A | 프로필, 메시지 | 리버스 엔지니어링만 | P2 |
| HER | ❌ | N/A | 프로필, 포스트 | 리버스 엔지니어링만 | P2 |
| Lex | ❌ | N/A | 개인 광고 | 스크래핑만 | P2 |
| Feeld | ❌ | N/A | 프로필, 선호 | 리버스 엔지니어링만 | P2 |
| Ashley Madison | ❌ | N/A | 프로필 | 스크래핑만 | P2 |
| Badoo | ❌ | N/A | 프로필 | 스크래핑만 | P2 |
| Coffee Meets Bagel | ❌ | N/A | 프로필 | 스크래핑만 | P2 |
| Hily | ❌ | N/A | 프로필 | 스크래핑만 | P2 |

**참고:** 대부분의 데이팅 앱은 공개 API를 제공하지 않습니다. 접근에는 보통 리버스 엔지니어링이 필요하며 이용약관을 위반할 수 있습니다.

---

## 13. 중고 거래와 마켓플레이스 {#13-classifieds--marketplaces}

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/API Key | 상품 목록, 판매자 프로필, 피드백 | 상이 | P1 |
| Amazon Seller | ✅ | SP-API OAuth | 판매자 상품 목록, 피드백, Q&A | 상이 | P0 |
| Etsy | ✅ | OAuth 2.0 | 샵 상품 목록, 리뷰, 소개 섹션 | 상이 | P1 |
| MercardoLibre | ✅ | API | 상품 목록, 판매자 정보, 질문 | 상이 | P1 |
| Craigslist | ❌ | N/A | 포스트, 판매자 답장 | 스크래핑만 (어려움) | P2 |
| Facebook Marketplace | ⚠️ | Graph API | 상품 목록, 판매자 메시지 | 제한적 | P1 |
| Gumtree | ❌ | N/A | 상품 목록, 판매자 정보 | 스크래핑만 | P2 |
| OLX | ⚠️ | API | 상품 목록, 판매자 정보 | 지역별 | P2 |
| Wallapop | ❌ | N/A | 상품 목록, 채팅 | 스크래핑만 | P2 |
| OfferUp | ❌ | N/A | 상품 목록, 판매자 정보 | 스크래핑만 | P2 |
| Letgo | 🔄 | Merged | OfferUp과 병합 | N/A | N/A |
| Poshmark | ❌ | N/A | 상품 목록, 판매자 클로젯 | 스크래핑만 | P2 |
| Depop | ❌ | N/A | 상품 목록, 판매자 프로필 | 스크래핑만 | P2 |
| Mercari | ❌ | N/A | 상품 목록, 판매자 피드백 | 스크래핑만 | P2 |
| ThredUP | ❌ | N/A | 상품 목록 | 스크래핑만 | P2 |
| AliExpress | ✅ | API | 상품 목록, 판매자 피드백 | 상이 | P1 |
| Alibaba | ✅ | API | 상품 목록, 판매자 정보 | 상이 | P1 |

---

## 14. 교육 {#14-education}

### 온라인 학습 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | Partner API | 강좌, 평가, 토론, 동료 리뷰 | 파트너만 | P1 |
| edX | ⚠️ | Partner API | 강좌, 토론, 위키 | 파트너만 | P1 |
| Udemy | ⚠️ | Instructor API | 강좌, 리뷰, 질문, 답변 | 강사만 | P1 |
| Khan Academy | ✅ | API | 연습 문제, 토론, 사용자 진도 | 상이 | P1 |
| Codecademy | ⚠️ | API | 강좌, 연습 문제, 포럼 포스트 | 엔터프라이즈만 | P1 |
| Pluralsight | ⚠️ | API | 강좌, 평가 | 엔터프라이즈만 | P2 |
| LinkedIn Learning | ⚠️ | API | 강좌, Q&A | 엔터프라이즈만 | P1 |
| Skillshare | ❌ | N/A | 강좌, 프로젝트, 토론 | 스크래핑만 | P2 |
| Udacity | ⚠️ | API | 강좌, 프로젝트 리뷰 | 파트너만 | P2 |
| FutureLearn | ❌ | N/A | 강좌, 토론 | 스크래핑만 | P2 |
| MasterClass | ❌ | N/A | 강좌 | 스크래핑만 | P2 |
| Domestika | ❌ | N/A | 강좌, 프로젝트, 댓글 | 스크래핑만 | P2 |
| Brilliant | ❌ | N/A | 강좌, 토론 | 스크래핑만 | P2 |
| DataCamp | ⚠️ | API | 강좌, 연습 문제, 프로젝트 | 엔터프라이즈만 | P2 |
| Educative | ❌ | N/A | 강좌 | 스크래핑만 | P2 |
| Frontend Masters | ❌ | N/A | 강좌, Q&A | 스크래핑만 | P2 |

### MOOC 토론 포럼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | Partner API | 토론 포스트, 동료 리뷰 | 파트너만 | P1 |
| edX Forums | ⚠️ | Partner API | 토론 스레드, 댓글 | 파트너만 | P1 |
| Udemy Q&A | ⚠️ | Instructor API | 강좌 질문, 답변 | 강사만 | P1 |
| Khan Academy | ✅ | API | 영상 댓글, 팁, 질문 | 상이 | P1 |
| Codecademy Forums | ⚠️ | API | 포럼 포스트, 답글 | 엔터프라이즈만 | P2 |

### 교육 커뮤니티

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | Q&A, 교재 풀이 | 스크래핑만 | P1 |
| Quizlet | ⚠️ | API | 플래시카드, 학습 세트, 클래스 | 제한적 | P2 |
| Course Hero | ❌ | N/A | 학습 자료, Q&A | 스크래핑만 | P2 |
| Brainly | ❌ | N/A | Q&A, 설명 | 스크래핑만 | P1 |
| Bartleby | ❌ | N/A | Q&A, 교재 풀이 | 스크래핑만 | P2 |
| Numerade | ❌ | N/A | 영상 설명, Q&A | 스크래핑만 | P2 |
| Wyzant | ❌ | N/A | Q&A | 스크래핑만 | P2 |
| SparkNotes | ❌ | N/A | 학습 가이드, 포럼 | 스크래핑만 | P2 |

---

## 15. 니치 및 아카이브 플랫폼 {#15-niche--archived-platforms}

### 아카이브된 소셜 플랫폼 (역사적 데이터)

| 플랫폼 | 상태 | 접근 방식 | 데이터 유형 | 우선순위 |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | 아카이브/스크래핑 | 프로필, 포스트, 메시지, 음악 | P2 |
| LiveJournal | ✅ | API | 일기 항목, 댓글, 관심사 | P1 |
| GeoCities | 🔄 | Internet Archive | 웹 페이지 (정적) | P2 |
| Angelfire | 🔄 | Internet Archive | 웹 페이지 (정적) | P2 |
| Tripod | 🔄 | Internet Archive | 웹 페이지 (정적) | P2 |
| Friendster | 🔄 | 아카이브 | 프로필, 추천사, 메시지 | P2 |
| Orkut | 🔄 | 아카이브 | 프로필, 스크랩, 커뮤니티 | P2 |
| Google+ | 🔄 | 아카이브 (제한) | 프로필, 포스트, 댓글 | P2 |
| Vine | 🔄 | 아카이브 (제한) | 영상, 댓글 | P2 |
| Periscope | 🔄 | 아카이브 | 방송, 댓글 | P2 |

### 니치 관심사 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Ravelry (뜨개질) | ❌ | N/A | 프로젝트, 도안, 포럼 포스트 | 스크래핑만 | P2 |
| Wattpad (집필) | ⚠️ | API | 스토리, 댓글, 독서 목록 | 제한적 | P2 |
| Archive of Our Own | ❌ | N/A | 팬픽, 댓글, 쿠도스 | 스크래핑만 | P2 |
| FanFiction.net | ❌ | N/A | 팬픽, 리뷰 | 스크래핑만 | P2 |
| DeviantArt | ⚠️ | API | 작품, 댓글, 즐겨찾기 | 제한적 | P2 |
| FurAffinity | ❌ | N/A | 아트, 댓글, 즐겨찾기 | 스크래핑만 | P2 |
| Newgrounds | ⚠️ | API | 아트, 게임, 영상, 리뷰 | 제한적 | P2 |
| itch.io | ✅ | API | 게임, 댓글, 개발 로그 | 상이 | P2 |
| RPGGeek | ✅ | XML API | 게임, 평점, geeklist | 상이 | P2 |
| BoardGameGeek | ✅ | XML API | 게임, 평점, geeklist | 상이 | P2 |
| VideoGameGeek | ✅ | XML API | 게임, 평점 | 상이 | P2 |
| RPG.net | ❌ | N/A | 리뷰, 포럼 포스트 | 스크래핑만 | P2 |

### 특화 커뮤니티

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | 포럼 포스트, 토크 스레드 | 스크래핑만 | P2 |
| BabyCenter | ❌ | N/A | 커뮤니티 포스트, 출산 클럽 | 스크래핑만 | P2 |
| CafeMom | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| TripAdvisor Forums | ❌ | N/A | 포럼 포스트, 답글 | 스크래핑만 | P2 |
| CruiseCritic | ❌ | N/A | 포럼 포스트, 리뷰 | 스크래핑만 | P2 |
| FlyerTalk | ❌ | N/A | 포럼 포스트 | 스크래핑만 | P2 |
| FatWallet | 🔄 | Archived | 포럼 포스트 | 아카이브만 | P2 |
| Slickdeals | ✅ | API | 딜, 댓글, 투표 | 상이 | P2 |
| DealNews | ❌ | N/A | 딜, 댓글 | 스크래핑만 | P2 |
| Woot | ❌ | N/A | 딜, 포럼 | 스크래핑만 | P2 |
| Kotaku (tips) | ✅ | Tips line | 게임 뉴스, 팁 | 이메일 제출 | P2 |
| Gawker network | 🔄 | Archived | 블로그 포스트, 댓글 | 아카이브만 | P2 |

### 정치와 사회 운동

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | 청원, 서명, 이유 | 상이 | P1 |
| Avaaz | ❌ | N/A | 캠페인, 행동, 댓글 | 스크래핑만 | P2 |
| MoveOn | ❌ | N/A | 청원, 댓글 | 스크래핑만 | P2 |
| Care2 | ❌ | N/A | 청원, 댓글 | 스크래핑만 | P2 |
| Reddit political subs | ✅ | API | 포스트, 댓글 | 60/분 | P0 |

### 취미와 공예 커뮤니티

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | 프로젝트, 댓글, 즐겨찾기 | 상이 | P2 |
| Hackster.io | ✅ | API | 프로젝트, 댓글, 로그 | 상이 | P2 |
| Hackaday | ❌ | N/A | 프로젝트, 댓글 | 스크래핑만 | P2 |
| Thingiverse | ✅ | API | 3D 모델, 댓글, 제작물 | 상이 | P2 |
| Cults3D | ❌ | N/A | 3D 모델, 댓글 | 스크래핑만 | P2 |
| Printables | ❌ | N/A | 3D 모델, 댓글 | 스크래핑만 | P2 |
| Pinterest | ✅ | OAuth | 핀, 보드, 댓글 | 1000/시간 | P1 |
| Houzz | ❌ | N/A | 사진, 토론 | 스크래핑만 | P2 |
| Apartment Therapy | ❌ | N/A | 집 투어, 댓글 | 스크래핑만 | P2 |
| Thrift store communities | ❌ | Various | 발견물, 토론 | 스크래핑만 | P2 |

---

## 16. 지역 플랫폼 {#16-regional-platforms}

### 중국

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | Mini-program API | 모멘트, 메시지, 미니프로그램 | 중국만 | P1 |
| Weibo | ✅ | Open Platform API | 포스트, 댓글, 좋아요, 리포스트 | 상이 | P1 |
| Douyin (TikTok China) | ⚠️ | API | 영상, 댓글, 좋아요 | 중국만 | P1 |
| Xiaohongshu (RED) | ❌ | N/A | 포스트, 댓글, 리뷰 | 스크래핑만 | P1 |
| Kuaishou | ⚠️ | API | 영상, 댓글, 좋아요 | 중국만 | P2 |
| Bilibili | ✅ | API | 영상, 댓글, 탄막 | 상이 | P1 |
| Zhihu | ⚠️ | API | 질문, 답변, 아티클 | 제한적 | P1 |
| Youku | ⚠️ | API | 영상, 댓글 | 제한적 | P2 |
| QQ | ⚠️ | API | 메시지, Qzone 포스트 | 중국만 | P1 |
| Douban | ✅ | API | 리뷰, 토론, 그룹 | 상이 | P1 |
| Baidu Tieba | ❌ | N/A | 포럼 포스트, 댓글 | 스크래핑만 | P1 |
| Dianping | ⚠️ | API | 리뷰, 사진, 팁 | 중국만 | P1 |

### 러시아

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| VKontakte (VK) | ✅ | OAuth | 포스트, 메시지, 그룹, 댓글 | 상이 | P1 |
| Odnoklassniki | ⚠️ | API | 포스트, 그룹, 댓글 | 제한적 | P2 |
| Yandex Zen | ❌ | N/A | 포스트, 댓글, 좋아요 | 스크래핑만 | P2 |
| Telegram (Russia) | ✅ | Bot API | 메시지, 채널, 그룹 | 30/1s | P0 |

### 일본

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | Messaging API | 메시지, 타임라인 포스트 | 상이 | P1 |
| Mixi | ✅ | Graph API | 다이어리 포스트, 댓글 | 일본만 | P2 |
| Ameblo | ❌ | N/A | 블로그 포스트, 댓글 | 스크래핑만 | P2 |
| Peing | ❌ | N/A | 질문, 답변 | 스크래핑만 | P2 |

### 대한민국

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | Plus Friend API | 메시지, 프로필 | 한국만 | P1 |
| Naver | ✅ | API | 블로그 포스트, Cafe 토론 | 상이 | P1 |
| Naver Cafe | ✅ | API | 포럼 포스트, 댓글 | 상이 | P1 |
| Naver Band | ✅ | API | Band 포스트, 댓글 | 상이 | P2 |

### 동남아시아

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Zalo (Vietnam) | ✅ | API | 메시지, 포스트 | 베트남만 | P2 |
| Shopee | ⚠️ | API | 상품 목록, 리뷰 | 지역별 | P1 |
| Lazada | ⚠️ | API | 상품 목록, 리뷰 | 지역별 | P1 |
| Tokopedia | ⚠️ | API | 상품 목록, 리뷰 | 인도네시아 | P2 |
| Bukalapak | ❌ | N/A | 상품 목록, 리뷰 | 인도네시아 | P2 |

### 인도

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Moj | ❌ | N/A | 영상, 댓글 | 스크래핑만 | P2 |
| Chingari | ❌ | N/A | 영상, 댓글 | 스크래핑만 | P2 |
| Koo | ⚠️ | API | 포스트, 댓글 | 제한적 | P2 |

### 기타 지역

| 플랫폼 | 지역 | API | 데이터 유형 | 우선순위 |
|----------|--------|-----|------------|----------|
| Xing | DACH | ⚠️ | 전문 프로필, 포스트 | P2 |
| Viadeo | 프랑스 | ❌ | 전문 프로필 | P2 |
| VK | 러시아 | ✅ | 소셜 포스트, 메시지 | P1 |
| Odnoklassniki | 러시아 | ⚠️ | 포스트, 그룹 | P2 |
| Skyrock | 프랑스 | ❌ | 블로그 포스트, 프로필 | P2 |
| Netlog | 글로벌 (서비스 종료) | 🔄 | 아카이브만 | P2 |

---

## 17. 탈중앙화/Fediverse {#17-decentralizedfediverse}

### ActivityPub 플랫폼

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | REST API | 툿, 답글, 부스트, 즐겨찾기, 리스트 | 인스턴스별 | P0 |
| Lemmy | ✅ | API | 포스트, 댓글, 커뮤니티, 투표 | 인스턴스별 | P1 |
| PeerTube | ✅ | API | 영상, 댓글, 채널, 팔로우 | 인스턴스별 | P1 |
| Pixelfed | ✅ | Mastodon API | 사진, 앨범, 댓글, 좋아요 | 인스턴스별 | P1 |
| Friendica | ✅ | API | 포스트, 댓글, 사진 | 인스턴스별 | P1 |
| Pleroma | ✅ | Mastodon API | 포스트, 리액션, 대화 | 인스턴스별 | P1 |
| Misskey | ✅ | API | 포스트, 리액션, 드라이브 | 인스턴스별 | P1 |
| Funkwhale | ✅ | REST API | 트랙, 재생목록, 즐겨찾기 | 인스턴스별 | P2 |
| WriteFreely | ✅ | API | 블로그 포스트, 댓글 | 인스턴스별 | P2 |
| Plume | ✅ | API | 블로그 포스트, 아티클, 좋아요 | 인스턴스별 | P2 |
| Mobilizon | ✅ | API | 이벤트, 댓글, 그룹 | 인스턴스별 | P2 |
| BookWyrm | ✅ | API | 도서, 리뷰, 인용 | 인스턴스별 | P2 |
| Prismo | ✅ | API | 포스트, 댓글, 부스트 | 인스턴스별 | P2 |
| Hubzilla | ✅ | API | 포스트, 아티클, 채널 | 페더레이션 | P2 |
| Diaspora* | ⚠️ | API | 포스트, 댓글, 애스펙트 | 제한적 | P2 |

### 기타 탈중앙화

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | 메시지, 방, 접속 상태, 리액션 | 페더레이션 | P0 |
| Scuttlebutt | ✅ | Protocol | 메시지, 포스트, 팔로우 | P2P 네트워크 | P2 |
| Solid | ✅ | PODs | 데이터 팟, 앱 | 탈중앙화 | P2 |
| IPFS | ✅ | API | 분산 콘텐츠 | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocol | 소셜 메시지, 피드 | P2P | P2 |
| Nostr | ✅ | Protocol | 노트, 리액션, zap 결제 | P2P | P1 |
| Bluesky | ✅ | AT Protocol | 포스트, 좋아요, 팔로우 | 페더레이션 | P0 |
| Farcaster | ✅ | Protocol | 캐스트, 리액션, 사용자 데이터 | 페더레이션 | P1 |

---

## 18. 기타 카테고리 {#18-other-categories}

### 북마크 서비스

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | 북마크, 컬렉션, 하이라이트 | 상이 | P1 |
| Pocket | ✅ | OAuth 2.0 | 저장한 항목, 태그, 즐겨찾기 | 상이 | P1 |
| Diigo | ✅ | API Key | 북마크, 하이라이트, 주석 | 상이 | P1 |
| Pinterest | ✅ | OAuth 2.0 | 핀, 보드, 댓글, 섹션 | 1000/시간 | P1 |
| Delicious | 🔄 | Limited | 북마크, 태그 | 아카이브만 | P2 |
| Instapaper | ✅ | API | 북마크, 하이라이트, 노트 | 상이 | P1 |
| Save to Notion | ⚠️ | Unofficial | Notion을 통한 북마크 | Notion API 경유 | P1 |

### 뉴스 애그리게이터

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | Official API | 포스트, 댓글, 업보트 | Firebase API | P0 |
| Reddit | ✅ | OAuth | 포스트, 댓글, 업보트 | 60/분 | P0 |
| Digg | ⚠️ | API | 포스트, 댓글 | 제한적 | P2 |
| Slashdot | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Fark | ❌ | N/A | 포스트, 댓글 | 스크래핑만 | P2 |
| Flipboard | ❌ | N/A | 큐레이션 매거진, 아티클 | 스크래핑만 | P2 |
| Google News | ✅ | RSS/API | 뉴스 항목 | RSS/API | P1 |
| Apple News | ❌ | N/A | 뉴스 항목 | 스크래핑만 | P2 |
| Feedly | ✅ | API | 저장한 아티클, 태그 | 상이 | P1 |
| Inoreader | ✅ | API | 저장한 아티클, 태그 | 상이 | P1 |

### 건강과 피트니스

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | 활동, 수면, 심박수, 식단 기록, 소셜 | 상이 | P1 |
| Strava | ✅ | OAuth 2.0 | 활동, 댓글, 쿠도스, 클럽 | 상이 | P1 |
| MyFitnessPal | ⚠️ | Partner API | 식단 일지, 운동, 체중 | 파트너만 | P1 |
| Apple HealthKit | ✅ | iOS API | 건강 데이터, 운동 | iOS만 | P1 |
| Google Fit | ⚠️ | Deprecating 2026 | 활동, 목표 | Health Connect로 이전 중 | P1 |
| Health Connect (Android) | ✅ | API | 건강 데이터, 활동 | Android만 | P1 |
| RunKeeper | ❌ | Partner only | 활동, 소셜 | 파트너만 | P2 |
| MapMyFitness | ✅ | API | 운동, 경로, 댓글 | 상이 | P1 |
| Endomondo | 🔄 | Shut down | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | 활동, 건강 지표, 소셜 | 상이 | P1 |
| Withings | ✅ | API | 건강 지표, 수면 | 상이 | P2 |
| Whoop | ✅ | API | 회복, 부하, 수면 | 멤버 접근 | P2 |
| Oura Ring | ✅ | API | 수면, 활동, 건강 데이터 | 멤버 접근 | P2 |

### 여행

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | 리뷰, 포럼 포스트 | 스크래핑만 | P1 |
| Airbnb | ⚠️ | Limited API | 숙소 목록, 리뷰 | 파트너만 | P1 |
| Booking.com | ❌ | N/A | 숙소 목록, 리뷰 | 스크래핑만 | P1 |
| Expedia | ⚠️ | API | 숙소 목록, 리뷰 | 파트너만 | P2 |
| Yelp | ✅ | API Key | 리뷰, 팁, 사진, 체크인 | 5000/일 | P1 |
| Foursquare | ✅ | API | 장소 팁, 사진, 좋아요 | 상이 | P2 |
| Lonely Planet | ❌ | N/A | 가이드, 포럼 포스트 | 스크래핑만 | P2 |
| NomadList | ❌ | N/A | 도시 리뷰, 포럼 | 스크래핑만 | P2 |
| Couchsurfing | ❌ | N/A | 프로필, 참조 | 스크래핑만 | P2 |
| Trustpilot (travel) | ⚠️ | API | 리뷰 | 비즈니스만 | P2 |

### 취업 게시판과 커리어

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | Publisher API | 채용 공고, 회사 리뷰 | 파트너만 | P1 |
| LinkedIn | ✅ | OAuth 2.0 | 채용 프로필, 포스트, 아티클 | 제한적 | P0 |
| Glassdoor | 🔄 | Retired | 회사 리뷰, 연봉 | N/A | P2 |
| Monster | ⚠️ | API | 채용 공고 | 파트너만 | P2 |
| ZipRecruiter | ⚠️ | API | 채용 공고 | 파트너만 | P2 |
| CareerBuilder | ⚠️ | API | 채용 공고 | 파트너만 | P2 |
| Dice | ⚠️ | API | IT 채용 공고 | 파트너만 | P2 |
| Hired | ⚠️ | API | 채용 매칭 | 파트너만 | P2 |
| AngelList (Wellfound) | ⚠️ | API | 스타트업 채용, 프로필 | 제한적 | P1 |
| Remote OK | ❌ | N/A | 원격 채용 공고 | 스크래핑만 | P2 |
| We Work Remotely | ❌ | N/A | 원격 채용 공고 | 스크래핑만 | P2 |
| Stack Overflow Jobs | 🔄 | Retired | 개발자 채용 | N/A | N/A |

### 부동산

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | 매물 목록, 리뷰 | 스크래핑/API 애그리게이터만 | P1 |
| Redfin | ❌ | N/A | 매물 목록, 에이전트 리뷰 | 스크래핑/API 애그리게이터만 | P1 |
| Realtor.com | ❌ | N/A | 매물 목록, 에이전트 리뷰 | 스크래핑/API 애그리게이터만 | P1 |
| Trulia | ❌ | N/A | 매물 목록, 리뷰 | 스크래핑/API 애그리게이터만 | P1 |
| Apartments.com | ❌ | N/A | 매물 목록, 리뷰 | 스크래핑만 | P2 |
| HotPads | ❌ | N/A | 매물 목록 | 스크래핑만 | P2 |
| Zumper | ❌ | N/A | 매물 목록, 리뷰 | 스크래핑만 | P2 |
| Rightmove | ❌ | N/A | 매물 목록 (영국) | 스크래핑만 | P2 |
| Zoopla | ❌ | N/A | 매물 목록 (영국) | 스크래핑만 | P2 |

### 금융과 돈

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | Shut down | N/A | N/A | N/A |
| YNAB | ❌ | N/A | 예산 카테고리, 거래 | 툴킷만 | P2 |
| Personal Capital (Empower) | ❌ | N/A | 투자 보유 내역 | 스크래핑만 | P2 |
| Credit Karma | ❌ | N/A | 금융 프로필 | 스크래핑만 | P2 |
| Robinhood | ⚠️ | Unofficial | 거래, 관심 목록 | 리버스 엔지니어링 | P2 |
| Public.com | ⚠️ | API | 거래, 소셜 피드 | 제한적 | P2 |
| eToro | ⚠️ | API | 거래, 소셜 피드 | 제한적 | P2 |
| Reddit r/personalfinance | ✅ | API | 포스트, 댓글, 조언 | 60/분 | P1 |
| Reddit r/financialindependence | ✅ | API | 포스트, 댓글 | 60/분 | P1 |

### 이벤트와 티켓팅

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | 이벤트, 참석자, 주문 | 상이 | P1 |
| Meetup | ✅ | GraphQL | 이벤트, RSVP, 멤버 프로필 | 상이 | P1 |
| Ticketmaster | ✅ | API | 이벤트, 티켓 | 상이 | P1 |
| Facebook Events | ✅ | Graph API | 이벤트, RSVP, 관심 표시 | 상이 | P1 |
| Discord Events | ✅ | Bot API | 예정된 이벤트, RSVP | 상이 | P1 |
| TicketLeap | ⚠️ | API | 이벤트, 참석자 | 상이 | P2 |
| Universe | ⚠️ | API | 이벤트, 참석자 | 상이 | P2 |
| Brown Paper Tickets | ⚠️ | API | 이벤트 | 상이 | P2 |

### 음식과 다이닝

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | API Key | 리뷰, 사진, 팁, 체크인 | 5000/일 | P1 |
| Zomato | ✅ | API | 리뷰, 사진, 평점 | 상이 | P2 |
| OpenTable | ✅ | API | 레스토랑 정보, 리뷰 | 상이 | P2 |
| Foursquare | ✅ | API | 장소 팁, 사진 | 상이 | P2 |
| TripAdvisor | ❌ | N/A | 레스토랑 리뷰 | 스크래핑만 | P1 |
| Google Places | ✅ | Places API | 리뷰, 사진 | 쿼터 기반 | P0 |
| UberEats | ❌ | N/A | 레스토랑 목록, 리뷰 | 스크래핑만 | P2 |
| DoorDash | ❌ | N/A | 레스토랑 목록, 리뷰 | 스크래핑만 | P2 |
| Grubhub | ❌ | N/A | 레스토랑 목록, 리뷰 | 스크래핑만 | P2 |

### 도서와 독서

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | Retired 2020 | 리뷰, 평점 | N/A | P2 |
| Open Library | ✅ | JSON API | 도서 데이터, 리뷰, 판본 | 공개 | P1 |
| LibraryThing | ⚠️ | API | 도서, 리뷰, 평점 | 멤버만 | P2 |
| StoryGraph | ⚠️ | API | 도서, 리뷰, 평점 | 제한적 | P1 |
| Amazon Books | ❌ | N/A | 리뷰, 평점 | 스크래핑 차단 | P1 |
| Google Books | ✅ | API | 도서, 리뷰 | 상이 | P1 |
| WorldCat | ✅ | API | 도서관 소장 자료, 리스트 | 상이 | P2 |
| OverDrive/Libby | ❌ | N/A | 대출 도서 | 도서관만 | P2 |

### 디자인과 창작

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | 파일, 댓글, 리액션 | 상이 | P1 |
| Canva | ✅ | Connect API | 디자인, 댓글, 브랜드 키트 | 상이 | P1 |
| Adobe CC | ✅ | Library API | 창작 애셋 | 상이 | P2 |
| Sketch | ✅ | Plugin API | 문서, 댓글 | Mac만 | P1 |
| Dribbble | ✅ | v2 API | 샷, 프로젝트, 댓글, 좋아요 | 상이 | P1 |
| Behance | ⚠️ | API | 프로젝트, 댓글, 어프리시에이션 | 제한적 | P1 |
| ArtStation | ❌ | N/A | 아트워크, 댓글 | 스크래핑만 | P2 |
| Sketchfab | ✅ | API | 3D 모델, 댓글 | 상이 | P2 |

### 블록체인과 크립토

| 플랫폼 | API | 인증 | 데이터 유형 | 속도 제한 | 우선순위 |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NODE | 트랜잭션, 스마트 컨트랙트, 메시지 | 상이 | P1 |
| Bitcoin | ✅ | RPC/NODE | 트랜잭션, 지갑 주소 | 상이 | P1 |
| Etherscan | ✅ | API | 트랜잭션, 컨트랙트 상호작용 | 상이 | P1 |
| Blockchain.com | ✅ | API | 지갑 트랜잭션, 주소 | 상이 | P1 |
| BlockCypher | ✅ | API | 트랜잭션, 주소 | 상이 | P2 |
| Chainalysis | ✅ | API | 트랜잭션 분석, 리스크 스코어링 | 엔터프라이즈 | P2 |
| Nansen | ✅ | API | 지갑 라벨링, 트랜잭션 | 유료 | P2 |
| Dune Analytics | ✅ | API | 쿼리 결과, 대시보드 | 상이 | P2 |
| Lens Protocol | ✅ | GraphQL | 포스트, 댓글, 팔로우, 프로필 | 상이 | P1 |
| Farcaster | ✅ | Protocol | 캐스트, 리액션, 사용자 데이터 | 상이 | P1 |

---

## 요약 통계

**카탈로그에 등록된 총 서비스: 500개 이상**

### 카테고리별:

| 카테고리 | 수 |
|----------|-------|
| 소셜 미디어 | 50+ |
| 개발자 플랫폼 | 40+ |
| 커뮤니케이션 플랫폼 | 60+ |
| 포럼과 커뮤니티 | 50+ |
| 콘텐츠 제작 | 40+ |
| 리뷰와 평론 | 30+ |
| 전문 네트워크 | 20+ |
| 게이밍 | 30+ |
| 음악과 엔터테인먼트 | 20+ |
| 생산성과 지식 | 40+ |
| Q&A 사이트 | 20+ |
| 데이팅 앱 | 20+ |
| 중고 거래와 마켓플레이스 | 20+ |
| 교육 | 20+ |
| 니치 및 아카이브 플랫폼 | 100+ |
| 지역 플랫폼 | 30+ |
| 탈중앙화/Fediverse | 20+ |
| 기타 카테고리 | 30+ |

### API 이용 가능 여부별:

| 상태 | 수 | 비율 |
|--------|-------|------------|
| 완전한 API (✅) | 200+ | ~40% |
| 제한적 API (⚠️) | 100+ | ~20% |
| 공식 API 없음 (❌) | 150+ | ~30% |
| 지원 중단/종료 (🔄) | 50+ | ~10% |

---

## 구현 우선순위

### 우선순위 0 (최우선 구현)

이 플랫폼들은 다음을 갖추고 있습니다:
- 문서화가 잘 되어 있고 안정적인 API
- 높은 사용자 참여와 표현력 있는 콘텐츠
- 합리적인 속도 제한
- 명확한 인증 방식

**주요 P0 플랫폼:**
- Twitter/X, Reddit, GitHub, Stack Exchange, Discord, YouTube, Gmail, LinkedIn, Steam, Wikipedia, Medium, Telegram, Slack, Google Workspace, Mastodon

### 우선순위 1 (중요)

이 플랫폼들은 다음을 갖추고 있습니다:
- 이용 가능한 API (일부 제한 있음)
- 성격 추출에 유용한 좋은 콘텐츠
- 중간 수준의 구현 복잡도

### 우선순위 2 (있으면 좋음)

이 플랫폼들은:
- 공식 API가 제한적이거나 없음
- 스크래핑 필요 (법적/기술적 문제 가능성)
- 더 작은 사용자 기반
- 아카이브되었거나 역사적인 플랫폼

---

## 구현 노트

1. **인증 방식:**
   - OAuth 2.0이 가장 일반적인 표준입니다
   - 개발자 플랫폼에는 개인 액세스 토큰
   - 간단한 통합에는 API 키
   - 일부 플랫폼은 파트너/애플리케이션 승인이 필요합니다

2. **속도 제한:**
   - 항상 속도 제한을 존중하세요
   - 재시도에는 지수 백오프를 구현하세요
   - 가능하면 응답을 캐시하세요
   - 사용자 기반 제한과 애플리케이션 기반 제한을 구분해서 고려하세요

3. **데이터 접근 패턴:**
   - 과거 데이터 접근 방식은 플랫폼마다 크게 다릅니다
   - 실시간 접근과 배치 접근의 장단점을 고려하세요
   - 일부 플랫폼은 데이터 유형별로 사용자 동의가 필요합니다
   - 속도 제한이 데이터 수집 일정에 영향을 줄 수 있습니다

4. **법적 및 윤리적 사항:**
   - 각 플랫폼의 이용약관을 검토하세요
   - 사용자의 프라이버시 설정을 존중하세요
   - 적절한 데이터 보존 정책을 구현하세요
   - GDPR/CCPA 컴플라이언스를 고려하세요

5. **기술적 고려 사항:**
   - API 안정성과 버저닝
   - 실시간 데이터를 위한 웹훅 가용성
   - 대량 내보내기 기능
   - 대규모 데이터셋의 페이지네이션 전략

---

## API 디렉터리 자료

추가 API를 발견하기 위한 자료:

- [API.guru](https://api.guru/) - API의 Wikipedia
- [ProgrammableWeb](https://www.programmableweb.com/) - API 디렉터리
- [RapidAPI](https://rapidapi.com/) - API 마켓플레이스
- [Public APIs](https://publicapis.dev/) - 공개 API 큐레이션 목록
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) - GitHub 저장소

---

## 기여하기

이 카탈로그는 살아있는 문서입니다. 새 서비스를 추가하려면:

1. 플랫폼 이름 포함
2. API 이용 가능 여부
3. 인증 방식
4. 이용 가능한 데이터 유형
5. 속도 제한
6. 우선순위 수준

추가 사항은 Idiomark 저장소에 풀 리퀘스트나 이슈로 제출해 주세요.

---

*문서 버전: 1.0*
*마지막 업데이트: 2026-02-10*
*총 서비스 수: 500개 이상*

---

## 출처

### 조사 자료

- [10 Best Unified Social Media APIs for Developers in 2026 - Outstand](https://www.outstand.so/blog/best-unified-social-media-apis-for-devs)
- [10 Best Social Media APIs for Developers [2026 Comparison]](https://getlate.dev/blog/top-10-social-media-apis-for-developers)
- [Top 5 Social Media API for Data Collection and Analytics in 2026](https://www.cm-alliance.com/cybersecurity-blog/top-5-social-media-api-for-data-collection-and-analytics-in-2026)
- [The Ultimate Guide to the Best Social Media Scraping APIs in 2026](https://sociavault.com/blog/best-social-media-scraping-apis-2026)
- [Instagram Graph API: Complete Developer Guide for 2026](https://elfsight.com/blog/instagram-graph-api-complete-developer-guide-for-2026)
- [Top Twitter/X Data API Providers Compared (2026)](https://netrows.com/blog/top-twitter-x-data-api-providers-2026)
- [Stack Exchange API - Official Documentation](https://api.stackexchange.com/)
- [Stack Exchange Sites Directory](https://stackexchange.com/sites)
- [YouTube Data API v3 - Google Developers](https://developers.google.com/youtube/v3)
- [WordPress REST API - Developer Resources](https://developer.wordpress.org/rest-api/)
- [Medium API Documentation - GitHub](https://github.com/Medium/medium-api-docs)
- [Blogger API v3 - Google Developers](https://developers.google.com/blogger)
- [Steam Web API - Valve](https://steamcommunity.com/dev)
- [Steamworks Documentation](https://partner.steamgames.com/doc/webapi_overview)
- [Twitch API Documentation](https://dev.twitch.tv/docs)
- [Discord Developer Portal](https://discord.com/developers/docs)
- [Slack API Documentation](https://api.slack.com/)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Signal - No Public API](https://signal.org/)
- [Notion API Documentation](https://developers.notion.com/)
- [Figma Developer Documentation](https://developers.figma.com/)
- [Canva Developer Documentation](https://www.canva.dev/docs/connect/)
- [Dribbble API v2](https://developer.dribbble.com/)
- [Spotify Web API](https://developer.spotify.com/documentation/web-api)
- [Apple Music API - Apple Developer](https://developer.apple.com/documentation/applemusicapi)
- [Last.fm API](https://www.last.fm/api)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
- [GitLab REST API Documentation](https://docs.gitlab.com/api/rest/)
- [Dev.to API Documentation](https://developers.forem.com/api)
- [Hacker News Official API](https://github.com/HackerNews/API)
- [Reddit API Documentation](https://www.reddit.com/dev/api/)
- [Mastodon API Documentation](https://docs.joinmastodon.org/)
- [Matrix Application Service API](https://matrix.org/docs/spec/application_service/r0.1.2)
- [Eventbrite API Documentation](https://www.eventbrite.com/platform/)
- [Meetup GraphQL API](https://www.meetup.com/graphql/)
- [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
- [Yelp Fusion API](https://docs.developer.yelp.com/)
- [Fitbit Web API](https://dev.fitbit.com/)
- [Strava API v3](https://developers.strava.com/)
- [Wikipedia/MediaWiki API](https://www.mediawiki.org/wiki/API)
- [LinkedIn API Documentation](https://learn.microsoft.com/en-us/linkedin/)
- [Twitch Developer Documentation](https://dev.twitch.tv/docs)
- [Kick Developer Portal](https://dev.kick.com/)
- [Threads API - Meta for Developers](https://developers.facebook.com/docs/threads/)
- [BlueSky API Documentation](https://docs.bsky.app/)
- [VK API Documentation](https://dev.vk.com/en/reference)
- [LINE Developers](https://developers.line.biz/en/)
- [NAVER Developers](https://developers.naver.com/)
- [Weibo Open Platform](https://open.weibo.com/)
- [Funkwhale API Documentation](https://docs.funkwhale.audio/)
- [Friendica API Documentation](https://wiki.friendi.ca/docs/api)
- [Misskey API Documentation](https://misskey-hub.net/en/docs/for-developers/api/)
- [Pleroma API Documentation](https://api.pleroma.social/)
- [Pixelfed API Documentation](https://docs.pixelfed.org/technical-documentation/api/)
- [Lemmy Documentation](https://join-lemmy.org/docs/)
- [PeerTube Documentation](https://docs.joinpeertube.org/)
- [Fediverse.Party](https://fediverse.party/)

### 추가 자료

- 다양한 플랫폼별 개발자 포털과 문서
- 커뮤니티가 유지보수하는 API 래퍼와 라이브러리
- 소셜 미디어 API와 데이터 접근에 관한 학술 연구
- API 가용성과 제약에 관한 업계 보고서
