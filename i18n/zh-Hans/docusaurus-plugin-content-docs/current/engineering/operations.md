# Idiomark - 运维手册

> **最后更新**：2026-02-11
> **维护者**：运维团队
> **值班**：@idiomark-on-call

:::note 规划中的工具

本页描述的 `idiomark-ops` 运维 CLI **尚在规划中，尚未发布**。以下命令记录的是目标接口。

:::


## 目录 {#table-of-contents}

1. [概述](#overview)
2. [告警与监控](#alerting--monitoring)
3. [事件响应](#incident-response)
4. [常见操作](#common-operations)
5. [部署](#deployment)
6. [扩容流程](#scaling-procedures)
7. [备份与恢复](#backup--recovery)
8. [安全事件](#security-incidents)

---

## 概述 {#overview}

本运维手册包含 Idiomark 基础设施的运维流程，供响应生产事故的值班工程师使用。

### 基础设施组件 {#infrastructure-components}

| 组件 | 用途 | 负责团队 |
|------------|-----------|--------|
| **Web API** | 提取与分析端点 | 后端团队 |
| **Worker 池** | 异步任务处理 | 平台团队 |
| **缓存层** | Redis 缓存 | 数据团队 |
| **数据库** | 元数据存储 | 数据团队 |
| **CDN** | 静态资源分发 | 基础设施团队 |
| **监控** | 指标与告警 | SRE 团队 |

### 环境 {#environments}

| 环境 | URL | 用途 |
|-------------|------|---------|
| **生产** | api.idiomark.org | 线上流量 |
| **预发** | staging-api.idiomark.org | 上线前测试 |
| **开发** | dev.idiomark.org | 功能开发 |

### 服务状态 {#service-status}

- **状态页**：https://status.idiomark.org
- **事件看板**：https://grafana.idiomark.org/d/incidents
- **错误预算**：https://grafana.idiomark.org/d/error-budget

---

## 告警与监控 {#alerting--monitoring}

### 告警渠道 {#alert-channels}

| 渠道 | 用途 | 升级时限 |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | P0 事故 | 立即（5 分钟） |
| `#idiomark-alerts-high` | P1 事故 | 15 分钟 |
| `#idiomark-alerts-info` | P2 及以上事故 | 1 小时 |
| `on-call@idiomark.org` | 邮件 / 短信 | 仅限紧急 |

### 告警严重级别 {#alert-severity-levels}

| 严重级别 | 响应时间 | 示例 |
|----------|---------------|----------|
| **P0 - 严重** | 5 分钟 | 服务完全中断 |
| **P1 - 高** | 15 分钟 | 显著降级 |
| **P2 - 中** | 1 小时 | 部分降级 |
| **P3 - 低** | 下一个工作日 | 轻微问题 |

### 关键指标 {#key-metrics}

#### SLO 指标 {#slo-indicators}

| 指标 | SLO | 告警阈值 |
|--------|------|----------------|
| **API 可用性** | 99.9% | < 99.5%（P1） |
| **API 延迟（p95）** | < 500ms | > 1000ms（P1） |
| **API 延迟（p99）** | < 1000ms | > 2000ms（P2） |
| **错误率** | < 0.1% | > 0.5%（P1） |
| **Worker 队列深度** | < 1000 | > 5000（P2） |

#### 业务指标 {#business-metrics}

| 指标 | 目标 | 告警阈值 |
|--------|---------|----------------|
| **提取成功率** | > 95% | < 90%（P2） |
| **分析准确性** | > 0.8 置信度 | < 0.7 平均值（P2） |
| **适配器健康** | 100% | 任一适配器不健康（P2） |

### 看板 {#dashboards}

1. **主看板**：https://grafana.idiomark.org/d/main
   - 请求速率、延迟、错误
   - 适配器健康
   - 队列深度

2. **LLM 用量**：https://grafana.idiomark.org/d/llm
   - Token 消耗
   - 成本追踪
   - 服务商健康

3. **缓存性能**：https://grafana.idiomark.org/d/cache
   - 命中率
   - 内存使用
   - 淘汰率

---

## 事件响应 {#incident-response}

### 事件生命周期 {#incident-lifecycle}

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### 第 1 步：检测与确认 {#step-1-detection}

**时机**：PagerDuty / Slack 告警触发时

**动作**：
1. 在 Slack 中确认告警
2. 加入事件频道：`#idiomark-incident-{timestamp}`
3. 根据影响设定严重级别
4. 创建事件工单：https://idiomark.org/incidents/new

**严重级别评估**：

| 标准 | 严重级别 |
|----------|-----------|
| 服务完全中断，所有用户受影响 | P0 |
| 重大降级，多数用户受影响 | P1 |
| 部分降级，部分用户受影响 | P2 |
| 轻微问题，存在变通方案 | P3 |

### 第 2 步：分诊 {#step-2-triage}

**目标**：了解范围与影响

**检查清单**：
- [ ] 确认告警不是误报
- [ ] 确定受影响用户（全部 / 部分）
- [ ] 查看状态页上的近期变更
- [ ] 审查错误率飙升的关联性
- [ ] 检查近期部署

**命令**：

```bash
# Check recent deployments
idiomark-ops deployments recent

# Check error logs
idiomark-ops logs --since 1h --level error

# Check service health
idiomark-ops health --all

# Compare with baseline
idiomark-ops metrics compare --baseline 24h-ago
```

### 第 3 步：响应 {#step-3-response}

**目标**：恢复服务或实施变通方案

**决策树**：

```
Is the issue recent (< 1 hour)?
├─ Yes: Can we rollback last deployment?
│   ├─ Yes: Rollback → Verify → Document
│   └─ No: Continue investigation
└─ No: Continue investigation

Is a specific component failing?
├─ Yes: Can we restart the component?
│   ├─ Yes: Restart → Monitor → Document
│   └─ No: Check component-specific runbook
└─ No: Check dependency health

Is the issue related to external dependencies?
├─ Yes: Check provider status pages
│   ├─ Provider outage: Wait / Enable fallback
│   └─ Provider degradation: Enable caching
└─ No: Deep dive investigation required
```

**常用缓解措施**：

```bash
# Rollback deployment
idiomark-ops deployments rollback <version>

# Restart service
idiomark-ops services restart --service api

# Enable maintenance mode
idiomark-ops maintenance enable --reason "Investigating issues"

# Scale up workers
idiomark-ops workers scale --replicas 10

# Clear cache (if cache corruption suspected)
idiomark-ops cache flush --all
```

### 第 4 步：解除 {#step-4-resolution}

**目标**：确认服务已恢复

**验证清单**：
- [ ] 核心指标恢复正常
- [ ] 错误率低于阈值
- [ ] 无活跃告警
- [ ] 抽样请求成功
- [ ] 内部冒烟测试通过

**命令**：

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### 第 5 步：事后处理 {#step-5-post-incident}

**目标**：总结教训并防止复发

**动作**：
1. 更新事件工单的时间线
2. 起草事后复盘文档
3. 安排复盘会议（如为 P0/P1）
4. 创建后续任务
5. 如发现新流程，更新运维手册

**复盘模板**：

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## 常见操作 {#common-operations}

### 健康检查 {#health-checks}

#### 检查所有服务 {#check-all-services}

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### 检查特定服务 {#check-specific-service}

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### 日志访问 {#log-access}

#### 最近日志 {#recent-logs}

```bash
# Last 100 lines
idiomark-ops logs tail

# Filter by level
idiomark-ops logs tail --level error

# Filter by service
idiomark-ops logs tail --service api

# Since specific time
idiomark-ops logs tail --since 1h
```

#### 日志搜索 {#log-search}

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### 指标访问 {#metrics-access}

#### 当前指标 {#current-metrics}

```bash
# API metrics
idiomark-ops metrics api

# Output:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# Worker metrics
idiomark-ops metrics workers

# Output:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### 历史指标 {#historical-metrics}

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### 缓存操作 {#cache-operations}

#### 查看缓存统计 {#view-cache-stats}

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### 清空缓存 {#flush-cache}

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### 缓存预热 {#warm-cache}

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### 适配器操作 {#adapter-operations}

#### 检查适配器健康 {#check-adapter-health}

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### 测试适配器 {#test-adapter}

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### 停用/启用适配器 {#disable-enable-adapter}

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## 部署 {#deployment}

### 部署流程 {#deployment-process}

#### 部署前检查清单 {#pre-deployment-checklist}

- [ ] CI 中所有测试通过
- [ ] 代码已审查并批准
- [ ] 变更日志已更新
- [ ] 无进行中的 P0/P1 事故
- [ ] 预发环境部署已验证
- [ ] 回滚方案已记录

#### 部署命令 {#deployment-commands}

```bash
# Deploy to staging
idiomark-ops deploy --env staging --version 1.2.3

# Verify staging
idiomark-ops test smoke --env staging

# Deploy to production
idiomark-ops deploy --env production --version 1.2.3

# Monitor deployment
idiomark-ops deployments status --env production
```

#### 部署验证 {#deployment-verification}

```bash
# Check version
curl https://api.idiomark.org/version

# Run smoke tests
idiomark-ops test smoke --env production

# Check error rate
idiomark-ops metrics errors --since 5m

# Rollback if issues
idiomark-ops deployments rollback --env production
```

### 部署策略 {#deployment-strategies}

#### 滚动部署（默认） {#rolling-deployment}

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**流程**：每次替换 2 个副本，验证健康后继续。

**耗时**：10 个副本约 5 分钟

**回滚**：2 分钟

#### 蓝绿部署 {#blue-green-deployment}

```bash
idiomark-ops deploy --strategy blue-green
```

**流程**：部署到新基础设施，验证后切换流量。

**耗时**：约 10 分钟

**回滚**：瞬时（切换流量）

#### 金丝雀部署 {#canary-deployment}

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**流程**：先面向 10% 流量部署，监控后逐步放量。

**耗时**：约 30 分钟（含监控）

**回滚**：瞬时（调整百分比）

---

## 扩容流程 {#scaling-procedures}

### 水平扩容 {#horizontal-scaling}

#### 扩容 API 服务器 {#scale-api-servers}

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### 扩容 Worker {#scale-workers}

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### 垂直扩容 {#vertical-scaling}

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### 数据库扩容 {#database-scaling}

#### 只读副本 {#read-replicas}

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### 连接池 {#connection-pooling}

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### 缓存扩容 {#cache-scaling}

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## 备份与恢复 {#backup--recovery}

### 备份计划 {#backup-schedule}

| 数据类型 | 频率 | 保留期 |
|------------|------------|------------|
| **数据库** | 每小时 | 30 天 |
| **缓存** | 每日 | 7 天 |
| **日志** | 持续 | 90 天 |
| **Idiomark 文件** | 按需 | 永久（用户所有） |

### 备份操作 {#backup-operations}

#### 创建备份 {#create-backup}

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### 列出备份 {#list-backups}

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### 恢复流程 {#recovery-procedures}

#### 数据库恢复 {#database-recovery}

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### 缓存恢复 {#cache-recovery}

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### 灾难恢复 {#disaster-recovery}

**场景**：整个区域故障

```bash
# Activate DR region
idiomark-ops dr activate --region eu-west-1

# Verify DR environment
idiomark-ops health check --region eu-west-1

# Switch DNS
idiomark-ops dns switch --region eu-west-1

# Monitor
idiomark-ops metrics watch --region eu-west-1
```

---

## 安全事件 {#security-incidents}

### 事件分类 {#incident-classification}

| 类型 | 响应时间 | 上报对象 |
|------|---------------|-------------|
| **数据泄露** | 立即 | 高管层、法务 |
| **未授权访问** | 15 分钟 | 安全团队负责人 |
| **DDoS 攻击** | 5 分钟 | CTO、基础设施负责人 |
| **漏洞披露** | 24 小时 | 安全团队 |

### 安全响应流程 {#security-response-procedures}

#### 活跃攻击 {#active-attack}

```bash
# Enable incident mode
idiomark-ops security incident-mode enable --reason "Active attack detected"

# Block malicious IPs
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# Enable rate limiting
idiomark-ops security rate-limit --threshold 10/minute

# Enable CAPTCHA
idiomark-ops security captcha enable

# Scale for DDoS resilience
idiomark-ops scale api --replicas 100
```

#### 数据泄露响应 {#data-breach-response}

1. **遏制**（0-30 分钟）
   - 识别受影响的系统
   - 隔离受影响的系统
   - 保全证据

2. **调查**（30 分钟 - 24 小时）
   - 确定泄露范围
   - 识别受影响的数据
   - 评估影响

3. **通知**（24-72 小时）
   - 法务审查
   - 通知用户
   - 监管申报（如需要）

4. **修复**（1-7 天）
   - 修补漏洞
   - 加强监控
   - 更新策略

### 安全审计 {#security-audits}

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## 运维手册维护 {#runbook-maintenance}

### 更新时机 {#update-procedures}

何时更新本手册：
- 任何重大事故之后
- 新增运维流程时
- 架构变更时
- 季度审查

### 更新流程：

1. 创建分支：`runbook/update-{date}`
2. 编辑相关章节
3. 提交带 `runbook` 标签的 PR
4. 审查并批准
5. 合并并部署

---

## 紧急联系人 {#emergency-contacts}

| 角色 | 姓名 | 联系方式 |
|-------|-------|----------|
| **值班工程师** | [Name] | +1 (555) XXX-XXXX |
| **工程负责人** | [Name] | +1 (555) XXX-XXXX |
| **CTO** | [Name] | +1 (555) XXX-XXXX |
| **法务** | legal@idiomark.org | legal@idiomark.org |

### 外部联系人 {#external-contacts}

| 服务 | 联系方式 |
|---------|----------|
| **云服务商** | AWS Support: 1-800-XXX-XXXX |
| **CDN 服务商** | Cloudflare: support@cloudflare.com |
| **LLM 服务商 - Anthropic** | support@anthropic.com |
| **LLM 服务商 - OpenAI** | support@openai.com |

---

**关于本手册的疑问请联系：** info@idiomark.org
