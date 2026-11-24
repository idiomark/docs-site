---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Fitbit 适配器，用于 Idiomark（个性计算协议）数据提取。

## 功能特性

- **用户资料**：基本用户信息和人口统计学数据
- **活动摘要**：每日步数、卡路里、爬楼层数、活跃分钟数
- **活动记录**：包含 GPS、心率区间的详细锻炼记录
- **睡眠数据**：睡眠效率、睡眠阶段（REM、深睡、浅睡）、睡眠规律性
- **心率**：静息心率、心率区间、每日趋势
- **体重**：体重、BMI、体脂率追踪
- **徽章**：成就徽章与已完成目标
- **好友**：社交关系与活动对比

## 数据类型

| 数据类型 | 描述 | 个性洞察 |
|-----------|-------------|---------------------|
| 活动摘要 | 每日步数、卡路里、距离 | 目标导向、坚持性 |
| 活动记录 | 单次锻炼 | 锻炼自律性、运动偏好 |
| 睡眠 | 睡眠阶段、睡眠效率 | 睡眠模式、自我照顾 |
| 心率 | 静息心率、心率区间 | 身体健康意识 |
| 体重 | 体重、BMI 趋势 | 健康意识 |
| 徽章 | 获得的成就 | 目标达成、竞争性 |

## 身份验证

本适配器使用 OAuth2 与 Fitbit Web API 进行身份验证。

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### 获取访问令牌

1. 在 https://dev.fitbit.com/apps 创建 Fitbit 应用
2. 完成 OAuth2 流程以获取访问令牌
3. 令牌通常在 8 小时后过期（请实现刷新逻辑）

## 用法

```typescript
// 身份验证并获取数据
await adapter.authenticate()

// 获取活动记录
const activities = await adapter.fetchActivityLogs({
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

Fitbit 强制实施速率限制：
- **请求限制**：每小时 150 次请求

本适配器实现了速率限制，在接近限制时会自动等待。

## 个性分析

Fitbit 适配器可提供以下洞察：

- **健康意识**：步数目标、体重追踪、睡眠优化
- **目标导向**：达成每日目标的坚持度、徽章成就
- **自律性**：锻炼规律性、长期活动模式
- **自我监控**：详细记录、全面追踪
- **社交激励**：好友活动、挑战、排行榜参与度
- **睡眠意识**：睡眠追踪、就寝与起床时间
- **成就导向**：徽章收集、目标里程碑

## API 覆盖范围

| 端点 | 访问内容 | 数据类型 |
|----------|--------|-----------|
| `/user/-/profile.json` | 资料 | 用户资料数据 |
| `/user/-/activities/date/{date}/1d.json` | 活动 | 每日摘要 |
| `/user/-/activities/list.json` | 锻炼 | 活动记录 |
| `/user/-/sleep/list.json` | 睡眠 | 睡眠日志 |
| `/user/-/activities/heart/date/{date}/1d.json` | 心率 | 每日心率数据 |
| `/user/-/body/log/weight/list.json` | 体重 | 体重记录 |
| `/user/-/badges.json` | 徽章 | 用户成就 |
| `/user/-/friends.json` | 社交 | 好友列表 |

## 限制

- 仅访问已认证用户自己的数据
- 需要活跃的 Fitbit 设备和账号
- 历史数据取决于设备使用时长
- 部分功能可能需要 Fitbit Premium 订阅
- 日内数据（分钟级）可能有额外的速率限制

## 许可证

BUSL 1.1

## 链接

- [Fitbit API 文档](https://dev.fitbit.com/build/reference/web-api/)
- [Idiomark 文档](https://docs.idiomark.org)
