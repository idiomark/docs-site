# Idiomark —— 服务目录

**面向人格提取的 500+ 数据源完整目录**

*为 Idiomark（人格压缩协议）生成*

---

## 目录

1. [社交媒体 (50+)](#1-social-media)
2. [开发者平台 (40+)](#2-developer-platforms)
3. [沟通平台 (60+)](#3-communication-platforms)
4. [论坛与社区 (50+)](#4-forums--communities)
5. [内容创作 (40+)](#5-content-creation)
6. [评论与观点 (30+)](#6-reviews--opinions)
7. [职业网络 (20+)](#7-professional-networks)
8. [游戏 (30+)](#8-gaming)
9. [音乐与娱乐 (20+)](#9-music--entertainment)
10. [生产力与知识 (40+)](#10-productivity--knowledge)
11. [问答网站 (20+)](#11-qa-sites)
12. [约会应用 (20+)](#12-dating-apps)
13. [分类信息与市场 (20+)](#13-classifieds--marketplaces)
14. [教育 (20+)](#14-education)
15. [小众与已归档平台 (100+)](#15-niche--archived-platforms)
16. [地区性平台 (30+)](#16-regional-platforms)
17. [去中心化/Fediverse (20+)](#17-decentralizedfediverse)
18. [其他品类 (30+)](#18-other-categories)

---

## 图例

| 符号 | 含义 |
|--------|---------|
| ✅ | 完整官方 API 可用 |
| ⚠️ | 有限/受限 API |
| ❌ | 无官方 API（仅可抓取） |
| 🔄 | 已弃用/已关停 |
| P0 | 优先级 0 - 优先实现 |
| P1 | 优先级 1 - 重要 |
| P2 | 优先级 2 - 锦上添花 |

---

## 1. 社交媒体 {#1-social-media}

### 全球平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Twitter/X | ✅ | OAuth 2.0 | 推文、回复、点赞、转推、个人资料 | 因套餐而异 | P0 |
| Facebook | ⚠️ | Graph API | 帖子、评论、点赞、群组、主页 | 各不相同 | P0 |
| Instagram | ⚠️ | Graph API | 帖子、故事、评论、点赞 | 仅限商业账号 | P0 |
| TikTok | ⚠️ | API | 视频、评论、点赞、分享 | 受限 | P0 |
| LinkedIn | ✅ | OAuth 2.0 | 帖子、评论、资料、人脉 | 受限 | P0 |
| Pinterest | ✅ | OAuth 2.0 | Pin、看板、评论、点赞 | 1000/小时 | P1 |
| Snapchat | ❌ | N/A | 故事、消息 | 仅限抓取 | P2 |
| Reddit | ✅ | OAuth 2.0 | 帖子、评论、点赞、子版块动态 | 60/分钟 | P0 |
| Tumblr | ✅ | OAuth 2.0 | 帖子、转发、点赞、提问 | 1000/天 | P1 |
| Flickr | ✅ | OAuth | 照片、评论、收藏、群组 | 各不相同 | P1 |

### Twitter/X 替代品

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| BlueSky | ✅ | AT Protocol | 帖子、回复、点赞、关注 | 公开数据 | P0 |
| Threads（Meta） | ✅ | Graph API | 帖子、回复、点赞、提及 | 各不相同 | P0 |
| CounterSocial | ⚠️ | Mastodon API | 帖子、评论、关注 | 严格反机器人 | P2 |
| Spoutible | ⚠️ | API | 帖子、评论 | 存在安全隐患 | P2 |
| Cohost | ❌ | tRPC | 帖子、评论 | 仅限非官方渠道 | P2 |
| Mastodon | ✅ | REST API | 嘟文、回复、转发、收藏 | 基于实例 | P0 |
| Post.news | ⚠️ | API | 帖子、评论 | 受限 | P2 |
| Tribel | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Parler | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Gettr | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Truth Social | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Gab | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Hive Social | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Callin | ❌ | N/A | 音频帖子、评论 | 仅限抓取 | P2 |
| Rumble | ⚠️ | API | 视频、评论、点赞 | 受限 | P1 |
| Locals | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |

### 地区性社交媒体

详细覆盖情况见[地区性平台](#16-regional-platforms)一节。

---

## 2. 开发者平台 {#2-developer-platforms}

### 代码托管与协作

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| GitHub | ✅ | OAuth/Personal Token | 仓库、提交、issue、PR、讨论、gist | 5000/小时 | P0 |
| GitLab | ✅ | OAuth/Personal Token | 仓库、提交、issue、MR、wiki、snippet | 各不相同 | P0 |
| Bitbucket | ✅ | OAuth | 仓库、提交、PR、issue | 各不相同 | P1 |
| Gitea | ✅ | API | 仓库、提交、issue、PR | 自托管 | P1 |
| Gogs | ✅ | API | 仓库、提交、issue | 自托管 | P1 |
| SourceForge | ✅ | API | 仓库、下载、工单 | 各不相同 | P2 |
| Codeberg | ✅ | Gitea API | 仓库、提交、issue | 受限 | P1 |
| SourceHut | ✅ | API | 仓库、提交、邮件列表 | 基于 API | P1 |
| Radicle | ✅ | P2P | 仓库、提交、issue | 点对点 | P2 |
| Launchpad | ✅ | API | 仓库、bug、回答 | 各不相同 | P2 |

### 开发者社区

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Stack Overflow | ✅ | OAuth/API Key | 问题、回答、评论、声望 | 300/天 | P0 |
| Dev.to | ✅ | API | 帖子、评论、点赞、关注者 | 各不相同 | P1 |
| Hashnode | ✅ | GraphQL | 帖子、评论、表情回应 | 各不相同 | P1 |
| Hacker News | ✅ | Official/API | 帖子、评论、点赞 | Firebase API | P0 |
| IndieHackers | ⚠️ | API | 帖子、评论、点赞 | 受限 | P1 |
| Hacker Noon | ⚠️ | API | 文章、评论、标签 | 受限 | P2 |
| CodeNewbie | ⚠️ | API | 帖子、播客、评论 | 受限 | P2 |
| DEV Community | ✅ | API | 帖子、评论、标签 | 各不相同 | P1 |

### Stack Exchange 网络（170+ 站点）

| 站点品类 | API | 数据类型 | 优先级 |
|---------------|-----|------------|----------|
| 编程（Stack Overflow） | ✅ | 问题、回答、评论 | P0 |
| 系统管理（Server Fault） | ✅ | 问题、回答、评论 | P1 |
| 高级用户（Super User） | ✅ | 问题、回答、评论 | P1 |
| Ubuntu | ✅ | 问题、回答、评论 | P1 |
| 数学 | ✅ | 问题、回答、评论 | P1 |
| 物理 | ✅ | 问题、回答、评论 | P1 |
| 化学 | ✅ | 问题、回答、评论 | P2 |
| 生物 | ✅ | 问题、回答、评论 | P2 |
| 哲学 | ✅ | 问题、回答、评论 | P2 |
| 音乐 | ✅ | 问题、回答、评论 | P2 |
| 游戏 | ✅ | 问题、回答、评论 | P2 |
| 影视 | ✅ | 问题、回答、评论 | P2 |
| 科幻 | ✅ | 问题、回答、评论 | P2 |
| 英语 | ✅ | 问题、回答、评论 | P1 |
| 软件工程 | ✅ | 问题、回答、评论 | P0 |
| 计算机科学 | ✅ | 问题、回答、评论 | P0 |
| 数据科学 | ✅ | 问题、回答、评论 | P0 |
| 人工智能 | ✅ | 问题、回答、评论 | P0 |
| Unix 与 Linux | ✅ | 问题、回答、评论 | P1 |
| Android | ✅ | 问题、回答、评论 | P1 |
| WordPress | ✅ | 问题、回答、评论 | P1 |
| Raspberry Pi | ✅ | 问题、回答、评论 | P2 |
| Arduino | ✅ | 问题、回答、评论 | P2 |
| Blender | ✅ | 问题、回答、评论 | P2 |

**注意：** Stack Exchange API 通过单一统一 API 端点即可访问全部 170+ 站点。

---

## 3. 沟通平台 {#3-communication-platforms}

### 邮件平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Gmail | ✅ | OAuth 2.0 | 邮件、会话、标签、草稿 | 每秒 1 配额 | P0 |
| Outlook/Microsoft 365 | ✅ | Graph API OAuth | 邮件、日历、联系人 | 各不相同 | P0 |
| Yahoo Mail | ✅ | OAuth/IMAP | 邮件、文件夹 | IMAP 受限 | P1 |
| iCloud Mail | ⚠️ | IMAP | 仅邮件 | 仅限 IMAP | P2 |
| ProtonMail | ❌ | N/A | 无公开 API | 仅限 Bridge | P2 |
| Fastmail | ✅ | IMAP/JMAP | 邮件、文件夹 | JMAP API | P1 |
| AOL Mail | ✅ | IMAP | 仅邮件 | 仅限 IMAP | P2 |
| Mailchimp | ✅ | OAuth | 营销邮件、分析数据 | 各不相同 | P1 |

### 聊天与消息应用

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Discord | ✅ | Bot token | 消息、表情回应、在线状态、服务器动态 | 全局 50/1s | P0 |
| Slack | ✅ | OAuth/Bot token | 消息、表情回应、文件、话题串 | 因套餐而异 | P0 |
| Telegram | ✅ | Bot API | 消息、表情回应、频道、群组 | 30/1s | P0 |
| WhatsApp Business | ✅ | Business API | 消息、模板 | 1000/天 | P1 |
| Signal | ❌ | N/A | 无公开机器人 API | 仅限非官方渠道 | P2 |
| Viber | ✅ | Bot API | 消息、键盘、富媒体 | 各不相同 | P2 |
| WeChat | ⚠️ | API | 消息、小程序 | 仅限中国区 | P1 |
| LINE | ✅ | Messaging API | 消息、富菜单、webhook | 各不相同 | P1 |
| KakaoTalk | ✅ | Plus Friend API | 消息、模板 | 仅限韩国区 | P2 |
| RCS | ⚠️ | Business Messaging | 消息、富卡片 | 取决于运营商 | P2 |
| Kik | ✅ | Bot API | 消息、卡片 | 各不相同 | P2 |
| Matrix | ✅ | Application Service | 消息、房间、在线状态 | 联邦制 | P0 |
| IRC | ✅ | Protocol | 消息、频道 | 取决于网络 | P1 |
| XMPP | ✅ | Protocol | 消息、在线状态、花名册 | 联邦制 | P1 |

### 团队协作

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Microsoft Teams | ✅ | Graph API | 消息、频道、文件、会议 | 各不相同 | P0 |
| Google Chat | ✅ | OAuth | 消息、空间、成员 | 各不相同 | P1 |
| Webex | ✅ | API | 消息、房间、会议 | 各不相同 | P1 |
| Zoom | ✅ | API | 会议、聊天、录制 | 各不相同 | P1 |
| Mattermost | ✅ | API | 消息、频道、帖子 | 自托管 | P1 |
| Rocket.Chat | ✅ | API | 消息、房间、表情回应 | 自托管 | P1 |
| Zulip | ✅ | API | 消息、流、话题 | 自托管 | P2 |

---

## 4. 论坛与社区 {#4-forums--communities}

### 论坛软件平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Discourse | ✅ | API | 帖子、话题、用户、标签、分类 | 各不相同 | P0 |
| phpBB | ⚠️ | Extensions/DB | 帖子、话题、私信 | 取决于插件 | P1 |
| XenForo | ⚠️ | API add-ons | 帖子、话题、会话 | 付费插件 | P1 |
| vBulletin | ⚠️ | API | 帖子、话题、用户资料 | 取决于插件 | P2 |
| MyBB | ⚠️ | Plugins | 帖子、话题、私信 | 取决于插件 | P2 |
| Simple Machines（SMF） | ⚠️ | API | 帖子、话题、成员 | 取决于插件 | P2 |
| Invision Community | ✅ | API | 帖子、话题、成员、资料 | 各不相同 | P1 |
| Vanilla Forums | ✅ | API | 讨论、评论、分类 | 各不相同 | P1 |
| Flarum | ✅ | API | 帖子、讨论、用户 | REST API | P1 |
| NodeBB | ✅ | API | 帖子、话题、用户、聊天 | REST API | P1 |
| bbPress | ⚠️ | WordPress | 帖子、话题、回复 | WordPress API | P2 |

### 专业化论坛

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Unity Forums | ⚠️ | API | 帖子、话题、资料 | 受限 | P1 |
| Unreal Engine Forums | ⚠️ | API | 帖子、话题、回答 | 受限 | P1 |
| Blender Artists | ⚠️ | phpBB | 帖子、话题、图库 | 仅限抓取 | P2 |
| AWS Forums | ⚠️ | API | 帖子、回复 | 仅限抓取 | P2 |
| GitHub Community | ✅ | API | 讨论、评论 | GitHub API | P0 |
| GitLab Community | ✅ | API | 帖子、评论 | GitLab API | P0 |

### Reddit（扩展）

| 子版块品类 | API | 数据类型 | 优先级 |
|-------------------|-----|------------|----------|
| r/AskReddit | ✅ | 帖子、评论、点赞 | P0 |
| r/todayilearned | ✅ | 帖子、评论、点赞 | P1 |
| r/science | ✅ | 帖子、评论、点赞 | P0 |
| r/IAmA | ✅ | 帖子、评论、AMA 回复 | P0 |
| r/explainlikeimfive | ✅ | 帖子、评论、通俗解释 | P1 |
| r/personalfinance | ✅ | 帖子、评论、建议 | P1 |
| r/relationships | ✅ | 帖子、评论、建议 | P1 |
| r/CasualConversation | ✅ | 帖子、评论 | P1 |
| r/TrueReddit | ✅ | 帖子、评论、讨论 | P1 |
| r/DepthHub | ✅ | 帖子、评论、深度内容 | P1 |
| r/philosophy | ✅ | 帖子、评论、辩论 | P1 |
| r/politics | ✅ | 帖子、评论、观点 | P0 |
| r/worldnews | ✅ | 帖子、评论、不同视角 | P0 |
| r/technology | ✅ | 帖子、评论、科技讨论 | P0 |
| r/programming | ✅ | 帖子、评论、代码讨论 | P0 |
| r/gaming | ✅ | 帖子、评论、游戏观点 | P1 |
| r/movies | ✅ | 帖子、评论、影评 | P1 |
| r/books | ✅ | 帖子、评论、书评 | P1 |
| r/music | ✅ | 帖子、评论、音乐分享 | P1 |
| r/AskScience | ✅ | 帖子、评论、专家回答 | P1 |

**注意：** Reddit 的 API 可访问所有子版块。以上是人格提取的关键示例。

---

## 5. 内容创作 {#5-content-creation}

### 博客平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| WordPress | ✅ | REST API/OAuth | 帖子、页面、评论、媒体、用户 | 各不相同 | P0 |
| WordPress.com | ✅ | REST API | 帖子、评论、点赞、关注 | 各不相同 | P0 |
| Blogger | ✅ | OAuth 2.0 | 帖子、评论、页面、用户 | 各不相同 | P1 |
| Medium | ⚠️ | Integration token | 帖子、刊物、鼓掌 | 受限 | P1 |
| Substack | ❌ | N/A | 帖子、评论、点赞 | 仅限 RSS/抓取 | P1 |
| Ghost | ✅ | Content/Admin API | 帖子、页面、标签、作者、用户 | 各不相同 | P1 |
| Tumblr | ✅ | OAuth 2.0 | 帖子、转发、点赞、提问 | 1000/天 | P1 |
| TypePad | ⚠️ | JSON API | 帖子、评论 | 受限 | P2 |
| Movable Type | ✅ | Data API | 帖子、评论、trackback | 各不相同 | P2 |
| Squarespace | ❌ | N/A | 博客内容 | 仅限抓取 | P2 |
| Wix | ❌ | N/A | 博客内容 | 仅限抓取 | P2 |
| Weebly | ❌ | N/A | 博客内容 | 仅限抓取 | P2 |

### 视频平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| YouTube | ✅ | OAuth 2.0/API Key | 视频、评论、描述、播放列表、频道信息 | 每日 10,000 配额 | P0 |
| Vimeo | ✅ | OAuth | 视频、评论、点赞、频道 | 各不相同 | P1 |
| Dailymotion | ✅ | API Key | 视频、评论、频道 | 各不相同 | P2 |
| Twitch | ✅ | OAuth | 直播、VOD、剪辑、聊天 | 各不相同 | P0 |
| Facebook Video | ✅ | Graph API | 视频、评论、表情回应 | 各不相同 | P0 |
| Instagram Video/IGTV | ⚠️ | Graph API | 视频、评论 | 仅限商业账号 | P0 |
| TikTok | ⚠️ | API | 视频、评论、点赞 | 受限 | P0 |
| PeerTube | ✅ | API | 视频、评论、频道 | 基于实例 | P1 |
| BitChute | ❌ | N/A | 视频、评论 | 仅限抓取 | P2 |
| Rumble | ⚠️ | API | 视频、评论、点赞 | 受限 | P1 |
| LBRY/Odysee | ✅ | SDK/API | 视频、评论、打赏 | P2 |

### 播客平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Spotify Podcasts | ✅ | Web API | 单集、节目、播放列表 | 各不相同 | P0 |
| Apple Podcasts | ❌ | N/A | 节目、单集 | 仅限 RSS/抓取 | P1 |
| Google Podcasts | ⚠️ | RSS | 节目、单集 | 仅限 RSS | P1 |
| SoundCloud Podcasts | ✅ | OAuth | 曲目、评论、点赞 | 各不相同 | P1 |
| Listen Notes | ✅ | API | 播客数据库、单集 | 各不相同 | P2 |
| Podchaser | ✅ | API | 播客数据库、评论 | 各不相同 | P2 |
| Podbean | ⚠️ | API | 单集、分析数据 | 受限 | P2 |
| Buzzsprout | ✅ | API | 单集、统计数据 | 各不相同 | P2 |
| Libsyn | ✅ | API | 单集、下载统计 | 各不相同 | P2 |

### 照片分享

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Instagram | ⚠️ | Graph API | 照片、评论、点赞 | 仅限商业账号 | P0 |
| Flickr | ✅ | OAuth | 照片、相册、评论、收藏 | 各不相同 | P1 |
| Imgur | ✅ | OAuth 2.0 | 图片、相册、评论 | 各不相同 | P1 |
| 500px | 🔄 | 已关停 | N/A | API 于 2018 年关闭 | N/A |
| SmugMug | ✅ | OAuth | 照片、图库、关键词 | 仅限订阅用户 | P2 |
| DeviantArt | ⚠️ | Limited | 作品、评论、收藏 | 访问受限 | P2 |
| Pixelfed | ✅ | Mastodon API | 照片、相册、评论 | ActivityPub | P1 |
| Unsplash | ✅ | API | 照片、下载、点赞 | 5000/小时 | P2 |
| Pexels | ✅ | API | 照片、视频 | 200/小时 | P2 |

---

## 6. 评论与观点 {#6-reviews--opinions}

### 商品评论

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Amazon | ❌ | N/A | 商品评论、评分 | 仅限抓取（有防护） | P0 |
| Amazon Product Advertising | ⚠️ | API | 商品信息、有限评论 | 受限 | P1 |
| Yelp | ✅ | API Key | 商家信息、评论、评分 | 每天 5000 次 API 调用 | P1 |
| TripAdvisor | ❌ | N/A | 酒店/餐厅评论 | 仅限抓取 | P1 |
| Google Reviews | ⚠️ | Places API | 商家评论、评分 | 按配额 | P0 |
| Trustpilot | ⚠️ | API | 评论、评分 | 仅限企业接入 | P1 |
| ConsumerAffairs | ❌ | N/A | 商品/服务评论 | 仅限抓取 | P2 |
| Sitejabber | ❌ | N/A | 网站评论 | 仅限抓取 | P2 |
| ResellerRatings | ❌ | N/A | 商店评论 | 仅限抓取 | P2 |

### 应用与软件评论

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Apple App Store | ⚠️ | RSS/API | 应用评论、评分 | RSS 受限 | P1 |
| Google Play Store | ⚠️ | Scraping | 应用评论、评分 | 仅限抓取 | P1 |
| Steam | ✅ | Web API | 游戏评测、评论 | 100/5 分钟 | P0 |
| G2 | ❌ | N/A | 软件评论 | 仅限抓取 | P1 |
| Capterra | ❌ | N/A | 软件评论 | 仅限抓取 | P1 |
| Software Advice | ❌ | N/A | 软件评论 | 仅限抓取 | P2 |
| AlternativeTo | ✅ | API | 软件替代品、评论 | 各不相同 | P1 |
| Product Hunt | ✅ | API | 产品发布、评论、点赞 | 各不相同 | P1 |
| Hacker News | ✅ | API | Show HN 帖子、评论 | 官方 API | P0 |

### 娱乐评论

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| IMDb | ⚠️ | API | 电影评论、评分 | 受限 | P1 |
| Rotten Tomatoes | ⚠️ | API | 电影评论、评分 | 受限 | P1 |
| Letterboxd | ❌ | N/A | 影评、观影日记 | 仅限抓取 | P1 |
| Goodreads | 🔄 | 2020 年退役 | 书评 | 无 API | P2 |
| StoryGraph | ⚠️ | API | 书评、评分 | 受限 | P1 |
| Open Library | ✅ | JSON API | 书评、评分 | 开放访问 | P1 |
| LibraryThing | ⚠️ | API | 书评、评分 | 仅限会员 | P2 |
| RateYourMusic | ❌ | N/A | 乐评、评分 | 仅限抓取 | P1 |
| BoardGameGeek | ✅ | XML API | 桌游评测、评分 | 各不相同 | P2 |

### 本地商家评论

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Google Maps | ✅ | Places API | 商家评论、照片 | 按配额 | P0 |
| Facebook Business | ✅ | Graph API | 主页评论、评分 | 各不相同 | P0 |
| Foursquare | ✅ | API | 场所贴士、照片、点赞 | 各不相同 | P2 |
| Swarm | ✅ | API | 签到、贴士 | 各不相同 | P2 |
| Zomato | ✅ | API | 餐厅评论、照片 | 各不相同 | P2 |
| OpenTable | ✅ | API | 餐厅评论 | 各不相同 | P2 |

---

## 7. 职业网络 {#7-professional-networks}

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| LinkedIn | ✅ | OAuth 2.0 | 帖子、评论、资料、人脉 | 受限 | P0 |
| Behance | ⚠️ | API | 项目、评论、欣赏 | 受限 | P1 |
| Dribbble | ✅ | v2 API | 作品、项目、评论、点赞 | 各不相同 | P1 |
| GitHub | ✅ | API | 仓库、贡献、gist、资料 | 5000/小时 | P0 |
| GitLab | ✅ | API | 仓库、贡献、issue、MR | 各不相同 | P0 |
| AngelList（Wellfound） | ❌ | N/A | 资料、求职申请 | 访问受限 | P1 |
| Crunchbase | ✅ | API | 公司信息、融资、人物 | 各不相同 | P1 |
| Product Hunt | ✅ | API | 产品、评论、点赞 | 各不相同 | P1 |
| IndieHackers | ⚠️ | API | 产品、创业故事 | 受限 | P1 |
| Meetup | ✅ | GraphQL | 活动、报名、成员资料 | 各不相同 | P1 |
| ResearchGate | ❌ | N/A | 研究、论文、资料 | 仅限抓取 | P1 |
| Academia.edu | ❌ | N/A | 论文、资料 | 仅限抓取 | P2 |
| Kaggle | ✅ | API | Kernel、讨论、数据集 | 各不相同 | P1 |
| Xing | ⚠️ | API | 资料、帖子、评论 | 仅限德国/欧洲 | P2 |
| Viadeo | ❌ | N/A | 职业资料 | 仅限抓取 | P2 |

---

## 8. 游戏 {#8-gaming}

### 游戏平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Steam | ✅ | Web API key | 资料、成就、游戏库、评测、好友 | 100/5 分钟 | P0 |
| Xbox Live | ✅ | Xbox Services API | 资料、成就、游戏片段、社交 | 各不相同 | P1 |
| PlayStation Network | ❌ | 非官方 | 奖杯、资料、动态 | 逆向工程 | P1 |
| Nintendo Switch | ⚠️ | 非官方 | 资料、游戏动态 | 逆向工程 | P1 |
| Epic Games | ✅ | API | 好友、成就、商店数据 | 各不相同 | P1 |
| Discord | ✅ | Bot token | 资料、动态、消息、服务器 | 50/1s | P0 |
| GOG Galaxy | ⚠️ | API | 游戏库、成就 | 基于客户端 | P1 |
| Ubisoft Connect | ❌ | N/A | 资料、成就 | 仅限抓取 | P2 |
| EA Play/Origin | ❌ | N/A | 资料、成就 | 仅限抓取 | P2 |
| Battle.net | ❌ | N/A | 资料、成就 | 仅限抓取 | P1 |

### 直播游戏

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Twitch | ✅ | OAuth | 直播、VOD、剪辑、聊天、频道积分 | 各不相同 | P0 |
| Kick | ✅ | API | 直播、聊天、频道信息 | 快速增长中 | P1 |
| YouTube Gaming | ✅ | Data API | 直播、聊天、VOD | 每日 10,000 配额 | P0 |
| Facebook Gaming | ✅ | Graph API | 直播、聊天 | 各不相同 | P1 |
| Trovo | ⚠️ | API | 直播、聊天 | 受限 | P2 |

### 游戏社区

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Discord 服务器 | ✅ | Bot token | 消息、表情回应、语音动态 | 50/1s | P0 |
| Steam Community | ✅ | Web API | 资料评论、群组讨论、评测 | 100/5 分钟 | P0 |
| Steam Discussions | ✅ | Web API | 论坛帖子、评论 | 100/5 分钟 | P1 |
| Reddit r/gaming | ✅ | API | 帖子、评论、讨论 | 60/分钟 | P0 |
| ResetEra | ❌ | N/A | 论坛帖子、话题 | 仅限抓取 | P2 |
| NeoGAF | ❌ | N/A | 论坛帖子、话题 | 仅限抓取 | P2 |
| GameFAQs | ❌ | N/A | 游戏攻略、评测、论坛 | 仅限抓取 | P2 |

### 特定游戏平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Minecraft（服务器） | ⚠️ | 各种方式 | 服务器状态、玩家聊天 | 取决于服务器 | P2 |
| Roblox | ⚠️ | API | 资料、好友、游戏动态 | 受限 | P1 |
| Fortnite | ❌ | N/A | 数据、回放 | 仅限抓取 | P2 |
| League of Legends | ⚠️ | API | 对局历史、聊天、数据 | 受限 | P1 |
| Valorant | ⚠️ | API | 对局历史、数据 | 受限 | P1 |
| Overwatch | ⚠️ | API | 资料、数据、生涯 | 受限 | P2 |

---

## 9. 音乐与娱乐 {#9-music--entertainment}

### 音乐流媒体

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Spotify | ✅ | OAuth 2.0 | 播放列表、曲目、艺人、收听历史、最近播放 | 各不相同 | P0 |
| Apple Music | ✅ | JWT/OAuth | 资料库、播放列表、播放历史 | 各不相同 | P0 |
| YouTube Music | ✅ | Data API | 播放列表、点赞、评论 | 每日 10,000 配额 | P0 |
| Last.fm | ✅ | API | 听歌记录、红心曲目、标签 | 每秒 5 次请求 | P1 |
| Deezer | ✅ | OAuth | 播放列表、曲目、收藏 | 各不相同 | P1 |
| Tidal | ✅ | API | 播放列表、收藏 | 各不相同 | P2 |
| SoundCloud | ⚠️ | OAuth | 曲目、播放列表、评论、点赞 | 受限 | P1 |
| Bandcamp | ⚠️ | API | 收藏、愿望单、评论 | 受限 | P1 |
| Pandora | ⚠️ | API | 电台、书签、反馈 | 仅限合作伙伴 | P2 |
| Napster | ⚠️ | API | 播放列表、收藏 | 仅限合作伙伴 | P2 |

### 音乐发现与分享

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Discogs | ✅ | OAuth | 收藏、愿望单、评分、列表 | 1000/分钟 | P1 |
| MusicBrainz | ✅ | XML/Web Service | 评分、标签、收藏 | 每秒 1 次请求 | P1 |
| RateYourMusic | ❌ | N/A | 评分、评论、列表 | 仅限抓取 | P1 |
| Album of the Year | ❌ | N/A | 评分、评论 | 仅限抓取 | P2 |
| Setlist.fm | ✅ | API | 演出歌单、演唱会 | 各不相同 | P2 |
| Setlist.fm | ✅ | API | 演唱会出席记录、歌单 | 各不相同 | P2 |

---

## 10. 生产力与知识 {#10-productivity--knowledge}

### 笔记与知识管理

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Notion | ✅ | OAuth 2.0 | 数据库条目、页面、块、评论 | 各不相同 | P0 |
| Obsidian | ⚠️ | Plugin API | 笔记、仓库、链接 | 仅限本地 | P1 |
| Obsidian Publish | ❌ | N/A | 公开笔记 | 仅限抓取 | P1 |
| Roam Research | ⚠️ | API | 块、页面、图谱 | 受限 | P1 |
| Evernote | ✅ | OAuth | 笔记、笔记本、标签 | 各不相同 | P1 |
| OneNote | ✅ | Graph API | 页面、分区、笔记本 | 各不相同 | P1 |
| Bear | ❌ | N/A | 笔记 | 仅限本地/抓取 | P2 |
| Apple Notes | ⚠️ | Local API | 笔记、文件夹 | 仅限本地 | P2 |
| Google Keep | ✅ | REST API | 笔记、标签、提醒 | 各不相同 | P1 |
| Simplenote | ✅ | API | 笔记、标签 | 各不相同 | P2 |
| Joplin | ✅ | API | 笔记、笔记本、标签 | 自托管 | P2 |
| Logseq | ⚠️ | Plugin API | 块、页面、图谱 | 仅限本地 | P2 |
| Athens | ⚠️ | API | 图谱、块 | 研究项目 | P2 |

### 项目管理

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Trello | ✅ | OAuth/API Token | 看板、列表、卡片、评论、投票 | 各不相同 | P1 |
| Asana | ✅ | OAuth 2.0 | 任务、项目、评论、动态 | 各不相同 | P1 |
| Jira | ✅ | OAuth/API Token | issue、评论、工时记录 | 各不相同 | P1 |
| Monday.com | ✅ | API | 看板、条目、更新 | 各不相同 | P1 |
| ClickUp | ✅ | API | 任务、评论、文档 | 各不相同 | P1 |
| Notion（数据库） | ✅ | OAuth | 任务、数据库、评论 | 各不相同 | P1 |
| Airtable | ✅ | API/Base token | 记录、评论、视图 | 各不相同 | P1 |
| Smartsheet | ✅ | API | 表格、行、讨论 | 各不相同 | P2 |
| Basecamp | ✅ | API | 消息、评论、待办 | 各不相同 | P2 |
| Todoist | ✅ | OAuth | 任务、评论、项目 | 各不相同 | P2 |
| Microsoft To Do | ✅ | Graph API | 任务、列表 | 各不相同 | P2 |

### Wiki 与知识库

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Wikipedia/MediaWiki | ✅ | API/OAuth | 条目修订、讨论、用户贡献 | 500 请求/分钟 | P0 |
| Fandom | ✅ | MediaWiki API | 条目修订、讨论、评论 | 各不相同 | P1 |
| Confluence | ✅ | OAuth/API | 页面、博客、评论 | 各不相同 | P1 |
| GitLab Wiki | ✅ | API | wiki 页面、修订 | 各不相同 | P1 |
| GitHub Wiki | ✅ | API | wiki 页面、修订 | 5000/小时 | P0 |
| Notion（wiki） | ✅ | OAuth | 页面、数据库、评论 | 各不相同 | P1 |
| XWiki | ✅ | REST API | 页面、评论、附件 | 自托管 | P2 |
| PBworks | ✅ | API | 页面、修订、评论 | 各不相同 | P2 |
| WikiSpaces | 🔄 | 已关停 | N/A | N/A | N/A |
| BookStack | ✅ | API | 页面、章节、评论 | 自托管 | P2 |

---

## 11. 问答网站 {#11-qa-sites}

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Stack Exchange 网络 | ✅ | OAuth/API Key | 跨 170+ 站点的问题、回答、评论 | 300/天 | P0 |
| Quora | ❌ | N/A | 问题、回答、点赞 | 仅限抓取 | P1 |
| Reddit（问答子版块） | ✅ | OAuth | 问题、回答、AMA | 60/分钟 | P0 |
| Yahoo Answers | 🔄 | 已关停 | N/A | 仅存档 | P2 |
| Answers.com | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| Ask MetaFilter | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| Fluther | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| Answerbase | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| Blurtit | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| Answerbag | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| WikiAnswers | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |
| FunAdvice | ❌ | N/A | 生活方式问答 | 仅限抓取 | P2 |
| HealthTap | ⚠️ | API | 医疗问题、医生回答 | 仅限合作伙伴 | P2 |
| TED Conversations | ❌ | N/A | 问答讨论 | 仅限抓取 | P2 |
| Gutefrage.net | ❌ | N/A | 德语问答 | 仅限抓取 | P2 |
| Askville | 🔄 | 已退役 | N/A | N/A | N/A |

---

## 12. 约会应用 {#12-dating-apps}

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Tinder | ❌ | N/A | 个人简介、消息 | 仅限逆向工程 | P2 |
| Bumble | ❌ | N/A | 个人简介、提示词 | 仅限逆向工程 | P2 |
| Hinge | ❌ | N/A | 个人简介、点赞、评论 | 仅限逆向工程 | P2 |
| OkCupid | ❌ | N/A | 资料、回答、长文 | 仅限逆向工程 | P2 |
| Match.com | ❌ | N/A | 资料、长文 | 仅限逆向工程 | P2 |
| Plenty of Fish | ❌ | N/A | 资料、论坛帖子 | 仅限逆向工程 | P2 |
| Grindr | ❌ | N/A | 资料、消息 | 仅限逆向工程 | P2 |
| HER | ❌ | N/A | 资料、帖子 | 仅限逆向工程 | P2 |
| Lex | ❌ | N/A | 个人广告 | 仅限抓取 | P2 |
| Feeld | ❌ | N/A | 资料、偏好 | 仅限逆向工程 | P2 |
| Ashley Madison | ❌ | N/A | 资料 | 仅限抓取 | P2 |
| Badoo | ❌ | N/A | 资料 | 仅限抓取 | P2 |
| Coffee Meets Bagel | ❌ | N/A | 资料 | 仅限抓取 | P2 |
| Hily | ❌ | N/A | 资料 | 仅限抓取 | P2 |

**注意：** 大多数约会应用不提供公开 API。访问通常需要逆向工程，且可能违反服务条款。

---

## 13. 分类信息与市场 {#13-classifieds--marketplaces}

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| eBay | ✅ | OAuth/API Key | 商品列表、卖家资料、反馈 | 各不相同 | P1 |
| Amazon Seller | ✅ | SP-API OAuth | 卖家商品、反馈、问答 | 各不相同 | P0 |
| Etsy | ✅ | OAuth 2.0 | 店铺商品、评论、关于板块 | 各不相同 | P1 |
| MercardoLibre | ✅ | API | 商品列表、卖家信息、提问 | 各不相同 | P1 |
| Craigslist | ❌ | N/A | 帖子、卖家回复 | 仅限抓取（困难） | P2 |
| Facebook Marketplace | ⚠️ | Graph API | 商品列表、卖家消息 | 受限 | P1 |
| Gumtree | ❌ | N/A | 商品列表、卖家信息 | 仅限抓取 | P2 |
| OLX | ⚠️ | API | 商品列表、卖家信息 | 地区性 | P2 |
| Wallapop | ❌ | N/A | 商品列表、聊天 | 仅限抓取 | P2 |
| OfferUp | ❌ | N/A | 商品列表、卖家信息 | 仅限抓取 | P2 |
| Letgo | 🔄 | 已合并 | 已并入 OfferUp | N/A | N/A |
| Poshmark | ❌ | N/A | 商品列表、卖家衣橱 | 仅限抓取 | P2 |
| Depop | ❌ | N/A | 商品列表、卖家资料 | 仅限抓取 | P2 |
| Mercari | ❌ | N/A | 商品列表、卖家反馈 | 仅限抓取 | P2 |
| ThredUP | ❌ | N/A | 商品列表 | 仅限抓取 | P2 |
| AliExpress | ✅ | API | 商品列表、卖家反馈 | 各不相同 | P1 |
| Alibaba | ✅ | API | 商品列表、卖家信息 | 各不相同 | P1 |

---

## 14. 教育 {#14-education}

### 在线学习平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Coursera | ⚠️ | Partner API | 课程、测评、讨论、同伴互评 | 仅限合作伙伴 | P1 |
| edX | ⚠️ | Partner API | 课程、讨论、wiki | 仅限合作伙伴 | P1 |
| Udemy | ⚠️ | Instructor API | 课程、评论、问答 | 仅限讲师 | P1 |
| Khan Academy | ✅ | API | 练习、讨论、学习进度 | 各不相同 | P1 |
| Codecademy | ⚠️ | API | 课程、练习、论坛帖子 | 仅限企业 | P1 |
| Pluralsight | ⚠️ | API | 课程、测评 | 仅限企业 | P2 |
| LinkedIn Learning | ⚠️ | API | 课程、问答 | 仅限企业 | P1 |
| Skillshare | ❌ | N/A | 课程、项目、讨论 | 仅限抓取 | P2 |
| Udacity | ⚠️ | API | 课程、项目评审 | 仅限合作伙伴 | P2 |
| FutureLearn | ❌ | N/A | 课程、讨论 | 仅限抓取 | P2 |
| MasterClass | ❌ | N/A | 课程 | 仅限抓取 | P2 |
| Domestika | ❌ | N/A | 课程、项目、评论 | 仅限抓取 | P2 |
| Brilliant | ❌ | N/A | 课程、讨论 | 仅限抓取 | P2 |
| DataCamp | ⚠️ | API | 课程、练习、项目 | 仅限企业 | P2 |
| Educative | ❌ | N/A | 课程 | 仅限抓取 | P2 |
| Frontend Masters | ❌ | N/A | 课程、问答 | 仅限抓取 | P2 |

### MOOC 讨论论坛

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Coursera Forums | ⚠️ | Partner API | 讨论帖、同伴互评 | 仅限合作伙伴 | P1 |
| edX Forums | ⚠️ | Partner API | 讨论串、评论 | 仅限合作伙伴 | P1 |
| Udemy Q&A | ⚠️ | Instructor API | 课程问答 | 仅限讲师 | P1 |
| Khan Academy | ✅ | API | 视频评论、贴士、提问 | 各不相同 | P1 |
| Codecademy Forums | ⚠️ | API | 论坛帖子、回复 | 仅限企业 | P2 |

### 教育社区

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Chegg | ❌ | N/A | 问答、教材解答 | 仅限抓取 | P1 |
| Quizlet | ⚠️ | API | 抽认卡、学习集、班级 | 受限 | P2 |
| Course Hero | ❌ | N/A | 学习资料、问答 | 仅限抓取 | P2 |
| Brainly | ❌ | N/A | 问答、解释 | 仅限抓取 | P1 |
| Bartleby | ❌ | N/A | 问答、教材解答 | 仅限抓取 | P2 |
| Numerade | ❌ | N/A | 视频讲解、问答 | 仅限抓取 | P2 |
| Wyzant | ❌ | N/A | 问答 | 仅限抓取 | P2 |
| SparkNotes | ❌ | N/A | 学习指南、论坛 | 仅限抓取 | P2 |

---

## 15. 小众与已归档平台 {#15-niche--archived-platforms}

### 已归档社交平台（历史数据）

| 平台 | 状态 | 访问方式 | 数据类型 | 优先级 |
|----------|--------|---------------|------------|----------|
| MySpace | 🔄 | 归档/抓取 | 资料、帖子、消息、音乐 | P2 |
| LiveJournal | ✅ | API | 日志、评论、兴趣 | P1 |
| GeoCities | 🔄 | Internet Archive | 网页（静态） | P2 |
| Angelfire | 🔄 | Internet Archive | 网页（静态） | P2 |
| Tripod | 🔄 | Internet Archive | 网页（静态） | P2 |
| Friendster | 🔄 | 归档 | 资料、见证、消息 | P2 |
| Orkut | 🔄 | 归档 | 资料、涂鸦、社区 | P2 |
| Google+ | 🔄 | 归档（有限） | 资料、帖子、评论 | P2 |
| Vine | 🔄 | 归档（有限） | 视频、评论 | P2 |
| Periscope | 🔄 | 归档 | 直播、评论 | P2 |

### 小众兴趣平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Ravelry（编织） | ❌ | N/A | 项目、图样、论坛帖子 | 仅限抓取 | P2 |
| Wattpad（写作） | ⚠️ | API | 故事、评论、阅读列表 | 受限 | P2 |
| Archive of Our Own | ❌ | N/A | 同人小说、评论、点赞 | 仅限抓取 | P2 |
| FanFiction.net | ❌ | N/A | 同人小说、评论 | 仅限抓取 | P2 |
| DeviantArt | ⚠️ | API | 作品、评论、收藏 | 受限 | P2 |
| FurAffinity | ❌ | N/A | 绘画、评论、收藏 | 仅限抓取 | P2 |
| Newgrounds | ⚠️ | API | 绘画、游戏、动画、评论 | 受限 | P2 |
| itch.io | ✅ | API | 游戏、评论、开发日志 | 各不相同 | P2 |
| RPGGeek | ✅ | XML API | 游戏、评分、geeklist | 各不相同 | P2 |
| BoardGameGeek | ✅ | XML API | 游戏、评分、geeklist | 各不相同 | P2 |
| VideoGameGeek | ✅ | XML API | 游戏、评分 | 各不相同 | P2 |
| RPG.net | ❌ | N/A | 评测、论坛帖子 | 仅限抓取 | P2 |

### 专业化社区

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Mumsnet | ❌ | N/A | 论坛帖子、讨论串 | 仅限抓取 | P2 |
| BabyCenter | ❌ | N/A | 社区帖子、出生俱乐部 | 仅限抓取 | P2 |
| CafeMom | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| TripAdvisor Forums | ❌ | N/A | 论坛帖子、回复 | 仅限抓取 | P2 |
| CruiseCritic | ❌ | N/A | 论坛帖子、评论 | 仅限抓取 | P2 |
| FlyerTalk | ❌ | N/A | 论坛帖子 | 仅限抓取 | P2 |
| FatWallet | 🔄 | 已归档 | 论坛帖子 | 仅存档 | P2 |
| Slickdeals | ✅ | API | 优惠、评论、投票 | 各不相同 | P2 |
| DealNews | ❌ | N/A | 优惠、评论 | 仅限抓取 | P2 |
| Woot | ❌ | N/A | 优惠、论坛 | 仅限抓取 | P2 |
| Kotaku（爆料） | ✅ | 爆料渠道 | 游戏新闻、爆料 | 邮件提交 | P2 |
| Gawker 网络 | 🔄 | 已归档 | 博文、评论 | 仅存档 | P2 |

### 政治与公益行动

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Change.org | ✅ | API | 请愿、签名、理由陈述 | 各不相同 | P1 |
| Avaaz | ❌ | N/A | 运动、行动、评论 | 仅限抓取 | P2 |
| MoveOn | ❌ | N/A | 请愿、评论 | 仅限抓取 | P2 |
| Care2 | ❌ | N/A | 请愿、评论 | 仅限抓取 | P2 |
| Reddit 政治类子版块 | ✅ | API | 帖子、评论 | 60/分钟 | P0 |

### 爱好与手工社区

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Instructables | ✅ | API | 项目、评论、收藏 | 各不相同 | P2 |
| Hackster.io | ✅ | API | 项目、评论、日志 | 各不相同 | P2 |
| Hackaday | ❌ | N/A | 项目、评论 | 仅限抓取 | P2 |
| Thingiverse | ✅ | API | 3D 模型、评论、成品 | 各不相同 | P2 |
| Cults3D | ❌ | N/A | 3D 模型、评论 | 仅限抓取 | P2 |
| Printables | ❌ | N/A | 3D 模型、评论 | 仅限抓取 | P2 |
| Pinterest | ✅ | OAuth | Pin、看板、评论 | 1000/小时 | P1 |
| Houzz | ❌ | N/A | 照片、讨论 | 仅限抓取 | P2 |
| Apartment Therapy | ❌ | N/A | 家居展示、评论 | 仅限抓取 | P2 |
| 二手店社区 | ❌ | Various | 淘货、讨论 | 仅限抓取 | P2 |

---

## 16. 地区性平台 {#16-regional-platforms}

### 中国

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| WeChat | ⚠️ | Mini-program API | 朋友圈、消息、小程序 | 仅限中国区 | P1 |
| Weibo | ✅ | Open Platform API | 帖子、评论、点赞、转发 | 各不相同 | P1 |
| Douyin（抖音） | ⚠️ | API | 视频、评论、点赞 | 仅限中国区 | P1 |
| Xiaohongshu（小红书） | ❌ | N/A | 帖子、评论、测评 | 仅限抓取 | P1 |
| Kuaishou（快手） | ⚠️ | API | 视频、评论、点赞 | 仅限中国区 | P2 |
| Bilibili（B 站） | ✅ | API | 视频、评论、弹幕 | 各不相同 | P1 |
| Zhihu（知乎） | ⚠️ | API | 问题、回答、文章 | 受限 | P1 |
| Youku（优酷） | ⚠️ | API | 视频、评论 | 受限 | P2 |
| QQ | ⚠️ | API | 消息、QQ 空间帖子 | 仅限中国区 | P1 |
| Douban（豆瓣） | ✅ | API | 评论、讨论、小组 | 各不相同 | P1 |
| Baidu Tieba（百度贴吧） | ❌ | N/A | 论坛帖子、评论 | 仅限抓取 | P1 |
| Dianping（大众点评） | ⚠️ | API | 评价、照片、贴士 | 仅限中国区 | P1 |

### 俄罗斯

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| VKontakte（VK） | ✅ | OAuth | 帖子、消息、群组、评论 | 各不相同 | P1 |
| Odnoklassniki | ⚠️ | API | 帖子、群组、评论 | 受限 | P2 |
| Yandex Zen | ❌ | N/A | 帖子、评论、点赞 | 仅限抓取 | P2 |
| Telegram（俄罗斯） | ✅ | Bot API | 消息、频道、群组 | 30/1s | P0 |

### 日本

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| LINE | ✅ | Messaging API | 消息、时间线帖子 | 各不相同 | P1 |
| Mixi | ✅ | Graph API | 日记、评论 | 仅限日本区 | P2 |
| Ameblo | ❌ | N/A | 博文、评论 | 仅限抓取 | P2 |
| Peing | ❌ | N/A | 问题、回答 | 仅限抓取 | P2 |

### 韩国

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| KakaoTalk | ✅ | Plus Friend API | 消息、资料 | 仅限韩国区 | P1 |
| Naver | ✅ | API | 博文、Cafe 讨论 | 各不相同 | P1 |
| Naver Cafe | ✅ | API | 论坛帖子、评论 | 各不相同 | P1 |
| Naver Band | ✅ | API | Band 帖子、评论 | 各不相同 | P2 |

### 东南亚

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Zalo（越南） | ✅ | API | 消息、帖子 | 仅限越南 | P2 |
| Shopee | ⚠️ | API | 商品列表、评论 | 地区性 | P1 |
| Lazada | ⚠️ | API | 商品列表、评论 | 地区性 | P1 |
| Tokopedia | ⚠️ | API | 商品列表、评论 | 仅限印尼 | P2 |
| Bukalapak | ❌ | N/A | 商品列表、评论 | 仅限印尼 | P2 |

### 印度

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| ShareChat | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Moj | ❌ | N/A | 视频、评论 | 仅限抓取 | P2 |
| Chingari | ❌ | N/A | 视频、评论 | 仅限抓取 | P2 |
| Koo | ⚠️ | API | 帖子、评论 | 受限 | P2 |

### 其他地区

| 平台 | 地区 | API | 数据类型 | 优先级 |
|----------|--------|-----|------------|----------|
| Xing | 德语区（DACH） | ⚠️ | 职业资料、帖子 | P2 |
| Viadeo | 法国 | ❌ | 职业资料 | P2 |
| VK | 俄罗斯 | ✅ | 社交帖子、消息 | P1 |
| Odnoklassniki | 俄罗斯 | ⚠️ | 帖子、群组 | P2 |
| Skyrock | 法国 | ❌ | 博文、资料 | P2 |
| Netlog | 全球（已关闭） | 🔄 | 仅存档 | P2 |

---

## 17. 去中心化/Fediverse {#17-decentralizedfediverse}

### ActivityPub 平台

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Mastodon | ✅ | REST API | 嘟文、回复、转发、收藏、列表 | 基于实例 | P0 |
| Lemmy | ✅ | API | 帖子、评论、社区、投票 | 基于实例 | P1 |
| PeerTube | ✅ | API | 视频、评论、频道、关注 | 基于实例 | P1 |
| Pixelfed | ✅ | Mastodon API | 照片、相册、评论、点赞 | 基于实例 | P1 |
| Friendica | ✅ | API | 帖子、评论、照片 | 基于实例 | P1 |
| Pleroma | ✅ | Mastodon API | 帖子、表情回应、会话 | 基于实例 | P1 |
| Misskey | ✅ | API | 帖子、表情回应、云端盘 | 基于实例 | P1 |
| Funkwhale | ✅ | REST API | 曲目、播放列表、收藏 | 基于实例 | P2 |
| WriteFreely | ✅ | API | 博文、评论 | 基于实例 | P2 |
| Plume | ✅ | API | 博文、文章、点赞 | 基于实例 | P2 |
| Mobilizon | ✅ | API | 活动、评论、群组 | 基于实例 | P2 |
| BookWyrm | ✅ | API | 书籍、评论、引用 | 基于实例 | P2 |
| Prismo | ✅ | API | 帖子、评论、转发 | 基于实例 | P2 |
| Hubzilla | ✅ | API | 帖子、文章、频道 | 联邦制 | P2 |
| Diaspora* | ⚠️ | API | 帖子、评论、分组 | 受限 | P2 |

### 其他去中心化

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Matrix | ✅ | Application Service | 消息、房间、在线状态、表情回应 | 联邦制 | P0 |
| Scuttlebutt | ✅ | Protocol | 消息、帖子、关注 | P2P 网络 | P2 |
| Solid | ✅ | PODs | 数据舱、应用 | 去中心化 | P2 |
| IPFS | ✅ | API | 分布式内容 | P2P | P2 |
| Secure Scuttlebutt | ✅ | Protocol | 社交消息、feed | P2P | P2 |
| Nostr | ✅ | Protocol | 笔记、表情回应、zap 支付 | P2P | P1 |
| Bluesky | ✅ | AT Protocol | 帖子、点赞、关注 | 联邦制 | P0 |
| Farcaster | ✅ | Protocol | Casts、表情回应、用户数据 | 联邦制 | P1 |

---

## 18. 其他品类 {#18-other-categories}

### 书签服务

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Raindrop.io | ✅ | OAuth | 书签、收藏集、高亮 | 各不相同 | P1 |
| Pocket | ✅ | OAuth 2.0 | 已保存条目、标签、收藏 | 各不相同 | P1 |
| Diigo | ✅ | API Key | 书签、高亮、批注 | 各不相同 | P1 |
| Pinterest | ✅ | OAuth 2.0 | Pin、看板、评论、分区 | 1000/小时 | P1 |
| Delicious | 🔄 | Limited | 书签、标签 | 仅存档 | P2 |
| Instapaper | ✅ | API | 书签、高亮、笔记 | 各不相同 | P1 |
| Save to Notion | ⚠️ | 非官方 | 通过 Notion 保存书签 | 经由 Notion API | P1 |

### 新闻聚合器

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Hacker News | ✅ | Official API | 帖子、评论、点赞 | Firebase API | P0 |
| Reddit | ✅ | OAuth | 帖子、评论、点赞 | 60/分钟 | P0 |
| Digg | ⚠️ | API | 帖子、评论 | 受限 | P2 |
| Slashdot | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Fark | ❌ | N/A | 帖子、评论 | 仅限抓取 | P2 |
| Flipboard | ❌ | N/A | 策展杂志、文章 | 仅限抓取 | P2 |
| Google News | ✅ | RSS/API | 新闻条目 | RSS/API | P1 |
| Apple News | ❌ | N/A | 新闻条目 | 仅限抓取 | P2 |
| Feedly | ✅ | API | 已保存文章、标签 | 各不相同 | P1 |
| Inoreader | ✅ | API | 已保存文章、标签 | 各不相同 | P1 |

### 健康与健身

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Fitbit | ✅ | OAuth 2.0 | 活动、睡眠、心率、饮食记录、社交 | 各不相同 | P1 |
| Strava | ✅ | OAuth 2.0 | 活动、评论、点赞、俱乐部 | 各不相同 | P1 |
| MyFitnessPal | ⚠️ | Partner API | 饮食日记、运动、体重 | 仅限合作伙伴 | P1 |
| Apple HealthKit | ✅ | iOS API | 健康数据、锻炼 | 仅限 iOS | P1 |
| Google Fit | ⚠️ | 2026 年弃用 | 活动、目标 | 正迁移到 Health Connect | P1 |
| Health Connect（Android） | ✅ | API | 健康数据、活动 | 仅限 Android | P1 |
| RunKeeper | ❌ | 仅限合作伙伴 | 活动、社交 | 仅限合作伙伴 | P2 |
| MapMyFitness | ✅ | API | 锻炼、路线、评论 | 各不相同 | P1 |
| Endomondo | 🔄 | 已关停 | N/A | N/A | N/A |
| Garmin Connect | ✅ | API | 活动、健康指标、社交 | 各不相同 | P1 |
| Withings | ✅ | API | 健康指标、睡眠 | 各不相同 | P2 |
| Whoop | ✅ | API | 恢复、负荷、睡眠 | 仅限会员 | P2 |
| Oura Ring | ✅ | API | 睡眠、活动、健康数据 | 仅限会员 | P2 |

### 旅行

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| TripAdvisor | ❌ | N/A | 评论、论坛帖子 | 仅限抓取 | P1 |
| Airbnb | ⚠️ | Limited API | 房源、评论 | 仅限合作伙伴 | P1 |
| Booking.com | ❌ | N/A | 房源、评论 | 仅限抓取 | P1 |
| Expedia | ⚠️ | API | 房源、评论 | 仅限合作伙伴 | P2 |
| Yelp | ✅ | API Key | 评论、贴士、照片、签到 | 5000/天 | P1 |
| Foursquare | ✅ | API | 场所贴士、照片、点赞 | 各不相同 | P2 |
| Lonely Planet | ❌ | N/A | 指南、论坛帖子 | 仅限抓取 | P2 |
| NomadList | ❌ | N/A | 城市评价、论坛 | 仅限抓取 | P2 |
| Couchsurfing | ❌ | N/A | 资料、背书 | 仅限抓取 | P2 |
| Trustpilot（旅行） | ⚠️ | API | 评论 | 仅限企业 | P2 |

### 招聘与职业

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Indeed | ⚠️ | Publisher API | 职位发布、公司评价 | 仅限合作伙伴 | P1 |
| LinkedIn | ✅ | OAuth 2.0 | 求职资料、帖子、文章 | 受限 | P0 |
| Glassdoor | 🔄 | 已退役 | 公司评价、薪资 | N/A | P2 |
| Monster | ⚠️ | API | 职位发布 | 仅限合作伙伴 | P2 |
| ZipRecruiter | ⚠️ | API | 职位发布 | 仅限合作伙伴 | P2 |
| CareerBuilder | ⚠️ | API | 职位发布 | 仅限合作伙伴 | P2 |
| Dice | ⚠️ | API | 科技类职位发布 | 仅限合作伙伴 | P2 |
| Hired | ⚠️ | API | 职位匹配 | 仅限合作伙伴 | P2 |
| AngelList（Wellfound） | ⚠️ | API | 初创公司职位、资料 | 受限 | P1 |
| Remote OK | ❌ | N/A | 远程职位发布 | 仅限抓取 | P2 |
| We Work Remotely | ❌ | N/A | 远程职位发布 | 仅限抓取 | P2 |
| Stack Overflow Jobs | 🔄 | 已退役 | 开发者职位 | N/A | N/A |

### 房地产

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Zillow | ❌ | N/A | 房源、评价 | 仅限抓取/API 聚合器 | P1 |
| Redfin | ❌ | N/A | 房源、经纪人评价 | 仅限抓取/API 聚合器 | P1 |
| Realtor.com | ❌ | N/A | 房源、经纪人评价 | 仅限抓取/API 聚合器 | P1 |
| Trulia | ❌ | N/A | 房源、评价 | 仅限抓取/API 聚合器 | P1 |
| Apartments.com | ❌ | N/A | 房源、评价 | 仅限抓取 | P2 |
| HotPads | ❌ | N/A | 房源 | 仅限抓取 | P2 |
| Zumper | ❌ | N/A | 房源、评价 | 仅限抓取 | P2 |
| Rightmove | ❌ | N/A | 房源（英国） | 仅限抓取 | P2 |
| Zoopla | ❌ | N/A | 房源（英国） | 仅限抓取 | P2 |

### 金融与理财

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Mint | 🔄 | 已关停 | N/A | N/A | N/A |
| YNAB | ❌ | N/A | 预算分类、交易 | 仅限 Toolkit | P2 |
| Personal Capital（Empower） | ❌ | N/A | 投资持仓 | 仅限抓取 | P2 |
| Credit Karma | ❌ | N/A | 财务档案 | 仅限抓取 | P2 |
| Robinhood | ⚠️ | 非官方 | 交易、自选列表 | 逆向工程 | P2 |
| Public.com | ⚠️ | API | 交易、社交动态 | 受限 | P2 |
| eToro | ⚠️ | API | 交易、社交动态 | 受限 | P2 |
| Reddit r/personalfinance | ✅ | API | 帖子、评论、建议 | 60/分钟 | P1 |
| Reddit r/financialindependence | ✅ | API | 帖子、评论 | 60/分钟 | P1 |

### 活动与票务

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Eventbrite | ✅ | OAuth 2.0 | 活动、参与者、订单 | 各不相同 | P1 |
| Meetup | ✅ | GraphQL | 活动、报名、成员资料 | 各不相同 | P1 |
| Ticketmaster | ✅ | API | 活动、票务 | 各不相同 | P1 |
| Facebook Events | ✅ | Graph API | 活动、报名、感兴趣 | 各不相同 | P1 |
| Discord Events | ✅ | Bot API | 计划活动、报名 | 各不相同 | P1 |
| TicketLeap | ⚠️ | API | 活动、参与者 | 各不相同 | P2 |
| Universe | ⚠️ | API | 活动、参与者 | 各不相同 | P2 |
| Brown Paper Tickets | ⚠️ | API | 活动 | 各不相同 | P2 |

### 餐饮美食

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Yelp | ✅ | API Key | 评论、照片、贴士、签到 | 5000/天 | P1 |
| Zomato | ✅ | API | 评论、照片、评分 | 各不相同 | P2 |
| OpenTable | ✅ | API | 餐厅信息、评论 | 各不相同 | P2 |
| Foursquare | ✅ | API | 场所贴士、照片 | 各不相同 | P2 |
| TripAdvisor | ❌ | N/A | 餐厅评论 | 仅限抓取 | P1 |
| Google Places | ✅ | Places API | 评论、照片 | 按配额 | P0 |
| UberEats | ❌ | N/A | 餐厅列表、评论 | 仅限抓取 | P2 |
| DoorDash | ❌ | N/A | 餐厅列表、评论 | 仅限抓取 | P2 |
| Grubhub | ❌ | N/A | 餐厅列表、评论 | 仅限抓取 | P2 |

### 图书与阅读

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Goodreads | 🔄 | 2020 年退役 | 评论、评分 | N/A | P2 |
| Open Library | ✅ | JSON API | 图书数据、评论、版本 | 开放 | P1 |
| LibraryThing | ⚠️ | API | 图书、评论、评分 | 仅限会员 | P2 |
| StoryGraph | ⚠️ | API | 图书、评论、评分 | 受限 | P1 |
| Amazon Books | ❌ | N/A | 评论、评分 | 抓取已被封锁 | P1 |
| Google Books | ✅ | API | 图书、评论 | 各不相同 | P1 |
| WorldCat | ✅ | API | 馆藏、列表 | 各不相同 | P2 |
| OverDrive/Libby | ❌ | N/A | 借阅图书 | 仅限图书馆 | P2 |

### 设计与创意

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Figma | ✅ | OAuth | 文件、评论、表情回应 | 各不相同 | P1 |
| Canva | ✅ | Connect API | 设计、评论、品牌套件 | 各不相同 | P1 |
| Adobe CC | ✅ | Library API | 创意素材 | 各不相同 | P2 |
| Sketch | ✅ | Plugin API | 文档、评论 | 仅限 Mac | P1 |
| Dribbble | ✅ | v2 API | 作品、项目、评论、点赞 | 各不相同 | P1 |
| Behance | ⚠️ | API | 项目、评论、欣赏 | 受限 | P1 |
| ArtStation | ❌ | N/A | 艺术作品、评论 | 仅限抓取 | P2 |
| Sketchfab | ✅ | API | 3D 模型、评论 | 各不相同 | P2 |

### 区块链与加密货币

| 平台 | API | 认证方式 | 数据类型 | 速率限制 | 优先级 |
|----------|-----|------|------------|-------------|----------|
| Ethereum | ✅ | RPC/NODE | 交易、智能合约、消息 | 各不相同 | P1 |
| Bitcoin | ✅ | RPC/NODE | 交易、钱包地址 | 各不相同 | P1 |
| Etherscan | ✅ | API | 交易、合约交互 | 各不相同 | P1 |
| Blockchain.com | ✅ | API | 钱包交易、地址 | 各不相同 | P1 |
| BlockCypher | ✅ | API | 交易、地址 | 各不相同 | P2 |
| Chainalysis | ✅ | API | 交易分析、风险评分 | 仅限企业 | P2 |
| Nansen | ✅ | API | 钱包标注、交易 | 付费 | P2 |
| Dune Analytics | ✅ | API | 查询结果、仪表盘 | 各不相同 | P2 |
| Lens Protocol | ✅ | GraphQL | 帖子、评论、关注、资料 | 各不相同 | P1 |
| Farcaster | ✅ | Protocol | Casts、表情回应、用户数据 | 各不相同 | P1 |

---

## 汇总统计

**已收录服务总数：500+**

### 按品类：

| 品类 | 数量 |
|----------|-------|
| 社交媒体 | 50+ |
| 开发者平台 | 40+ |
| 沟通平台 | 60+ |
| 论坛与社区 | 50+ |
| 内容创作 | 40+ |
| 评论与观点 | 30+ |
| 职业网络 | 20+ |
| 游戏 | 30+ |
| 音乐与娱乐 | 20+ |
| 生产力与知识 | 40+ |
| 问答网站 | 20+ |
| 约会应用 | 20+ |
| 分类信息与市场 | 20+ |
| 教育 | 20+ |
| 小众与已归档平台 | 100+ |
| 地区性平台 | 30+ |
| 去中心化/Fediverse | 20+ |
| 其他品类 | 30+ |

### 按 API 可用性：

| 状态 | 数量 | 占比 |
|--------|-------|------------|
| 完整 API（✅） | 200+ | ~40% |
| 受限 API（⚠️） | 100+ | ~20% |
| 无官方 API（❌） | 150+ | ~30% |
| 已弃用/已关停（🔄） | 50+ | ~10% |

---

## 实现优先级

### 优先级 0（优先实现）

这些平台具备：
- 文档完善、稳定的 API
- 高用户参与度和表达性内容
- 合理的速率限制
- 清晰的认证方式

**头部 P0 平台：**
- Twitter/X、Reddit、GitHub、Stack Exchange、Discord、YouTube、Gmail、LinkedIn、Steam、Wikipedia、Medium、Telegram、Slack、Google Workspace、Mastodon

### 优先级 1（重要）

这些平台具备：
- 可用的 API（部分限制）
- 适合人格提取的优质内容
- 中等实现复杂度

### 优先级 2（锦上添花）

这些平台：
- 官方 API 有限或缺失
- 需要抓取（潜在法律/技术问题）
- 用户规模较小
- 已归档或属于历史平台

---

## 实现注意事项

1. **认证方式：**
   - OAuth 2.0 是最常见的标准
   - 开发者平台使用个人访问令牌
   - 较简单的集成使用 API 密钥
   - 部分平台需要合作伙伴/应用审批

2. **速率限制：**
   - 始终遵守速率限制
   - 为重试实现指数退避
   - 尽可能缓存响应
   - 区分按用户与按应用的限额

3. **数据访问模式：**
   - 历史数据访问差异很大
   - 需权衡实时与批量访问
   - 部分平台要求按数据类型征得用户同意
   - 速率限制可能影响数据采集时间线

4. **法律与伦理：**
   - 逐平台审阅服务条款
   - 尊重用户隐私设置
   - 实施妥善的数据保留策略
   - 考虑 GDPR/CCPA 合规

5. **技术考量：**
   - API 稳定性与版本管理
   - 实时数据的 webhook 可用性
   - 批量导出能力
   - 大数据集的分页策略

---

## API 目录资源

发现更多 API 的渠道：

- [API.guru](https://api.guru/) - API 界的维基百科
- [ProgrammableWeb](https://www.programmableweb.com/) - API 目录
- [RapidAPI](https://rapidapi.com/) - API 市场
- [Public APIs](https://publicapis.dev/) - 精选公开 API 清单
- [OpenAPI Directory](https://github.com/APIs-guru/openapi-directory) - GitHub 仓库

---

## 参与贡献

本目录是动态文档。新增服务时请提供：

1. 平台名称
2. API 可用性状态
3. 认证方式
4. 可用数据类型
5. 速率限制
6. 优先级

请通过 pull request 或 issue 向 Idiomark 仓库提交新增内容。

---

*文档版本：1.0*
*最后更新：2026-02-10*
*服务总数：500+*

---

## 来源

### 研究来源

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

### 其他资源

- 各平台特定的开发者门户与文档
- 社区维护的 API 封装与库
- 关于社交媒体 API 与数据访问的学术研究
- 关于 API 可用性与限制的行业报告
