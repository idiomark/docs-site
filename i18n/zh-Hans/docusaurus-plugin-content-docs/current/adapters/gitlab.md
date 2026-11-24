---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

GitLab 适配器，用于 Idiomark 数据提取。

## 功能特性

- **用户资料**：获取用户资料信息，包括个人简介、位置、组织、职位
- **提交**：来自用户项目的提交历史
- **Issue**：用户创建的 issue
- **Merge Request**：用户创建的 merge request（PR）
- **评论**：issue 和 merge request 上的备注与评论
- **代码片段**：用户创建的 code snippet

## 身份验证

使用个人访问令牌进行 Bearer token 身份验证。

### 获取 GitLab 个人访问令牌

1. 进入 GitLab 设置 -> Access Tokens
2. 创建具有 `read_user`、`read_api`、`read_repository` 权限范围的令牌
3. 在适配器构造函数中使用该令牌

## 速率限制

- **请求**：已认证用户每分钟 2000 次
- **文档**：https://docs.gitlab.com/ee/api/rest/

适配器通过以下方式自动处理速率限制：
- 在滑动窗口中跟踪请求数
- 接近限制时等待重置（90% 阈值）
- 在每分钟窗口结束后重置计数器

## 用法

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // 可选，默认为 gitlab.com
})

// 身份验证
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
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 用户资料信息 |
| `commit` | 带提交信息的 Git 提交 |
| `issue` | 带描述和标签的 issue |
| `merge_request` | 带讨论的 merge request |
| `comment` | issue/MR 上的备注与评论 |
| `snippet` | 代码片段 |

## 自托管 GitLab 实例

对于自托管的 GitLab 实例，请提供实例 URL：

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## API 方法

- `authenticate()` - 进行身份验证并获取用户资料
- `fetchData(options)` - 获取用于个性分析的所有相关数据
- `fetchUserProfile()` - 获取用户资料信息
- `fetchCommits(options)` - 获取用户项目中的提交
- `fetchIssues(options)` - 获取用户创建的 issue
- `fetchMergeRequests(options)` - 获取用户创建的 merge request
- `fetchComments(options)` - 获取 issue 和 MR 上的评论
- `fetchSnippets(options)` - 获取代码片段
- `extractRawText(options)` - 提取原始文本内容用于分析
- `healthCheck()` - 检查适配器健康状态和延迟
- `reset()` - 重置缓存数据
- `dispose()` - 释放资源

## 许可证

BUSL 1.1
