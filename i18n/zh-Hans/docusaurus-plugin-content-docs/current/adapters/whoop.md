---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Whoop 适配器，用于 Idiomark（个性计算协议）数据提取。

## 功能特性

- **用户资料**：基本用户信息和人口统计学数据
- **每日周期**：每天的压力负荷（strain）、恢复和睡眠评分
- **睡眠数据**：详细睡眠阶段（REM、深睡、浅睡）、呼吸频率、睡眠周期
- **锻炼**：带压力负荷评分、心率区间和能量消耗的运动时段
- **日志记录**：用户对疲劳、压力、疼痛和行为的记录
- **身体指标**：体重、体脂率、瘦体重、BMI 追踪

## 数据类型

| 数据类型 | 描述 | 个性洞察 |
|-----------|-------------|---------------------|
| 周期 | 每日压力负荷/恢复评分 | 压力管理、恢复模式 |
| 睡眠 | 睡眠阶段、睡眠效率、HRV | 睡眠自律、自我认知 |
| 锻炼 | 活动压力负荷、心率、能量 | 目标导向、健身自律性 |
| 日志 | 自报的疲劳、压力、疼痛 | 自我反思、情绪觉察 |
| 身体 | 体重、身体成分趋势 | 健康意识、身材管理 |

## 身份验证

本适配器使用 OAuth2 与 Whoop API 进行身份验证。

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### 获取访问令牌

1. 在 Whoop 开发者门户注册你的应用
2. 完成 OAuth2 流程以获取访问令牌
3. 令牌中包含用于 API 请求的 user_id

## 用法

```typescript
// 身份验证并获取数据
await adapter.authenticate()

// 获取周期数据（每日压力负荷/恢复）
const cycles = await adapter.fetchCycles({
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

Whoop 强制实施速率限制：
- **请求限制**：约每 15 分钟 1,000 次请求

本适配器实现了速率限制，在接近限制时会自动等待。

## 个性分析

Whoop 适配器可提供以下洞察：

- **恢复自律**：稳定的恢复评分、倾听身体信号
- **压力管理**：用户如何应对高压力负荷时期
- **目标导向**：锻炼规律性、压力负荷目标
- **自我认知**：日志使用情况、准确的疲劳/压力报告
- **健康意识**：睡眠优化、身体追踪
- **表现导向**：压力负荷管理、训练负载平衡
- **情绪调节**：压力和疼痛追踪模式

## API 覆盖范围

| 端点 | 访问内容 | 数据类型 |
|----------|--------|-----------|
| `/users/profile/basic` | 资料 | 用户资料数据 |
| `/cycles/users/{id}/cycles` | 周期 | 每日压力负荷/恢复/睡眠 |
| `/activities/sleep/users/{id}/sleeps` | 睡眠 | 详细睡眠数据 |
| `/activities/workouts/users/{id}/workouts` | 锻炼 | 运动时段 |
| `/metrics/body/users/{id}/body` | 身体 | 身体成分 |
| `/journal-service/journal/users/{id}/journalEntries` | 日志 | 用户日志条目 |

## 限制

- 仅访问已认证用户自己的数据
- 需要活跃的 Whoop 会员资格
- 历史数据的可用性取决于账号注册时长
- 部分指标可能并非对所有用户可用（如身体成分）

## 许可证

BUSL 1.1

## 链接

- [Whoop API 文档](https://developer.whoop.com/)
- [Idiomark 文档](https://docs.idiomark.org)
