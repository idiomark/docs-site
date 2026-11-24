---
title: Idiomark 扩展
sidebar_label: 扩展概览
description: 已实现的 Idiomark 扩展的用户指南
---

# Idiomark 扩展

扩展是 **已实现** 的 Idiomark 增强功能，针对特定用例扩展核心协议。每个扩展都有自己的用户指南、API 参考和示例。

:::info PEP 与扩展的区别

- **PEP** = 提出该扩展的治理文档（参见 [PEP](/whitepaper/peps)）
- **扩展** = 你实际使用的已实现功能（本章节）

:::

## 可用扩展

| 扩展 | PEP | 状态 | 说明 |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ 已定稿 | 面向 GitHub/Twitter 的病毒式人格铸造工具 |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ 活跃 | 从代码样本进行开发者行为分析 |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 草案 | 医疗健康扩展（患者沟通） |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 草案 | 数据分析扩展（时序追踪） |

## 使用扩展

扩展是模块化的，可以在同一个 Idiomark 档案中组合使用：

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### 优雅降级

不支持某个特定扩展的工具应当：

1. 正常解析核心 Idiomark 字段
2. 忽略未知的扩展字段
3. 在没有该扩展数据的情况下正常工作

## 扩展生命周期

| 阶段 | 状态 | 位置 |
|-------|--------|----------|
| 想法 | PEP 草案 | `whitepaper/peps/pep-XXXX.md` |
| 已批准 | PEP 定稿 | `whitepaper/peps/pep-XXXX.md` |
| 已实现 | 活跃 | `extensions/{name}/` 或 `docs/{name}/` |
| 已弃用 | 已撤回 | 在 PEP 索引中标记 |

## 创建扩展

1. **提案** - 在 `whitepaper/peps/` 中创建 PEP
2. **构建** - 在 `packages/` 中实现扩展
3. **文档** - 在 `extensions/{name}/` 或 `docs/{name}/` 中添加用户指南
4. **发布** - 更新侧边栏并发布

## 相关内容

- [PEP 概览](/whitepaper/peps) - 治理与规范
- [服务目录](/service-catalog) - 运行各项服务
- [API 参考](/api-reference) - 核心 API 文档
