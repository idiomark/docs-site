---
title: Idiomark 增强提案（PEP）
sidebar_label: PEP 概览
description: 核心 Idiomark 的扩展与变体
---

# Idiomark 增强提案（PEP）

Idiomark 增强提案（PEP）是为特定用例、领域或社区扩展核心 Idiomark 的设计文档。每个 PEP 在增加专属功能的同时，保持与核心规范的向后兼容。

## 什么是 PEP？

一个 **PEP** 是：

- ✅ 核心 Idiomark 的**扩展**
- ✅ 与 Idiomark v1.0+ **向后兼容**
- ✅ 相对核心规范**独立版本化**
- ✅ **社区驱动**，开放提案

一个 PEP **不是**：

- ❌ 核心协议的替代品
- ❌ 对 Idiomark 的破坏性变更
- ❌ 专有或封闭的规范

## 现行 PEP {#active-peps}

### 标准轨道

这些 PEP 定义协议的新功能与扩展：

| PEP                 | 标题         | 状态   | 描述                                                          |
| ------------------- | ------------ | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | 面向 GitHub/Twitter 的病毒式个性铸造工具                      |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | 开发扩展（编码风格、工作流、工具）                            |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | 医疗健康扩展（患者沟通、健康素养）                            |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | 分析扩展（时序追踪、对比指标）                                |

### 信息类

这些 PEP 提供指南与最佳实践：

| PEP | 标题           | 状态   | 描述                                  |
| --- | -------------- | ------ | ------------------------------------- |
| TBD | 最佳实践       | -      | Idiomark 实现指南                     |
| TBD | 安全指南       | -      | Idiomark 工具的安全考量               |

## PEP 状态定义

| 状态          | 含义                                                  |
| ------------- | ----------------------------------------------------- |
| **Draft**     | 进行中的工作，尚未可用于生产环境                      |
| **Review**    | 已完成的提案，正在征求社区反馈                        |
| **Final**     | 已接受并定稿的规范                                    |
| **Active**    | Final 状态 + 持续维护的参考实现                       |
| **Withdrawn** | 作者撤回了提案                                        |
| **Rejected**  | 社区否决了提案                                        |

## 如何使用 PEP

### 面向用户

**根据你的用例选择 PEP：**

- 🎮 **要做病毒式传播的工具？** → 使用 PEP-0（Idiomark-Fun）
- 💻 **面向开发者的应用？** → 使用 PEP-1（IdiomarkD）
- 🏥 **医疗健康应用？** → 使用 PEP-2（IdiomarkH）[草案]
- 📊 **分析平台？** → 使用 PEP-3（IdiomarkA）[草案]

**PEP 是模块化的** - 单一画像中可以组合多个 PEP：

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### 面向开发者

**实现 PEP 支持：**

1. **从核心 Idiomark 入手** - 先实现 Idiomark v1.0
2. **添加 PEP 扩展** - 解析 `extensions.<pep-name>` 字段
3. **优雅降级** - 忽略未知的 PEP
4. **校验 Schema** - 使用 PEP 专属的校验器

**示例：**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## 提议新的 PEP

对 Idiomark 扩展有想法？提议流程如下：

### 1. 检查现有 PEP

审阅[现行 PEP](#active-peps)以避免重复。

### 2. 使用模板

从 [PEP 模板](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md)入手组织你的提案。

### 3. 起草你的 PEP

内容包括：

- **摘要** - 解决什么问题？
- **规范** - 技术细节与 schema
- **理由** - 为什么选择这个方案？
- **向后兼容性** - 如何与核心 Idiomark 交互？
- **参考实现** - 展示该扩展的可运行代码

### 4. 提交评审

在 [Idiomark 仓库](https://github.com/idiomark/idiomarkengine)发起包含 PEP 草稿的 pull request。

### 5. 社区反馈

回应反馈、迭代提案并处理疑虑。

### 6. 最终批准

达成共识后，你的 PEP 将进入 **Final** 状态。

## PEP 治理

### 谁可以提议 PEP？

**任何人！** PEP 是社区驱动的。如果你有核心协议未覆盖的用例，就提议一个扩展。

### 谁批准 PEP？

**Idiomark 核心团队**在社区参与下评审提案。批准标准：

- ✅ 解决真实问题
- ✅ 保持向后兼容
- ✅ 有参考实现（或有清晰的实现路径）
- ✅ 不与现有 PEP 重复
- ✅ 遵循 Idiomark 设计原则

### PEP 会被否决吗？

会。常见的否决原因：

- ❌ 破坏向后兼容
- ❌ 过于狭窄/特定（更适合做成工具而非 PEP）
- ❌ 与现有功能重复
- ❌ 缺乏社区支持
- ❌ 存在安全/隐私隐患

## PEP 的设计原则

所有 PEP 都应遵循以下原则：

### 1. 向后兼容

PEP **不得**破坏现有 Idiomark 实现。不支持某个 PEP 的工具应当能够：

- 解析核心 Idiomark 字段
- 优雅地忽略该 PEP 扩展
- 在缺少该 PEP 数据的情况下正常工作

### 2. 命名空间隔离

PEP 存放在 `extensions` 字段内，使用唯一的命名空间：

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. 独立版本化

每个 PEP 拥有自己的版本，独立于核心 Idiomark：

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. 声明依赖

PEP 必须声明其所需的核心 Idiomark 版本：

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. 注重隐私

PEP 应当：

- 尽量减少敏感数据的收集
- 支持选择加入/退出
- 支持数据可移植性
- 记录隐私影响

## 常见问题

### 问：可以同时使用多个 PEP 吗？

**答：** 可以！PEP 的设计就是可组合的。单一画像可以包含多个扩展。

### 问：两个 PEP 冲突了怎么办？

**答：** PEP 的设计应避免冲突。如果出现冲突，将由 PEP 治理流程来裁决。

### 问：可以为我的公司创建私有 PEP 吗？

**答：** 可以，但它不会是"官方"PEP。你可以使用 `extensions` 字段加自己的命名空间（例如 `extensions.acme-corp`）。

### 问：如何知道某个工具支持哪些 PEP？

**答：** 工具应在其文档中说明 PEP 支持情况。可留意类似这样的徽标：

- ✅ 支持 Idiomark v1.0
- ✅ 支持 PEP-1（IdiomarkD）
- ⚠️ 部分支持 PEP-3（IdiomarkA）

### 问：PEP 可以并入核心协议吗？

**答：** 可以！如果某个 PEP 获得广泛采用，它可能在未来的 major 版本（例如 Idiomark v2.0）中被提升进核心规范。

## 相关文档

- [核心协议规范](/whitepaper/v1/specification) - Idiomark 基础规范
- [贡献指南](/contributing) - 如何为 Idiomark 做贡献

## 参与进来

- 💬 **讨论 PEP** - 加入 [Idiomark Discord](https://discord.gg/idiomark)
- 📝 **提议 PEP** - 发起包含提案的 PR
- 🐛 **报告问题** - 为现有 PEP 提交缺陷
- ⭐ **GitHub Star** - 表达你的支持

---

**最后更新：** 2026-02-14  
**维护者：** Idiomark 核心团队
