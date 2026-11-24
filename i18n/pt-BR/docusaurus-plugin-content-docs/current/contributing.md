# Contribuindo com o Idiomark

Obrigado pelo seu interesse em contribuir! O Idiomark é um protocolo aberto, e contribuições da comunidade são bem-vindas.

## Formas de contribuir

Aceitamos contribuições em muitas formas:

- **Adapters** — construa integrações para novas plataformas (ganhe bounties!)
- **Documentação** — melhore guias e exemplos
- **Relato de bugs** — ajude-nos a encontrar e corrigir problemas
- **Sugestões de funcionalidades** — proponha melhorias
- **Code review** — revise pull requests
- **Comunidade** — ajude outros usuários

### Contribuidores de adapters

Quer construir um adapter? Confira:

- **[Guia de Contribuição de Adapters](./contributing-adapters.md)** — guia passo a passo para construir adapters
- **[Padrões de Qualidade de Adapters](./adapter-quality.md)** — critérios de qualidade e checklist
- **[Bounties](https://idiomark.org/bounties)** — ganhe dinheiro construindo adapters
- **[Hall of Fame](https://idiomark.org/hall-of-fame)** — veja quem está contribuindo

## Início rápido

1. Faça um fork do repositório
2. Clone o seu fork: `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. Instale as dependências: `pnpm install`
4. Faça suas alterações
5. Submeta um pull request

## Desenvolvimento

### Pré-requisitos

- Node.js 18+
- pnpm 9+

### Configuração

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Run tests
pnpm test

# Build all packages
pnpm build
```

### Estrutura do projeto

```
idiomark/
├── packages/
│   ├── cli/          # Command-line interface
│   ├── core/         # Core extraction/validation logic
│   ├── sdk/          # Developer SDK
│   └── adapters/     # Platform adapters (Twitter, GitHub, etc.)
├── docs/             # Protocol specification
├── examples/         # Example .idiomark files
└── turbo.json        # Monorepo config
```

## Diretrizes de contribuição

### Estilo de código

- Use TypeScript para todo código novo
- Siga o estilo de código existente
- Adicione comentários JSDoc para exports
- Mantenha as funções pequenas e focadas

### Mensagens de commit

Use conventional commits:

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### Submetendo alterações

1. Crie um novo branch: `git checkout -b feature/my-feature`
2. Faça suas alterações
3. Escreva testes para as novas funcionalidades
4. Garanta que todos os testes passam: `pnpm test`
5. Submeta um pull request

## Relatando issues

Ao relatar issues, inclua:

- Versão do Idiomark
- Versão do Node.js
- Sistema operacional
- Passos para reproduzir
- Comportamento esperado
- Comportamento observado

## Documentação

- **[Guia de Início Rápido](./quickstart.md)** — comece em 5 minutos
- **[Especificação do Protocolo](./spec.md)** — especificação completa do protocolo
- **[Implementação de Adapters](./adapters-guide.md)** — como os adapters funcionam
- **[Documentação do SDK](./sdk.md)** — guia do SDK para desenvolvedores
- **[Exemplos](./examples.md)** — exemplos de uso
- **[FAQ](./faq.md)** — perguntas frequentes

## Fluxo de contribuição de adapters

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. **Navegue** pelo [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) para ver os adapters disponíveis
2. **Reivindique** comentando na issue ou usando o CLI
3. **Implemente** seguindo o [contributing-adapters.md](./contributing-adapters.md)
4. **Teste** para garantir cobertura >80%
5. **Submeta** um PR com o [template de adapter](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)
6. **Revise** com os maintainers (2+ aprovações necessárias)
7. **Faça o merge** e receba o pagamento do bounty

## Hall of Fame

Os principais contribuidores são reconhecidos no [Hall of Fame](https://idiomark.org/hall-of-fame). Construa um adapter para aparecer na lista!

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a Business Source License 1.1.
