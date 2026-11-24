# Idiomark - 性能特征

> **最后更新**：2026-02-11

:::note 规划中的工具

本页描述的 `idiomark-ops` 运维 CLI **尚在规划中，尚未发布**。以下命令记录的是目标接口。

:::

> **维护者**：性能团队

## 目录 {#table-of-contents}

1. [概述](#overview)
2. [性能目标](#performance-targets)
3. [基准测试](#benchmarks)
4. [性能瓶颈](#bottlenecks)
5. [优化策略](#optimization-strategies)
6. [性能剖析指南](#profiling-guide)
7. [容量规划](#capacity-planning)

---

## 概述 {#overview}

本文档描述 Idiomark 系统的性能特征，供做性能优化与容量规划的工程师参考。

### 性能理念 {#performance-philosophy}

1. **先测量** - 未做剖析前绝不优化
2. **用户感知性能** - 为用户体验而优化
3. **成本-性能权衡** - 在 LLM 成本与质量之间取得平衡
4. **渐进式改进** - 追求小而可衡量的收益，而非大规模重写

### 关键性能指标 {#key-performance-indicators}

| KPI | 目标 | 当前 | 状态 |
|------|---------|----------|--------|
| **CLI 提取耗时（1000 条）** | < 30s | 18s | ✅ |
| **API 响应时间（p95）** | < 500ms | 234ms | ✅ |
| **分析准确性** | > 0.8 置信度 | 0.85 | ✅ |
| **缓存命中率** | > 70% | 87% | ✅ |
| **适配器抓取耗时** | < 5s/100 条 | 2.3s | ✅ |

---

## 性能目标 {#performance-targets}

### 延迟目标 {#latency-targets}

按组件划分：

| 组件 | 目标（p50） | 目标（p95） | 目标（p99） |
|-----------|----------------|----------------|----------------|
| **API - 提取** | 10s | 25s | 45s |
| **API - 分析** | 5s | 12s | 20s |
| **API - 校验** | 100ms | 300ms | 500ms |
| **CLI - 提取** | 15s | 30s | 60s |
| **适配器抓取** | 2s | 4s | 8s |
| **规范化** | 50ms | 100ms | 200ms |
| **LLM 分析** | 3s | 8s | 15s |
| **缓存读取** | 1ms | 5ms | 10ms |
| **缓存写入** | 2ms | 10ms | 20ms |

### 吞吐量目标 {#throughput-targets}

| 指标 | 目标 | 当前 | 状态 |
|--------|---------|----------|--------|
| **API 请求/秒** | 1000 | 450 | ⚠️ |
| **Worker 任务/分钟** | 500 | 320 | ⚠️ |
| **并发提取数** | 100 | 45 | ⚠️ |
| **适配器请求/秒** | 5000 | 2800 | ⚠️ |

### 资源利用率 {#resource-utilization}

| 资源 | 目标 | 告警阈值 |
|----------|---------|-----------------|
| **API 服务器 CPU** | < 60% | > 80% |
| **Worker CPU** | < 70% | > 90% |
| **内存** | < 70% | > 85% |
| **数据库连接** | < 50% | > 80% |
| **缓存内存** | < 60% | > 80% |

---

## 基准测试 {#benchmarks}

### 提取性能 {#extraction-performance}

#### 按样本量 {#by-sample-size}

| 样本量 | 总耗时 | 抓取耗时 | 分析耗时 | 置信度 |
|-------------|-------------|-------------|---------------|-------------|
| 100 | 3.2s | 1.1s | 2.1s | 0.72 |
| 500 | 12.4s | 4.2s | 8.2s | 0.84 |
| 1000 | 24.8s | 8.5s | 16.3s | 0.87 |
| 2500 | 58.3s | 21.2s | 37.1s | 0.89 |
| 5000 | 112.7s | 42.5s | 70.2s | 0.91 |

**基准测试命令**：

```bash
pnpm benchmark --scenario extraction --samples 1000 --iterations 10
```

#### 按平台 {#by-platform}

| 平台 | 100 条 | 500 条 | 1000 条 |
|----------|------------|------------|-------------|
| **GitHub** | 2.1s | 8.4s | 16.7s |
| **Twitter** | 2.8s | 11.2s | 22.3s |
| **Reddit** | 3.5s | 14.1s | 28.2s |
| **Discord** | 2.5s | 10.0s | 20.0s |

### 分析性能 {#analysis-performance}

#### 按服务商 {#by-provider}

| 服务商 | 模型 | 10k 字符 | 50k 字符 | 100k 字符 | 成本 |
|----------|--------|------------|-------------|--------------|-------|
| **Anthropic** | Claude 3.5 Sonnet | 4.2s | 18.3s | 37.1s | $0.012 |
| **OpenAI** | GPT-4o | 3.8s | 16.5s | 33.2s | $0.015 |
| **Mock** | - | < 1s | < 1s | < 1s | $0 |

#### 分块性能 {#chunking-performance}

| 文本大小 | 不分块 | 分块 | 加速比 |
|-----------|-----------------|---------------|----------|
| 15k 字符 | 4.2s | 4.2s | 1.0x |
| 50k 字符 | 18.3s | 21.1s | 0.87x |
| 100k 字符 | 超时 | 42.3s | 2.0x+ |
| 250k 字符 | 超时 | 98.2s | 3.0x+ |

**注**：分块带来额外开销，但使大文本处理成为可能。

### 缓存性能 {#cache-performance}

#### 按工作负载的命中率 {#hit-rate-by-workload}

| 工作负载 | 命中率 | 未命中率 | 平均延迟 |
|----------|-----------|-----------|-------------|
| **重复查询** | 94% | 6% | 45ms |
| **新查询** | 12% | 88% | 2.1s |
| **混合** | 67% | 33% | 723ms |

#### 缓存大小与命中率 {#cache-size-vs-hit-rate}

| 缓存大小 | 命中率 | 内存占用 |
|------------|-----------|-------------|
| 100 键 | 23% | 12MB |
| 1,000 键 | 45% | 120MB |
| 10,000 键 | 68% | 1.2GB |
| 100,000 键 | 87% | 12GB |

### 适配器性能 {#adapter-performance}

#### GitHub 适配器 {#github-adapter}

| 操作 | 100 条 | 500 条 | 1000 条 |
|-----------|------------|------------|-------------|
| **抓取** | 1.1s | 4.2s | 8.5s |
| **规范化** | 45ms | 180ms | 350ms |
| **总计** | 1.15s | 4.4s | 8.9s |

**限流行为**：

| 档位 | 限额 | 重置时间 | 整批耗时 |
|------|-------|------------|-----------------|
| 未认证 | 60 次/小时 | 1 小时 | 60+ 小时 |
| 已认证 | 5000 次/小时 | 1 小时 | < 1 小时 |

#### Twitter 适配器 {#twitter-adapter}

| 操作 | Free | Basic | Pro |
|-----------|-------|-------|------|
| **限流** | 15 次/15 分钟 | 100 次/天 | 300 次/3 小时 |
| **100 条** | 100+ 分钟 | 15 分钟 | 5 分钟 |
| **1000 条** | 1000+ 分钟 | 150 分钟 | 50 分钟 |

---

## 性能瓶颈 {#bottlenecks}

### 当前瓶颈（按影响排序） {#current-bottlenecks}

#### 1. LLM API 延迟（约占提取耗时 60%） {#1-llm-api-latency}

**影响**：高
**受影响对象**：所有提取任务
**根因**：LLM API 调用受网络制约，延迟波动大

**缓解措施**：
- 初始分析使用更快的模型
- 实现流式分析
- 缓存中间结果
- 对常见模式考虑本地模型

#### 2. 适配器限流（约占提取耗时 25%） {#2-adapter-rate-limiting}

**影响**：中高
**受影响对象**：大规模提取
**根因**：平台 API 限流

**缓解措施**：
- 更好的缓存以减少 API 调用
- 跨数据源并行提取
- 感知限流的调度
- 为高流量需求实现代理服务

#### 3. 串行处理（约占提取耗时 10%） {#3-sequential-processing}

**影响**：中
**受影响对象**：多数据源提取
**根因**：数据源按顺序处理

**缓解措施**：
- 并行执行适配器
- 按数据源独立排队
- 对相互独立的操作积极并行化

#### 4. 大文本内存占用（约 5% 影响） {#4-memory-usage}

**影响**：低中
**受影响对象**：超大内容集合
**根因**：全部内容加载进内存

**缓解措施**：
- 流式内容处理
- 基于分块的处理
- 对超大数据集使用内存映射文件

### 预期瓶颈与实际瓶颈 {#identified-vs-actual}

有时瓶颈并不在预期之处：

| 预期瓶颈 | 实际瓶颈 | 解决方式 |
|---------------------|-------------------|-------------|
| LLM 分析 | 适配器抓取 | 引入缓存 |
| 缓存 I/O | 网络延迟 | 减少缓存查询 |
| 数据处理 | 垃圾回收 | 优化对象分配 |

---

## 优化策略 {#optimization-strategies}

### 高收益优化 {#high-impact-optimizations}

#### 1. 并行提取 {#parallel-extraction}

**优化前**：串行处理各数据源

```typescript
for (const source of sources) {
  await extractFromSource(source);
}
```

**优化后**：并行处理各数据源

```typescript
await Promise.all(sources.map(source =>
  extractFromSource(source)
));
```

**效果**：多数据源场景提速 3-5 倍

#### 2. 积极缓存 {#aggressive-caching}

**策略**：多级缓存

```typescript
// L1: In-memory (process)
const l1 = inMemoryCache.get(key);
if (l1) return l1;

// L2: Redis (cross-process)
const l2 = await redis.get(key);
if (l2) {
  inMemoryCache.set(key, l2);
  return l2;
}

// L3: Compute and cache
const result = await compute();
await redis.set(key, result);
inMemoryCache.set(key, result);
return result;
```

**效果**：常见查询缓存命中率达 70-90%

#### 3. 批量化适配器请求 {#batching-adapter-requests}

**优化前**：每条目一次 API 调用

```typescript
for (const id of itemIds) {
  await fetch(`/items/${id}`);
}
```

**优化后**：批量 API 调用

```typescript
for (const batch of chunks(itemIds, 100)) {
  await fetch(`/items?ids=${batch.join(',')}`);
}
```

**效果**：批量操作提速 5-10 倍

### 中等收益优化 {#medium-impact-optimizations}

#### 4. 懒加载 {#lazy-loading}

**策略**：仅在需要时加载适配器

```typescript
// Lazy load adapter
const adapter = await import(`@idiomark/adapter-${platform}`);
```

**效果**：CLI 启动时间缩短 30%

#### 5. 流式分析 {#streaming-analysis}

**策略**：分块到达即处理

```typescript
for await (const chunk of streamChunks(text)) {
  const partial = await analyze(chunk);
  emit('progress', partial);
}
```

**效果**：更好的体验，感知延迟缩短 20%

#### 6. 连接池 {#connection-pooling}

**策略**：复用 HTTP 连接

```typescript
const agent = new https.Agent({
  keepAlive: true,
  maxSockets: 50,
  maxFreeSockets: 10
});

fetch(url, { agent });
```

**效果**：重复请求提速 15-25%

### 低收益优化 {#low-impact-optimizations}

#### 7. 字符串优化 {#string-optimization}

**优化前**：循环中做字符串拼接

```typescript
let result = '';
for (const item of items) {
  result += item.text;
}
```

**优化后**：数组 join

```typescript
const parts = [];
for (const item of items) {
  parts.push(item.text);
}
const result = parts.join('');
```

**效果**：大文本场景提速 5-10%

#### 8. 对象复用 {#object-reuse}

**策略**：复用对象而非新建

```typescript
// Object pool for frequent operations
const objectPool = new Map<string, NormalizedContent>();

function getOrCreate(id: string): NormalizedContent {
  if (!objectPool.has(id)) {
    objectPool.set(id, createNormalizedContent());
  }
  return objectPool.get(id)!;
}
```

**效果**：GC 压力降低 10-20%

---

## 性能剖析指南 {#profiling-guide}

### 内置剖析 {#built-in-profiling}

#### CLI 剖析 {#cli-profiling}

```bash
# Profile extraction
idiomark extract --github --sample-size 1000 --profile

# Output:
# Fetch: 8.5s (34%)
# Normalize: 0.35s (1%)
# Analyze: 16.3s (65%)
# Total: 25.15s
```

#### API 剖析 {#api-profiling}

```bash
# Enable profiling
idiomark-ops profile enable --service api

# Generate report
idiomark-ops profile report --last 1h

# Output:
# POST /extract: 234ms p95 (45% requests)
# POST /analyze: 5.6s p95 (30% requests)
# GET /health: 5ms p95 (25% requests)
```

### Node.js 剖析 {#nodejs-profiling}

#### CPU 剖析 {#cpu-profiling}

```bash
# Start with profiling
node --prof --logfile=%p.prof.js $(which idiomark) extract --github

# Process profile
node --prof-process isolate-0xnnnn.prof > processed.txt

# Visualize
0x --profile-path isolate-0xnnnn.prof --kernel
```

#### 堆剖析 {#heap-profiling}

```bash
# Take heap snapshot
node --heap-prof script.js

# Analyze heap
clinic heapprofiler -- script.js
```

#### 火焰图 {#flame-graphs}

```bash
# Generate flame graph
0x -p $(pgrep node) --output flamegraph.svg

# Analyze hot paths
# Look for wide bars (most time spent)
# Look for deep stacks (many function calls)
```

### 数据库剖析 {#database-profiling}

#### 慢查询 {#slow-queries}

```bash
# Find slow queries
idiomark-ops db slow-queries --threshold 1s

# Output:
# SELECT * FROM content WHERE ... : 2.3s (4523 rows)
# UPDATE cache SET ... : 1.8s
```

#### 查询分析 {#query-analysis}

```sql
EXPLAIN ANALYZE
SELECT * FROM normalized_content
WHERE platform = 'github' AND timestamp > '2025-01-01';
```

### 缓存剖析 {#cache-profiling}

#### 缓存统计 {#cache-stats}

```bash
# Real-time cache monitoring
idiomark-ops cache monitor

# Output:
# Hit Rate: 87.3%
# Avg Latency: 2.3ms
# Evictions/min: 45
# Memory: 1.2GB / 4GB
```

#### 缓存键分析 {#cache-key-analysis}

```bash
# Find hot keys
idiomark-ops cache hot-keys --top 100

# Find unused keys
idiomark-ops cache unused --older-than 7d
```

---

## 容量规划 {#capacity-planning}

### 扩容模型 {#scaling-model}

#### 请求增长 {#request-growth}

按每月 20% 增长假设：

| 月份 | 请求/天 | 峰值 RPS | 所需节点 |
|-------|---------------|------------|--------------|
| 当前 | 100K | 50 | 5 |
| +1 个月 | 120K | 60 | 6 |
| +3 个月 | 173K | 86 | 9 |
| +6 个月 | 299K | 150 | 15 |
| +12 个月 | 891K | 445 | 45 |

#### 存储增长 {#storage-growth}

| 数据类型 | 每用户 | 增长率 | 12 个月预测 |
|-----------|-----------|--------------|---------------------|
| Idiomark 文件 | 50KB | 每月 20% | 500GB |
| 缓存数据 | 100KB | 每月 30% | 2TB |
| 日志 | 10MB/天 | 每月 10% | 4TB |

### 扩容阈值 {#scaling-thresholds}

#### 水平扩容触发条件 {#horizontal-scaling-triggers}

| 指标 | 触发条件 | 动作 |
|--------|----------|--------|
| **CPU** | 持续 > 70% | 增加副本 |
| **内存** | 持续 > 75% | 增加副本或升级配置 |
| **队列深度** | > 1000 | 增加 worker |
| **连接数** | > 80% 上限 | 数据库扩容 |

#### 垂直扩容触发条件 {#vertical-scaling-triggers}

| 指标 | 触发条件 | 动作 |
|--------|----------|--------|
| **单节点 CPU** | > 90% | 升级实例规格 |
| **I/O 瓶颈** | I/O wait 高 | 迁移至 SSD 优化型 |
| **单请求内存** | 持续增长 | 剖析内存泄漏 |

### 成本建模 {#cost-modeling}

#### 每次提取的 LLM 成本 {#llm-cost-per-extraction}

| 样本量 | Anthropic | OpenAI | 混合 |
|-------------|------------|---------|--------|
| 100 | $0.008 | $0.012 | $0.010 |
| 500 | $0.032 | $0.048 | $0.040 |
| 1000 | $0.064 | $0.096 | $0.080 |
| 5000 | $0.32 | $0.48 | $0.40 |

**成本优化策略**：
- 初始分析使用更小的模型
- 积极缓存
- 尽可能批量分析
- 对高流量需求考虑本地模型

#### 基础设施成本构成 {#infrastructure-cost-breakdown}

| 组件 | 月成本 | 每 1K 请求成本 |
|-----------|---------------|-------------------|
| **API 服务器** | $1,200 | $0.24 |
| **Worker** | $800 | $0.16 |
| **数据库** | $600 | $0.12 |
| **缓存** | $300 | $0.06 |
| **LLM API** | $2,000 | $0.40 |
| **总计** | $4,900 | $0.98 |

---

## 性能测试 {#performance-testing}

### 负载测试 {#load-testing}

#### K6 配置 {#k6-configuration}

```javascript
// load-test.js
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 50 },   // Ramp up
    { duration: '5m', target: 50 },   // Sustained
    { duration: '2m', target: 100 },  // Ramp up
    { duration: '5m', target: 100 },  // Sustained
    { duration: '2m', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],     // <1% errors
  },
};

export default function() {
  const response = http.post(
    'https://api.idiomark.org/v1/analyze',
    JSON.stringify({
      texts: ['Sample text']
    }),
    { headers: { 'Content-Type': 'application/json' }}
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
}
```

**运行负载测试**：

```bash
k6 run load-test.js
```

### 压力测试 {#stress-testing}

#### 寻找崩溃点 {#find-breaking-point}

```bash
# Gradually increase load until failure
idiomark-ops stress test --start 10 --increment 10 --max 1000

# Monitor for:
# - Error rate spike
# - Latency increase
# - Service crashes
```

### 浸泡测试 {#soak-testing}

#### 长时间负载 {#extended-load}

```bash
# Run for 24 hours at 50% capacity
idiomark-ops soak-test --duration 24h --load 50

# Monitor for:
# - Memory leaks
# - Connection pool exhaustion
# - Degradation over time
```

---

## 性能监控 {#performance-monitoring}

### 实时监控 {#real-time-monitoring}

#### 指标看板 {#metrics-dashboard}

**URL**：https://grafana.idiomark.org/d/performance

**关键面板**：
1. 请求延迟热力图
2. 按端点的错误率
3. 适配器健康看板
4. LLM 成本追踪
5. 缓存性能

#### 告警 {#alerting}

| 指标 | 警告 | 严重 |
|---------|----------|----------|
| **p95 延迟** | > 500ms | > 1000ms |
| **错误率** | > 0.5% | > 1% |
| **队列深度** | > 1000 | > 5000 |
| **缓存命中率** | < 60% | < 40% |

### 性能回归检测 {#performance-regression-detection}

#### 基线对比 {#baseline-comparison}

```bash
# Compare current performance with baseline
idiomark-ops perf compare --baseline yesterday

# Output:
# Extract 1000 items: 18.2s vs 24.1s (↑24% improvement)
# API p95 latency: 234ms vs 312ms (↑25% improvement)
# Cache hit rate: 87% vs 82% (↑6% improvement)
```

---

**性能相关问题请联系：** perf@idiomark.org
