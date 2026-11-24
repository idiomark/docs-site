---
title: B2B 用例
sidebar_label: B2B 用例
sidebar_position: 1
tags: [b2b, use-cases, research, business]
status: published
last_updated: 2026-02-12
---

# B2B 用例：Idiomark 通用身份协议

**日期：** 2026-02-12
**状态：** 研究与构想
**背景：** 头脑风暴类 Idiomark 通用数字身份/个性协议的 B2B 应用

## 概述

本文档探讨企业对企业（B2B）用例 —— 个性画像与数字身份数据如何为公司创造价值。核心前提：各类服务之所以集成，是因为它们想要更好的用户数据，以及交付更个性化、更有效体验的能力。

## 用例分类

### 1. 客户体验与支持

**概念：** 以每位客户偏好的沟通风格作出回应。

| 客户类型 | 回应风格 |
|---------------|----------------|
| 正式、注重细节 | 全面、结构化、含完整上下文的回应 |
| 随意、简短 | 友好、简洁的回应 |
| 技术型 | 规格与细节，极少废话 |
| 情绪型 | 有同理心、温暖的沟通 |

**目标客户：**
- 拥有支持团队的 SaaS 公司
- 高接触支持的电商
- 电信、银行、保险

**价值主张：**
- 更高的 CSAT/NPS 分数
- 更快的解决时间
- 更少的升级工单
- 更低的支持成本（首次接触解决率提升）

**营收模式：**
- 按客服坐席定价
- 按客户画像数量分层
- 大型支持组织的企业授权

### 2. 销售与营收增长

**概念：** 为销售代表提供关于潜在客户沟通偏好的情报，以改进推介方式。

**示例适配：**
```
Prospect is direct, data-driven     → Lead with metrics, ROI case studies
Prospect is relationship-focused    → Lead with trust, testimonials, connection
Prospect is skeptical, detailed     → Lead with documentation, implementation details
```

**目标客户：**
- B2B 销售工具（Outreach、Salesloft）
- CRM 平台（Salesforce、HubSpot）
- 销售培训公司

**价值主张：**
- 更高的转化率
- 更短的销售周期
- 更好的销售管线预测

**营收模式：**
- CRM 平台集成费
- 按潜在客户查询计费
- 企业级 API 访问

### 3. 营销与内容个性化

**概念：** 以与每个人产生共鸣的语气和风格传递营销信息。

**应用：**
- **邮件营销活动：** 按个性分群，调整文案（俏皮 vs 专业 vs 权威）
- **广告定向：** 超越标准人口统计定向的个性心理画像定向
- **内容分发：** 按用户偏好提供内容格式

**目标客户：**
- 营销自动化平台
- 广告技术公司
- 内容个性化工具

**价值主张：**
- 更高的互动率
- 更好的点击率
- 更低的获客成本

**营收模式：**
- 按 CPM 计费的个性数据增补
- 集成授权
- 企业数据合作

### 4. 电商与零售

**概念：** 基于沟通与决策风格个性化购物体验。

**应用：**
```
Product descriptions:
- Technical buyer  → Specs, comparisons, technical details
- Emotional buyer  → Lifestyle, feelings, social proof
- Value buyer      → Price, deals, utility
```

推荐：
不只是"和你相似的人买了这个"
而是"和你沟通风格相近的人喜欢这个"
```

**目标客户：**
- 电商平台
- D2C 品牌
- 推荐引擎公司

**价值主张：**
- 更高的转化率
- 更低的退货率（产品匹配更佳）
- 更高的平均订单价值

**营收模式：**
- 按转化提升分成
- 按访客增补计费
- 企业集成

### 5. AI 与智能体平台（推荐的首要切入点）

**概念：** 让企业部署在所有触点上保持品牌一致的 AI 智能体。

**工作流：**
```
1. Company uploads:
   - Support tickets/emails
   - Website copy
   - Marketing materials

2. System extracts:
   - Tone (friendly, professional, witty, formal)
   - Patterns (sentence length, jargon, emoji policy)
   - Values (what they emphasize: speed, quality, care)
   - Knowledge areas (technical depth, product expertise)

3. Output: brand-name.idiomark.json

4. Company integrates to:
   - Zendesk bot
   - Intercom AI
   - Custom GPTs
   - All agents sound like brand
```

**目标客户：**
- AI 智能体平台
- 客服自动化
- 对话式 AI 工具

**价值主张：**
- 大规模的品牌一致性
- 更快的机器人部署
- 更好的客户对 AI 的接受度
- 防止"通用 AI"损害品牌

**营收模式：**
- 品牌声音提取 $299/月
- 更新 $99/月
- 企业版：白标、API 访问、定制定价

### 6. 人力资源与招聘（伦理复杂）

**概念：** 通过理解沟通与认知风格，帮助团队构建均衡的人员构成。

**应用：**
```
Team analysis:
- Too many agreeable people?  → Look for candidates who can push back
- Missing detail-oriented voices? → Prioritize thorough communicators
- Need outward-facing energy? → Seek extraverted, social communicators
```

**目标客户：**
- ATS 平台（Greenhouse、Lever）
- 招聘工具
- HR 科技

**价值主张：**
- 更好的文化契合
- 更低的流失率
- 更多元的团队（按认知风格而非人口统计特征）

**营收模式：**
- 按职位发布计费
- 团队分析套餐
- 企业 HR 平台授权

**⚠️ 注意：** 这是伦理上最受争议的类别。歧视问题是真实存在的。需要谨慎实现，且很可能面临监管审查。

### 7. 交友与社交平台

**概念：** 基于沟通风格兼容性匹配用户，而不只是人口统计特征和照片。

**应用：**
```
Beyond standard matching:
- "You both use humor in same way"
- "You both prefer direct communication"
- "Shared values based on language patterns"
```

**目标客户：**
- 交友应用
- 社交网络平台
- 社区平台

**价值主张：**
- 更好的匹配质量
- 更高的成功率
- 相对竞争对手的差异化

**营收模式：**
- 按匹配增强计费
- 面向用户的高级功能
- 平台授权

### 8. 教育与 EdTech

**概念：** 使教学交付方式适配个体的学习沟通偏好。

**应用：**
```
Learning style detection:
- Abstract vs concrete examples
- Visual vs verbal preferences
- Incremental vs big-picture learners
- Adaptive content delivery
```

**目标客户：**
- EdTech 平台
- LMS 提供商
- 家教/辅导平台

**价值主张：**
- 更好的学习成果
- 更高的完课率
- 大规模个性化

**营收模式：**
- 按学生授权
- 平台集成费
- 机构合同

### 9. 医疗健康沟通

**概念：** 以每位患者偏好的沟通风格传递健康信息。

**应用：**
```
Patient communication:
- Wants all details, risks, options  → Comprehensive information
- Wants "just tell me what to do"    → Clear, directive communication
- Needs emotional support           → Warm, empathetic framing
```

**目标客户：**
- 远程医疗平台
- 患者参与系统
- 健康科技

**价值主张：**
- 更好的健康结果（依从性提升）
- 更高的患者满意度
- 更低的再入院率

**营收模式：**
- 按患者授权
- 平台集成
- 医疗系统合同

## 优先级排序：最强的 B2B 切入点

| 排名 | 用例 | 为什么强 | 上市时间 |
|------|----------|-----------------|----------------|
| **1** | AI/智能体品牌声音 | 市场火热、ROI 清晰、需求即时 | 3-6 个月 |
| **2** | 客户支持 | 指标可测量、价值已验证 | 6-9 个月 |
| **3** | 销售个性化 | 直接影响营收 | 6-12 个月 |
| **4** | 营销个性化 | 市场大、有差异化 | 9-12 个月 |
| 5 | 电商 | 不错但拥挤 | 12+ 个月 |
| 6 | 教育 | 销售周期更长 | 12+ 个月 |
| 7 | 医疗健康 | 监管复杂 | 18+ 个月 |
| 8 | 交友/社交 | 小众 | 不定 |
| 9 | 人力资源/招聘 | 伦理/监管风险 | 🔴 谨慎 |

## 建议的上市策略：AI 品牌声音优先

**为什么这是最强的切入点：**

1. **市场时机：** AI 智能体正在爆发；每家公司都想部署它们
2. **清晰的痛点：** 公司非常害怕"通用 AI"损害自己的品牌
3. **简单的价值主张：** "给我们你的内容 → 得到你的品牌个性 → 部署到所有地方"
4. **伦理复杂度低：** 数据是它们自己的，品牌也是它们自己的
5. **自然的扩张：** 一旦有了品牌 Idiomark，它们也会想要客户的 Idiomark 文件

**MVP 话术：**
```
"Upload your support emails and website copy.
In 1 hour, get your Brand Idiomark file.
Plug it into any AI platform.
All your agents sound like you."
```

**定价：**
- 免费：生成一次品牌个性
- Pro：$299/月，含持续更新 + API 访问
- 企业版：定制，提供白标选项

## 待决问题

- [ ] 品牌声音先打哪个垂直行业？（SaaS、电商、服务业？）
- [ ] 是自建智能体平台，还是与现有平台集成？
- [ ] 如何衡量"品牌声音准确度"？
- [ ] 品牌提取的最小可行产品是什么？
- [ ] 人力资源/招聘用例的监管考量

## 相关文档

- [PRD](../prd.md) - 产品需求文档
- [服务目录](../service-catalog.md) - 服务目录
