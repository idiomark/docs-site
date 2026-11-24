---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Oura Ring 适配器，用于 Idiomark（个性计算协议）数据提取。

## 功能特性

- **个人信息**：基本用户资料和人口统计学数据
- **睡眠数据**：每日睡眠评分、睡眠阶段（REM、深睡、浅睡）、睡眠效率
- **活动数据**：每日活动评分、步数、卡路里、站立小时数
- **状态准备度（Readiness）**：基于睡眠和恢复的每日准备度评分
- **心率**：静息心率、HRV 和每日心率模式
- **睡眠时段**：包含 HRV 指标的详细睡眠数据
- **锻炼**：自动与手动锻炼检测
- **标签**：与健康事件关联的用户备注和标签

## 数据类型

| 数据类型 | 描述 | 个性洞察 |
|-----------|-------------|---------------------|
| 每日睡眠 | 睡眠评分、睡眠效率、睡眠阶段 | 自律性、睡眠模式 |
| 每日活动 | 步数、卡路里、运动量 | 精力水平、活动模式 |
| 准备度 | 恢复与准备度评分 | 自我认知、压力管理 |
| 心率 | 静息心率、HRV、心率模式 | 身体健康意识 |
| 锻炼 | 锻炼时段 | 目标导向、健身自律性 |
| 标签 | 用户备注 | 自我反思模式 |

## 身份验证

本适配器使用 OAuth2 个人访问令牌与 Oura API v3 进行身份验证。

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### 获取访问令牌

1. 在 https://cloud.ouraring.com/oauth/applications 创建 Oura 应用
2. 完成 OAuth 流程以获取访问令牌
3. 令牌会过期，请实现刷新令牌逻辑

## 用法

```typescript
// 身份验证并获取数据
await adapter.authenticate()

// 按选项获取睡眠数据
const sleepData = await adapter.fetchDailySleep({
  limit: 90,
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

Oura 根据订阅等级实施速率限制：
- **免费层**：每日请求次数有限
- **会员层**：根据订阅级别提供更高限额

本适配器实现了速率限制，在接近限制时会自动等待。

## 个性分析

Oura 适配器可提供以下洞察：

- **健康意识**：睡眠追踪、HRV 监控、活动目标
- **自律性**：规律的睡眠时间、锻炼习惯
- **压力模式**：准备度评分、HRV 长期趋势
- **昼夜节律**：就寝规律性、起床模式
- **恢复意识**：用户如何应对身体压力
- **目标设定**：活动目标、睡眠目标
- **自我监控**：标签使用、健康追踪行为

## API 覆盖范围

| 端点 | 访问内容 | 数据类型 |
|----------|--------|-----------|
| `/usercollection/personalinfo` | 资料 | 用户资料数据 |
| `/usercollection/daily_sleep` | 睡眠 | 每日睡眠评分 |
| `/usercollection/daily_activity` | 活动 | 每日活动评分 |
| `/usercollection/daily_readiness` | 准备度 | 每日准备度评分 |
| `/usercollection/heartrate` | 心率 | 每日 HRV 和心率数据 |
| `/usercollection/workout` | 锻炼 | 锻炼时段 |
| `/usercollection/tag` | 标签 | 用户备注/标签 |

## 限制

- 仅访问已认证用户自己的数据
- 需要 Oura Ring 设备和活跃账号
- 部分数据可能因订阅等级而受限
- 历史数据的可用性取决于设备使用时长
- 需要 Oura API v3；本适配器使用最新版本

## 许可证

BUSL 1.1

## 链接

- [Oura API 文档](https://cloud.ouraring.com/docs/authentication)
- [Idiomark 文档](https://docs.idiomark.org)
