# Architecture Idiomark v1.0

**Actuel** : Production | **Version** : 1.0.0 | **Statut** : Stable

---

## Aperçu de l'architecture système

Idiomark v1.0 se compose de **7 paquets du cœur** qui travaillent ensemble pour extraire, stocker et injecter la personnalité :

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## Responsabilités des composants

| Composant | Responsabilité |
|-----------|---------------|
| **@idiomark/core** | Format de fichier Idiomark, logique d'extraction, schéma de validation |
| **@idiomark/adapters** | Intégrations de plateformes (Twitter, GitHub, Reddit, etc.) |
| **@idiomark/cli** | Interface en ligne de commande pour toutes les opérations |
| **@idiomark/sdk** | SDK TypeScript pour l'accès programmatique |
| **@idiomark/web** | Site de démonstration et visionneuse de résultats |

---

## Flux de données

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### Étape par étape

1. **L'utilisateur lance** : `idiomark extract --twitter --github`
2. **Le CLI initialise** les adaptateurs avec les identifiants OAuth
3. **Les adaptateurs récupèrent** le contenu récent (posts, commentaires, commits)
4. **L'analyseur traite** le contenu avec analyse NLP + LLM
5. **Le fichier Idiomark est généré** avec les dimensions de personnalité
6. **L'utilisateur valide** : `idiomark validate personality.idiomark.json`

---

## Interactions entre paquets

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Contributeurs Idiomark**

**Licence** : MIT
EOFMK'
echo "v1/architecture.md created"
