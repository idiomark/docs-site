# Adapter-Community-Beiträge – Schnellreferenz

Dies ist eine Schnellreferenz für Beiträge von Adaptern zu Idiomark. Detaillierte Informationen findest du in der vollständigen Dokumentation.

## Schnellstart (5 Minuten)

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

## Wichtige Befehle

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

## Qualitäts-Checkliste

Vor dem Einreichen überprüfen:

- [ ] Implementiert das `PlatformAdapter`-Interface
- [ ] Alle Typen in `types.ts` definiert
- [ ] Rate Limiting implementiert
- [ ] Fehlerbehandlung für 401, 429, 5xx
- [ ] Testabdeckung >80 %
- [ ] README mit Beispielen
- [ ] Keine hartkodierten Zugangsdaten
- [ ] Baut ohne Warnungen

## Dateispeicherorte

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

## Bounty-Stufen

| Priorität    | Bounty | Beispiele                        |
| ----------- | ------ | ------------------------------- |
| P0 (Hoch)   | $100+  | Reddit, YouTube, Stack Overflow |
| P1 (Mittel) | $50-99 | Medium, DEV.to, Bluesky         |
| P2 (Niedrig)| $25-49 | Tumblr, Pinterest, Mastodon     |

## Code-Review-Zeitrahmen

1. **Erstes Review**: 2-3 Werktage
2. **Feedback bearbeiten**: 1 Woche
3. **Abschließendes Review**: 2-3 Werktage
4. **Merge**: Nach 2+ Freigaben
5. **Auszahlung**: Innerhalb von 7 Tagen

## Hilfe bekommen {#getting-help}

- **Dokumentation**: Siehe das [docs](./)-Verzeichnis
- **Issues**: Ein GitHub-Issue erstellen
- **Discussions**: GitHub Discussions nutzen
- **E-Mail**: info@idiomark.org

## Anerkennung

Contributor werden gewürdigt in:

- [Hall of Fame](https://idiomark.org/hall-of-fame) - Top-Contributor
- Adapter-README - Dein Name im Adapter
- Badges - Für das GitHub-Profil

---

**Bereit zum Mitwirken? Schau dir [die Bounties-Seite](https://idiomark.org/bounties) an und beanspruche noch heute einen Adapter!**
