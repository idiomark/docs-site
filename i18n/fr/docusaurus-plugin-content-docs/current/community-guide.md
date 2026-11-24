# Aide-mémoire de contribution d'adaptateurs à la communauté

Ceci est un guide de référence rapide pour contribuer des adaptateurs à Idiomark. Pour des informations détaillées, consultez la documentation complète.

## Démarrage rapide (5 minutes)

```bash
# 1. Choose an adapter from bounties.yaml
cat bounties.yaml | grep -A 5 "name: reddit"

# 2. Claim it (comment on GitHub issue or use CLI)
pnpm tsx scripts/bounty.ts claim reddit @yourusername

# 3. Generate adapter scaffold
pnpm cli generate adapter

# 4. Implement, test, and validate
cd packages/adapters/reddit
pnpm test
pnpm build
pnpm tsx ../../scripts/validate-adapter.ts reddit

# 5. Submit PR
git checkout -b adapter/reddit
git add .
git commit -m "feat: add Reddit adapter"
git push origin adapter/reddit
# Then create PR using the adapter template
```

## Commandes essentielles

```bash
# Bounty Management
pnpm tsx scripts/bounty.ts list                      # List all bounties
pnpm tsx scripts/bounty.ts claim <platform> <user>   # Claim a bounty
pnpm tsx scripts/bounty.ts complete <platform>       # Mark complete
pnpm tsx scripts/bounty.ts stats                     # Show statistics

# Adapter Development
pnpm cli generate adapter                            # Generate scaffold
pnpm test --filter @idiomark/adapter-<name>               # Run tests
pnpm build --filter @idiomark/adapter-<name>              # Build
pnpm typecheck --filter @idiomark/adapter-<name>          # Type check
pnpm lint --filter @idiomark/adapter-<name>               # Lint

# Validation
pnpm tsx scripts/validate-adapter.ts <name>          # Validate adapter
```

## Liste de contrôle qualité

Avant de soumettre, vérifiez :

- [ ] Implémente l'interface `PlatformAdapter`
- [ ] Tous les types définis dans `types.ts`
- [ ] Limitation de débit implémentée
- [ ] Gestion des erreurs 401, 429, 5xx
- [ ] Couverture de tests >80 %
- [ ] README avec exemples
- [ ] Aucun identifiant codé en dur
- [ ] Compile sans avertissements

## Emplacements des fichiers

```
E:/dev/projects/idiomark/
├── docs/
│   ├── contributing-adapters.md    # Full contribution guide
│   ├── adapter-quality.md          # Quality standards
│   └── adapters-guide.md           # Implementation details
├── bounties.yaml                   # Available bounties
├── HALL_OF_FAME.md                 # Top contributors
├── contributing.md                 # General contributing guide
├── packages/adapters/
│   ├── github/                     # Example adapter
│   ├── twitter/                    # Example adapter
│   └── registry.json               # Adapter registry
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   └── adapter_request.md      # Request new adapter
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── adapter.md              # PR template
│   └── workflows/
│       └── adapter-test.yml        # CI/CD tests
└── scripts/
    ├── bounty.ts                   # Bounty management
    └── validate-adapter.ts         # Validation tool
```

## Niveaux de bounty

| Priorité    | Bounty | Exemples                        |
| ----------- | ------ | ------------------------------- |
| P0 (Haute)   | $100+  | Reddit, YouTube, Stack Overflow |
| P1 (Moyenne) | $50-99 | Medium, DEV.to, Bluesky         |
| P2 (Basse)    | $25-49 | Tumblr, Pinterest, Mastodon     |

## Délais de revue de code

1. **Revue initiale** : 2-3 jours ouvrés
2. **Traitement des retours** : 1 semaine
3. **Revue finale** : 2-3 jours ouvrés
4. **Fusion** : après 2+ approbations
5. **Paiement** : sous 7 jours

## Obtenir de l'aide {#getting-help}

- **Documentation** : voir le répertoire [docs](./)
- **Issues** : créez une issue GitHub
- **Discussions** : utilisez GitHub Discussions
- **E-mail** : info@idiomark.org

## Reconnaissance

Les contributeurs sont reconnus dans :

- [Temple de la renommée](https://idiomark.org/hall-of-fame) - Meilleurs contributeurs
- README de l'adaptateur - Votre nom dans l'adaptateur
- Badges - Pour votre profil GitHub

---

**Prêt à contribuer ? Consultez [la page des Bounties](https://idiomark.org/bounties) et réclamez un adaptateur dès aujourd'hui !**
