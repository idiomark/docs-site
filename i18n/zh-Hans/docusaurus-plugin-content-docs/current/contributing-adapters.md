# 适配器贡献指南

感谢你有兴趣为 Idiomark 贡献平台适配器！本指南将带你了解创建、测试和提交新适配器的完整流程。

## 目录

1. [总览](#overview)
2. [选择要构建的适配器](#choosing-an-adapter-to-build)
3. [使用生成器 CLI](#using-the-generator-cli)
4. [适配器结构](#adapter-structure)
5. [实现指南](#implementation-guidelines)
6. [测试你的适配器](#testing-your-adapter)
7. [提交你的适配器](#submitting-your-adapter)
8. [代码评审流程](#code-review-process)
9. [什么样的适配器才算"好"](#what-makes-a-good-adapter)

## 总览 {#overview}

Idiomark 适配器将协议连接到各类平台，从而能从多样化的数据源中提取个性。通过贡献一个适配器，你在帮助 Idiomark 对所有人变得更有用！

### 为什么贡献？

- **认可**：你的名字将出现在荣誉墙和适配器 README 中
- **赏金奖励**：为高优先级适配器赢取赏金（见 [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml)）
- **影响力**：帮助成千上万的用户从你喜爱的平台提取他们的个性
- **学习**：积累 TypeScript、API 集成和开源贡献经验

### 贡献流程图

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## 选择要构建的适配器 {#choosing-an-adapter-to-build}

### 检查现有适配器

在开始之前，先检查适配器是否已经存在：

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### 浏览开放的适配器请求

查看带有 `adapter-request` 标签的 [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request)。

### 查看赏金

带赏金的高优先级适配器列在 [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) 中：

```bash
# View available bounties
cat bounties.yaml
```

### 认领一个适配器

为避免重复劳动：

1. **找到你想要构建的适配器的开放 issue**
2. **评论 `/claim`** 将其认领给自己
3. **如果还没有对应 issue**，使用[适配器请求模板](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)创建一个

## 使用生成器 CLI {#using-the-generator-cli}

创建新适配器最快的方式是使用我们的生成器 CLI：

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

生成器将会：

- 创建适配器包的目录结构
- 为该 API 生成 TypeScript 类型
- 实现 `PlatformAdapter` 接口
- 添加基础的速率限制
- 创建测试脚手架
- 生成 README 模板

## 适配器结构 {#adapter-structure}

一个典型的适配器具有如下结构：

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # 适配器主实现
│   ├── types.ts           # 平台专属的 TypeScript 类型
│   ├── api.ts             # API 客户端封装
│   ├── auth.ts            # 认证逻辑
│   ├── normalizer.ts      # 数据规范化
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # 示例凭据（切勿提交真实密钥！）
```

### Package.json 示例

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## 实现指南 {#implementation-guidelines}

### 1. 实现 PlatformAdapter 接口

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. 添加完善的 TypeScript 类型

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. 处理速率限制

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. 添加错误处理

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. 添加元数据增强

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## 测试你的适配器 {#testing-your-adapter}

### 单元测试

编写全面的单元测试：

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### 测试覆盖率

我们要求所有适配器的**测试覆盖率 >80%**：

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### 集成测试

使用真实的 API 凭据进行测试（仅限本地）：

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## 提交你的适配器 {#submitting-your-adapter}

### 提交前检查清单

在提交之前，请确认：

- [ ] 适配器实现了 `PlatformAdapter` 接口
- [ ] 所有 TypeScript 类型均已定义
- [ ] 已实现速率限制
- [ ] 错误处理覆盖了所有边界情况
- [ ] 测试覆盖率 >80%
- [ ] README 包含 API 文档和示例
- [ ] 没有硬编码的凭据
- [ ] 构建无警告
- [ ] Lint 检查通过
- [ ] 所有测试通过

### 校验命令

运行适配器校验脚本：

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### 创建 Pull Request

1. **创建功能分支**：
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **提交你的改动**：
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **推送到你的 fork**：
   ```bash
   git push origin adapter/myplatform
   ```

4. 使用[适配器 PR 模板](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)**创建 PR**

## 代码评审流程 {#code-review-process}

### 评审时间线

- **初次评审**：2-3 个工作日
- **处理反馈**：1 周
- **最终评审**：2-3 个工作日
- **合并**：获得 2 位以上维护者批准后

### 评审标准

维护者会检查：

1. **接口符合性**：是否正确实现了 `PlatformAdapter`？
2. **类型安全**：所有类型是否定义得当？
3. **错误处理**：边界情况是否覆盖？
4. **速率限制**：是否遵守 API 限制？
5. **测试覆盖率**：覆盖率是否 >80%？
6. **文档**：README 是否完整？
7. **安全性**：凭据是否得到安全处理？

### 常见反馈

| 问题 | 解决方案 |
|-------|----------|
| 缺少错误处理 | 添加 try/catch 并使用具体的错误类型 |
| 测试覆盖率低 | 为边界情况和错误路径添加测试 |
| 硬编码凭据 | 使用环境变量或配置文件 |
| 类型不完整 | 定义所有 API 响应字段 |
| 速率限制问题 | 实现规范的速率限制器类 |

## 什么样的适配器才算"好" {#what-makes-a-good-adapter}

### 核心特质

- **可靠**：在不同输入下都能稳定工作
- **高性能**：尽量减少 API 调用并使用缓存
- **有韧性**：优雅地处理错误并能恢复
- **文档完善**：README 清晰并附有示例
- **测试充分**：全面的测试覆盖
- **类型安全**：完整的 TypeScript 定义

### 应避免的反模式

- 硬编码凭据
- 无视速率限制
- 静默吞掉错误
- 进行不必要的 API 调用
- 重复代码（应使用共享工具库）
- 命名约定不一致

### 最佳实践

1. **使用 `@idiomark/core` 中的共享速率限制器**
2. **遵循适配器模板**的结构
3. **为所有公开方法添加 JSDoc 注释**
4. **在 README 中提供示例输出**
5. **加入常见问题的故障排查**章节
6. **链接到官方 API 文档**并附认证指南
7. **说明数据保留**策略（哪些内容会被缓存）

### 优秀适配器示例

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0、分页、完善的类型
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - 速率限制、错误处理、缓存

## 获取帮助 {#getting-help}

### 资源 {#resources}

- [adapters-guide.md](./adapters-guide.md) - 详细的适配器实现指南
- [adapter-quality.md](adapter-quality.md) - 质量标准检查清单
- [Idiomark Core 类型](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - 类型定义
- [示例适配器](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - 参考实现

### 社区

- **GitHub Issues**：缺陷报告和功能请求
- **GitHub Discussions**：一般性问题和想法
- **Discord**：（Discord 服务器链接）

### 联系方式

如遇紧急问题或安全相关的顾虑，请发送邮件至：security@idiomark.org

---

**准备好贡献了吗？查看 [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml)，今天就认领一个适配器吧！**
