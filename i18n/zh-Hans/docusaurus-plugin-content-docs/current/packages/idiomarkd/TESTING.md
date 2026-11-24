# IdiomarkD 测试指南

针对 IdiomarkD（面向开发者的 Idiomark）实现的全面测试方法。

## 测试策略

### 单元测试

**位置**：`packages/core/src/__tests__/`

| 测试套件 | 用途 | 状态 |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Idiomark → IdiomarkD 的向后兼容性 | ✅ |
| extraction-idiomarkd.test.ts | 从代码样本进行行为分析 | ✅ |
| integration-idiomarkd.test.ts | 平台无关集成 | ✅ |
| scenarios-idiomarkd.test.ts | 行为场景验证 | ✅ |

### 运行测试

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## 集成测试

### HTTP API 测试

IdiomarkD API 服务运行在端口 4000。

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**健康检查：**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Analyze 端点：**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**预期响应：**

- 状态码：200
- 响应体包含 `behavioral`、`confidence`、`sampleCount`、`meta`

**错误场景：**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### Web Playground 测试

1. 启动所有服务：
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. 访问 [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)

3. 测试用例：
   - [ ] 空输入时显示校验错误
   - [ ] 单文件正确分析
   - [ ] 多文件正常工作
   - [ ] 所有标签页均正确展示结果
   - [ ] 导出按钮正常工作
   - [ ] 加载状态正确显示

### 手动测试清单

#### 1. 代码样本提取

- [ ] 从公开仓库提取
- [ ] 从私有仓库提取
- [ ] 使用自定义样本数量提取
- [ ] 按指定文件扩展名提取
- [ ] 排除测试文件提取
- [ ] 验证仓库缺失时的错误处理

#### 2. 行为分析

- [ ] 验证认知风格检测
- [ ] 检查代码结构计算
- [ ] 校验命名约定提取
- [ ] 审查错误处理模式
- [ ] 分析测试方式
- [ ] 检查代码评审风格

#### 3. 档案校验

- [ ] 对照 IdiomarkD schema 校验
- [ ] 检查必需字段齐全
- [ ] 验证置信度分数在 0-1 之间
- [ ] 检查枚举值有效
- [ ] 校验 behavioral 层完整性

#### 4. 编辑器集成

- [ ] **VS Code**：加载档案、检查状态栏、应用转换
- [ ] **Cursor**：加载档案、验证提示注入
- [ ] **Copilot**：检查配置注入（API 受限）

## 场景测试

### 认知风格

| 风格 | 预期代码 | 测试用例 |
|--------|--------------|----------|
| iterative_refinement | 循环式渐进打磨 | ✅ |
| divide_conquer | 模块化函数 | ✅ |
| mvp_first | 先做简单实现 | ✅ |
| spike_first | 实验性原型 | ⏳ |

### 代码结构

| 偏好 | 预期模式 | 测试用例 |
|-----------|----------------|----------|
| 高函数式（0.7+） | `.map()`、`.filter()` | ✅ |
| 低函数式（0.3-） | for 循环 | ✅ |
| 短函数（`<20`） | 单一职责函数 | ✅ |

### 命名约定

| 约定 | 变量 | 类型 | 常量 |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### 错误处理

| 哲学 | 模式 | 测试用例 |
|-----------|---------|----------|
| graceful_degradation | try-catch 并返回 | ✅ |
| fail_fast | 前置校验立即抛出 | ✅ |
| defensive | 处处空值检查 | ⏳ |

### 测试方式

| 性情 | 预期模式 | 测试用例 |
|------------|----------------|----------|
| pragmatic_not_zealous | 核心路径测试 | ✅ |
| tdd_zealot | 带 mock 的全覆盖 | ✅ |
| exploratory | 开发过程中随手测试 | ⏳ |

## 验收标准

### 测试通过

- ✅ 所有测试通过
- ✅ 置信度分数合理（> 0.5）
- ✅ 行为维度与人工检查结果一致
- ✅ 档案校验无错误

### 需要排查

- ⚠️ 置信度低（`< 0.5`）
- ⚠️ 样本之间模式不一致
- ⚠️ 档案有效但测试失败

## 真实开发者验证

### 准备

1. **制定测试计划**
   - 定义测试场景
   - 准备测试仓库
   - 设定成功标准

2. **招募测试者**
   - 目标 3-5 名开发者
   - 经验水平各异
   - 涵盖不同技术方向

3. **生成初始档案**
   - 从公开代码提取
   - 创建 IdiomarkD 文件
   - 记录置信度水平

4. **开展研究**
   - 2 周测试周期
   - 每日反馈机制
   - 每周复盘

5. **分析结果**
   - 对比生成结果与预期
   - 收集定性反馈
   - 记录偏差

### 成功指标

- ✅ "生成的代码像我自己写的" > 80%
- ✅ 行为偏好准确率 > 70%
- ✅ 愿意在生产中使用 > 60%
- ✅ 总体满意度 > 3.5/5

## 问题跟踪

记录测试过程中发现的问题：

| 问题 | 严重度 | 描述 | 解决方式 |
|-------|----------|-------------|----------|
| 置信度低 | 高 | 样本太少 | 增加样本数量 |
| 模式错误 | 中 | 分析出错 | 检查算法 |
| 校验错误 | 低 | schema 不匹配 | 更新校验器 |
| 性能 | 高 | 提取缓慢 | 优化 AST |

## 测试数据

### 样本仓库

用于测试：

**公开仓库**：
- https://github.com/torvalds/linux - C，规模中等
- https://github.com/torvalds/typescript - TypeScript，规模大
- https://github.com/vitejs/vite - 现代模式
- https://github.com/facebook/react - 热门框架

**测试账号**：
- 创建专用的 GitHub 测试账号
- 使用测试仓库以避免冲突

## 持续集成

加入 CI/CD 流水线：

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
