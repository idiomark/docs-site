# Idiomark 示例

可直接复制使用的 Idiomark 实用示例。

---

## 快速入门示例

### 使用演示文件

了解 Idiomark 最快的方式，就是探索项目自带的演示文件。

```bash
# 进入 examples 目录
cd E:/dev/projects/idiomark/examples

# 查看演示个性文件
cat demo.idiomark
```

**预期输出**（截取）：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_demo_example",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Demo Developer",
      "type": "human",
      "sources": ["github", "twitter", "reddit"]
    }
  },
  "personality": {
    "voice": {
      "tone": {
        "primary": "casual",
        "secondary": "humorous",
        "confidence": 0.87
      },
      "formality": 0.25,
      "humor": 0.75,
      "sarcasm": 0.55,
      "enthusiasm": 0.82,
      "directness": 0.65
    },
    "domains": [
      { "name": "javascript", "confidence": 0.95 },
      { "name": "typescript", "confidence": 0.89 },
      { "name": "react", "confidence": 0.86 }
    ],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.94 },
      { "name": "type_safety", "sentiment": "positive", "confidence": 0.82 }
    ]
  }
}
```

### 校验演示文件

```bash
# 校验演示文件的结构
idiomark validate examples/demo.idiomark
```

**预期输出**：

```
Idiomark Validator

Valid Idiomark file

File Details:
  Version:     1.0.0
  Entity ID:   idiomark_demo_example
  Created:     2026-02-10T00:00:00Z
  Sources:     github, twitter, reddit

All checks passed!
```

### 查看演示文件信息

```bash
# 显示该演示个性的详细信息
idiomark info examples/demo.idiomark
```

**预期输出**：

```
Idiomark File Info

Metadata:
  Version:        1.0.0
  ID:            idiomark_demo_example
  Created:       2026-02-10T00:00:00Z
  Last Updated:  2026-02-10T00:00:00Z

Entity:
  Name:         Demo Developer
  Type:         human
  Sources:      github, twitter, reddit

Personality:
  Voice:
    Tone:          casual (87%)
    Formality:     25%
    Humor:         75%
    Sarcasm:       55%
    Enthusiasm:    82%
    Directness:    65%

  Domains:
    javascript (95%)
    typescript (89%)
    react (86%)

  Values:
    open_source (94%)
    type_safety (82%)
    simplicity (79%)
```

---

## CLI 示例

### 完整工作流：从提取到推理

#### 1. 安装 CLI

```bash
npm install -g @idiomark/cli
```

#### 2. 配置身份验证

```bash
# 设置环境变量
export TWITTER_BEARER_TOKEN="your_token_here"
export GITHUB_TOKEN="your_token_here"
```

或者在 `~/.idiomarkrc` 创建配置文件：

```json
{
  "twitter": {
    "bearerToken": "your_token_here"
  },
  "github": {
    "token": "your_token_here"
  }
}
```

#### 3. 提取你的个性

```bash
# 仅从 Twitter 提取
idiomark extract --twitter -o me.idiomark

# 从多个来源提取
idiomark extract --twitter --github --reddit -o me.idiomark

# 自定义样本量（数据越多，分析越准）
idiomark extract --github --sample-size 5000 -o me.idiomark

# 输出详细日志以便调试
idiomark extract --twitter -v -o me.idiomark
```

**预期输出**：

```
Idiomark Extractor

Authenticating with Twitter...
Fetching tweets...
✓ Fetched 1000 tweets
✓ Fetched 250 replies
✓ Fetched 180 quote tweets

Analyzing personality...
✓ Voice analysis complete
✓ Pattern detection complete
✓ Domain extraction complete
✓ Value inference complete

Personality blueprint saved to me.idiomark

Extraction Summary:
  Sources:        twitter
  Posts analyzed: 1000
  Timeframe:      90 days
  Confidence:     87.5%

Personality Preview:
  Primary tone:   casual
  Formality:      0.30
  Humor:          0.80
  Enthusiasm:     0.70
```

#### 4. 校验你的文件

```bash
# 基本校验
idiomark validate me.idiomark

# 严格校验（检查所有字段）
idiomark validate me.idiomark --strict
```

#### 5. 提供你的个性服务

```bash
# 启动本地推理服务器
idiomark serve me.idiomark

# 自定义端口
idiomark serve me.idiomark --port 8080

# 使用其他模型
idiomark serve me.idiomark --model claude-3-opus
```

**预期输出**：

```
Idiomark Inference Server

Server starting...

Server Details:
  URL:       http://localhost:3000
  Model:     gpt-4
  Personality: casual

API Endpoints:
  POST   /generate          Generate response with personality
  GET    /health           Health check
  GET    /personality      View loaded personality

Example:
  curl -X POST http://localhost:3000/generate \
    -H "Content-Type: application/json" \
    -d '{"message": "Hello!"}'

Server ready at http://localhost:3000
```

#### 6. 生成响应

```bash
# 在另一个终端中测试推理
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is your favorite programming language?"}'
```

**预期响应**：

```json
{
  "response": "Oh, that's like asking me to pick my favorite child! But if I'm being real, I've been spending a ton of time with TypeScript lately. The type safety just hits different when you're working on larger projects. Plus, the tooling around it has gotten so good. What about you?",
  "personality": {
    "tone": "casual",
    "confidence": 0.87
  },
  "model": "gpt-4",
  "tokensUsed": 45
}
```

---

## SDK 集成

### Node.js/TypeScript

#### 安装

```bash
npm install @idiomark/sdk
# 或者
pnpm add @idiomark/sdk
# 或者
yarn add @idiomark/sdk
```

#### 基本用法

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

// 初始化客户端
const client = new IdiomarkClient({
  apiKey: process.env.IDIOMARK_API_KEY,
  model: "gpt-4",
});

// 加载个性文件
const personality = require("./demo.idiomark");

// 生成响应
const result = await client.generate({
  message: "What's the best way to learn React?",
  personality: personality,
});

console.log(result.response);
```

#### 使用环境变量

创建 `.env` 文件：

```bash
IDIOMARK_API_KEY=your-key-here
Idiomark_MODEL=gpt-4
```

然后在代码中使用：

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient(); // 自动读取环境变量
```

#### 聊天机器人实现

```typescript
import { IdiomarkClient } from "@idiomark/sdk";
import personality from "./brand-personality.idiomark";

const client = new IdiomarkClient();

async function chat(message: string): Promise<string> {
  const result = await client.generate({
    message,
    personality,
    temperature: 0.8,
  });

  return result.response;
}

// 使用
console.log(await chat("What's your return policy?"));
```

#### 客服机器人

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  model: "gpt-4",
});

const brandPersonality = require("./wendys-personality.idiomark");

async function customerService(query: string): Promise<string> {
  const result = await client.generate({
    message: query,
    personality: brandPersonality,
    temperature: 0.5, // 较低温度以保证一致性
    maxTokens: 300, // 客服场景使用更短的响应
  });

  return result.response;
}
```

#### 内容生成器

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

async function generateTweet(
  topic: string,
  personality: IdiomarkFile,
): Promise<string> {
  const result = await client.generate({
    message: `Write a tweet about ${topic}`,
    personality,
    temperature: 0.9, // 较高温度以提升创造性
    maxTokens: 100, // Twitter 长度上限
  });

  return result.response;
}
```

#### 多个性切换

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient();

const personalities = {
  professional: require("./prof.idiomark"),
  casual: require("./casual.idiomark"),
  sarcastic: require("./sarcasm.idiomark"),
};

async function respond(message: string, tone: string): Promise<string> {
  const personality = personalities[tone] || personalities.casual;

  const result = await client.generate({
    message,
    personality,
  });

  return result.response;
}
```

#### Next.js 集成

创建 `app/api/chat/route.ts`：

```typescript
import { IdiomarkClient } from "@idiomark/sdk";
import personality from "@/lib/brand-personality.idiomark";

const client = new IdiomarkClient();

export async function POST(req: Request) {
  const { message } = await req.json();

  const result = await client.generate({
    message,
    personality,
  });

  return Response.json({ response: result.response });
}
```

#### Express 集成

```typescript
import express from "express";
import { IdiomarkClient } from "@idiomark/sdk";

const app = express();
const client = new IdiomarkClient();

app.post("/chat", async (req, res) => {
  const { message } = req.body;
  const personality = req.app.locals.personality;

  const result = await client.generate({
    message,
    personality,
  });

  res.json({ response: result.response });
});
```

#### 错误处理

```typescript
import { IdiomarkClient, IdiomarkError } from "@idiomark/sdk";

const client = new IdiomarkClient();

try {
  const result = await client.generate({
    message: "Hello",
    personality: invalidData, // 无效的 Idiomark 文件
  });
} catch (error) {
  if (error instanceof IdiomarkError) {
    console.error("Idiomark Error:", error.code, error.message);

    if (error.code === "INVALID_PERSONALITY") {
      // 处理无效个性
    } else if (error.code === "API_ERROR") {
      // 处理 API 错误
    }
  }
}
```

---

## API 使用

### REST API 示例

#### 启动 Web 服务器

```bash
cd E:/dev/projects/idiomark/web
npm install
npm run dev
```

服务器将在 `http://localhost:3000` 启动

#### 1. 触发提取

```bash
curl -X POST http://localhost:3000/api/extract \
  -H "Content-Type: application/json" \
  -d '{
    "platforms": ["twitter", "github"],
    "sampleSize": 1000,
    "filename": "my-personality"
  }'
```

**预期响应**：

```json
{
  "jobId": "job_1234567890_abc123",
  "status": "processing"
}
```

#### 2. 轮询任务状态

```bash
# 检查任务是否完成
curl http://localhost:3000/api/jobs/job_1234567890_abc123
```

**处理中响应**：

```json
{
  "status": "processing",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z"
}
```

**已完成响应**：

```json
{
  "status": "completed",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z",
  "result": {
    "idiomark": "1.0.0",
    "id": "idiomark_xyz789",
    "personality": {
      /* full personality data */
    }
  }
}
```

**失败响应**：

```json
{
  "status": "failed",
  "platforms": ["twitter", "github"],
  "sampleSize": 1000,
  "filename": "my-personality.idiomark",
  "createdAt": "2026-02-10T14:30:00.000Z",
  "error": "Authentication failed: Invalid Twitter credentials"
}
```

#### 3. 带重试逻辑的轮询（JavaScript）

```javascript
async function pollJobStatus(jobId) {
  const maxAttempts = 60;
  const pollInterval = 2000; // 2 seconds

  for (let i = 0; i < maxAttempts; i++) {
    const response = await fetch(`http://localhost:3000/api/jobs/${jobId}`);
    const data = await response.json();

    if (data.status === "completed") {
      return data.result;
    }

    if (data.status === "failed") {
      throw new Error(data.error);
    }

    // Wait before polling again
    await new Promise((resolve) => setTimeout(resolve, pollInterval));
  }

  throw new Error("Job timed out");
}

// Usage
const result = await pollJobStatus("job_1234567890_abc123");
console.log("Extraction complete!", result);
```

#### 4. Twitter OAuth

```bash
# 发起 Twitter OAuth 流程
curl -X POST http://localhost:3000/api/oauth/twitter
```

**预期响应**：

```json
{
  "authUrl": "https://twitter.com/i/oauth2/authorize?client_id=xxx&redirect_uri=xxx&response_type=code&scope=tweet.read%20users.read&state=xxx&code_challenge=xxx&code_challenge_method=plain",
  "state": "random_state_string"
}
```

然后在浏览器中打开 `authUrl` 进行授权。

#### 5. GitHub OAuth

```bash
# 发起 GitHub OAuth 流程
curl -X POST http://localhost:3000/api/oauth/github
```

**预期响应**：

```json
{
  "authUrl": "https://github.com/login/oauth/authorize?client_id=xxx&redirect_uri=xxx&scope=read:user%20repo&state=xxx",
  "state": "random_state_string"
}
```

---

## 各平台示例

### Twitter 提取

#### 准备工作

```bash
# 设置你的 Twitter API Bearer Token
export TWITTER_BEARER_TOKEN="your_token_here"
```

#### 从 Twitter 提取

```bash
# 基本的 Twitter 提取
idiomark extract --twitter -o me.idiomark

# 自定义样本量
idiomark extract --twitter --sample-size 2000 -o me.idiomark

# 详细模式，查看抓取了哪些内容
idiomark extract --twitter -v -o me.idiomark
```

#### 提取的内容

- 原创推文（不含转推）
- 对其他用户的回复
- 引用推文
- 点赞（可选）

#### 样本量指南

| 样本量      | 时间跨度   | 质量                         |
| ----------- | ---------- | ---------------------------- |
| 100         | 约 1 周    | 低 — 仅能捕捉基本模式        |
| 500         | 约 1 个月  | 中等 — 语音风格基本可用      |
| 1,000       | 约 3 个月  | 良好 — 个性特征清晰          |
| 2,500+      | 6 个月以上 | 优秀 — 能捕捉细微的模式差异  |

#### Twitter 专属过滤器

```bash
# 排除回复（仅保留原创内容）
idiomark extract --twitter --exclude-replies -o me.idiomark

# 仅包含技术类推文（按话题标签过滤）
idiomark extract --twitter --hashtags "#coding,#programming" -o me.idiomark

# 指定日期范围
idiomark extract --twitter --from "2024-01-01" --to "2024-12-31" -o me.idiomark
```

### GitHub 提取

#### 准备工作

```bash
# 设置你的 GitHub Personal Access Token
export GITHUB_TOKEN="your_token_here"
```

#### 从 GitHub 提取

```bash
# 基本的 GitHub 提取
idiomark extract --github -o me.idiomark

# 包含私有仓库
idiomark extract --github --include-private -o me.idiomark

# 仅提取指定组织
idiomark extract --github --orgs "vercel,facebook" -o me.idiomark
```

#### 提取的内容

- Issue 评论
- Pull request 审查与评论
- 讨论区帖子
- README 文件（用于领域专长分析）
- 提交信息（可选）

#### GitHub 专属选项

```bash
# 仅从指定仓库提取
idiomark extract --github --repos "idiomark,my-project" -o me.idiomark

# 排除机器人评论
idiomark extract --github --exclude-bots -o me.idiomark

# 最低代码相关度（过滤掉随意的评论）
idiomark extract --github --min-relevance 0.7 -o me.idiomark
```

### Reddit 提取

#### 准备工作

```bash
# Reddit 使用 OAuth 访问私有数据
export REDDIT_CLIENT_ID="your_client_id"
export REDDIT_CLIENT_SECRET="your_client_secret"
```

#### 从 Reddit 提取

```bash
# 基本的 Reddit 提取
idiomark extract --reddit -o me.idiomark

# 指定 subreddit
idiomark extract --reddit --subreddits "programming,typescript" -o me.idiomark

# 同时包含帖子和评论
idiomark extract --reddit --include-comments -o me.idiomark
```

#### 提取的内容

- 发布的帖子
- 对他人帖子的评论
- 点赞的内容（可选）

---

## 高级示例

### 自定义适配器实现

```typescript
import { PlatformAdapter, NormalizedContent } from "@idiomark/core";

interface LinkedInAuth {
  accessToken: string;
  userId: string;
}

export class LinkedInAdapter implements PlatformAdapter {
  readonly name = "linkedin";
  private auth: LinkedInAuth;

  constructor(auth: LinkedInAuth) {
    this.auth = auth;
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch("https://api.linkedin.com/v2/me", {
        headers: {
          Authorization: `Bearer ${this.auth.accessToken}`,
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options;

    // Fetch LinkedIn posts
    const response = await fetch(
      `https://api.linkedin.com/v2/ugcPosts?q=authors&authors=List(${this.auth.userId})&count=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${this.auth.accessToken}`,
        },
      },
    );

    const data = await response.json();
    return data.elements || [];
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: "post",
      text: raw.text.text,
      timestamp: raw.created.created,
      author: {
        id: raw.author,
        username: raw.author,
        name: raw.author,
      },
      metrics: {
        likes: raw.totalShares || 0,
        shares: 0,
        replies: 0,
      },
      raw: raw,
    };
  }
}

// 使用
import { IdiomarkExtractor } from "@idiomark/core";

const extractor = new IdiomarkExtractor({
  sources: ["linkedin"],
  sampleSize: 500,
});

extractor.registerAdapter(
  "linkedin",
  new LinkedInAdapter({
    accessToken: process.env.LINKEDIN_TOKEN,
    userId: "your-linkedin-id",
  }),
);

const result = await extractor.extract();
```

### 过滤选项

```bash
# 按内容类型过滤
idiomark extract --twitter --content-types "tweet,reply" -o me.idiomark

# 按语言过滤
idiomark extract --twitter --languages "en,es" -o me.idiomark

# 按最低互动量过滤
idiomark extract --twitter --min-likes 10 -o me.idiomark

# 排除提及特定用户的内容
idiomark extract --twitter --exclude-mentions "bot1,spam2" -o me.idiomark
```

### 批量处理

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient();

async function processBatch(personalities: IdiomarkFile[], messages: string[]) {
  const results: Record<string, string[]> = {};

  for (const personality of personalities) {
    results[personality.metadata.entity.name] = [];

    for (const message of messages) {
      const result = await client.generate({
        message,
        personality,
        temperature: 0.7,
      });

      results[personality.metadata.entity.name].push(result.response);
    }
  }

  return results;
}

// 使用
const personalities = [
  require("./personality1.idiomark"),
  require("./personality2.idiomark"),
  require("./personality3.idiomark"),
];

const messages = [
  "What's your favorite programming language?",
  "How do you handle errors?",
  "What's your coding style?",
];

const results = await processBatch(personalities, messages);
console.log(results);
```

### 自定义个性创建

有时你希望不经过提取，直接手工创建个性文件。方法如下：

```json
{
  "idiomark": "1.0.0",
  "id": "custom_assistant",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Helpful Assistant",
      "type": "bot",
      "sources": []
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 0,
      "timeframe": {
        "from": "2026-02-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "manual"
  },
  "personality": {
    "voice": {
      "tone": {
        "primary": "professional",
        "secondary": "friendly",
        "confidence": 1.0
      },
      "formality": 0.7,
      "humor": 0.3,
      "sarcasm": 0.1,
      "enthusiasm": 0.6,
      "directness": 0.8
    },
    "patterns": {
      "sentence_length": {
        "mean": 15.0,
        "stddev": 5.0
      },
      "paragraph_length": {
        "mean": 2.0,
        "stddev": 1.0
      },
      "emoji_usage": {
        "frequency": "low",
        "top_emojis": ["👍", "🙏"],
        "position": "end"
      },
      "punctuation": {
        "exclamation_frequency": 0.1,
        "question_frequency": 0.2,
        "ellipsis_usage": "none"
      },
      "capitalization": {
        "all_caps_frequency": 0.0,
        "random_caps": false
      }
    },
    "domains": [
      {
        "name": "general_assistance",
        "confidence": 1.0,
        "evidence": ["manual_configuration"]
      }
    ],
    "values": [
      {
        "name": "helpfulness",
        "sentiment": "positive",
        "confidence": 1.0
      },
      {
        "name": "accuracy",
        "sentiment": "positive",
        "confidence": 1.0
      }
    ],
    "knowledge": {
      "frequent_terms": ["help", "assist", "answer"],
      "mentions": {
        "people": [],
        "projects": [],
        "organizations": []
      },
      "topics": {
        "primary": ["general"],
        "secondary": []
      }
    }
  },
  "signature": "manual"
}
```

### 流式响应（即将推出）

```typescript
// Streaming will be available in v1.1.0
const stream = await client.generateStream({
  message: "Tell me a story about programming",
  personality,
});

for await (const chunk of stream) {
  process.stdout.write(chunk);
}
```

---

## 故障排查示例

### 常见问题与解决方法

#### 问题：Twitter 身份验证失败

```bash
# 检查 token 是否已设置
echo $TWITTER_BEARER_TOKEN

# 验证 token 是否有效
curl -X GET "https://api.twitter.com/2/users/me" \
  -H "Authorization: Bearer $TWITTER_BEARER_TOKEN"
```

#### 问题：GitHub 速率限制

```bash
# 查看速率限制状态
curl -X GET "https://api.github.com/rate_limit" \
  -H "Authorization: token $GITHUB_TOKEN"

# 解决方法：使用身份验证以获得更高的限额（5000 次/小时 vs 60 次/小时）
export GITHUB_TOKEN="your_token_here"
```

#### 问题：Idiomark 文件无效

```bash
# 校验你的文件
idiomark validate my.idiomark --strict

# 常见错误：
# - 缺少必填字段
# - confidence 值超出 0-1 范围
# - 日期格式无效（必须是 ISO 8601）
```

#### 问题：置信度偏低

```bash
# 解决方法：增大样本量以获得更准确的分析
idiomark extract --twitter --sample-size 5000 -o me.idiomark

# 或者组合多个来源
idiomark extract --twitter --github --reddit -o me.idiomark
```

---

## 最佳实践

### 1. 样本量选择

```bash
# ❌ 过小 — 结果不准确
idiomark extract --twitter --sample-size 50 -o me.idiomark

# ✅ 尚可 — 最低可用
idiomark extract --twitter --sample-size 500 -o me.idiomark

# ✅ 更好 — 准确度良好
idiomark extract --twitter --sample-size 1500 -o me.idiomark

# ✅ 最佳 — 准确度最高
idiomark extract --twitter --github --reddit --sample-size 3000 -o me.idiomark
```

### 2. 多源组合

```bash
# ❌ 单一来源 — 视角有限
idiomark extract --twitter -o me.idiomark

# ✅ 多个来源 — 更完整的画像
idiomark extract --twitter --github --reddit -o me.idiomark
```

### 3. 定期更新

```bash
# 每季度更新一次你的个性文件
idiomark extract --twitter --github --reddit --sample-size 2000 -o me-q1.idiomark
idiomark extract --twitter --github --reddit --sample-size 2000 -o me-q2.idiomark
```

### 4. 备份你的个性文件

```bash
# 始终保留备份
cp me.idiomark me-backup-$(date +%Y%m%d).idiomark
```

---

## 更多资源

- [CLI 参考](cli.md) - 完整的 CLI 命令参考
- [SDK 指南](sdk.md) - 完整的 SDK 文档
- [API 文档](api-reference.md) - REST API 参考
- [适配器指南](adapters-guide.md) - 构建自定义平台适配器
- [协议规范](spec.md) - Idiomark 文件格式规范

---

**需要帮助？** 请在 [github.com/idiomark](https://github.com/idiomark) 提交 issue
