# Idiomark Cloud 实现摘要

**日期：** 2026-02-19
**状态：** V1 已完成

---

## 概述

Idiomark Cloud 为 Idiomark 提供自主主权身份基础设施。用户拥有自己的加密密钥，并可以使用单一身份在任何 AI 平台上进行身份验证。

---

## 架构

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## 已构建的组件

### 1. 后端 API（`packages/api`）

| 组件 | 文件 | 描述 |
|-----------|------|-------------|
| 身份生成 | `lib/identity.ts` | Ed25519 密钥生成、签名、验证 |
| 适配器注册 | `routes/api/auth/adapter-signup.ts` | 基于 OAuth 的账号创建 |
| 挑战认证 | `routes/api/auth/challenge.ts` | 挑战-响应身份验证 |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | 真实 GitHub OAuth 流程 |
| 画像服务 | `services/profile.service.ts` | 画像的 CRUD 操作 |

### 2. Web 前端（`web/app/cloud`）

| 页面 | 路由 | 描述 |
|------|-------|-------------|
| 仪表盘 | `/cloud` | 带扩展状态的适配器注册 |
| 仪表盘 | `/cloud/dashboard` | OAuth 回调处理 |
| 画像 | `/cloud/profile` | 查看/编辑个性画像 |
| 账号 | `/cloud/account` | 身份与适配器管理 |
| 布局 | `layout.tsx` | 带退出登录的共享导航 |

### 3. 浏览器扩展（`packages/browser-extension`）

| 组件 | 描述 |
|-----------|-------------|
| `cloud-api.ts` | 带挑战-响应认证的 API 客户端 |
| `background.ts` | 扩展后台工作进程 |
| `idiomark-web.ts` | 用于 Web 应用通信的内容脚本 |

### 4. 文档（`docs/cloud`）

| 文档 | 描述 |
|----------|-------------|
| `README.md` | 用户指南 |
| `API.md` | 开发者集成 |
| `DEVELOPER.md` | 技术实现 |
| `SECURITY.md` | 安全措施 |

---

## 安全功能

### 身份验证

| 功能 | 实现 |
|---------|---------------|
| 自主主权身份 | 客户端生成 Ed25519 密钥 |
| 私钥存储 | 浏览器扩展 chrome.storage |
| 挑战-响应 | 无密码认证 |
| JWT 会话 | 7 天有效期 |
| 退出登录 | 清除会话，重定向到首页 |

### 保护措施

| 功能 | 实现 |
|---------|---------------|
| 删除确认 | 必须输入 "DELETE MY IDENTITY" |
| 原始 JSON 开关 | 默认隐藏 |
| 来源校验 | postMessage 仅允许授权来源 |
| 会话 cookie | httpOnly，生产环境启用 secure |

---

## 用户流程

### 新用户注册

```
1. 用户访问 /cloud
2. 点击 GitHub 适配器
3. 重定向到 GitHub OAuth
4. 在 GitHub 上完成授权
5. 重定向到 /cloud/dashboard
6. 身份创建，会话已存储
7. 扩展通过 postMessage 接收身份
```

### 老用户登录

```
1. 用户访问 /cloud
2. 检测到扩展，显示"已连接"状态
3. 扩展通过挑战-响应自动认证
4. 画像从 Cabinet API 同步
```

### 画像创建

```
1. 用户访问 /cloud/profile（尚无画像）
2. 点击"Create Profile"
3. 重定向到 /extract
4. 选择平台，完成认证
5. 提取个性数据
6. 画像保存到云端
```

---

## 环境变量

### 后端（`packages/api/.env`）

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### 前端（`web/.env.local`）

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## 数据库模式

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## API 端点

### 身份验证

| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | 通过 OAuth 创建账号 |
| POST | `/api/v1/auth/challenge` | 获取用于签名的挑战 |
| POST | `/api/v1/auth/verify-challenge` | 验证已签名的挑战 |
| GET | `/api/v1/auth/me` | 获取当前用户 |
| POST | `/api/v1/auth/logout` | 结束会话 |
| GET | `/api/v1/auth/oauth/github` | 发起 GitHub OAuth |
| GET | `/api/v1/auth/oauth/github/callback` | OAuth 回调 |

### 画像

| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | 列出用户的画像 |
| POST | `/api/v1/profiles` | 创建画像 |
| GET | `/api/v1/profiles/:id` | 获取画像 |
| PUT | `/api/v1/profiles/:id` | 更新画像 |
| DELETE | `/api/v1/profiles/:id` | 删除画像 |
| POST | `/api/v1/profiles/:id/share` | 生成分享令牌 |

---

## 扩展通信

### 消息类型

| 类型 | 方向 | 描述 |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → 扩展 | 检查是否已安装 |
| `Idiomark_EXTENSION_READY` | 扩展 → Web | 扩展状态 |
| `Idiomark_IDENTITY_TRANSFER` | Web → 扩展 | OAuth 后发送身份 |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | 扩展 → Web | 传输结果 |
| `Idiomark_REQUEST_SYNC` | Web → 扩展 | 触发画像同步 |
| `Idiomark_SYNC_RESULT` | 扩展 → Web | 同步结果 |

---

## 已知限制

| 限制 | 状态 | 计划 |
|------------|--------|------|
| 仅支持 GitHub OAuth | 现状 | 增加 Twitter、Discord 等 |
| 无速率限制 | 待办 | 生产环境前增加 |
| 内存中的挑战存储 | 现状 | 替换为 Redis |
| 无双因素认证 | 未来 | 2026 Q2 |
| 无会话管理界面 | 未来 | 查看/撤销会话 |

---

## 测试

### 单元测试

```bash
cd packages/api && pnpm test
```

### E2E 测试

```bash
cd web && pnpm e2e cloud
```

### 手动测试

1. 启动 API：`cd packages/api && pnpm dev`
2. 启动 Web：`cd web && pnpm dev`
3. 访问：http://localhost:3001/cloud
4. 点击 GitHub → 完成 OAuth
5. 验证仪表盘显示用户信息

---

## 部署检查清单

- [ ] 配置 GitHub OAuth App
- [ ] 设置环境变量
- [ ] 运行数据库迁移
- [ ] 启用 HTTPS
- [ ] 配置 CORS 来源
- [ ] 为挑战存储配置 Redis
- [ ] 增加速率限制
- [ ] 配置日志记录

---

## 提交历史

| SHA | 描述 |
|-----|-------------|
| `437d131` | 基于挑战的身份验证 |
| `55e5d5a` | Cloud 导航链接 |
| `a4cb3ad` | Cloud 仪表盘页面 |
| `c0788f0` | 扩展身份存储 |
| `e726621` | 简化弹窗界面 |
| `982517f` | 集成测试 |
| `4d4eb92` | 匹配主站视觉风格 |
| `9097814` | 原始 JSON 开关 |
| `e5ab0c2` | 退出登录 + 删除确认 |
| `cf5d8c0` | 前端重新设计 |

---

## 后续步骤

1. **真实 OAuth** - 增加 Twitter、Discord、Bluesky
2. **速率限制** - 保护认证端点
3. **Redis** - 替换内存中的挑战存储
4. **双因素认证** - 2FA
5. **会话管理** - 查看/撤销会话
6. **审计日志** - 安全事件追踪
