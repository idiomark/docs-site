# Idiomark - 工程标准

> **最后更新**：2026-02-11
> **维护者**：核心工程团队
> **状态**：生效中

## 目录 {#table-of-contents}

1. [工程理念](#engineering-philosophy)
2. [代码质量标准](#code-quality-standards)
3. [测试要求](#testing-requirements)
4. [代码审查流程](#code-review-process)
5. [文档要求](#documentation-requirements)
6. [性能标准](#performance-standards)
7. [安全标准](#security-standards)
8. [发布流程](#release-process)

---

## 工程理念 {#engineering-philosophy}

### 核心原则 {#core-principles}

我们的工程文化建立在这些基本信念之上：

1. **默认开放** - 每个内部工具都应本着公开使用的思路来构建
2. **稳定基建上快速迭代** - 在可靠的地基之上快速试错
3. **观点鲜明，姿态开放** - 我们有强烈的默认选择，但欢迎更好的想法
4. **交付即特性** - 未打磨的代码留在生产环境对谁都没好处
5. **可衡量的进步** - 无法度量就无法改进

### 这些标准背后的"为什么" {#the-why-behind-our-standards}

这些标准的存在是为了降低工程师在整个代码库中工作时的认知负担。当你打开这个 monorepo 中的任何文件时，你应该能够：

- 在 5 分钟内理解其架构模式
- 知道测试在哪里、如何运行
- 找到公共 API 的文档
- 理解错误处理策略

---

## 代码质量标准 {#code-quality-standards}

### 语言与运行时基线 {#language-runtime-baselines}

| 组件 | 版本理由 |
|-----------|-------------------|
| **Node.js** | 18+ LTS - 异步缓存、原生 fetch、稳定的 ESM |
| **TypeScript** | 5.7+ - 最新的类型收窄、装饰器支持 |
| **pnpm** | 9+ - 高效的 monorepo、严格的 peer 依赖 |
| **Vitest** | 2+ - 原生 ESM、兼容 Jest、运行更快 |

### TypeScript 标准 {#typescript-standards}

#### 严格模式配置 {#strict-mode-configuration}

所有包必须使用严格 TypeScript 配置：

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**理由**：`noUncheckedIndexedAccess` 可防止 undefined 访问类 bug——这类 bug 约占 TypeScript 代码库运行时错误的 15%。

#### 类型导入 {#type-imports}

对类型**使用**仅类型导入：

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**为什么**：改善 tree-shaking 效果，并防止仅类型导入被意外用于运行时。

#### Interface 与 Type 的取舍 {#interface-vs-type}

| 使用 Interface | 使用 Type |
|---------------|----------|
| 可扩展的公共 API | 联合类型、映射类型 |
| 类的契约 | 函数签名、元组 |
| 可扩展的对象形态 | 复杂类型变换 |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### 命名约定 {#naming-conventions}

| 类别 | 约定 | 示例 |
|----------|------------|---------|
| **接口** | PascalCase，无前缀 | `PlatformAdapter`、`IdiomarkFile` |
| **类型** | PascalCase，无前缀 | `FetchOptions`、`AuthConfig` |
| **类** | PascalCase | `IdiomarkExtractor`、`RateLimiter` |
| **函数/方法** | camelCase | `fetchContent()`、`normalize()` |
| **常量** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`、`DEFAULT_TIMEOUT` |
| **私有成员** | camelCase 加 # | `#cache`、`#authManager` |
| **文件名** | kebab-case | `platform-adapter.ts`、`rate-limiter.ts` |

**例外**：泛型类型参数使用单字母大写 `T`、`K`、`V`，或描述性的 `TConfig`、`TOptions`。

### 代码组织 {#code-organization}

#### 每个包的文件结构 {#file-structure-per-package}

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel 导出 {#barrel-exports}

公共 API 必须通过 barrel 文件（`src/index.ts`）导出：

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**为什么**：为使用方提供单一导入入口，并使公共 API 面显式化。

### 错误处理 {#error-handling}

#### 错误层级 {#error-hierarchy}

所有包必须定义并抛出带类型的错误：

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### 错误处理模式 {#error-handling-pattern}

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### 异步模式 {#async-patterns}

#### 始终使用 async/await {#always-use-async-await}

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### 并行操作使用 Promise.all {#promise-all}

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### 尽力而为场景使用 Promise.allSettled {#promise-allsettled}

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### 注释与文档 {#comments-and-documentation}

#### 何时写注释 {#when-to-comment}

| 注释类型 | 使用时机 |
|--------------|-------------|
| **JSDoc** | 所有公共 API |
| **行内注释** | 复杂算法、非显而易见的逻辑 |
| **TODO** | 带问题的临时变通方案 |
| **FIXME** | 已知 bug 及其关联 issue |
| **NOTE** | 需要上下文才能理解的架构决策 |

#### JSDoc 格式 {#jsdoc-format}

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## 测试要求 {#testing-requirements}

### 覆盖率目标 {#coverage-targets}

| 包类型 | 覆盖率目标 | 关键路径 |
|--------------|-----------------|----------------|
| **Core** | 90%+ | 提取与校验 100% |
| **Adapters** | 80%+ | normalize() 与 fetch() mock 100% |
| **CLI** | 70%+ | 命令解析 100% |
| **Web** | 60%+ | API 路由 100% |

**注**：覆盖率是下限而非上限。高覆盖率配糟糕的测试，不如低覆盖率配优秀的测试。

### 测试组织 {#test-organization}

#### 文件结构 {#test-file-structure}

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### 测试类别 {#test-categories}

#### 单元测试 {#unit-tests}

**目的**：隔离地测试单个函数/类

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### 集成测试 {#integration-tests}

**目的**：测试组件之间的交互

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### 测试夹具（Fixtures） {#test-fixtures}

#### 夹具管理 {#fixture-management}

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### Mock 策略 {#mocking-strategy}

#### HTTP Mock {#http-mocking}

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### 适配器 Mock {#adapter-mocking}

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### 测试命名 {#test-namespacing}

使用能描述行为的测试名称：

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## 代码审查流程 {#code-review-process}

### 审查工作流 {#review-workflow}

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### 自动检查（审查前必须通过） {#auto-checks}

所有 PR 必须通过：

1. **CI 流水线** - 所有测试在全部 OS 目标上通过
2. **类型检查** - `pnpm -r type-check` 零错误
3. **Lint** - `pnpm -r lint` 零警告（或已记录的例外）
4. **构建** - `pnpm -r build` 产出有效工件
5. **覆盖率** - 覆盖率不下降（例外需给出理由）

### 审查标准 {#review-criteria}

#### 必须满足（阻断性） {#must-have}

- **正确性**：代码做到了它声称要做的事
- **类型安全**：没有无理由记录的 `any` 类型
- **错误处理**：所有失败路径都有恰当的错误处理
- **测试**：测试覆盖新功能
- **文档**：公共 API 有 JSDoc 注释

#### 最好满足（非阻断性） {#nice-to-have}

- **性能**：无明显性能回退
- **一致性**：遵循代码库中的既有模式
- **可读性**：代码易于理解
- **可维护性**：将来易于修改

### 审查响应 SLA {#review-response-sla}

| 请求方 | 审查者 SLA | 后续响应 SLA |
|-----------|--------------|---------------|
| 核心团队 | 24 小时 | 处理后 8 小时 |
| 社区 | 48 小时 | 处理后 24 小时 |
| 紧急（Hotfix） | 2 小时 | 处理后 1 小时 |

### 审查格式 {#review-format}

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## 文档要求 {#documentation-requirements}

### 文档类型 {#documentation-types}

| 类型 | 位置 | 更新频率 | 负责方 |
|------|----------|------------------|-------|
| **公共 API 文档** | `packages/*/README.md` | 每次 API 变更 | 包负责人 |
| **架构文档** | `docs/engineering/` | 每项决策 | 核心团队 |
| **运维手册** | `docs/operations/` | 每次事故 | 运维团队 |
| **贡献指南** | `contributing.md` | 每季度 | 核心团队 |
| **变更日志** | `CHANGELOG.md` | 每次发布 | 发布负责人 |

### 文档标准 {#documentation-standards}

#### README 结构 {#readme-structure}

每个包必须有一份 README，包含：

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### API 文档标准 {#api-documentation-standards}

所有公共 API 必须记录：

1. **用途** - 该 API 做什么
2. **参数** - 含类型与说明
3. **返回值** - 含类型与说明
4. **抛出异常** - 错误类型与触发条件
5. **示例** - 用法代码片段
6. **性能** - 相关时的时空复杂度

#### 架构决策记录 {#architecture-decision-records}

ADR 必须遵循模板：

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## 性能标准 {#performance-standards}

### 性能目标 {#performance-targets}

| 组件 | 目标 | 度量方式 | 告警阈值 |
|-----------|--------|-------------|----------------|
| **CLI 提取** | 1000 条 < 30s | 端到端耗时 | > 60s |
| **适配器抓取** | 每 100 条 < 5s | 请求时长 | > 10s |
| **规范化** | 每条 < 100ms | CPU 时间 | > 200ms |
| **分析** | 每 10k 字符 < 60s | LLM + 处理 | > 120s |
| **Web 响应** | p95 < 200ms | API 响应时间 | > 500ms |
| **冷启动** | < 3s | 服务器初始化 | > 5s |

### 性能剖析 {#performance-profiling}

#### 优化之前 {#before-optimizing}

1. **先测量**：用内置剖析确认瓶颈
2. **评估影响**：优化是否会影响超过 5% 的用户？
3. **考量复杂度**：优化是否值得付出维护成本？

#### 剖析工具 {#profiling-tools}

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### 性能最佳实践 {#performance-best-practices}

#### 大数据用流式处理 {#streaming-for-large-data}

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### 小请求用批处理 {#batching-for-small-requests}

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### 缓存策略 {#caching-strategy}

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## 安全标准 {#security-standards}

### 安全原则 {#security-principles}

1. **零信任** - 校验所有输入，即使来自内部服务
2. **纵深防御** - 多层安全控制
3. **默认安全** - 开箱即安全
4. **最小权限** - 只授予功能所需的最小访问

### 令牌处理 {#token-handling}

#### 永远不要记录令牌 {#never-log-tokens}

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### 令牌存储 {#token-storage}

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token =
  'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### 输入校验 {#input-validation}

#### 校验所有外部输入 {#validate-all-external-input}

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### 依赖管理 {#dependency-management}

#### 依赖审计 {#dependency-auditing}

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### 依赖准入标准 {#dependency-acceptance-criteria}

| 依赖类型 | 标准 |
|-----------------|----------|
| **生产** | 活跃维护、许可证兼容、有安全策略 |
| **开发** | 成熟稳定、依赖少 |
| **Peer** | 已记录所需的版本范围 |

### 安全检查清单 {#security-checklist}

发布前，确认：

- [ ] 代码中无硬编码密钥
- [ ] 所有用户输入均已校验
- [ ] 依赖已审计且为最新
- [ ] 认证实现正确
- [ ] 限流已配置
- [ ] 错误信息不泄露敏感信息
- [ ] Web 应用的 CORS 配置正确
- [ ] 依赖允许 Snyk/Dependabot 发 PR

---

## 发布流程 {#release-process}

### 版本管理 {#versioning}

我们遵循**语义化版本 2.0.0**：

- **MAJOR** - 破坏性变更
- **MINOR** - 向后兼容的新功能
- **PATCH** - 向后兼容的 bug 修复

### 发布检查清单 {#release-checklist}

#### 发布前 {#pre-release}

- [ ] 所有测试通过
- [ ] 覆盖率达标
- [ ] 文档已更新
- [ ] CHANGELOG.md 已更新
- [ ] 所有包的版本号已提升
- [ ] 安全审计通过

#### 发布时 {#release}

- [ ] 创建 git tag：`v{version}`
- [ ] 发布 GitHub release
- [ ] 包已发布到 npm
- [ ] 注册表已更新
- [ ] 公告已发布

#### 发布后 {#post-release}

- [ ] 监控回退问题（24 小时）
- [ ] 追踪错误率
- [ ] 收集用户反馈
- [ ] 记录任何问题

### Hotfix 流程 {#hotfix-process}

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

Hotfix 可绕过常规审查 SLA，但仍需要：

- [ ] 测试已添加/更新
- [ ] 至少一个批准
- [ ] CHANGELOG 已更新

### 回滚方案 {#rollback-plan}

每次发布都必须有书面回滚流程：

1. **npm deprecate** - 标记损坏的版本
2. **回退提交** - 尽可能回退破坏性变更
3. **Hotfix** - 无法回退时向前打补丁
4. **沟通** - 告知用户变通方案

---

## 附录：速查参考 {#appendix-quick-reference}

### 常用命令 {#common-commands}

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### 编辑器配置 {#editor-configuration}

#### VS Code 设置（.vscode/settings.json） {#vs-code-settings}

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### 推荐扩展 {#recommended-extensions}

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**关于这些标准的疑问，请发起讨论或联系核心团队。**
