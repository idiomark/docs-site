# Idiomark Cloud - 개발자 가이드

Idiomark Cloud를 확장하고 유지보수하기 위한 기술 문서입니다.

## 아키텍처 개요

### 프론트엔드 스택

| 기술 | 용도 |
|------------|---------|
| Next.js 14 | App Router를 갖춘 React 프레임워크 |
| TypeScript | 타입 안전성 |
| Tailwind CSS | 스타일링 (메인 사이트와 동일) |
| Lucide React | 아이콘 |

### 파일 구조

```
web/app/cloud/
├── layout.tsx          # Shared layout with nav
├── page.tsx            # Dashboard/Signup
├── profile/
│   └── page.tsx        # Profile viewer
├── account/
│   └── page.tsx        # Account management
└── cloud-theme.css     # Minimal CSS overrides
```

### 핵심 컴포넌트

#### 레이아웃 (`layout.tsx`)

제공하는 기능:
- 활성 상태 표시가 있는 탐색 모음
- 그레인 오버레이 텍스처
- 로그아웃 기능

```tsx
// Navigation items configuration
const navItems = [
  { href: '/cloud', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cloud/profile', label: 'Profile', icon: User },
  { href: '/cloud/account', label: 'Account', icon: Settings },
]
```

## 새 페이지 추가하기 {#adding-a-new-page}

1. 디렉터리 생성: `web/app/cloud/new-page/`
2. `page.tsx` 생성:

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

3. `layout.tsx`의 탐색에 추가

## 디자인 패턴 {#design-patterns}

### 섹션 헤더

```tsx
<div className="flex items-center gap-3 mb-6">
  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-primary/60">
    Section Name
  </span>
  <div className="flex-1 h-px bg-border/50" />
</div>
```

### 카드/박스

```tsx
<div className="border border-border/50 bg-card/50 p-6">
  {/* Content */}
</div>
```

### 그리드 레이아웃

```tsx
<div className="grid md:grid-cols-3 gap-px bg-border/50">
  <div className="bg-background p-6">Item 1</div>
  <div className="bg-background p-6">Item 2</div>
  <div className="bg-background p-6">Item 3</div>
</div>
```

### 버튼

```tsx
// Primary action
<button className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-mono text-sm uppercase tracking-wider px-6 py-3 hover:bg-primary/90 transition-colors">
  <Icon className="w-4 h-4" />
  Button Text
</button>

// Secondary/outline
<button className="p-3 border border-border/50 bg-card/50 hover:border-primary/50 transition-colors">
  <Icon className="w-4 h-4 text-muted-foreground" />
</button>
```

## API 연결

### 데이터 가져오기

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

### React Query 사용 (권장)

```tsx
import { useQuery } from '@tanstack/react-query'

function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => fetch('/api/v1/profiles').then(r => r.json()),
  })
}
```

## 상태 관리

### 로컬 상태

```tsx
const [showRawJson, setShowRawJson] = useState(false)
const [deleteConfirmText, setDeleteConfirmText] = useState('')
```

### URL 상태

공유 가능한 상태(탭, 필터 등)에는 URL 파라미터를 사용하세요:

```tsx
import { useSearchParams } from 'next/navigation'

const searchParams = useSearchParams()
const tab = searchParams.get('tab') || 'overview'
```

## 테스트

### 유닛 테스트

```bash
cd web && pnpm test cloud
```

### E2E 테스트

```bash
cd web && pnpm e2e cloud
```

## 성능 고려사항

1. **`'use client'`는 절제해서 사용** - 인터랙티브 기능이 필요한 페이지에만 사용
2. **무거운 컴포넌트는 지연 로딩**:
   ```tsx
   const HeavyChart = dynamic(() => import('./HeavyChart'), { ssr: false })
   ```
3. **CSS로 애니메이션 구현** - JS 애니메이션 대신 Tailwind 클래스 사용
4. **이미지 최적화** - Next.js `<Image>` 컴포넌트 사용

## 문제 해결

### 일반적인 문제

| 문제 | 해결 방법 |
|---------|----------|
| 스타일이 적용되지 않음 | Tailwind가 해당 파일을 스캔하는지 확인 |
| Hydration 불일치 | 서버/클라이언트가 초기 렌더링에서 동일한 결과를 내는지 확인 |
| 활성 탐색 항목이 강조되지 않음 | `usePathname()`이 동작하는지 확인 |

### 디버그 모드

임시로 아무 페이지에나 추가하세요:

```tsx
{process.env.NODE_ENV === 'development' && (
  <pre className="font-mono text-xs bg-muted p-4">
    {JSON.stringify(data, null, 2)}
  </pre>
)}
```
