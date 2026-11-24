---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Behance 适配器，通过网页抓取进行 Idiomark 数据提取。

## 重要说明

**Behance 没有公开 API。** 本适配器使用网页抓取从公开的 Behance 个人资料中提取个性相关信号。该适配器：

- 采用保守的速率限制以避免被封禁
- 实现了智能缓存以尽量减少请求
- 处理 HTML 解析，并在页面结构变化时提供回退方案
- 遵守 robots.txt 和最佳实践

请负责任地使用，并注意抓取行为可能违反 Behance 的服务条款。本适配器仅供教育和研究用途。

## 功能特性

- **用户资料**：显示名称、个人简介、位置、技能、工作信息
- **项目**：包含描述、标签、工具、领域和风格的创意作品
- **评论**：项目上的反馈与讨论
- **收藏集**：按主题策划的项目收藏
- **互动指标**：浏览量、点赞（appreciations）、评论数、粉丝数
- **创意信号**：色彩偏好、工具使用、风格模式
- **协作数据**：团队项目与个人作品的分析

## 身份验证

Behance 适配器使用基于用户名的身份验证（仅限公开资料）。

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // 可选：用于已认证请求的 sessionCookie
})
```

## 速率限制

由于 Behance 没有官方 API，适配器实现了保守的速率限制：

- **默认**：每分钟 30 次请求
- **可配置**：通过 `requestsPerMinute` 选项调整
- **自动等待**：接近限制时自动暂停
- **响应 429**：遇到速率限制错误时等待并重试

**警告**：激进的抓取行为可能导致 IP 封禁或账号受限。请始终使用必要的最低速率。

## 用法

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // 保守限制
  cacheEnabled: true,
  respectRateLimit: true
})

// 身份验证（验证个人资料是否存在）
const authenticated = await adapter.authenticate()

// 获取数据
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// 提取原始文本用于分析
const result = await adapter.extractRawText({ limit: 100 })

// 专门从 Behance 数据中提取个性信号
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## 配置选项

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // 默认：3
  retryDelay?: number        // 默认：1000ms
  requestTimeout?: number    // 默认：30000ms
  userAgent?: string        // 自定义 User Agent
  respectRateLimit?: boolean // 默认：true
  requestsPerMinute?: number // 默认：30
  cacheEnabled?: boolean     // 默认：true
}
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 用户资料信息、个人简介、技能 |
| `project` | 包含描述和元数据的创意项目 |
| `comment` | 项目上的评论与讨论 |
| `collection` | 精选的项目收藏集 |

## 个性信号

适配器提取与创意专业人士相关的特定个性信号：

### 创造力指标
- **标签与领域**：专业领域（UI/UX、插画、品牌设计等）
- **工具**：软件熟练度（Photoshop、Illustrator、Figma 等）
- **风格**：视觉风格偏好
- **色彩偏好**：作品中的主色调

### 工作风格
- **自由职业 vs 公司**：就业偏好
- **协作比例**：团队项目 vs 个人项目
- **项目数量**：产出频率
- **互动度**：受众对作品的反应

### 技能分析
- **主要技能**：最突出的专业领域
- **工具熟练度**：软件专长
- **创意领域**：行业专业化方向

### 社交影响力
- **粉丝数量**：受众规模
- **互动率**：每个项目的浏览量/点赞数
- **评论活跃度**：社区互动情况

## API 方法

### 核心方法
- `authenticate()` - 验证个人资料存在且可访问
- `fetchData(options)` - 获取用于个性分析的所有相关数据
- `normalize(raw)` - 将原始内容规范化为标准格式

### 数据获取
- `fetchUserProfile()` - 获取用户资料信息
- `fetchProjects(options)` - 获取用户的创意项目
- `fetchProjectComments(options)` - 获取项目上的评论
- `fetchCollections(options)` - 获取精选收藏集
- `extractPersonalitySignals()` - 提取 Behance 特有的个性数据

### 工具方法
- `extractRawText(options)` - 提取原始文本用于分析
- `healthCheck()` - 检查个人资料是否可访问
- `reset()` - 清除缓存并重置状态
- `getMetrics()` - 获取请求/缓存统计信息
- `dispose()` - 清理资源

## 限制

1. **无官方 API**：所有数据均从公开页面抓取
2. **速率敏感**：激进使用可能被封禁
3. **结构变化**：HTML 结构变化可能导致抓取失效
4. **需认证内容**：无法访问私密/成人内容
5. **动态内容**：部分内容通过 JavaScript 加载，可能被遗漏

## 最佳实践

1. **使用保守的限制**：从每分钟 10-20 次请求开始
2. **启用缓存**：减少重复请求
3. **优雅地处理错误**：个人资料可能为私密或已删除
4. **监控封禁迹象**：关注 429 或 403 响应
5. **尊重隐私**：仅抓取公开资料
6. **增加延迟**：将请求在时间上分散开

## 法律声明

网页抓取可能违反 Behance 的服务条款。本适配器仅用于：

- 教育目的
- 对公开数据的研究
- 在你自己的个人资料上的个人使用

**务必：**
- 使用前查阅 Behance 的服务条款
- 遵守 robots.txt
- 使用必要的最低速率限制
- 在有官方 API 可用时优先使用官方 API

## 示例：完整工作流

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // 检查可访问性
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // 提取个性信号
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // 分析创意风格
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // 获取详细内容
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // 提取文本用于 NLP 分析
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## 数据隐私

本适配器仅访问：
- 公开的个人资料信息
- 公开分享的项目
- 公开的评论与讨论

不访问任何私密或需要认证的内容。

## 故障排查

### 找不到个人资料
- 确认用户名是否正确
- 检查个人资料是否为公开
- 确认账号是否处于活跃状态

### 速率限制
- 降低 `requestsPerMinute`
- 启用缓存
- 在批次之间增加延迟

### 数据缺失
- 部分内容为动态加载（JavaScript）
- 成人/私密内容无法访问
- HTML 结构可能已变化

### 构建问题
```bash
cd packages/adapters/behance
npm install
npm run build
```

## 许可证

BUSL 1.1

## 参与贡献

修改本适配器时：

1. 测试速率限制行为
2. 使用多个个人资料验证 HTML 解析
3. 为页面结构变化添加回退方案
4. 为新功能更新文档
5. 分别使用活跃和不活跃的个人资料进行测试

## 资源

- [Behance](https://www.behance.net/)
- [Adobe Behance 条款](https://www.behance.net/terms)
- [Idiomark 文档](/)

## 相关适配器

- `@idiomark/adapter-dribbble` - 类似的创意平台
- `@idiomark/adapter-github` - 面向开发者作品集
- `@idiomark/adapter-linkedin` - 面向职业档案
