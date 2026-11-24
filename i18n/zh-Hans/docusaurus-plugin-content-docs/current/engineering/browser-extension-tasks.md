# Idiomark 浏览器扩展 - 剩余任务

## ✅ 已完成（仅本地） {#complete-local-only}
- [x] 平台检测（ChatGPT、Claude、Perplexity）
- [x] 本地档案存储（chrome.storage.local）
- [x] 人格提示词构建
- [x] 通过 content script 注入档案
- [x] 可视化指示器（活跃档案徽标）
- [x] 附带示例档案
- [x] SPA 导航处理

## 🚧 缺失组件 {#missing-components}

### 高优先级 {#high-priority}

#### 1. Idiomark 云端 API 后端 {#1-idiomark-cloud-api-backend}
**状态：** 受阻于外部 API 部署
**文件：** 无（新服务）
**工作量：** 2-3 天

**所需端点：**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**技术栈：** Fastify/Express + PostgreSQL + Redis

---

#### 2. 真实加密（Libsodium） {#2-real-encryption-libsodium}
**状态：** 仅为模板
**文件：** `packages/browser-extension/src/services/cloud-api.ts`
**工作量：** 1 天

**当前：**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**所需：**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. X（Twitter）平台支持 {#3-x-twitter-platform-support}
**状态：** 未开始
**文件：** 需要创建 `src/content-scripts/x.ts`
**工作量：** 4-6 小时

**平台特性：**
- 推文编辑器注入（非聊天界面）
- 字数限制处理（280 字符）
- 话题标签插入逻辑
- 不同的 UI 选择器（Grok 集成）

---

#### 4. Copilot 平台支持 {#4-copilot-platform-support}
**状态：** 未开始
**文件：** 需要创建 `src/content-scripts/copilot.ts`
**工作量：** 4-6 小时

**平台特性：**
- Bing 聊天集成
- Microsoft 账户 OAuth
- 不同的会话上下文结构

---

### 中优先级 {#medium-priority}

#### 5. 档案编辑器 UI {#5-profile-editor-ui}
**状态：** 仅为模板（popup.html 已存在但很简陋）
**文件：** `src/popup.ts`、`src/popup.html`、`src/popup.css`
**工作量：** 3-5 天

**所需功能：**
- 实时人格滑块（语气、正式度、幽默等）
- 生成提示词的实时预览
- 可视化特质构建器
- 常用 emoji 选择器
- 知识领域编辑器
- 价值观情感倾向编辑器

---

#### 6. 使用分析 {#6-usage-analytics}
**状态：** 未开始
**文件：** `packages/browser-extension/src/services/analytics.ts`
**工作量：** 2-3 天

**需要追踪的事件：**
- 档案注入事件
- 平台使用情况（哪些平台使用最多）
- 错误率
- 同步成功/失败
- 档案创建/删除

**隐私：** 匿名、仅本地（不向服务器发送用户数据）

---

### 低优先级（锦上添花） {#low-priority}

#### 7. 档案分享/导出 {#7-profile-sharing-export}
**状态：** 未开始
**工作量：** 2-3 天

**功能：**
- 将档案导出为 .idiomark 文件
- 复制分享链接到剪贴板
- 供移动端导入的二维码
- 公开/私有档案开关

---

#### 8. Chrome Web Store 发布 {#8-chrome-web-store-publish}
**状态：** 尚未就绪
**工作量：** 1 周

**检查清单：**
- [ ] 创建商店页面（截图、描述）
- [ ] 支付 $5 开发者费用
- [ ] 隐私政策页面
- [ ] 服务条款
- [ ] 提交审核
- [ ] 处理审核流程

---

## 建议的 Agent 分工 {#recommended-agent-assignment}

**Agent 1：云端 API 后端**（general-purpose agent）
- 构建 Fastify/Express API 服务器
- 实现全部端点
- PostgreSQL schema 搭建
- Redis 缓存层
- OAuth 令牌处理

**Agent 2：X 平台 content script**（general-purpose agent）
- 创建 `src/content-scripts/x.ts`
- 实现推文编辑器检测
- 字数限制处理
- 话题标签/提及逻辑
- 在 Grok 界面中测试注入

**Agent 3：Libsodium 加密**（general-purpose agent）
- 用真实加密替换 base64 编码
- 生成密钥对
- 加密/解密档案
- 与云端 API 客户端集成

---

## 执行顺序 {#execution-order}

1. **启动 Agent 1**（云端 API）- 受阻于 Agent 2 与 3（分享功能需要加密 + API）
2. **启动 Agent 2**（X 平台）- 相互独立
3. **启动 Agent 3**（加密）- 待 Agent 1 的 API 端点就绪后进行

---

## 时间估算 {#time-estimate}

| 任务 | 工作量 | 依赖 |
|-------|----------|--------------|
| 云端 API 后端 | 2-3 天 | 无 |
| X 平台支持 | 4-6 小时 | 无 |
| Libsodium 加密 | 1 天 | 云端 API（用于测试） |
| **关键路径总计** | **约 5-7 天** | |

---

*可以启动 agent 了。你想先从哪一个开始？*
