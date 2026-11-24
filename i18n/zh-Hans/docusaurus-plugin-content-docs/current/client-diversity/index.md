---
sidebar_position: 1
title: 客户端多样性
description: 用任何编程语言构建 Idiomark 客户端
---

# 客户端多样性

Idiomark 为多语言、多实现的生态而设计。本章节涵盖用任何编程语言构建合规客户端所需的全部内容。

## 为什么客户端多样性很重要？

客户端多样性对健康的协议生态至关重要：

- **去中心化**：多个独立实现避免单点故障
- **韧性**：某个客户端的 bug 不会影响所有用户
- **创新**：不同团队可以尝试不同的方案
- **信任**：用户可以选择符合自身价值观和需求的客户端

## 快速开始

### 1. 获取 Schema

权威的 JSON Schema 定义位于 `spec/` 目录：

```
spec/
├── v1/
│   └── idiomark.schema.json      # Stable V1 schema
├── v2/
│   └── idiomark-v2.schema.json   # Experimental V2 schema
└── README.md
```

### 2. 校验文件

```javascript
import Ajv from 'ajv';
import schema from './spec/v1/idiomark.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(idiomarkFile)) {
  console.log('Valid Idiomark file');
} else {
  console.log('Errors:', validate.errors);
}
```

### 3. 运行一致性测试

```bash
cd conformance/runners/typescript
pnpm install
pnpm test
```

## 文档章节

### [协议规范](/format)

Idiomark 文件格式的逐字段详细文档，包括：
- 类型定义
- 必需字段与可选字段
- 校验规则
- 多语言示例

### 一致性测试

如何对照官方测试套件校验你的实现：
- 测试向量格式
- 运行一致性套件
- 创建你自己的测试运行器

### 认证计划

让你的实现获得官方认证：
- 认证等级（青铜、白银、黄金）
- 提交流程
- 已认证客户端注册表

### 实现指南

构建 Idiomark 客户端的分步指南：
- 各语言示例
- 最佳实践
- 常见陷阱

## 当前已认证客户端

| 实现 | 语言 | 等级 | 仓库 |
|---------------|----------|-------|------------|
| @idiomark/core | TypeScript | 官方 | [GitHub](https://github.com/idiomark/idiomarkengine) |

完整的已认证实现注册表即将推出。

## 开始使用

1. 阅读[规范](/format)
2. 按照实现指南操作
3. 运行一致性套件
4. 获得认证
