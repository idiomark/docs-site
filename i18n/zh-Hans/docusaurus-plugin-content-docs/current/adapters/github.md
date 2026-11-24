---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

GitHub 适配器，用于 Idiomark（个性压缩协议）系统。本适配器从 GitHub 个人资料中提取个性相关数据，包括提交、issue、pull request、评论和讨论。

## 安装

```bash
npm install @idiomark/adapter-github
```

## 身份验证

使用本适配器需要 GitHub 个人访问令牌（Personal Access Token）。请在 https://github.com/settings/tokens 创建。

**所需权限范围（scopes）：**
- `public_repo` - 用于访问公开仓库
- `read:org` - 如需访问组织仓库

## 用法

### 基本用法

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// 身份验证
await adapter.authenticate()

// 使用默认选项获取所有数据（最近 90 天，上限 100 条）
const content = await adapter.fetchData()

// 提取原始文本用于个性分析
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### 高级用法

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // 可选：将通过令牌自动获取
})

// 使用自定义选项获取数据
const content = await adapter.fetchData({
  limit: 500,              // 最多获取的条目数
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // 包含评论和回复
  includeReactions: true   // 包含表情反应数据
})

// 将内容规范化为标准 Idiomark 格式
const normalized = content.map(item => adapter.normalize(item))
```

### 获取特定数据类型

```typescript
// 仅获取提交
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 最近 90 天
  endDate: new Date()
})

// 仅获取 issue
const issues = await adapter.fetchIssues({ limit: 50 })

// 仅获取 pull request
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// 获取评论
const comments = await adapter.fetchComments({ limit: 100 })

// 获取讨论（如果仓库已启用）
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// 获取用户资料
const profile = await adapter.fetchUserProfile()
```

## 数据来源

适配器从多个来源提取个性信号：

### 1. 用户资料
- 个人简介和位置
- 公司和博客
- 账号创建日期
- 公开活跃度统计（粉丝数、仓库数等）

### 2. 提交
- 提交信息（反映沟通风格）
- 提交频率
- 仓库上下文（语言、领域）
- 代码评审模式（通过提交评论）

### 3. Issue
- Issue 标题和描述
- 用户如何表述问题
- 使用的专业术语
- 协作模式（标签、表情反应）

### 4. Pull Request
- PR 描述
- 代码评审方式
- 技术决策过程
- 协作风格

### 5. 评论
- 代码评审中的沟通内容
- 技术讲解
- 讨论中的语气和风格
- 互动模式

### 6. 讨论（如果可用）
- 社区参与度
- 领导力模式
- 知识分享

## 检测到的个性信号

适配器捕捉以下个性相关信号：

### 沟通风格
- 专业语言 vs 通俗语言
- 代码评审评论中的直接程度
- 消息中表情符号的使用
- 提问式 vs 陈述式表达

### 技术领域
- 编程语言（来自仓库）
- 框架和工具（来自代码/提交）
- 专业领域（来自 issue/PR）

### 协作模式
- 如何给予反馈
- 对批评的回应方式
- 讨论中的领导力
- 指导行为

### 工作模式
- 提交频率和时间
- PR 描述的详细程度
- Issue 报告风格
- 代码组织偏好

## 速率限制

适配器自动处理 GitHub API 速率限制：

**未认证：**
- Core API：每小时 60 次请求
- Search API：每分钟 10 次请求

**已认证：**
- Core API：每小时 5,000 次请求
- Search API：每分钟 30 次请求

需要时，适配器会自动等待速率限制重置。建议使用令牌以获得更高的限额。

## 错误处理

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### 私密资料

如果用户资料为私密或令牌缺少权限，适配器将：
- 对资料数据返回 `null`
- 跳过私密仓库
- 继续获取公开数据

## 输出格式

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // 所有文本内容的数组
  metadata: {
    sampleSize: number        // 提取的条目数
    timeframe: {
      from: string           // ISO 日期字符串
      to: string            // ISO 日期字符串
    }
    sources: string[]         // 收集的数据类型
  }
}
```

## API 限制

1. **提交历史**：仅限于用户可访问的仓库。私密仓库需要相应的令牌权限范围。

2. **讨论**：仅在仓库启用了 GitHub Discussions 时可用。

3. **Search API**：由于 GitHub 的搜索排序机制，某些高级搜索查询可能无法返回全部结果。

4. **私密资料**：隐私设置严格的用户可获取的数据有限。

5. **历史数据**：非常久远的提交或活动可能无法通过 API 获取。

## 示例

### 提取完整个性画像

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // 获取最近 6 个月的活动
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // 使用 Idiomark 提取器进行分析
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### 对比开发者风格

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // 分析提交信息风格
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## 参与贡献

欢迎贡献！请查看 Idiomark 主仓库了解贡献指南。

## 许可证

BUSL 1.1

## 链接

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [GitHub REST API 文档](https://docs.github.com/en/rest)
