---
title: 推理引擎
sidebar_label: Inference
description: 将个性应用于 AI 响应 — Idiomark 的核心产品
---

# 推理引擎

`@idiomark/inference` 是 Idiomark 的核心产品——它将个性特征应用于 AI 响应。加载一个 Idiomark 文件，将引擎指向某个提供商，每一条响应都会保持角色风格。

## 安装

```bash
pnpm add @idiomark/inference
```

## 快速入门

```typescript
import { InferenceEngine, createPrompt } from "@idiomark/inference";

// 加载 Idiomark 个性文件
const myIdiomark = JSON.parse(fs.readFileSync("my-personality.idiomark.json"));

// 创建引擎
const engine = new InferenceEngine({
  idiomark: myIdiomark,
  provider: "anthropic",
  mode: "balanced",
});

// 获取注入个性的响应
const response = await engine.respond("How do I center a div?");
console.log(response.content);
// "Sure thing! 🚀 Just use flexbox or grid..."
```

## 响应模式

控制个性对输出的影响强度：

| 模式       | 说明                                              |
| ---------- | ------------------------------------------------- |
| `strict`   | 严格遵循个性 — 每条响应完全保持角色风格            |
| `balanced` | 个性 + 实用性（默认）— 自然融合                    |
| `subtle`   | 轻度个性点缀 — 极小的风格影响                      |
| `custom`   | 用户自定义配比 — 精细控制                          |

## Prompt 工具

直接构建具备个性感知的提示词：

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// 从 Idiomark 数据创建系统提示词
const systemPrompt = createPrompt(idiomarkFile);

// 将个性应用到任意消息
const enhanced = applyPersonality(message, idiomarkFile);
```

## API 参考

| 方法                  | 说明                        |
| --------------------- | --------------------------- |
| `respond(message)`    | 获取注入个性的响应          |
| `setPersonality(idiomark)` | 更新当前生效的个性     |
| `setMode(mode)`       | 切换响应模式                |
| `setContext(context)` | 设置对话历史                |
| `clearContext()`      | 清空对话历史                |

## 导出

```typescript
// Engine
export { InferenceEngine } from "./inference";

// Types
export type {
  InferenceOptions,
  InferenceResponse,
  ResponseMode,
} from "./types";

// Utilities
export { createPrompt, applyPersonality } from "./prompts";
```

## 相关文档

- [SDK](./sdk.md) — Idiomark 文件操作的核心 SDK
- [CLI](./cli.md) — 通过命令行管理 Idiomark 文件
- [示例](./examples.md) — 端到端使用示例
