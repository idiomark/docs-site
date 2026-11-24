# IdiomarkD v2 - 演化模式（未来工作）

**状态：** 规划中 — 未实现

本文档概述了通过 git 历史分析代码 **演化** 的 v2 规划功能。

---

## v1 与 v2 对比

| 特性 | v1（当前） | v2（规划） |
|---------|--------------|-------------|
| **输入** | 静态代码文件 | Git 历史、提交、PR |
| **分析** | 你如何写代码 | 你如何改代码 |
| **指标** | 函数长度、命名 | 变更度、PR 大小、响应时间 |
| **用例** | 行为档案 | 演化模式 |

---

## 规划中的功能

### 1. 提交模式检测

开发者如何随时间组织自己的提交。

**指标：**
- **渐进式 vs 一次性大提交** - 小步增量 vs 整块提交
- **提交频率** - 每天/每周的提交数
- **时段模式** - 他们在什么时间提交？
- **信息风格** - 提交信息偏描述还是偏简短

**示例模式：**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // or "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // or "descriptive", "verbose"
  }
}
```

### 2. 变更度分析

开发者修改文件的频率与方式。

**指标：**
- **每次提交改动的文件数** - 聚焦 vs 遍地开花
- **回退频率** - 回退代码的频率
- **当日反复修改** - "稍后再修"模式
- **文件热点** - 哪些文件被改动最多

**示例模式：**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = always same files, 0 = random
    "revert_frequency": "low",  // or "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. PR/Issue 协作风格

开发者在代码评审与 issue 跟踪中的互动方式。

**指标：**
- **PR 大小** - 每个 PR 改动的行数
- **评审响应度** - 回复评论的耗时
- **自审比例** - 评审自己 PR 的频率
- **Draft PR 频率** - 公开工作 vs 先私下打磨

**示例模式：**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // or "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // or "never", "often"
  }
}
```

### 4. 修复周转时间

开发者处理 issue 和 bug 的速度。

**指标：**
- **首次响应时间** - 确认问题的速度
- **解决时间** - 完成修复的速度
- **Bug 重开率** - 修复质量
- **优先级漂移** - 是否优先处理高影响问题？

**示例模式：**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = always tackles high priority first
  }
}
```

### 5. 代码评审演化

评审风格如何随时间演变。

**指标：**
- **评审细致度** - 每次评审的评论数随时间的变化
- **语气变化** - 越来越严格还是越来越宽松？
- **挑剔点** - 常见问题
- **模式识别** - 能否发现反复出现的问题？

**示例模式：**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // or "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // or "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## 技术实现

### 依赖要求

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### 新 PEP：`@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### API 端点

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## 数据来源

| 来源 | 访问方式 | 提供内容 |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | 提交历史、时间戳 |
| **Git Diff** | `git show` | 每次提交的文件改动 |
| **GitHub API** | `/repos/{owner}/{repo}/pulls` | PR 元数据、评审 |
| **GitHub Issues** | `/repos/{owner}/{repo}/issues` | Issue 动态 |

---

## 隐私与权限

**范围：** 仅分析公开仓库中的 **公开** 活动。

**不分析的内容：**
- 私有仓库（无认证不可访问）
- 已删除的分支/PR（历史限制）
- 非公开贡献者的提交内容
- 提交信息中的敏感数据（邮箱、token）

**退出方式：** 用户可以排除特定仓库或时间段。

---

## 从 v1 迁移的路径

```typescript
// v1: Static analysis only
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Static + evolution
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## 时间线

**目标：** v1 发布并验证之后（2026 年 Q2）

**前提条件：**
1. v1 API 稳定并已上线
2. 用户对 v1 行为准确性的反馈
3. GitHub API 速率限制策略已验证
4. git 历史缓存的存储方案已确定

---

## 另请参阅

- [v1 文档](./) - 当前静态分析功能
- [API 参考](/packages/idiomarkd/API_REFERENCE)
- 研究计划（进行中）
