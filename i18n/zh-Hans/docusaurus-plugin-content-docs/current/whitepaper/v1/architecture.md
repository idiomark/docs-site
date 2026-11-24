# Idiomark v1.0 架构

**当前**：生产环境 | **版本**：1.0.0 | **状态**：Stable

---

## 系统架构概览

Idiomark v1.0 由 **7 个核心包**组成，协同完成个性的提取、存储与注入：

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## 组件职责

| 组件 | 职责 |
|-----------|---------------|
| **@idiomark/core** | Idiomark 文件格式、提取逻辑、校验 schema |
| **@idiomark/adapters** | 平台集成（Twitter、GitHub、Reddit 等） |
| **@idiomark/cli** | 覆盖所有操作的命令行界面 |
| **@idiomark/sdk** | 面向编程访问的 TypeScript SDK |
| **@idiomark/web** | 演示网站与结果查看器 |

---

## 数据流

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### 逐步流程

1. **用户执行**：`idiomark extract --twitter --github`
2. **CLI 初始化** 带 OAuth 凭据的 adapter
3. **Adapter 抓取** 最近的内容（帖子、评论、提交）
4. **Analyzer 处理** 内容（NLP + LLM 分析）
5. **生成 Idiomark 文件**，包含个性维度
6. **用户校验**：`idiomark validate personality.idiomark.json`

---

## 包间交互

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
EOFMK'
echo "v1/architecture.md created"
