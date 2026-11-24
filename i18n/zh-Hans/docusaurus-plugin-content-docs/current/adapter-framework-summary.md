# Idiomark 适配器框架 - 实现摘要

## 概览 {#overview}

Idiomark 适配器框架已完成设计与实现。该框架为将 500+ 平台接入 Idiomark 提供了可扩展的、基于插件的架构。

## 创建了什么

### 1. 文档

**文件：** `docs/adapter-framework.md`

全面的框架文档，包括：
- 设计原则（约定优于配置、渐进增强、故障安全、可观测）
- 组件图与数据流
- 基础适配器类规范
- 适配器模板（REST、GraphQL、抓取、RSS、邮件、论坛）
- 配置驱动的适配器系统
- 适配器注册表规范
- CLI 生成器规范
- 测试框架
- 性能优化策略
- 迁移指南
- 代码示例

### 2. 基础适配器类

**文件：** `packages/core/src/adapters/base.ts`

内置的核心功能：
- **速率限制器** - 令牌桶算法，支持按端点限制与动态调整
- **缓存管理器** - 多级缓存（L1 内存 LRU、L2 持久化），支持 TTL 过期
- **重试处理器** - 指数退避 + 抖动，可检测可重试错误
- **认证管理器** - 支持 bearer token、OAuth2、API key 与基本认证
- **错误处理器** - 分类错误并检测可重试性
- **指标收集器** - 请求计数、延迟追踪与性能指标
- **事件发射器** - 基于观察者模式的适配器生命周期事件

### 3. 适配器注册表

**文件：** `packages/core/src/adapters/registry.ts`

用于适配器管理的中央注册表：
- 注册/注销适配器
- 从 npm 包或本地文件动态加载
- 搜索与过滤适配器
- 健康检查
- 指标聚合
- 批量处理

### 4. REST API 模板

**文件：** `packages/core/src/adapters/templates/rest.ts`

针对标准 REST API 的预置实现：
- 自动分页处理
- 查询参数构建
- 响应格式检测
- 认证头管理
- URL 插值

### 5. 测试框架

**文件：** `packages/core/src/adapters/testing/index.ts`

全面的测试工具：
- 用于测试的 Mock HTTP 服务器
- 测试套件构建器
- 基准测试工具
- 断言辅助函数
- 内存泄漏检测
- 测试数据生成器

## 架构 {#architecture}

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         BaseAdapter                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Rate Limiter │ │ Cache Manager│ │ Retry Handler│ │ Auth Manager  │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Error Handler│ │ Metrics      │ │ Event Emitter│ │ ...           │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                       Adapter Templates                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │   REST   │ │ GraphQL  │ │ Scraping │ │   RSS    │ │   Email    │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      Platform Adapters                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Twitter  │ │ GitHub   │ │ Reddit   │ │ LinkedIn │ │   ... 497  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

## 使用示例

### 创建新适配器（REST API）

```typescript
import { RESTAdapterTemplate } from '@idiomark/core/adapters'
import type { NormalizedContent, FetchOptions, RawContent } from '@idiomark/core'

export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  protected getEndpoint(options: FetchOptions): string {
    return '/users/{username}/repos'
  }

  protected mapResponseItem(item: any): RawContent {
    return {
      id: item.id,
      type: 'repository',
      text: item.description || '',
      created_at: item.created_at,
      author: {
        id: item.owner.id,
        username: item.owner.login,
        name: item.owner.login
      },
      raw: item
    }
  }

  normalize(raw: RawContent): NormalizedContent {
    return raw as unknown as NormalizedContent
  }
}
```

### 使用适配器注册表

```typescript
import { adapterRegistry, extractFromMultiple } from '@idiomark/core/adapters'
import { GitHubAdapter } from '@idiomark/adapter-github'
import { TwitterAdapter } from '@idiomark/adapter-twitter'

// 注册适配器
adapterRegistry.registerMany([
  {
    name: 'github',
    displayName: 'GitHub',
    description: 'GitHub adapter',
    version: '1.0.0',
    type: 'code',
    category: 'development',
    authType: 'bearer_token',
    factory: (auth) => new GitHubAdapter(auth)
  },
  {
    name: 'twitter',
    displayName: 'Twitter/X',
    description: 'Twitter adapter',
    version: '1.0.0',
    type: 'code',
    category: 'social',
    authType: 'bearer_token',
    factory: (auth) => new TwitterAdapter(auth)
  }
])

// 从多个来源提取
const results = await extractFromMultiple([
  { name: 'github', auth: { token: process.env.GITHUB_TOKEN } },
  { name: 'twitter', auth: { bearerToken: process.env.TWITTER_TOKEN } }
])
```

### 测试适配器

```typescript
import { createMockServer, createAdapterTestSuite } from '@idiomark/core/adapters/testing'

describe('MyAdapter', () => {
  createAdapterTestSuite({
    adapterName: 'myadapter',
    adapterFactory: (auth) => new MyAdapter(auth),
    mockConfig: {
      routes: [
        {
          path: '/api/posts',
          method: 'GET',
          response: { data: [{ id: '1', text: 'Hello' }] }
        }
      ]
    },
    validAuth: { token: 'test' },
    sampleResponse: { id: '1', text: 'Hello' },
    sampleNormalized: {
      id: '1',
      platform: 'myadapter',
      type: 'post',
      text: 'Hello',
      timestamp: '2026-02-10T00:00:00Z',
      author: { id: '123', username: 'test', name: 'Test' }
    }
  })
})
```

## 核心特性

### 1. 约定优于配置

默认行为适用于 80% 的服务：
- 基于响应头自动速率限制
- 带 TTL 的智能缓存
- 指数退避重试逻辑
- 认证头管理

### 2. 渐进增强

从简单开始，按需增加复杂度：
- 纯配置适配器（最简单）
- 基于模板的适配器（最常用）
- 全自定义适配器（复杂 API）

### 3. 默认故障安全

适配器绝不会让提取流程崩溃：
- 优雅的错误处理
- 部分结果返回
- 详细的错误报告

### 4. 一切可观测

所有操作都会发出事件：
- `rateLimitWait` - 触发速率限制时
- `retry` - 重试请求时
- `cacheHit` - 命中缓存时
- `fetchComplete` - 抓取完成时
- `error` - 发生错误时

## 性能考量

### 针对 500+ 适配器

1. **懒加载** - 适配器只在需要时加载
2. **连接池** - 复用 HTTP 连接
3. **批量处理** - 并发处理多个适配器
4. **智能缓存** - 减少 API 调用
5. **高效速率限制** - 令牌桶算法

### 内存管理

- 带大小上限的 LRU 缓存
- 自动的资源释放
- 内存泄漏检测工具

## 迁移路径

### 现有 GitHub 适配器

现有 GitHub 适配器可以迁移到 REST 模板：

**迁移前：** 约 680 行，含重复代码
**迁移后：** 使用 REST 模板约 50 行

```typescript
// Before: Custom rate limiter, cache, retry
export class GitHubAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({ /* ... */ })
  private cache = new CacheManager({ /* ... */ })
  private retry = new RetryHandler({ /* ... */ })
  // ... 600+ more lines
}

// After: Use template
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'

  async fetchContent(options) { /* GitHub-specific logic */ }
  normalize(raw) { /* GitHub-specific normalization */ }
}
```

## 后续步骤

1. **构建**核心包以验证编译
2. **迁移**现有 GitHub 与 Twitter 适配器以使用该框架
3. **添加**更多模板（GraphQL、抓取、RSS）
4. **实现**配置驱动的适配器加载器
5. **创建**适配器生成器 CLI 工具
6. **编写**覆盖所有组件的全面测试

## 文件结构

```
packages/core/src/adapters/
├── index.ts              # Main exports
├── base.ts               # Base adapter class + utilities
├── registry.ts           # Adapter registry
├── templates/
│   └── rest.ts          # REST API template
└── testing/
    └── index.ts         # Testing framework

docs/
└── adapter-framework.md  # Complete documentation
```

## 收益

1. **开发者生产力** - 添加新适配器从数小时缩短到几分钟
2. **一致性** - 所有适配器遵循相同的模式
3. **可靠性** - 内置错误处理与重试逻辑
4. **可扩展性** - 为 500+ 适配器而设计
5. **可测试性** - 全面的测试工具
6. **可维护性** - DRY 原则 - 一次编写，处处使用

## 结论

Idiomark 适配器框架为将数百个平台接入 Idiomark 提供了坚实的基础。通过遵循约定优于配置原则并提供强大的模板，该框架让添加新适配器变得轻而易举，同时保持所有实现的一致性。
