# PEPs — Protocoles d'extension Idiomark

Les PEPs sont des protocoles d'extension qui étendent le cœur d'Idiomark pour des cas d'usage spécifiques.

## Qu'est-ce qu'un PEP ?

Un PEP (Idiomark Enhancement Proposal) est un module spécialisé qui :
- Étend Idiomark pour un domaine ou un cas d'usage spécifique
- Possède son propre serveur API (pour l'isolation)
- Utilise le paquet core `@idiomark/core`
- Peut être activé/désactivé indépendamment

## PEPs actuels

| PEP | Port | Objectif | Statut |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | Radios de personnalité sur les réseaux sociaux | ✅ En ligne |
| **IdiomarkD** | 4000 | Analyse de code pour développeurs | ✅ En ligne |

## Idiomark-Fun

**Objectif :** générer des radios de personnalité divertissantes à partir des données des réseaux sociaux.

**Accès :**
- Web : [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API : `http://localhost:3002`

**Exemple :**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**Documentation :** [Livre blanc Idiomark-Fun](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**Objectif :** analyser les schémas comportementaux des développeurs à partir d'échantillons de code.

**Accès :**
- Web : [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API : `http://localhost:4000`

**Exemple :**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**Documentation :** [Documentation IdiomarkD](/idiomarkd)

## Architecture {#architecture}

```
┌─────────────────────────────────────────────────────────────────┐
│                        Écosystème Idiomark                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Frontend Next.js (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## Pourquoi des serveurs séparés ?

| Aspect | Bénéfice d'isolation |
|--------|-------------------|
| **Isolation des pannes** | Le crash d'un PEP n'affecte pas l'API principale |
| **Limites de débit** | Les limites des API externes sont isolées |
| **Charge de travail** | Les tâches CPU lourdes ne bloquent pas l'API principale |
| **Restauration** | On peut désactiver un PEP sans affecter les utilisateurs |
| **Passage à l'échelle** | Les PEPs peuvent être dimensionnés indépendamment |

## Exécuter tous les PEPs

```bash
# Terminal 1 : application web principale
cd web && pnpm dev

# Terminal 2 : API principale (facultatif si vous n'utilisez que l'app web)
cd packages/api && pnpm dev

# Terminal 3 : Idiomark-Fun
cd packages/api && pnpm dev  # ou serveur Idiomark-Fun dédié

# Terminal 4 : IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## Créer un nouveau PEP

1. Créer un paquet dans `packages/your-pep/`
2. L'ajouter au workspace dans le `package.json` racine
3. Utiliser `@idiomark/core` pour les fonctionnalités partagées
4. Créer un serveur API avec Hono
5. Ajouter la page frontend dans `web/app/playground/your-pep/`
6. Ajouter le lien de navigation dans `web/components/navigation.tsx`
7. Documenter dans `docs-site/docs/`

## Spécification PEP

Tous les PEPs doivent :

1. **Utiliser le framework Hono** par souci de cohérence
2. **Inclure un endpoint `/health`** pour la supervision
3. **Implémenter une limite de débit** pour la protection
4. **Prendre en charge CORS** pour l'accès web
5. **Renvoyer des erreurs JSON** avec `{ error: string, statusCode: number }`
6. **Utiliser la gestion sémantique de versions** dans les réponses API

Exemple de serveur PEP :

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // Traiter les données
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## Voir aussi

- [Catalogue des services](service-catalog.md)
- [Référence API](api-reference.md)
- [Standards d'ingénierie](engineering/standards.md)
