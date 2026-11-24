# Architecture Idiomark v2.0

**Statut** : Vision | **Version** : 2.0.0 | **Date** : février 2026

---

## Aperçu des composants universels

La vision Idiomark v2.0 étend l'architecture actuelle avec des **paquets universels** pour un support infini de plateformes :

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## Flux de données étendu

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### Catégories d'adaptateurs universels (vision)

| Catégorie              | Actuel | Vision (v2.0)                              |
| --------------------- | ------- | ------------------------------------------ |
| **Médias sociaux**      | 12+     | ∞ (toutes les plateformes, actuelles + futures)        |
| **Développement**       | 7+      | ∞ (toutes les plateformes de développement)              |
| **Forums**            | 6+      | ∞ (tous les forums et communautés)             |
| **Chat & messagerie**  | 5+      | ∞ (toutes les plateformes de communication)            |
| **Plateformes de contenu** | 12+     | ∞ (toutes les plateformes de création de contenu)         |
| **Professionnel**      | 3+      | ∞ (tous les réseaux professionnels)              |
| **Jeux**            | 7+      | ∞ (toutes les plateformes de jeu)                   |
| **Santé & fitness**  | 4+      | ∞ (toutes les plateformes de santé)                   |
| **E-mail**             | 2+      | ∞ (tous les fournisseurs d'e-mail)                    |
| **Toute plateforme**      | —       | Framework universel pour une expansion infinie |

---

## Responsabilités du cœur universel

| Composant         | V1.0 (actuel)                                              | V2.0 (vision)                                                         |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | Dimensions V1 (voice, patterns, domains, values, knowledge) | Dimensions V1 + V2 (Big Five, marqueurs linguistiques, schémas cognitifs) |
| **@idiomark/adapters** | 60 adaptateurs de plateformes                                        | Framework universel + adaptateurs infinis pilotés par la communauté              |
| **@idiomark/cli**      | Extraction et validation V1                                | Extraction universelle + analyse des dimensions v2                          |
| **@idiomark/web**      | Interface de démo V1                                           | Interface universelle prenant en charge toutes les dimensions                         |

---

## Framework d'adaptateurs communautaires

La vision v2.0 inclut un **registre d'adaptateurs piloté par la communauté** :

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ Tout développeur peut construire et soumettre des adaptateurs pour n'importe quelle plateforme.**

---

## Limitations du système (actuel → vision)

| Domaine                       | Actuel (V1.0)         | Vision (V2.0)                                                       |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **Couverture de plateformes**      | 60 adaptateurs            | ∞ adaptateurs via le framework communautaire                                  |
| **Dimensions de personnalité** | Cœur V1 (5 dimensions) | V1 + V2 étendues (Big Five, marqueurs linguistiques, schémas cognitifs) |
| **Support linguistique**       | 8 langues            | Universel (toutes les langues)                                           |
| **Authentification**         | Clés API manuelles        | Flux OAuth universel                                                |
| **Stockage**                | Fichiers locaux            | Stockage cloud chiffré + synchronisation                                      |

---

## Architecture de contribution communautaire

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## Architecture de confidentialité des données

### Principes de confidentialité (v2.0)

| Principe                  | Implémentation                                |
| -------------------------- | --------------------------------------------- |
| **Consentement utilisateur**           | Opt-in explicite pour chaque plateforme             |
| **Minimisation des données**      | Ne collecter que les données de personnalité nécessaires       |
| **Droit à la suppression**      | Les utilisateurs peuvent supprimer leurs fichiers Idiomark du stockage cloud |
| **Aucun stockage brut**         | Les données brutes des plateformes ne sont jamais stockées durablement    |
| **Chiffrement côté client** | AES-256-GCM avant l'envoi vers le cloud               |

### Flux de stockage chiffré

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## Intégration IA de nouvelle génération

Injection de personnalité universelle pour tout système d'IA :

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## Objectifs de performance (vision v2.0)

| Métrique               | V1.0         | Cible V2.0                   |
| -------------------- | ------------ | ----------------------------- |
| **Temps d'extraction**  | `<30s`       | `<60s` (avec dimensions v2)   |
| **Taille du fichier**        | `~50KB`      | `~100KB` (avec dimensions v2) |
| **Couverture d'adaptateurs** | 60 plateformes | ∞ plateformes via la communauté     |
| **Support linguistique** | 8 langues  | Universel (toutes les langues)     |

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
