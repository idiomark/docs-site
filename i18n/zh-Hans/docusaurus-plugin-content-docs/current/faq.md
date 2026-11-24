# Idiomark FAQ

关于 Idiomark 的常见问题。

---

## 目录

1. [常见问题](#general-questions)
2. [技术问题](#technical-questions)
3. [隐私与安全](#privacy--security)
4. [集成](#integration)
5. [商业](#business)
6. [故障排查](#troubleshooting)

---

## 常见问题 {#general-questions}

### 什么是 Idiomark？

**Idiomark** 是一个开放标准，用于为 AI 应用提取、结构化和规范化人类个性与沟通风格。它让 AI 系统能够以贴合你独特语气的方式进行交流。

可以把它理解为：

- 个性授权领域的 **OAuth**
- 个性信息流领域的 **RSS**
- 个性联邦化领域的 **ActivityPub**

### 为什么我需要 Idiomark？

当前的 AI 推理已经同质化。无论你使用 OpenRouter、Anthropic 还是开源模型，它们默认都会生成千篇一律的企业腔回复。

Idiomark 通过以下方式解决**推理后的个性问题**：

1. **保留你的语气** - 在所有 AI 交互中保持你的沟通风格
2. **品牌一致性** - 确保 AI agent 正确代表你的品牌
3. **规模化个性化** - 将你的个性同时部署到多个 AI 服务
4. **可移植性** - 在不同提供商之间迁移个性，无需重新训练

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Idiomark 安全吗？

安全。Idiomark 遵循隐私优先原则设计：

- **本地优先** - 数据处理在你的机器上完成
- **不存储原始数据** - 原始平台数据不会被永久存储
- **用户掌控** - 你拥有并控制自己的 `.idiomark` 文件
- **透明** - 开源协议，任何人都可以审计
- **删除权** - 随时删除你的 `.idiomark` 文件

### Idiomark 适合谁？

- **个人用户** - 在 AI 交互中保留你的个人语气
- **内容创作者** - 在 AI 生成内容中保持品牌一致性
- **开发者** - 为 AI 应用添加个性层
- **企业** - 在客服场景中部署一致的品牌语气
- **研究者** - 研究个性模式与沟通风格

### Idiomark 与提示词工程有什么区别？

| 维度 | 提示词工程 | Idiomark |
| --------------- | ------------------- | -------------------------- |
| **方法** | 手工编写指令 | 结构化数据提取 |
| **一致性** | 因模型而异 | 与模型无关 |
| **准确性** | 主观 | 可量化的指标 |
| **可扩展性** | 每条提示词手工调整 | 一个文件，多处使用 |
| **可移植性** | 依赖特定提供商 | 通用标准 |

---

## 技术问题 {#technical-questions}

### 提取是如何工作的？

提取过程分为三个阶段：

1. **认证** - 通过 OAuth 2.0 流程授权平台
2. **数据收集** - 获取最近的帖子、评论和互动
3. **分析** - NLP 处理提取：
   - 语气维度（语气、正式度、幽默感、讽刺）
   - 沟通模式（句子长度、emoji 使用习惯）
   - 知识领域（话题、专业领域）
   - 价值观与信念（对关键议题的态度）

```bash
# 单命令提取
idiomark extract --twitter --github --output me.idiomark
```

### 支持哪些平台？

| 平台 | 状态 | 数据类型 |
| ----------- | ------- | ---------------------------- |
| Twitter | 计划中 | 推文、回复、点赞 |
| GitHub | 计划中 | Issue、PR、评论、仓库 |
| Reddit | 计划中 | 帖子、评论、点赞 |
| LinkedIn | 路线图 | 帖子、评论 |
| Mastodon | 路线图 | 帖子、转发 |
| YouTube | 路线图 | 评论、字幕 |
| Discord | 路线图 | 消息 |
| 通用/RSS | 计划中 | 任何基于 feed 的内容 |

想添加新平台？请参阅[适配器指南](./adapters-guide.md)。

### .idiomark 文件格式是什么？

`.idiomark` 文件是一个包含结构化个性数据的 JSON 文档：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

完整的 schema 文档请参阅 [format.md](./format.md)。

### 准确提取需要多少数据？

| 最低要求 | 推荐 | 最优 |
| --------- | ----------- | ------------- |
| 500 词 | 2,500 词 | 10,000+ 词 |
| 约 50 条帖子 | 约 250 条帖子 | 约 1,000+ 条帖子 |
| 1 个月 | 6 个月 | 12+ 个月 |

数据越少，置信度得分越低。协议为所有个性维度提供了置信度指标。

### 我可以编辑我的 .idiomark 文件吗？

可以。`.idiomark` 文件是人类可读的 JSON。你可以手动调整数值：

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // 从 0.7 调整而来
    }
  }
}
```

编辑后，使用以下命令验证：

```bash
idiomark validate my-file.idiomark
```

### Idiomark 如何处理不同语言？

当前规范（v1.0.0）主要面向英文内容。多语言支持已列入未来版本的计划。

对于非英文内容：

- 基础提取可能有效，但置信度会更低
- 建议在提取后手动编辑 `.idiomark` 文件
- 欢迎在仓库中参与多语言支持的讨论

### 哪些 AI 模型可以配合 Idiomark 使用？

Idiomark 在设计上**与模型无关**。它适用于任何接受 system prompt 或上下文的 AI 模型：

| 模型 | 集成方式 | 已测试 |
| ------------ | ------------------ | ------- |
| GPT-4 | System prompt | 是 |
| GPT-3.5 | System prompt | 是 |
| Claude 3 | System prompt | 是 |
| Llama 2 | 提示词前缀 | 计划中 |
| Mistral | 提示词前缀 | 计划中 |
| 本地模型 | 提示词注入 | 是 |

---

## 隐私与安全 {#privacy--security}

### 我的数据会去哪里？

**只会去你指定的地方。**

- 提取在你的机器上**本地**完成
- `.idiomark` 文件默认存储在**本地**
- 由你决定在何处使用你的个性文件
- 可选的云服务需要显式 opt-in

### OAuth 安全吗？

安全。Idiomark 使用工业标准的 OAuth 2.0，并采取以下安全措施：

- **最小权限 scope** - 只请求对公开内容的只读访问
- **token 存储** - token 存储在本地，绝不发送给第三方
- **可撤销** - 随时可以通过平台设置撤销授权

| 平台 | 所需 scope |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### 我可以删除我的档案吗？

可以。要彻底移除你的 Idiomark 数据：

1. 删除你的 `.idiomark` 文件
2. 在平台设置中撤销 OAuth token
3. 清除 `~/.idiomark/` 中的所有缓存数据

```bash
# 移除所有 Idiomark 数据
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### 私信怎么处理？

Idiomark **绝不访问私信**。只有公开/已发布的内容会被分析：

- 推文（公开）
- GitHub issue/PR（公开）
- Reddit 帖子/评论（公开）
- 博客文章（公开）

私人对话（DM、私有仓库）会被排除。

### 我的 .idiomark 文件是加密的吗？

默认情况下，`.idiomark` 文件是明文 JSON，以保证可读性和可移植性。对于敏感场景：

- 使用你偏好的方式对静态数据进行加密
- 使用环境变量存放 API key
- 绝不将 `.idiomark` 文件提交到公开仓库

未来版本可能会内置加密支持。

### 别人可以使用我的 .idiomark 文件吗？

你的 `.idiomark` 文件代表你的公开个性。如果共享出去，他人可以用你的语气生成内容。

**最佳实践：**

- 像对待公开的社交媒体主页一样对待 `.idiomark` 文件
- 不要在 metadata 中包含敏感信息
- 商业用途请考虑添加水印或签名验证

---

## 集成 {#integration}

### 如何将 Idiomark 与 AI 模型配合使用？

#### CLI 方式

```bash
idiomark serve me.idiomark --port 3000

# 在另一个终端
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### SDK 方式（JavaScript）

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### SDK 方式（Python）

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### Idiomark 提供 API 吗？

提供。Idiomark Inference API 已可用于生产环境：

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

完整 API 文档请参阅 [sdk.md](./sdk.md)。

### 可以将 Idiomark 与现有提示词结合使用吗？

可以。Idiomark 作为 **system prompt 叠加层**工作：

```typescript
// 你现有的提示词
const systemPrompt = "You are a helpful coding assistant.";

// 经过 Idiomark 增强
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

Idiomark 的个性是对你现有指令的增强，而不是替换。

### 如何将 Idiomark 集成到我的应用中？

1. **CLI** - 本地开发使用 `idiomark serve` 命令
2. **SDK** - 安装 `@idiomark/sdk`（JavaScript）或 `idiomark-sdk`（Python）
3. **API** - 生产环境使用托管的 Inference API
4. **自定义** - 直接实现协议（参见 [spec.md](spec.md)）

### Idiomark 适用于 agent 吗？

适用。Idiomark 非常适合 agent 系统：

```typescript
// AutoGPT 示例
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // agent 将以品牌语气进行沟通
});
```

### 可以组合多个个性吗？

可以。混合多个 `.idiomark` 文件：

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% 主个性，30% 副个性
  },
);
```

---

## 商业 {#business}

### Idiomark 免费吗？

**协议**本身免费且开源（MIT 许可证）。

| 组件 | 定价 |
| ------------------- | ----------------------------- |
| CLI 工具 | 免费 |
| 协议规范 | 免费 |
| SDK | 免费 |
| Inference API | Freemium（慷慨的免费额度） |
| Registry | Freemium |
| 企业功能 | 付费 |

### 可以将 Idiomark 用于商业用途吗？

可以。协议采用 MIT 许可证，允许商业使用：

- 在 Idiomark 之上构建产品
- 转售基于 Idiomark 的服务
- 创建专有扩展
- 无需署名（但非常欢迎）

### 关于另一个 Idiomark？

是的，我们知道还有另一个同名项目。我们会拿下这个缩写。

6 个月后搜索 "Idiomark protocol"，猜猜第一条是什么？

### 商业模式是什么？

遵循 "Red Hat + Docker" 的打法：

1. **开放协议** - 社区采用，生态增长
2. **专有基础设施** - 提供企业愿意付费的托管服务
3. **标准即护城河** - 抢占个性层的先发优势

**收入来源：**

- 托管提取（一键式 GUI）
- 个性 registry（加密存储）
- Inference API（收入分成）
- 数据分析面板（品牌监控）
- 企业部署（白标）

### 可以参与贡献吗？

可以。贡献指南请参阅 [contributing.md](./contributing.md)。

需要贡献的方向：

- 平台适配器
- 语言支持
- SDK 实现
- 文档改进

---

## 故障排查 {#troubleshooting}

### "idiomark: command not found"

**原因：** CLI 未安装或不在 PATH 中

**解决方案：**

```bash
# 全局重新安装
npm install -g @idiomark/cli

# 或者使用 npx（无需安装）
npx @idiomark/cli extract --twitter

# 验证安装
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### "Cannot find module '@idiomark/core'"

**原因：** monorepo 中的 workspace 链接问题

**解决方案：**

```bash
# 在项目根目录执行
pnpm install

# 重新构建所有包
pnpm build

# 验证链接
pnpm --filter @idiomark/cli exec idiomark --version
```

### "OAuth authorization failed"

**原因：** OAuth token 已过期或已被撤销

**解决方案：**

```bash
# 清除缓存的 token
rm -rf ~/.idiomark/tokens/

# 重新认证
idiomark extract --twitter --github
```

### "Validation failed: confidence out of range"

**原因：** 手动编辑引入了无效值

**解决方案：**

- 所有 0-1 分值必须在 0.0 到 1.0 之间
- 置信度得分必须为 0.0 到 1.0
- 运行 `idiomark validate --strict` 查看详细错误

### "Rate limit exceeded"

**原因：** 触发了平台速率限制

**解决方案：**

```bash
# 等待速率限制重置
# Twitter：3 小时，GitHub：1 小时，Reddit：1 分钟

# 减小采样规模
idiomark extract --twitter --sample-size 500

# 从更少的数据源提取
idiomark extract --github  # 代替 --twitter --github --reddit
```

### "Personality output doesn't match my voice"

**原因：** 数据不足或分析能力有限

**解决方案：**

```bash
# 增大采样规模
idiomark extract --sample-size 5000

# 从更多平台提取
idiomark extract --twitter --github --reddit

# 手动调整 .idiomark 文件
# 编辑 personality.voice 部分并重新验证
```

### "Server won't start on port 3000"

**原因：** 端口已被占用

**解决方案：**

```bash
# 使用其他端口
idiomark serve me.idiomark --port 3001

# 或者终止现有进程
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### 获取更多帮助

- 查看 [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 加入 Discord（即将上线）
- 阅读[完整规范](./spec.md)
- 查阅 [CLI 参考](./cli.md)和 [SDK 指南](./sdk.md)

---

还有疑问？[提交 issue](https://github.com/idiomark/idiomarkengine/issues/new)或发起讨论。
