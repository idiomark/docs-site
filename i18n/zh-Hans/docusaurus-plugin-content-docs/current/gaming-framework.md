# 游戏适配器框架

用于从游戏平台和游戏中提取个性数据的 Idiomark 适配器。

## 概览 {#overview}

游戏框架提供了一组适配器，用于跨多个平台分析玩家行为、沟通模式和游戏偏好：

| 平台 | 类别 | 数据来源 | 状态 |
|------|------|----------|------|
| [Minecraft](./adapters/minecraft.md) | 沙盒 | 服务器日志、聊天、统计 | ✅ 稳定 |
| [Roblox](./adapters/roblox.md) | MMO | 用户档案、游戏、好友 | ✅ 稳定 |
| [VRChat](./adapters/vrchat.md) | VR/社交 | 档案、世界、聊天 | ✅ 稳定 |
| [Fortnite](./adapters/fortnite.md) | 大逃杀 | 玩家统计、对局历史 | ✅ 稳定 |

## 提取的个性信号

所有游戏适配器都会提取一致的个性信号：

### 游戏风格分析

| 风格 | 说明 | 平台 |
|------|------|------|
| **建造者** | 创意构建，注重设计 | Minecraft、Roblox |
| **战斗者** | 以战斗为导向，竞争性强 | Fortnite、Minecraft (PvP) |
| **探索者** | 发现与冒险导向 | Minecraft、VRChat |
| **社交型** | 多人游戏，社区驱动 | Roblox、VRChat、Minecraft |
| **创作者** | 内容创作、头像、世界 | Roblox、VRChat、Minecraft |

### 价值观维度

| 价值观 | 指标 | 用例 |
|--------|------|------|
| **合作** | 帮助他人、团队协作、分享 | 多人游戏行为 |
| **创造力** | 建造、设计、自定义 | 头像选择、世界创作 |
| **领导力** | 引导他人、组织协调 | 小队指挥、活动主办 |
| **探索** | 发现、多样性 | 新游戏、世界多样性 |
| **竞争性** | 胜率、K/D 比 | 追求表现的游戏风格 |
| **策略思维** | 规划、战术 | 稳定的名次表现 |

### 沟通分析

- **常用短语** - 反复出现的表达和术语
- **Emoji 使用** - emoji 偏好与频率
- **俚语识别** - 游戏专用术语（如 "oof"、"gg"、"EZ"）
- **消息模式** - 主动发起率、响应时间、平均长度

### 兴趣画像

- **喜爱的游戏/模式** - 玩得最多的内容
- **平台偏好** - 类型与品类偏好
- **社交关系** - 好友、群组、社区
- **创作者兴趣** - 关注的开发者与创作者

## 安装

```bash
# Install all gaming adapters
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# Or install individually
npm install @idiomark/adapter-minecraft
```

## 使用示例

### 多平台分析

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// 从多个游戏平台提取
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// 汇总为完整的游戏个性档案
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### CLI 用法

```bash
# Minecraft - Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extract user profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extract profile and worlds
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extract player stats
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## 平台专属说明

### Minecraft
- **数据来源**：服务器日志文件（本地）
- **认证方式**：文件路径访问
- **速率限制**：无（本地文件解析）
- **独特信号**：游戏风格（建造者、战斗者、探索者）、合作性、创造力、PvP 倾向

### Roblox
- **数据来源**：Roblox Web API
- **认证方式**：`.ROBLOSECURITY` cookie
- **速率限制**：60 请求/分钟
- **独特信号**：游戏类型偏好、社交 vs 单机、头像兴趣

### VRChat
- **数据来源**：VRChat API
- **认证方式**：Auth token
- **速率限制**：100 请求/分钟
- **独特信号**：世界多样性、头像自定义、社交偏好

### Fortnite
- **数据来源**：第三方数据追踪 API（Epic 未提供公开 API）
- **认证方式**：来自追踪服务的 API key
- **速率限制**：60 请求/分钟（因追踪服务而异）
- **独特信号**：K/D 分析、竞争性、团队协作（双人/小队）、游戏风格

## Idiomark 集成

所有游戏适配器都遵循 Idiomark 适配器接口：

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

输出与 Idiomark 核心提取兼容：

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## 扩展游戏框架

添加新的游戏适配器：

1. **创建适配器包**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **实现个性信号提取**
   - 游戏风格（建造者、战斗者、探索者等）
   - 价值观（合作、竞争性等）
   - 沟通模式
   - 兴趣画像

3. **遵循命名规范**
   - 包名：`@idiomark/adapter-{game}`
   - 类名：`{Game}Adapter`
   - 类型：`{Game}Auth`、`{Game}User` 等

4. **更新注册表**
   在 `packages/adapters/registry.json` 中添加条目

## 对比矩阵

| 功能 | Minecraft | Roblox | VRChat | Fortnite |
|------|-----------|--------|--------|----------|
| 聊天分析 | ✅ | ⚠️ 有限 | ✅ | ❌ 不适用 |
| 游戏历史 | ✅ 玩过的世界 | ✅ 游戏列表 | ✅ 世界访问记录 | ✅ 对局 |
| 玩家统计 | ✅ 推断 | ✅ 公开 | ✅ 公开 | ✅ 完整统计 |
| 好友数据 | ✅ 有记录时 | ✅ 完整 | ✅ 完整 | ❌ 不适用 |
| 成就数据 | ✅ 日志解析 | ⚠️ 有限 | ⚠️ 有限 | ✅ 赛季数据 |
| 实时性 | ❌ | ❌ | ✅ 部分 | ❌ |
| API 访问 | ❌（基于文件） | ✅ | ✅ | ✅（经追踪服务） |

## 参与贡献

通用贡献准则请参见 [contributing.md](./contributing.md)。

为游戏适配器做贡献时：
- 尽可能使用真实游戏数据进行测试
- 遵守 API 速率限制
- 优雅地处理认证失败
- 记录平台专属的怪癖
- 在适配器 README 中附上示例

## 许可证

BUSL 1.1

## 另请参阅

- [适配器框架文档](adapter-framework.md)
- [适配器质量指南](adapter-quality.md)
- [社区指南](community-guide.md)
