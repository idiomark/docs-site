# Idiomark Cloud - Guide développeur

Documentation technique pour étendre et maintenir Idiomark Cloud.

## Aperçu de l'architecture

### Stack frontend

| Technologie | Objectif |
|------------|---------|
| Next.js 14 | Framework React avec App Router |
| TypeScript | Sûreté des types |
| Tailwind CSS | Style (correspond au site principal) |
| Lucide React | Icônes |

### Structure des fichiers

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

### Composants clés

#### Layout (`layout.tsx`)

Fournit :
- barre de navigation avec état actif
- texture de superposition grain
- fonctionnalité de déconnexion

```tsx
// Navigation items configuration
const navItems = [
  { href: '/cloud', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/cloud/profile', label: 'Profile', icon: User },
  { href: '/cloud/account', label: 'Account', icon: Settings },
]
```

## Ajouter une nouvelle page {#adding-a-new-page}

1. Créez le répertoire : `web/app/cloud/new-page/`
2. Créez `page.tsx` :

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

3. Ajoutez-la à la navigation dans `layout.tsx`

## Patrons de conception {#design-patterns}

### En-têtes de section

```tsx
<div className="flex items-center gap-3 mb-6">
  <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-primary/60">
    Section Name
  </span>
  <div className="flex-1 h-px bg-border/50" />
</div>
```

### Cartes/encadrés

```tsx
<div className="border border-border/50 bg-card/50 p-6">
  {/* Content */}
</div>
```

### Dispositions en grille

```tsx
<div className="grid md:grid-cols-3 gap-px bg-border/50">
  <div className="bg-background p-6">Item 1</div>
  <div className="bg-background p-6">Item 2</div>
  <div className="bg-background p-6">Item 3</div>
</div>
```

### Boutons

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

## Connexion à l'API

### Récupération de données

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

### Avec React Query (recommandé)

```tsx
import { useQuery } from '@tanstack/react-query'

function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => fetch('/api/v1/profiles').then(r => r.json()),
  })
}
```

## Gestion de l'état

### État local

```tsx
const [showRawJson, setShowRawJson] = useState(false)
const [deleteConfirmText, setDeleteConfirmText] = useState('')
```

### État d'URL

Pour un état partageable (onglets, filtres, etc.), utilisez les paramètres d'URL :

```tsx
import { useSearchParams } from 'next/navigation'

const searchParams = useSearchParams()
const tab = searchParams.get('tab') || 'overview'
```

## Tests

### Tests unitaires

```bash
cd web && pnpm test cloud
```

### Tests E2E

```bash
cd web && pnpm e2e cloud
```

## Considérations de performance

1. **Utilisez `'use client'` avec parcimonie** - uniquement sur les pages nécessitant de l'interactivité
2. **Chargez paresseusement les composants lourds** :
   ```tsx
   const HeavyChart = dynamic(() => import('./HeavyChart'), { ssr: false })
   ```
3. **Animatez avec CSS** - utilisez les classes Tailwind, pas des animations JS
4. **Optimisation des images** - utilisez le composant `<Image>` de Next.js

## Dépannage

### Problèmes courants

| Problème | Solution |
|---------|----------|
| Les styles ne s'appliquent pas | Vérifiez que Tailwind scanne le fichier |
| Décalage d'hydratation | Assurez un rendu initial identique serveur/client |
| La navigation active n'est pas surlignée | Vérifiez que `usePathname()` fonctionne |

### Mode debug

Ajoutez temporairement à n'importe quelle page :

```tsx
{process.env.NODE_ENV === 'development' && (
  <pre className="font-mono text-xs bg-muted p-4">
    {JSON.stringify(data, null, 2)}
  </pre>
)}
```
