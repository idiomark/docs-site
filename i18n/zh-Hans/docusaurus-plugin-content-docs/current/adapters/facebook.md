---
title: Facebook
sidebar_label: Facebook
---

# @idiomark/adapter-facebook

Facebook 适配器，用于 Idiomark 数据提取。通过 Graph API 获取帖子和评论。

## 身份验证

需要具有相应权限的 OAuth 访问令牌。

```typescript
import { FacebookAdapter } from '@idiomark/adapter-facebook'

const adapter = new FacebookAdapter({
  accessToken: 'your-access-token',
  userId: 'your-user-id'
})
```

## 许可证

BUSL 1.1
