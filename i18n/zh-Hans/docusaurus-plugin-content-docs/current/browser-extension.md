# Idiomark 浏览器扩展

将个性档案直接注入 ChatGPT、Claude 及其他 AI 助手。

## 概览 {#overview}

Idiomark 浏览器扩展将个性注入带入你最喜爱的 AI 聊天平台。只需一次点击，就能把千篇一律的 AI 响应转化为符合你的声音或品牌的个性化对话。

## 功能特性

| 功能 | 说明 |
|------|------|
| **多平台支持** | 支持 ChatGPT（chat.openai.com、chatgpt.com）、Claude（claude.ai）与 Perplexity（perplexity.ai） |
| **个性注入** | 通过系统提示词与 API 拦截注入 Idiomark 档案 |
| **档案管理** | 导入、存储并在多个个性档案之间切换 |
| **可视化指示器** | 查看当前页面上激活的个性 |
| **一键激活** | 点击一个档案即可注入当前对话 |
| **档案编辑器 UI** | 通过实时滑块和控件创建自定义个性 |
| **Emoji 选择器** | 从 10 个类别的 80+ emoji 中选择个性头像 |
| **知识领域** | 从 70+ 领域中选择专业领域 |
| **价值观编辑器** | 以情感权重设置个性价值观 |
| **实时预览** | 实时查看生成的系统提示词 |

## 安装

### Chrome / Edge / Brave

1. 构建扩展：
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. 加载扩展：
   - 打开 `chrome://extensions/`
   - 开启**开发者模式**（右上角开关）
   - 点击**加载已解压的扩展程序**
   - 选择 `packages/browser-extension/dist` 文件夹

### Firefox

1. 构建扩展（同上）
2. 加载扩展：
   - 打开 `about:debugging#/runtime/this-firefox`
   - 点击**临时载入附加组件**
   - 选择 `packages/browser-extension/dist/manifest.json`

## 使用方法

### 基本用法

1. 打开 [chat.openai.com](https://chat.openai.com) 或 [claude.ai](https://claude.ai)
2. 点击浏览器工具栏中的 Idiomark 扩展图标
3. 从列表中选择一个个性档案
4. 页面右上角会出现彩色指示器，显示当前激活的个性
5. 开始聊天 - AI 将带着注入的个性进行响应！

### 导入档案

你可以导入任意 `.idiomark` 文件：

1. 点击扩展图标打开弹窗
2. 点击底部的 **Import .idiomark File**
3. 从电脑中选择一个 `.idiomark` 或 `.idiomark.json` 文件
4. 档案会出现在列表中，随时可用

### 示例档案

扩展自带两个演示个性：

1. **毒舌开发者**
   - 高讽刺度（90%），低正式度
   - 使用编程梗与轻微的愤世嫉俗
   - 适用场景：技术讨论、代码评审

2. **热情导师**
   - 高热情（95%），极具鼓励性
   - 大量使用 emoji 与积极肯定
   - 适用场景：学习、激励、教学

## 工作原理

### 注入方式

扩展根据平台使用不同的注入策略：

#### ChatGPT（系统提示词注入）

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. 扩展拦截对 OpenAI API 的 `fetch()` 调用
2. 注入包含完整个性上下文的系统消息
3. AI 带着个性自然地响应

#### Claude（消息拦截）

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. 扩展修改外发消息
2. 在每条消息前附加个性上下文
3. AI 在了解个性的情况下响应

### 个性上下文

注入的上下文包括：

- **语气与风格**：主基调、正式度、幽默、讽刺程度
- **沟通模式**：句子长度、emoji 使用、标点习惯
- **专业领域**：这个个性熟悉哪些话题
- **核心价值观**：这个个性在乎什么
- **知识库**：高频词汇、话题与专业知识

## 开发

### 项目结构

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### 构建

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

构建流程：
1. Vite 打包所有 TypeScript 文件
2. 将 `src/manifest.json` 复制到 `dist/`
3. 将 `dist/src/popup.html` 移动到 `dist/popup.html`
4. 将 CSS 及其他资源复制到正确位置

### 构建

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

### 测试

1. 构建扩展：`pnpm run build`
2. 在浏览器中加载（参见上文安装部分）
3. 打开受支持的平台（ChatGPT 或 Claude）
4. 打开浏览器控制台（F12）查看以 `[Idiomark]` 为前缀的调试日志
5. 尝试注入不同档案并观察响应

## 故障排查 {#troubleshooting}

### 扩展无法加载
- 确认先运行了 `pnpm run build`
- 检查 `dist` 文件夹存在且包含全部文件
- 确认加载的是正确的文件夹

### 注入不生效
- 选择档案后刷新页面
- 检查浏览器控制台中的错误（F12）
- 确认你在受支持的域名上：
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### 档案指示器不显示
- 内容脚本可能没有加载
- 尝试刷新页面
- 检查扩展是否拥有该站点的权限

### 个性未应用到响应
- API 可能已变更（扩展通过拦截 API 调用来工作）
- 尝试开启新对话
- 检查控制台中显示注入成功的 `[Idiomark]` 日志

## 隐私与安全

- **本地优先**：所有档案都存储在浏览器本地存储中
- **无遥测**：扩展不会向外部服务器发送数据
- **权限范围**：只为 AI 平台 URL 请求权限
- **开源**：代码完全可审计，位于 [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)

## 档案编辑器

浏览器扩展包含一个功能完备的档案编辑器，用于创建自定义个性：

### 创建档案

1. 点击扩展图标
2. 点击 "Select Personality" 旁的 "+" 按钮
3. 档案编辑器弹窗打开，带有标签页界面：

### Voice 标签页
- **Primary Tone**：专业 vs 休闲滑块
- **Formality**：正式/礼貌程度（0-100%）
- **Humor**：幽默程度（0-100%）
- **Sarcasm**：讽刺程度（0-100%）
- **Enthusiasm**：能量水平（0-100%）
- **Directness**：直接 vs 委婉程度（0-100%）

### Patterns 标签页
- **Emoji Frequency**：emoji 使用频率（0-100%）
- **Sentence Length**：短句 vs 长句（0-100%）
- **Punctuation**：极简 vs 丰富的标点（0-100%）

### Knowledge 标签页
从 70+ 个选项中选择专业领域，涵盖以下类别：
- 技术（software-dev、web-dev、devops、cybersecurity 等）
- 商业（management、marketing、sales、finance 等）
- 创意（design、photography、music-production 等）
- 以及另外 9 个类别

### Values 标签页
以情感权重设置个性价值观：
- 选择价值观（growth、honesty、creativity 等）
- 选择情感倾向：negative（-1）、neutral（0）或 positive（+1）
- 示例：
  - "Honesty"（+1）：重视真相与透明
  - "Privacy"（+1）：保护个人信息
  - "Growth"（0）：对自我提升持中立态度

### Preview 标签页
- 实时查看生成的系统提示词
- 在 ChatGPT、Claude 与 Perplexity 格式之间切换
- 调整滑块并立即看到更新

## 路线图

- [ ] 支持更多 AI 平台（Copilot、Gemini 等）
- [ ] 档案分享与导出为 .idiomark 文件
- [ ] 从 Idiomark.cloud 导入档案
- [ ] 使用分析面板
- [ ] 每个档案的自定义指令
- [ ] 扩展图标（创建 src/icons/*.png）

## 参与贡献

欢迎贡献！参见：
- [CONTRIBUTING.md](/contributing) - 通用贡献指南
- [浏览器扩展 README](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - 技术细节

## 许可证

BUSL 1.1 © 2025 Idiomark Contributors
