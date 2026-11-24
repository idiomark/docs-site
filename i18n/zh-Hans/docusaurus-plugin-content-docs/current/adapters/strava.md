---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Strava 适配器，用于 Idiomark（个性计算协议）数据提取。

## 功能特性

- **用户资料**：获取运动员资料数据，包括姓名、位置、俱乐部和装备
- **活动**：检索跑步、骑行、游泳等健身活动及详细指标
- **路线**：访问用户创建的 GPS 路线和课程数据
- **评论**：获取活动上的评论
- **统计**：获取全面的累计与近期活动统计

## 数据类型

| 数据类型 | 描述 | 个性洞察 |
|-----------|-------------|---------------------|
| 活动 | 带距离、时长、爬升的跑步、骑行、游泳 | 目标导向、坚持性、自律性 |
| 路线 | GPS 路线和规划的课程 | 规划行为、探索模式 |
| 评论 | 活动评论和点赞（kudos） | 社交参与、鼓励风格 |
| 统计 | 累计和年度统计 | 长期投入、成就导向 |

## 身份验证

本适配器使用 OAuth2 与 Strava 进行身份验证。

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // 可选
})
```

### 获取访问令牌

1. 在 https://www.strava.com/settings/api 创建 Strava 应用
2. 完成 OAuth 流程以获取访问令牌
3. 令牌 6 小时后过期；使用刷新令牌获取新令牌

## 用法

```typescript
// 身份验证并获取数据
await adapter.authenticate()

// 按选项获取活动
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 提取个性相关内容
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// 获取原始文本用于分析
const { rawContent, metadata } = await adapter.extractRawText()
```

## 速率限制

Strava 强制实施以下速率限制：
- **短期**：每 15 分钟 100 次请求
- **长期**：每天 1,000 次请求

本适配器自动处理速率限制，在接近限制时会自动等待。

## 个性分析

Strava 适配器可提供以下洞察：

- **目标导向**：活动频率、目标设定行为
- **坚持性**：长期一致性、连续打卡、完成的挑战
- **社交参与**：发出/收到的点赞、俱乐部参与
- **成就导向**：个人纪录（PR）追踪、赛段竞争、挑战
- **自律性**：清晨锻炼、训练规律性
- **冒险倾向**：山地骑行、技术性路线、极限运动

## API 覆盖范围

| 端点 | 访问内容 | 数据类型 |
|----------|--------|-----------|
| `/athlete` | 资料 | 用户资料数据 |
| `/athlete/activities` | 活动 | 活动列表 |
| `/athlete/routes` | 路线 | 创建的路线 |
| `/activities/{id}/comments` | 评论 | 活动评论 |
| `/athletes/{id}/stats` | 统计 | 累计统计 |

## 限制

- 仅访问已认证用户自己的数据
- 包含私密活动，但其他用户的私密活动无法访问
- 部分高级功能可能需要 Strava 订阅
- 历史数据的访问取决于用户 Strava 账号的注册时长

## 许可证

BUSL 1.1

## 链接

- [Strava API 文档](https://developers.strava.com/docs/reference/)
- [Idiomark 文档](https://docs.idiomark.org)
