---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Notion 适配器，用于 Idiomark（个性计算协议）数据提取。

## 功能特性

- **用户资料**：基本用户信息
- **页面**：所有页面及其标题和内容
- **数据库**：结构化数据集合
- **页面内容**：完整页面内容，包括文本、标题、列表、待办事项、代码块
- **数据库条目**：存储在数据库中的条目（日记、笔记等）
- **块内容**：单个内容块（段落、标题、列表、标注、引用、代码）

## 数据类型

| 数据类型 | 描述 | 个性洞察 |
|-----------|-------------|---------------------|
| 页面 | 带标题和内容的文档 | 组织风格、关注主题 |
| 页面内容 | 完整页面文本和结构 | 写作风格、表达模式 |
| 数据库 | 结构化数据集合 | 组织偏好 |
| 数据库条目 | 单个数据库记录 | 日记习惯、笔记风格 |
| 块 | 内容块（文本、列表、待办） | 沟通风格、任务管理 |

## 身份验证

本适配器使用 OAuth2 与 Notion API 进行身份验证。

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### 获取访问令牌

1. 在 https://www.notion.so/my-integrations 创建集成
2. 获取访问令牌（内部集成令牌）
3. 将你的页面/数据库共享给该集成

## 用法

```typescript
// 身份验证并获取数据
await adapter.authenticate()

// 搜索页面
const pages = await adapter.searchPages({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 提取个性相关内容
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// 获取原始文本用于分析
const { rawContent, metadata } = await adapter.extractRawText()
```

## 速率限制

Notion 强制实施速率限制：
- **请求限制**：每秒 3 次请求

本适配器实现了速率限制和自动重试。

## 个性分析

Notion 适配器可提供以下洞察：

- **写作风格**：语言模式、词汇、表达方式
- **组织能力**：结构偏好（页面 vs 数据库、层级结构）
- **任务管理**：待办事项使用、复选框模式、任务完成情况
- **自我反思**：日记频率、反思深度
- **规划**：目标设定、项目规划习惯
- **创造力**：不同内容类型的使用、创意表达
- **笔记习惯**：信息组织、知识管理风格
- **兴趣**：页面和数据库中的主题

## API 覆盖范围

| 端点 | 访问内容 | 数据类型 |
|----------|--------|-----------|
| `/users/me` | 资料 | 用户资料 |
| `/search` | 搜索 | 页面和数据库 |
| `/blocks/{id}/children` | 内容 | 页面内容块 |
| `/databases/{id}/query` | 数据库 | 数据库条目 |

## 支持的内容类型

适配器从以下内容中提取文本：

- **文本块**：段落和纯文本
- **标题**：H1、H2、H3 标题（层级结构）
- **列表**：无序列表和有序列表
- **待办事项**：复选框条目（任务追踪）
- **引用**：块引用
- **标注**：高亮标注框
- **代码**：带语言标签的代码块
- **折叠块**：可折叠的内容区块
- **分隔线**：页面分隔符

## 限制

- 仅访问共享给集成的内容
- 必须显式授予集成对页面/数据库的访问权限
- 未共享给集成的私密页面无法访问
- 大型工作区需要谨慎使用以应对速率限制
- 复杂的嵌套内容可能需要多次 API 调用

## 许可证

BUSL 1.1

## 链接

- [Notion API 文档](https://developers.notion.com/)
- [Idiomark 文档](https://docs.idiomark.org)
