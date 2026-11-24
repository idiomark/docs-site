# 架构决策记录（ADR）

> **仓库**：Idiomark
> **维护者**：核心架构团队
> **最后更新**：2026-02-11

---

## 什么是 ADR？ {#what-are-adrs}

架构决策记录（ADR）用于记录项目中的重要架构决策。每条 ADR 记录：

1. **背景** - 要解决的问题
2. **决策** - 我们决定怎么做
3. **后果** - 决策带来的结果（正面与负面）
4. **备选方案** - 我们还考虑过什么

**ADR 为何重要**：未来的维护者（包括未来的你自己）需要理解系统为何以某种方式构建。ADR 可以避免"考古"——即翻遍 git 历史去揣摩当初的意图。

---

## 目录 {#table-of-contents}

| ADR | 标题 | 状态 | 日期 |
|-----|-------|--------|------|
| [001](#adr-001) | 基于 pnpm Workspaces 的 Monorepo | 已接受 | 2025-01-15 |
| [002](#adr-002) | 所有包启用 TypeScript 严格模式 | 已接受 | 2025-01-15 |
| [003](#adr-003) | 内置基础设施的 Base Adapter 类 | 已接受 | 2025-01-20 |
| [004](#adr-004) | 令牌桶限流 | 已接受 | 2025-01-20 |
| [005](#adr-005) | 多级缓存策略 | 已接受 | 2025-01-22 |
| [006](#adr-006) | 使用 Zod 做运行时校验 | 已接受 | 2025-01-25 |
| [007](#adr-007) | 大文本分析的分块处理 | 已接受 | 2025-02-01 |
| [008](#adr-008) | 带 TTL 的内存缓存 | 已接受 | 2025-02-01 |
| [009](#adr-009) | 适配器注册表模式 | 已接受 | 2025-02-05 |
| [010](#adr-010) | 带数字签名的 Idiomark 文件格式 | 已接受 | 2025-02-10 |
| [011](#adr-011) | 可复现构建 | ✅ 已接受 | 2026-02-17 |
| [012](#adr-012) | 前向保密（Double Ratchet） | ✅ 已接受 | 2026-02-17 |

---

## ADR-001: 基于 pnpm Workspaces 的 Monorepo {#adr-001}

**状态**：已接受
**日期**：2025-01-15
**作者**：@idiomark-core-team
**决策者**：核心团队

### 背景 {#context}

Idiomark 项目由多个相关包组成：
- 核心提取逻辑
- 平台适配器（可能 50+ 个）
- CLI 工具
- Web 界面
- 多语言 SDK

**问题**：我们应该如何组织这些包？

### 决策 {#decision}

采用 **pnpm monorepo**，结构如下：

```
idiomark/
├── packages/
│   ├── core/           # Core extraction library
│   ├── cli/            # Command-line interface
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # Individual adapter packages
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # Inference integration
│   └── web/            # Next.js web app
├── pnpm-workspace.yaml
└── package.json
```

**关键配置**：

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### 后果 {#consequences}

#### 正面 {#positive}

- **单一事实来源**：所有代码在同一仓库
- **共享工具链**：一份 ESLint 配置、一份 TypeScript 配置
- **原子化提交**：在一个 PR 中同时修改 core 与 adapters
- **上手更容易**：克隆一个仓库即可获得全部内容
- **本地开发**：适配器可针对本地 core 进行测试
- **CI 更高效**：Turbo 可优化构建

#### 负面 {#negative}

- **初始克隆更慢**：即使只做适配器开发也需要完整仓库
- **发布耦合**：破坏性变更需要协调各包的版本号提升
- **CI 复杂度**：需要只针对受影响的包运行测试

### 考虑过的备选方案 {#alternatives-considered}

#### 多仓库（每个包独立）

**优点**：
- 独立版本管理
- 单包开发时克隆更快
- 所有权边界更清晰

**缺点**：
- 工具链重复（15+ 个 package.json 与配置）
- 跨包变更需要多个 PR
- 本地开发困难（需要 npm link）
- CI/CD 开销更高

**未被否决**：实际上适用于独立项目（例如拆分出完全独立的工具库时），但对紧耦合的包而言太重。

#### 单一包

**优点**：
- 结构最简单
- 只需安装一个依赖

**缺点**：
- 无法单独安装适配器
- 无法享受 tree-shaking
- 依赖关系全有或全无

**已否决**：用户应当可以只安装所需的适配器。

#### Lerna / Nx

**优点**：
- 成熟的 monorepo 工具
- 功能丰富

**缺点**：
- 额外依赖
- 学习曲线更陡
- pnpm workspaces 已提供同样的功能

**已否决**：pnpm workspaces 是原生方案，更简单，且已满足我们的全部需求。

### 相关决策 {#related-decisions}

- [ADR-012](#adr-012)：使用 Turbo 做构建编排
- ADR-013：使用 Changesets 做版本管理（尚未撰写）

### 参考资料 {#references}

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: 所有包启用 TypeScript 严格模式 {#adr-002}

**状态**：已接受
**日期**：2025-01-15
**作者**：@idiomark-core-team

### 背景 {#context-1}

TypeScript 提供多个严格程度等级。越严格意味着在编译期捕获更多 bug，但代码可能更冗长。

### 决策 {#decision-1}

所有包必须使用**严格 TypeScript 模式**，并启用额外的严格选项：

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### 后果 {#consequences-1}

#### 正面 {#positive-1}

- **捕获 null/undefined bug**：`noUncheckedIndexedAccess` 防止对 undefined 的数组访问
- **更好的 IDE 支持**：类型越多，自动补全越好
- **自文档化**：类型本身就是内联文档
- **重构更有信心**：放心修改，编译器会帮你发现问题
- **更好的错误信息**：更具体的类型带来更有帮助的报错

#### 负面 {#negative-1}

- **初始学习曲线**：新贡献者可能觉得严格模式有挑战
- **类型更冗长**：有时需要显式类型标注
- **编译时间更长**：额外的类型检查带来开销
- **更多类型测试**：可能需要为类型层面的行为编写测试

### 考虑过的备选方案 {#alternatives-considered-1}

#### 宽松 TypeScript（非严格模式）

**优点**：
- 初期写起来更快
- 与编译器的"斗争"更少

**缺点**：
- 运行时 null/undefined 错误频发
- 重构可靠性差
- 虚假的安全感（有类型但形同虚设）

**已否决**：安全性收益值得付出初期摩擦。

#### 仅用 JSDoc，不做 TS 构建

**优点**：
- 无需构建步骤
- 兼容纯 JS

**缺点**：
- 类型检查能力有限
- 工具链支持差
- 无法进行类型级编程

**已否决**：我们要的是完整的类型安全，而不只是类型提示。

---

## ADR-003: 内置基础设施的 Base Adapter 类 {#adr-003}

**状态**：已接受
**日期**：2025-01-20
**作者**：@idiomark-core-team

### 背景 {#context-2}

我们预计要支持 50+ 个平台适配器。所有适配器的共性关注点：
- 限流
- 缓存
- 重试逻辑
- 认证
- 错误处理
- 指标采集

**问题**：如何避免把这套逻辑重复写 50+ 次？

### 决策 {#decision-2}

创建一个 **BaseAdapter** 抽象类，内置所有公共基础设施：

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // High-level extract method with all infrastructure built-in
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // Abstract methods - platform-specific
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**适配器作者只需实现 2 个方法**：
- `fetchContent()` - 平台特定的数据抓取
- `normalize()` - 将平台数据转换为 `NormalizedContent`

### 后果 {#consequences-2}

#### 正面 {#positive-2}

- **代码量大幅减少**：约 5000 行基础设施只实现一次
- **一致性**：所有适配器行为完全一致
- **贡献门槛更低**：新适配器数小时即可完成，而非数天
- **升级容易**：更新基类，所有适配器自动继承改进
- **可测试性**：基础设施只需测试一次，而非 50 次

#### 负面 {#negative-2}

- **基类复杂度高**：基类规模较大（约 2700 行）
- **学习曲线**：需要理解基类架构
- **僵化**：基类不支持的行为难以定制
- **上帝对象风险**：基类可能变得过于臃肿

**缓解措施**：为适配器作者提供详尽的文档和示例。

### 考虑过的备选方案 {#alternatives-considered-2}

#### 组合模式（适配器持有 RateLimiter，而非继承基类）

**优点**：
- 更灵活（可替换组件）
- 类更小
- 更容易做隔离测试

**缺点**：
- 每个适配器的样板代码更多
- 实现不一致（有的可能忘记加重试）
- 升级更难（变更需要触及所有适配器）

**已否决**：组合更灵活，但会导致实现不一致。对适配器而言，我们更看重一致性而非灵活性。

#### Mixins（混入）

**优点**：
- 特性可组合
- 能力可自由搭配

**缺点**：
- TypeScript 对 mixin 的支持很别扭
- 控制流更难理解
- 存在命名冲突问题

**已否决**：相比基类方案，mixin 增加了复杂度却没有明确收益。

#### 框架代码生成

**优点**：
- 适配器仓库中能看到全部代码
- 无继承层次

**缺点**：
- 生成代码难以定制
- 升级需要重新生成
- git 历史中存在重复代码

**已否决**：我们更倾向于真正的代码复用，而非代码生成。

### 相关决策 {#related-decisions-1}

- [ADR-004](#adr-004)：令牌桶限流
- [ADR-005](#adr-005)：多级缓存

### 参考资料 {#references-1}

- [适配器框架文档](../adapter-framework.md)

---

## ADR-004: 令牌桶限流 {#adr-004}

**状态**：已接受
**日期**：2025-01-20
**作者**：@idiomark-core-team

### 背景 {#context-3}

不同平台有不同的限流策略：
- GitHub：每小时 5000 次请求（已认证）
- Twitter：因套餐而异（免费档 15 次/15 分钟，Pro 档 300 次/3 小时）
- Reddit：每分钟 600 次请求

**问题**：如何在遵守限流的同时最大化吞吐量？

### 决策 {#decision-3}

实现**令牌桶算法**进行限流：

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // Calculate wait time
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**关键特性**：
1. **按端点限额**：不同端点设置不同限额
2. **动态调整**：读取限流响应头以动态调整限额
3. **等待时间预测**：准确告知调用方需要等待多久
4. **突发容忍**：允许不超过最大令牌数的短时突发

### 后果 {#consequences-3}

#### 正面 {#positive-3}

- **公平分配**：所有请求获得公平的访问机会
- **突发处理**：能应对短时突发而不阻塞
- **可预测**：等待时间可提前知晓
- **标准算法**：文档完善、久经考验
- **无惊群效应**：请求均匀分布

#### 负面 {#negative-3}

- **需要了解平台限额**：必须知道各平台的限流规则
- **容量浪费**：未使用的令牌会流失（无法无限累积）
- **依赖系统时钟**

**缓解措施**：
- 从响应头自动发现限额
- 对未知平台采用保守默认值

### 考虑过的备选方案 {#alternatives-considered-3}

#### 固定窗口（整点重置）

**优点**：
- 实现简单
- 易于理解

**缺点**：
- 尖峰行为：窗口开始时突发，结束时枯竭
- 不公平：重置前的最后请求会浪费整个窗口

**已否决**：令牌桶的体验更平滑。

#### 滑动窗口日志

**优点**：
- 限流更精确
- 无突发

**缺点**：
- 内存占用更高：必须存储所有请求时间戳
- CPU 开销更高：需要清理过期时间戳

**已否决**：令牌桶更简单，且对我们的场景已足够。

#### 漏桶

**优点**：
- 平滑请求速率

**缺点**：
- 直观性差：基于队列而非令牌
- 灵活性差：突发容忍难以配置

**已否决**：对 API 限流而言，令牌桶更直观。

---

## ADR-005: 多级缓存策略 {#adr-005}

**状态**：已接受
**日期**：2025-01-22
**作者**：@idiomark-core-team

### 背景 {#context-4}

适配器的抓取操作代价高昂：
- API 调用受限流约束
- 网络往返延迟高
- 部分平台按请求计费

**问题**：如何减少冗余 API 调用？

### 决策 {#decision-4}

实现**两级缓存**（L1 + L2）：

```typescript
class CacheManager {
  // L1: In-memory LRU cache (fastest)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: Persistent cache (slower but survives restarts)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // Check L1 first
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // Fall back to L2
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // Promote to L1
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**缓存键策略**：对抓取选项做确定性哈希

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**默认 TTL**：1 小时（可按适配器配置）

### 后果 {#consequences-4}

#### 正面 {#positive-4}

- **显著提速**：缓存命中是瞬时的，远快于 API 调用
- **降低限流压力**：实际 API 调用更少
- **节省成本**：付费平台的 API 调用更少
- **更好的用户体验**：重复查询响应更快
- **优雅降级**：L2 不可用时 L1 仍可工作

#### 负面 {#negative-4}

- **数据过期风险**：缓存数据可能过时
- **内存占用**：L1 缓存消耗内存
- **复杂度**：需要管理缓存失效
- **冷启动**：首个请求仍然很慢

**缓解措施**：
- TTL 可配置
- 提供手动缓存失效 API
- 为常见查询做缓存预热

### 考虑过的备选方案 {#alternatives-considered-4}

#### 单级内存缓存

**优点**：
- 实现更简单
- 更快（无需查询 L2）

**缺点**：
- 重启即丢失
- 无法跨进程共享

**已否决**：L2 带来的持久化与跨进程共享值得这些复杂度。

#### 单级持久化缓存

**优点**：
- 实现更简单
- 数据重启后仍在

**缺点**：
- 比内存慢
- 延迟更高

**已否决**：L1 为热点数据带来显著提速。

#### 不做缓存

**优点**：
- 数据始终新鲜
- 更简单

**缺点**：
- 慢得多
- 浪费限流配额
- 重复查询体验差

**已否决**：缓存的收益太过显著，无法忽视。

### 相关决策 {#related-decisions-2}

- [ADR-008](#adr-008)：带 TTL 的内存缓存
- [ADR-003](#adr-003)：内置缓存的 Base Adapter

---

## ADR-006: 使用 Zod 做运行时校验 {#adr-006}

**状态**：已接受
**日期**：2025-01-25
**作者**：@idiomark-core-team

### 背景 {#context-5}

Idiomark 文件属于必须校验的外部数据：
- 文件可能格式损坏
- 外部 API 可能返回意外数据
- LLM 响应可能不符合预期 schema

**问题**：如何在运行时校验数据？

### 决策 {#decision-5}

所有运行时校验统一使用 **Zod**：

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// Type inference
export type Voice = z.infer<typeof VoiceSchema>;

// Validation
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**全面使用**：

```typescript
// Validate external API responses
const githubUser = GitHubUserSchema.parse(response.json());

// Validate LLM outputs
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Validate Idiomark files
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### 后果 {#consequences-5}

#### 正面 {#positive-5}

- **类型安全**：运行时校验与 TypeScript 类型来自同一来源
- **错误信息详尽**：Zod 提供清晰的报错
- **可组合**：schema 可以相互组合
- **类型推断**：从 schema 推导 TypeScript 类型
- **零依赖负担**：Zod 很轻量

#### 负面 {#negative-5}

- **Schema 重复**：需要同时维护 Zod schema 与可能的 TypeScript 接口
- **运行时开销**：校验消耗 CPU 时间
- **学习曲线**：需要学习 Zod API

**缓解措施**：
- 用类型推断从 schema 派生类型
- 在性能敏感处缓存校验结果

### 考虑过的备选方案 {#alternatives-considered-5}

#### 手写校验

**优点**：
- 无依赖
- 完全掌控

**缺点**：
- 样板代码繁重
- 容易出错
- 错误信息不一致

**已否决**：Zod 的收益值得引入这个依赖。

#### io-ts

**优点**：
- 函数式编程风格
- 更成熟

**缺点**：
- API 更复杂
- 错误信息较差
- 生态较小

**已否决**：Zod 的人机工效和错误信息更好。

#### class-validator

**优点**：
- 基于装饰器
- 与类配合使用

**缺点**：
- 需要 class-transformer
- 装饰器繁重
- 非类型优先

**已否决**：Zod 的 schema 优先方案更干净。

#### 不做运行时校验

**优点**：
- 最快
- 最简单

**缺点**：
- 遇到损坏数据会运行时崩溃
- 可能发生静默数据损坏

**已否决**：外部数据必须校验。

---

## ADR-007: 大文本分析的分块处理 {#adr-007}

**状态**：已接受
**日期**：2025-02-01
**作者**：@idiomark-core-team

### 背景 {#context-6}

LLM 存在上下文窗口限制：
- Claude 3：约 200k tokens（约 75 万字符）
- GPT-4：约 128k tokens（约 50 万字符）
- 大型用户历史可能超出限制

**问题**：如何分析超出 LLM 上下文窗口的内容？

### 决策 {#decision-6}

在句子边界处实现**智能分块**：

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // Find break point at sentence boundary
    let breakPoint = CHUNK_SIZE;

    // Look for sentence ending within last 500 chars
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**分析策略**：
1. 在句子边界处切分文本
2. 独立分析每个分块
3. 以置信度加权合并结果
4. 对重叠区域取平均处理

### 后果 {#consequences-6}

#### 正面 {#positive-6}

- **任意规模皆可处理**：能分析任意大小的文本
- **保留上下文**：重叠可避免边界伪影
- **可并行**：各分块可并行分析
- **质量**：句子边界保持了语义完整性

#### 负面 {#negative-6}

- **合并复杂**：需要智能地组合结果
- **重叠重复**：部分内容会被分析两次
- **成本**：分块越多 = API 调用越多
- **边界效应**：分块可能丢失跨句上下文

**缓解措施**：
- 分块大小可配置
- 基于置信度加权的智能结果合并
- 分块分析后做汇总分析

### 考虑过的备选方案 {#alternatives-considered-6}

#### 截断

**优点**：
- 简单
- 无需合并

**缺点**：
- 丢失数据
- 分析不完整

**已否决**：分析全部数据优于截断。

#### 流式分析

**优点**：
- 无需分块
- 实时结果

**缺点**：
- 多数 LLM 不支持
- 状态管理复杂

**已否决**：LLM 尚不支持流式输入。

#### 采样

**优点**：
- 比全量分析快
- API 调用更少

**缺点**：
- 可能遗漏重要模式
- 画像不完整

**已否决**：对人格分析而言，完整性比速度更重要。

---

## ADR-008: 带 TTL 的内存缓存 {#adr-008}

**状态**：已接受
**日期**：2025-02-01
**作者**：@idiomark-core-team

### 背景 {#context-7}

LLM 分析代价高昂：
- 每次请求都有 API 成本
- LLM 服务商存在限流
- 同一内容可能被多次分析

**问题**：如何缓存 LLM 分析结果？

### 决策 {#decision-7}

为 `PersonalityAnalyzer` 实现**带 TTL 的内存 LRU 缓存**：

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // Check cache
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // Not in cache or expired, analyze
    const result = await this.performAnalysis(text, options);

    // Store in cache
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // Prune old entries
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**缓存键策略**：对文本 + 选项做哈希

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### 后果 {#consequences-7}

#### 正面 {#positive-7}

- **成本大幅节省**：重复查询零成本
- **响应更快**：缓存命中即时返回
- **降低限流压力**：LLM API 调用更少
- **实现简单**：无外部依赖

#### 负面 {#negative-7}

- **内存占用**：缓存随使用增长
- **结果过时**：同一文本在不同时间可能产生不同结果
- **进程绑定**：无法跨进程共享
- **重启丢失**：缓存不持久化

**缓解措施**：
- TTL 保证最终会刷新
- 提供手动失效 API
- 缓存大小上限可配置

### 考虑过的备选方案 {#alternatives-considered-7}

#### Redis 缓存

**优点**：
- 重启后仍保留
- 跨进程共享
- 内置 LRU 淘汰

**缺点**：
- 外部依赖
- 网络延迟
- 基础设施成本

**已否决**：对单进程 CLI 而言过度设计。将来有需要可再加。

#### 不做缓存

**优点**：
- 结果始终新鲜
- 更简单

**缺点**：
- 昂贵（LLM 成本）
- 慢
- 浪费限流配额

**已否决**：成本与性能收益都很显著。

#### 文件缓存

**优点**：
- 重启后仍保留
- 无外部依赖

**缺点**：
- 比内存慢
- I/O 开销
- 并发访问问题

**已否决**：对当前场景，内存缓存已经足够。

---

## ADR-009: 适配器注册表模式 {#adr-009}

**状态**：已接受
**日期**：2025-02-05
**作者**：@idiomark-core-team

### 背景 {#context-8}

面对 50+ 个计划中的适配器，我们需要：
- 发现机制
- 健康监控
- 指标聚合
- 动态加载

**问题**：如何管理适配器生态？

### 决策 {#decision-8}

实现一个**中央 AdapterRegistry** 类：

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // Check if already instantiated
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // Get adapter info
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // Dynamic import
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // Create instance with auth
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**注册表 JSON**：

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### 后果 {#consequences-8}

#### 正面 {#positive-8}

- **中央发现机制**：一处即可找到所有适配器
- **健康监控**：可检查适配器健康状态
- **动态加载**：按需加载适配器
- **指标聚合**：汇总所有适配器的指标
- **测试容易**：测试中可 mock 注册表

#### 负面 {#negative-8}

- **单点故障**：注册表故障会影响所有适配器
- **额外复杂度**：需要维护注册表
- **同步问题**：注册表 JSON 必须与代码保持同步

**缓解措施**：
- 从代码生成注册表
- 提供注册表管理的 CLI 命令
- 加载时校验

### 考虑过的备选方案 {#alternatives-considered-8}

#### 直接导入

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**优点**：
- 简单
- 直接依赖

**缺点**：
- 无发现机制
- 无健康监控
- 测试中难以 mock

**已否决**：注册表提供了必不可少的基础设施。

#### 插件系统

**优点**：
- 动态发现
- 自注册

**缺点**：
- 更复杂
- 安全顾虑（任意代码执行）

**已否决**：对适配器场景而言过度设计。

---

## ADR-010: 带数字签名的 Idiomark 文件格式 {#adr-010}

**状态**：已接受
**日期**：2025-02-10
**作者**：@idiomark-core-team

### 背景 {#context-9}

Idiomark 文件承载人格档案。用户可能：
- 公开分享 Idiomark 文件
- 验证档案的真实性
- 检测篡改

**问题**：如何保证 Idiomark 文件的完整性与真实性？

### 决策 {#decision-9}

在 Idiomark 文件格式中加入可选的**数字签名**字段：

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**签名流程**：

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // Create canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // Create same canonical representation
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**签名字段为可选项**：Idiomark 文件无需签名也能工作，但签名文件可提供真实性保证。

### 后果 {#consequences-9}

#### 正面 {#positive-9}

- **真实性**：用户可验证档案创建者
- **完整性**：检测对档案的任何篡改
- **信任**：支持可信的档案分享
- **可选**：不破坏现有工作流
- **标准化**：采用成熟的加密标准

#### 负面 {#negative-9}

- **密钥管理**：用户需要管理密钥
- **复杂度**：额外的加密基础设施
- **学习曲线**：需要理解签名机制
- **恢复难题**：密钥丢失后无法签署新文件

**缓解措施**：
- 可选功能（非必需）
- 工具链支持（CLI 签名命令）
- 密钥管理文档

### 考虑过的备选方案 {#alternatives-considered-9}

#### 仅哈希

```typescript
hash: string; // SHA256 of content
```

**优点**：
- 可检测篡改
- 更简单
- 无需密钥管理

**缺点**：
- 无法验证真实性
- 任何人都能重新计算哈希

**已否决**：签名才能提供真实性保证。

#### 无完整性机制

**优点**：
- 更简单

**缺点**：
- 无完整性保证
- 档案易被篡改

**已否决**：完整性对可信档案至关重要。

#### 区块链验证

**优点**：
- 不可篡改
- 去中心化

**缺点**：
- 过度设计
- 成本高
- 复杂

**已否决**：传统加密已足够。

---

## ADR-011: 可复现构建 {#adr-011}

**状态**：✅ 已接受
**日期**：2026-02-17
**作者**：@idiomark-core-team

### 背景 {#context-10}

Idiomark 是开源项目，但用户无法验证已发布的 npm 包是否与源码一致。这在供应链安全上留下了信任缺口。

### 决策 {#decision-10}

通过确定性配置与加密验证实现可复现构建：

1. 确定性的 `tsup` 与 TypeScript 配置
2. 构建清单（manifest）记录所有产物的 SHA-256 哈希
3. 通过 GitHub Actions 生成 SLSA 证明（attestation）
4. CLI 验证命令（`idiomark verify @idiomark/core`）

### 实现 {#implementation-1}

- `tsup.config.base.ts` - 确定性构建配置
- `scripts/verify-build.mjs` - 构建验证与清单生成
- 参见 [ADR-011 完整规范](#adr-011)

### 后果 {#consequences-10}

#### 正面 {#positive-10}

- 供应链安全：用户可验证包的完整性
- 默认可信：发布的包与源码完全一致
- 审计追踪：每次发布都有加密证明

#### 负面 {#negative-10}

- 不做压缩：产物体积更大
- 构建复杂度：需要额外脚本
- 严格顺序：构建必须在一致的环境中执行

### 完整规范 {#full-specification-1}

参见 [ADR-011 完整规范](#adr-011)

---

## ADR-012: 前向保密（Double Ratchet） {#adr-012}

**状态**：✅ 已接受
**日期**：2026-02-17
**作者**：@idiomark-core-team

### 背景 {#context-11}

当前使用静态密钥的对称加密意味着：一旦密钥泄露，所有历史与未来数据都会暴露。对于一个处理敏感人格档案的身份协议而言，前向保密必不可少。

### 决策 {#decision-11}

为实现基于会话的加密，采用 Double Ratchet 算法（Signal 协议）：

1. X25519 Diffie-Hellman 密钥交换
2. 每消息密钥派生并自动删除
3. 根密钥、链密钥、消息密钥的层级结构
4. 支持乱序消息送达

### 实现 {#implementation-2}

- `packages/core/src/crypto/ratchet.ts` - Double Ratchet 实现（16 个测试 ✅）
- `packages/sync/src/secure-sync.ts` - SecureSyncSession 封装（17 个测试 ✅）
- X25519 使用 `@noble/curves` 依赖
- 参见 [ADR-012 完整规范](#adr-012)

### 后果 {#consequences-11}

#### 正面 {#positive-11}

- 前向保密：密钥泄露不会暴露历史消息
- 妥协后安全：系统在密钥泄露后可以自我恢复
- 标准算法：基于久经验证的 Signal 协议

#### 负面 {#negative-11}

- 复杂度：远比对称加密复杂
- 状态管理：必须持久化并保护 ratchet 状态
- 性能开销：每次 ratchet 步进都需要 DH 运算

### 完整规范 {#full-specification-2}

参见 [ADR-012 完整规范](#adr-012)

---

## ADR 模板 {#adr-template}

创建新 ADR 时，请使用以下模板：

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## ADR 维护 {#adr-maintenance}

### 状态变更 {#status-changes}

ADR 的状态可能发生如下变化：

- **Proposed** → **Accepted**：决策获得批准
- **Accepted** → **Deprecated**：决策不再推荐但仍然有效
- **Accepted** → **Superseded**：被新的 ADR 取代（需引用新 ADR）

### 更新 ADR {#updating-adrs}

如果实现与某条 ADR 不一致：
1. 更新 ADR 以反映实际情况
2. 添加说明偏差的备注
3. 若偏差重大，创建新的 ADR

### 退役 ADR {#retiring-adrs}

ADR 永不删除。退役时：
1. 将状态标记为 **Deprecated** 或 **Superseded**
2. 添加替代方案的说明
3. 保留作历史参考

---

**关于这些决策的疑问，请提交 issue 或发起讨论。**
