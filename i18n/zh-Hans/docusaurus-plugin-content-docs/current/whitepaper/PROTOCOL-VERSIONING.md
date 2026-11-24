---
title: 协议版本管理指南
sidebar_label: 版本管理指南
description: Idiomark 如何管理协议版本与扩展
---

# 协议版本管理指南

本文档说明 Idiomark 如何管理版本、扩展与文档，以确保清晰性、稳定性和可扩展性。

## 概述

Idiomark 遵循受 IETF RFC、Python PEP 和 Ethereum EIP 等行业标准启发的**双轨版本管理模型**：

1. **核心协议版本** - Idiomark 基础规范（语义化版本）
2. **Idiomark 增强提案（PEP）** - 核心协议的扩展与变体

## 核心协议版本管理

### 语义化版本

核心 Idiomark 采用[语义化版本 2.0.0](https://semver.org/)：

```
MAJOR.MINOR.PATCH
```

- **MAJOR**（v1.0 → v2.0）：对核心规范的破坏性变更
- **MINOR**（v1.0 → v1.1）：向后兼容的功能新增
- **PATCH**（v1.0.0 → v1.0.1）：向后兼容的缺陷修复

### 版本生命周期

每个 major/minor 版本遵循以下生命周期：

```
Draft → Review → Stable → Superseded → Deprecated
```

| 状态             | 描述                       | 支持级别        |
| ---------------- | -------------------------- | --------------- |
| **Draft**        | 正在积极开发中             | 仅限实验用途    |
| **Review**       | 功能完整，正在征求意见     | Beta 测试       |
| **Stable**       | 可用于生产环境，推荐使用   | 完全支持        |
| **Superseded**   | 已被更新版本取代           | 仅维护          |
| **Deprecated**   | 已宣布停止维护             | 仅安全修复      |

### 当前版本

| 版本       | 状态         | 发布日期   | EOL 日期   |
| ---------- | ------------ | ---------- | ---------- |
| **v2.0**   | Draft        | 待定       | -          |
| **v1.0**   | Stable       | 2025-01-15 | 待定       |
| **v0.0**   | Superseded   | 2024-06-01 | 2026-06-01 |

## Idiomark 增强提案（PEP）

### 什么是 PEP？

**PEP** 是一份设计文档，它：

- 针对特定用例扩展核心 Idiomark 协议
- 与核心规范保持向后兼容
- 声明其所需的核心协议版本
- 拥有独立于核心协议的版本与生命周期

### PEP 编号

PEP 从 0 开始按顺序编号：

- **PEP-0**：Idiomark-Fun（病毒式传播/实验性）
- **PEP-1**：IdiomarkD（开发扩展）
- **PEP-2**：IdiomarkH（医疗健康扩展）[草案]
- **PEP-3**：IdiomarkA（分析扩展）[草案]

### PEP 结构

每个 PEP 遵循以下模板：

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### PEP 状态流转

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| 状态          | 描述                                     |
| ------------- | ---------------------------------------- |
| **Draft**     | 进行中的工作，尚未准备好接受评审         |
| **Review**    | 已完成的提案，正在征求社区反馈           |
| **Final**     | 已接受并定稿的规范                       |
| **Active**    | Final 状态 + 持续维护的参考实现          |
| **Withdrawn** | 作者撤回了提案                           |
| **Rejected**  | 社区否决了提案                           |

### PEP 类型

| 类型                  | 用途                     | 示例                 |
| --------------------- | ------------------------ | -------------------- |
| **Standards Track**   | 新功能/扩展              | IdiomarkD、IdiomarkH |
| **Informational**     | 设计模式、指南           | 最佳实践指南         |
| **Process**           | Idiomark 治理流程的变更  | PEP 流程本身         |

## 版本控制策略

### 针对核心协议

**仓库结构：**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**不可变规则：**

- 版本一旦被标记为 **Stable**，其规范文件即为**不可变**
- 缺陷修复写入勘误文档，而非直接修改原始规范
- 破坏性变更必须发布新的 major 版本

### 针对 PEP

**仓库结构：**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**版本管理：**

- 每个 PEP 拥有自己的版本（例如 IdiomarkD v1.2）
- PEP 声明与核心协议版本的兼容性
- 示例：`requires: Idiomark v1.0+` 表示"适用于 v1.0 及更高版本"

## 文档导航

### Docusaurus 菜单结构

```
📜 Idiomark 白皮书
├── 📘 核心协议
│   ├── v0.0（创世版）
│   ├── v1.0（当前版）⭐
│   └── v2.0（愿景版）
│
└── 🧩 扩展（PEP）
    ├── PEP-0: Idiomark-Fun（病毒式传播）
    ├── PEP-1: IdiomarkD（开发）
    ├── PEP-2: IdiomarkH（医疗健康）[草案]
    └── PEP-3: IdiomarkA（分析）[草案]
```

### URL 结构

```
/docs/whitepaper/v1/                    # 核心协议 v1.0
/docs/whitepaper/v2/                    # 核心协议 v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## 如何提议新扩展 {#how-to-propose-a-new-extension}

### 1. 检查现有 PEP

在创建新 PEP 之前，先审阅现有提案以避免重复。

### 2. 起草你的 PEP

使用 [PEP 模板](./peps/template.md)来组织你的提案。

### 3. 提交评审

在 `docs/whitepaper/peps/` 中发起包含 PEP 草稿的 pull request。

### 4. 社区反馈

回应反馈并迭代完善你的提案。

### 5. 最终批准

达成共识后，该 PEP 将进入 **Final** 状态。

## 现实世界的先例

### Ethereum 的做法

- **黄皮书**：核心协议规范
- **EIP**：扩展与改进
  - EIP-20：代币标准
  - EIP-721：NFT 标准
  - EIP-1559：费用市场

### Python 的做法

- **语言规范**：核心 Python
- **PEP**：增强提案
  - PEP-8：风格指南
  - PEP-484：类型注解
  - PEP-3156：Async/Await

### HTTP/IETF 的做法

- **核心 RFC**：HTTP/1.1（RFC 2616）、HTTP/2（RFC 7540）
- **扩展 RFC**：WebSockets（RFC 6455）、CORS（RFC 6454）

## 该模型的优势

✅ **唯一权威白皮书** - 不会再有"该看哪份 Idiomark 白皮书"的困惑
✅ **清晰的扩展机制** - 用 PEP 承载变体与用例
✅ **专业的版本控制** - 语义化版本保障稳定性
✅ **可扩展性** - 轻松新增扩展而不污染核心文档
✅ **行业对齐** - 遵循成熟协议的既有模式

## 常见问题

### 问：IdiomarkD 是一个独立的协议吗？

**答：** 不是。IdiomarkD 是核心 Idiomark 协议（PEP-1）的**扩展**。它在保持与 Idiomark v1.0 完全兼容的同时，增加了开发场景特有的功能。

### 问：我可以同时使用 Idiomark v1.0 和 IdiomarkD 吗？

**答：** 可以！IdiomarkD 要求 Idiomark v1.0+ 并在其之上进行扩展。你可以将核心 Idiomark 功能与 IdiomarkD 功能配合使用。

### 问：Idiomark v2.0 发布后会怎样？

**答：** Idiomark v1.0 将进入 **Superseded** 状态，但继续获得支持。扩展（PEP）会随着自身更新而声明与 v2.0 的兼容性。

### 问：我该如何选择使用哪个版本？

**答：** 使用核心协议最新的 **Stable** 版本（当前为 v1.0）。对于扩展，选择与你的用例匹配的 PEP。

### 问：我可以创建自己的 PEP 吗？

**答：** 当然可以！请遵循 [PEP 提案流程](#how-to-propose-a-new-extension)提交你的扩展以供社区评审。

## 相关文档

- [核心协议规范](./v1/specification.md)
- [PEP 模板](./peps/template.md)
- [贡献指南](../contributing.md)
- [路线图](../roadmap.md)

---

**最后更新：** 2026-02-14  
**状态：** 活文档  
**维护者：** Idiomark 核心团队
