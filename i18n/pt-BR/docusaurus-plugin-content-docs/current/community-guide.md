# Referência Rápida de Contribuição Comunitária de Adapters

Este é um guia de referência rápida para contribuir com adapters para o Idiomark. Para informações detalhadas, consulte a documentação completa.

## Início rápido (5 minutos)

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

## Comandos essenciais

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

## Checklist de qualidade

Antes de submeter, verifique:

- [ ] Implementa a interface `PlatformAdapter`
- [ ] Todos os tipos definidos em `types.ts`
- [ ] Rate limiting implementado
- [ ] Tratamento de erros para 401, 429, 5xx
- [ ] Cobertura de testes >80%
- [ ] README com exemplos
- [ ] Nenhuma credencial fixada no código
- [ ] Compila sem warnings

## Localização dos arquivos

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

## Níveis de bounty

| Prioridade  | Bounty | Exemplos                        |
| ----------- | ------ | ------------------------------- |
| P0 (Alta)   | $100+  | Reddit, YouTube, Stack Overflow |
| P1 (Média)  | $50-99 | Medium, DEV.to, Bluesky         |
| P2 (Baixa)  | $25-49 | Tumblr, Pinterest, Mastodon     |

## Cronograma de code review

1. **Revisão inicial**: 2-3 dias úteis
2. **Atender ao feedback**: 1 semana
3. **Revisão final**: 2-3 dias úteis
4. **Merge**: após 2+ aprovações
5. **Pagamento**: em até 7 dias

## Onde obter ajuda

- **Documentação**: veja o diretório [docs](./)
- **Issues**: crie uma GitHub issue
- **Discussions**: use as GitHub Discussions
- **E-mail**: info@idiomark.org

## Reconhecimento

Os contribuidores são reconhecidos em:

- [Hall of Fame](https://idiomark.org/hall-of-fame) — principais contribuidores
- README do adapter — seu nome no adapter
- Badges — para o perfil do GitHub

---

**Pronto para contribuir? Confira [a página de Bounties](https://idiomark.org/bounties) e reivindique um adapter hoje!**
