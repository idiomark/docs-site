# PEP —— Idiomark 扩展协议

PEP 是针对特定用例扩展核心 Idiomark 的扩展协议。

## 什么是 PEP？

PEP（Idiomark Enhancement Proposal，Idiomark 增强提案）是一种专用模块，它：
- 针对特定领域或用例扩展 Idiomark
- 拥有独立的 API 服务器（用于隔离）
- 使用核心 `@idiomark/core` 包
- 可以独立启用/禁用

## 当前 PEP

| PEP | 端口 | 用途 | 状态 |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | 社交媒体人格吐槽 | ✅ 已上线 |
| **IdiomarkD** | 4000 | 开发者代码分析 | ✅ 已上线 |

## Idiomark-Fun

**用途：** 从社交媒体数据生成有趣的人格吐槽。

**访问方式：**
- Web：[http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API：`http://localhost:3002`

**示例：**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**文档：** [Idiomark-Fun 白皮书](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**用途：** 从代码样本中分析开发者的行为模式。

**访问方式：**
- Web：[http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API：`http://localhost:4000`

**示例：**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**文档：** [IdiomarkD 文档](/idiomarkd)

## 架构

```
┌─────────────────────────────────────────────────────────────────┐
│                        Idiomark Ecosystem                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Next.js Frontend (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 为什么要独立服务器？

| 方面 | 隔离带来的好处 |
|--------|-------------------|
| **故障隔离** | PEP 崩溃不影响主 API |
| **速率限制** | 外部 API 限额相互隔离 |
| **工作负载** | 重 CPU 任务不会阻塞主 API |
| **回滚** | 可以禁用某个 PEP 而不影响用户 |
| **扩缩容** | PEP 可以独立扩缩容 |

## 运行全部 PEP

```bash
# 终端 1：主 Web 应用
cd web && pnpm dev

# 终端 2：主 API（只用 Web 应用时可跳过）
cd packages/api && pnpm dev

# 终端 3：Idiomark-Fun
cd packages/api && pnpm dev  # 或专用的 Idiomark-Fun 服务器

# 终端 4：IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## 创建新的 PEP

1. 在 `packages/your-pep/` 创建包
2. 将其加入根目录 `package.json` 的工作区
3. 使用 `@idiomark/core` 获取共享功能
4. 用 Hono 创建 API 服务器
5. 在 `web/app/playground/your-pep/` 添加前端页面
6. 在 `web/components/navigation.tsx` 中添加导航链接
7. 在 `docs-site/docs/` 中撰写文档

## PEP 规范

所有 PEP 应当：

1. **使用 Hono 框架**以保持一致性
2. **提供 `/health` 端点**用于监控
3. **实现速率限制**以自我保护
4. **支持 CORS** 以便 Web 访问
5. **返回 JSON 错误**，格式为 `{ error: string, statusCode: number }`
6. **在 API 响应中使用语义化版本号**

PEP 服务器示例：

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // 处理数据
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## 相关链接

- [服务目录](service-catalog.md)
- [API 参考](api-reference.md)
- [工程标准](engineering/standards.md)
