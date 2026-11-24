# 适配器质量标准

本文档定义了所有 Idiomark 适配器进入官方仓库必须满足的质量标准。

## 概览 {#overview}

Idiomark 适配器必须满足严格的质量标准，以确保可靠性、安全性与可维护性。这些标准通过自动化 CI/CD 检查与人工代码评审来执行。

## 质量清单

### 1. 接口实现

- [ ] **实现 BaseAdapter 接口**
  - `name` 属性是唯一的字符串标识符
  - `authenticate()` 方法返回 `Promise<boolean>`
  - `fetchData()` 方法返回 `Promise<RawContent[]>`
  - `normalize()` 方法返回 `NormalizedContent`

```typescript
// Required interface implementation
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. TypeScript 类型

- [ ] **完备的类型定义**
  - 所有 API 响应类型定义在 `types.ts` 中
  - 不使用 `any` 类型（`raw` 数据字段除外）
  - `tsconfig.json` 中启用严格模式
  - 所有导出函数都有类型注解
  - 泛型类型受到适当约束

```typescript
// Good: Properly typed
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Bad: Using any
interface APIResponse {
  data: any[]
}
```

- [ ] **类型覆盖率**：100%（所有代码都有类型）

### 3. 速率限制

- [ ] **实现速率限制**
  - 遵守平台文档载明的速率限制
  - 使用可配置的速率限制器
  - 存在 `Retry-After` 响应头时正确处理
  - 重试采用指数退避

```typescript
// Required rate limiting
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutes
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Always rate limit
    // ... fetch data
  }
}
```

### 4. 错误处理

- [ ] **全面的错误处理**
  - 所有 API 调用都包裹在 try/catch 中
  - 不同失败模式使用具体的错误类型
  - 认证错误与速率限制错误相互区分
  - 网络错误被记录并在适当时重试
  - 用户收到清晰的错误消息

```typescript
// Required error types
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **错误处理清单**：
  - [ ] 401 Unauthorized -> `AuthError`，附带清晰消息
  - [ ] 403 Forbidden -> `AuthError`，附带权限详情
  - [ ] 429 Too Many Requests -> `RateLimitError`，附带重试延迟
  - [ ] 5xx 服务器错误 -> `NetworkError`（可重试）
  - [ ] 网络故障 -> `NetworkError`（可重试）
  - [ ] 响应格式异常 -> 带详情的验证错误

### 5. 测试覆盖率

- [ ] **测试覆盖率 > 80%**
  - 所有公共方法都有单元测试
  - API 调用有集成测试（在可能的情况下）
  - 错误路径测试
  - 边界情况覆盖

```bash
# Required test commands
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **测试要求**：
  - [ ] 所有方法都有单元测试
  - [ ] 认证流程经过测试
  - [ ] 数据规范化用多种输入测试过
  - [ ] 错误场景经过测试（401、429、500、网络错误）
  - [ ] 速率限制经过测试
  - [ ] 边界情况经过测试（空响应、畸形数据等）

### 6. 文档

- [ ] **完整的 README.md**
  - 适配器名称与简要描述
  - 支持的数据类型（帖子、评论等）
  - 认证配置说明
  - API 文档链接
  - 速率限制信息
  - 用法示例代码
  - 环境变量参考
  - 故障排查章节

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **代码注释**
  - 所有公共方法都有 JSDoc 注释
  - 复杂逻辑在注释中解释
  - 外部 API 调用附带来源 URL 说明

### 7. 安全

- [ ] **没有硬编码凭据**
  - 源代码中不含 API key、token 或密码
  - 所有凭据使用环境变量
  - `.env.example` 文件列明所需变量

```typescript
// Good: Use environment variables
const token = process.env.MYPLATFORM_TOKEN

// Bad: Hardcoded credentials
const token = 'sk_live_abc123...'
```

- [ ] **密钥扫描**
  - 所有 PR 都经过泄露密钥扫描
  - 使用 `gitleaks` 或类似工具
  - 永远不要提交 `.env` 文件

- [ ] **凭据处理**
  - [ ] 凭据通过构造函数/配置传入
  - [ ] 凭据永远不会被记录到日志
  - [ ] token 在使用前经过验证
  - [ ] 错误消息中对敏感数据做脱敏

### 8. 构建质量

- [ ] **构建无警告**
  - TypeScript 编译在 `strict: true` 下成功
  - 无 ESLint 警告
  - 无未使用的依赖
  - Package.json 字段正确

```bash
# Required build commands - all must succeed
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. 代码风格

- [ ] **遵循项目约定**
  - 命名一致（变量用 camelCase，类型用 PascalCase）
  - 2 空格缩进
  - 必须使用分号
  - 字符串使用双引号
  - 最大行长：100 字符

```typescript
// Good style
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Bad style
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. 性能

- [ ] **高效的数据抓取**
  - 尽量减少 API 调用
  - 大数据集使用分页
  - 在适当的地方实现缓存
  - 避免冗余的数据抓取

```typescript
// Good: Batch requests when possible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Bad: Sequential requests
for (const post of posts) {
  await this.fetchComments(post.id) // Slow!
}
```

- [ ] **内存高效**
  - 尽可能对流式处理大型响应
  - 使用后清理资源
  - 避免内存泄漏（事件监听器、定时器）

### 11. 数据质量

- [ ] **正确的数据规范化**
  - 所有必填字段均已填充
  - 日期为 ISO 8601 字符串
  - 文本内容已清理（去除 HTML 等）
  - 指标为数字而非字符串
  - 作者信息完整

```typescript
// Required normalization format
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any                        // Preserve original data
}
```

### 12. 元数据

- [ ] **包元数据**
  - `package.json` 包含全部必填字段
  - 版本号遵循 semver
  - 描述清晰准确
  - 关键词包含 'idiomark'、'adapter' 与平台名称
  - repository 字段指向 Idiomark 仓库

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## 自动化检查

### CI/CD 流水线

所有适配器在 CI 中自动检查：

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### 验证脚本

提交前运行：

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## 人工评审标准

### 代码评审清单

维护者将人工核查：

1. **架构**
   - 关注点清晰分离
   - 正确使用依赖注入
   - 无代码重复
   - 遵循适配器模板

2. **安全**
   - 输入校验
   - 输出编码
   - 安全的凭据处理
   - 日志中无敏感数据

3. **文档**
   - 带示例的清晰 README
   - 复杂逻辑有行内注释
   - API 文档准确
   - 故障排查指南实用

4. **测试**
   - 测试覆盖正常路径
   - 测试覆盖错误路径
   - 测试可维护
   - Mock 数据贴近真实

## 常见被拒原因

| 问题 | 为什么重要 | 如何修复 |
|------|-----------|----------|
| 硬编码凭据 | 安全风险 | 使用环境变量 |
| 缺少错误处理 | 适配器会崩溃 | 添加带具体错误类型的 try/catch |
| 没有速率限制 | 会超出 API 限额 | 实现速率限制器 |
| 测试覆盖率低 | bug 会波及用户 | 补充测试 |
| 缺少类型 | 运行时错误 | 添加 TypeScript 类型 |
| 没有文档 | 其他人无法使用 | 编写完整的 README |
| 构建带警告 | 质量隐忧 | 修复所有警告 |

## 新适配器模板

使用官方适配器模板：

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

模板包含：

- 预配置的 TypeScript 设置
- 示例实现
- 测试脚手架
- README 模板
- CI/CD 配置

## 资源

- [适配器实现指南](./contributing-adapters.md)
- [PlatformAdapter 接口](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [适配器示例](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [验证脚本](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**请记住**：质量标准的存在是为了确保 Idiomark 适配器可靠、安全且可维护。有疑问时，请在 GitHub Discussion 或 PR 中提问！
