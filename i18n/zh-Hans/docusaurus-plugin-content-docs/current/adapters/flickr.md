---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Flickr 适配器，用于 Idiomark 数据提取。

## 功能特性

- **照片**：用户上传内容与元数据
- **评论**：讨论与互动
- **收藏**：保存的照片
- **相册**：整理好的照片集
- **群组**：社区参与
- **标签**：照片元数据与分类

## 身份验证

使用 OAuth 1.0a 与密钥。

## 速率限制

- **请求**：每小时 3600 次（已认证）
- **文档**：https://www.flickr.com/services/api/

## 用法

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `photo` | 用户上传内容 |
| `comment` | 讨论与互动 |
| `favorite` | 保存的照片 |
| `album` | 照片集 |

## 许可证

BUSL 1.1
