# Idiomark Cloud – Entwicklerleitfaden

Technische Dokumentation zum Erweitern und Warten von Idiomark Cloud.

## Architekturübersicht

### Frontend-Stack

| Technologie | Zweck |
|------------|---------|
| Next.js 14 | React-Framework mit App Router |
| TypeScript | Typsicherheit |
| Tailwind CSS | Styling (entspricht der Hauptwebsite) |
| Lucide React | Icons |

### Dateistruktur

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

### Zentrale Komponenten

#### Layout (`layout.tsx`)

Bietet:
- Navigationsleiste mit aktivem Zustand
- Grain-Overlay-Textur
- Abmeldefunktion

```tsx
// Navigation items configuration
const navItems = [
  { href: '/cloud', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cloud/profile', label: 'Profile', icon: User },
  { href: '/cloud/account', label: 'Account', icon: Settings },
]
```

## Neue Seite hinzufügen {#adding-a-new-page}

1. Verzeichnis anlegen: `web/app/cloud/new-page/`
2. `page.tsx` erstellen:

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

3. In der Navigation in `layout.tsx` hinzufügen

## Design-Muster {#design-patterns}

### Abschnitts-Header

```tsx
<div className="flex items-center gap-3 mb-6">
  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-primary/60">
    Section Name
  </span>
  <div className="flex-1 h-px bg-border/50" />
</div>
```

### Karten/Boxen

```tsx
<div className="border border-border/50 bg-card/50 p-6">
  {/* Content */}
</div>
```

### Grid-Layouts

```tsx
<div className="grid md:grid-cols-3 gap-px bg-border/50">
  <div className="bg-background p-6">Item 1</div>
  <div className="bg-background p-6">Item 2</div>
  <div className="bg-background p-6">Item 3</div>
</div>
```

### Schaltflächen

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

## Anbindung an die API

### Daten abrufen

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

### Mit React Query (empfohlen)

```tsx
import { useQuery } from '@tanstack/react-query'

function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => fetch('/api/v1/profiles').then(r => r.json()),
  })
}
```

## Zustandsverwaltung

### Lokaler Zustand

```tsx
const [showRawJson, setShowRawJson] = useState(false)
const [deleteConfirmText, setDeleteConfirmText] = useState('')
```

### URL-Zustand

Für teilbare Zustände (z. B. Tabs, Filter) URL-Parameter verwenden:

```tsx
import { useSearchParams } from 'next/navigation'

const searchParams = useSearchParams()
const tab = searchParams.get('tab') || 'overview'
```

## Testing

### Unit-Tests

```bash
cd web && pnpm test cloud
```

### E2E-Tests

```bash
cd web && pnpm e2e cloud
```

## Leistungs­aspekte

1. **`'use client'` sparsam einsetzen** – nur auf Seiten, die Interaktivität benötigen
2. **Schwere Komponenten lazy laden**:
   ```tsx
   const HeavyChart = dynamic(() => import('./HeavyChart'), { ssr: false })
   ```
3. **Mit CSS animieren** – Tailwind-Klassen verwenden, keine JS-Animationen
4. **Bildoptimierung** – die Next.js-Komponente `<Image>` verwenden

## Fehlerbehebung

### Häufige Probleme

| Problem | Lösung |
|---------|----------|
| Styles werden nicht angewendet | prüfen, ob Tailwind die Datei scannt |
| Hydration-Mismatch | sicherstellen, dass Server/Client anfangs identisch rendern |
| aktive Navigation wird nicht hervorgehoben | prüfen, ob `usePathname()` funktioniert |

### Debug-Modus

Vorübergehend zu einer beliebigen Seite hinzufügen:

```tsx
{process.env.NODE_ENV === 'development' && (
  <pre className="font-mono text-xs bg-muted p-4">
    {JSON.stringify(data, null, 2)}
  </pre>
)}
```
