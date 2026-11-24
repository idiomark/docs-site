# Idiomark Cloud - 开发者指南

关于扩展和维护 Idiomark Cloud 的技术文档。

## 架构概览

### 前端技术栈

| 技术 | 用途 |
|------------|---------|
| Next.js 14 | 带 App Router 的 React 框架 |
| TypeScript | 类型安全 |
| Tailwind CSS | 样式（与主站一致） |
| Lucide React | 图标 |

### 文件结构

```
web/app/cloud/
├── layout.tsx          # 带导航的共享布局
├── page.tsx            # 仪表盘/注册
├── profile/
│   └── page.tsx        # 画像查看器
├── account/
│   └── page.tsx        # 账号管理
└── cloud-theme.css     # 最小化 CSS 覆盖
```

### 关键组件

#### 布局（`layout.tsx`）

提供：
- 带激活状态高亮的导航栏
- 颗粒质感叠层
- 退出登录功能

```tsx
// 导航项配置
const navItems = [
  { href: '/cloud', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cloud/profile', label: 'Profile', icon: User },
  { href: '/cloud/account', label: 'Account', icon: Settings },
]
```

## 新增页面 {#adding-a-new-page}

1. 创建目录：`web/app/cloud/new-page/`
2. 创建 `page.tsx`：

```tsx
'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export default function NewPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(timer)
  }, [])

  return (
    <div className="relative">
      <div className="absolute inset-0 archive-grid opacity-30" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
        <div className={cn(
          "transition-all duration-700",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          {/* Content here */}
        </div>
      </div>
    </div>
  )
}
```

3. 添加到 `layout.tsx` 的导航中

## 设计模式 {#design-patterns}

### 区块标题

```tsx
<div className="flex items-center gap-3 mb-6">
  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-primary/60">
    Section Name
  </span>
  <div className="flex-1 h-px bg-border/50" />
</div>
```

### 卡片/盒子

```tsx
<div className="border border-border/50 bg-card/50 p-6">
  {/* Content */}
</div>
```

### 网格布局

```tsx
<div className="grid md:grid-cols-3 gap-px bg-border/50">
  <div className="bg-background p-6">Item 1</div>
  <div className="bg-background p-6">Item 2</div>
  <div className="bg-background p-6">Item 3</div>
</div>
```

### 按钮

```tsx
// 主要操作
<button className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-wider px-6 py-3 hover:bg-primary/90 transition-colors">
  <Icon className="w-4 h-4" />
  Button Text
</button>

// 次要/描边
<button className="p-3 border border-border/50 bg-card/50 hover:border-primary/50 transition-colors">
  <Icon className="w-4 h-4 text-muted-foreground" />
</button>
```

## 连接 API

### 获取数据

```tsx
useEffect(() => {
  async function fetchData() {
    try {
      const response = await fetch('/api/v1/profiles', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
      const data = await response.json()
      setProfile(data)
    } catch (error) {
      console.error('Failed to fetch:', error)
    }
  }
  fetchData()
}, [token])
```

### 使用 React Query（推荐）

```tsx
import { useQuery } from '@tanstack/react-query'

function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => fetch('/api/v1/profiles').then(r => r.json()),
  })
}
```

## 状态管理

### 本地状态

```tsx
const [showRawJson, setShowRawJson] = useState(false)
const [deleteConfirmText, setDeleteConfirmText] = useState('')
```

### URL 状态

对于可分享的状态（如标签页、过滤器），使用 URL 参数：

```tsx
import { useSearchParams } from 'next/navigation'

const searchParams = useSearchParams()
const tab = searchParams.get('tab') || 'overview'
```

## 测试

### 单元测试

```bash
cd web && pnpm test cloud
```

### E2E 测试

```bash
cd web && pnpm e2e cloud
```

## 性能考量

1. **谨慎使用 `'use client'`** - 仅在需要交互性的页面上使用
2. **懒加载重量级组件**：
   ```tsx
   const HeavyChart = dynamic(() => import('./HeavyChart'), { ssr: false })
   ```
3. **用 CSS 做动画** - 使用 Tailwind 类，而非 JS 动画
4. **图片优化** - 使用 Next.js 的 `<Image>` 组件

## 故障排查

### 常见问题

| 问题 | 解决方案 |
|---------|----------|
| 样式未生效 | 检查 Tailwind 是否扫描了该文件 |
| 水合（hydration）不匹配 | 确保服务端/客户端首次渲染一致 |
| 导航激活项未高亮 | 检查 `usePathname()` 是否正常工作 |

### 调试模式

临时添加到任意页面：

```tsx
{process.env.NODE_ENV === 'development' && (
  <pre className="font-mono text-xs bg-muted p-4">
    {JSON.stringify(data, null, 2)}
  </pre>
)}
```
