# Arquitetura do Idiomark v1.0

**Atual**: Produção | **Versão**: 1.0.0 | **Status**: Stable

---

## Visão Geral da Arquitetura do Sistema

O Idiomark v1.0 consiste em **7 pacotes centrais** que trabalham juntos para extrair, armazenar e injetar personalidade:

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

## Responsabilidades dos Componentes

| Componente | Responsabilidade |
|-----------|---------------|
| **@idiomark/core** | Formato de arquivo Idiomark, lógica de extração, schema de validação |
| **@idiomark/adapters** | Integrações de plataformas (Twitter, GitHub, Reddit, etc.) |
| **@idiomark/cli** | Interface de linha de comando para todas as operações |
| **@idiomark/sdk** | SDK TypeScript para acesso programático |
| **@idiomark/web** | Site de demonstração e visualizador de resultados |

---

## Fluxo de Dados

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### Passo a Passo

1. **Usuário executa**: `idiomark extract --twitter --github`
2. **A CLI inicializa** os adaptadores com credenciais OAuth
3. **Os adaptadores buscam** conteúdo recente (posts, comentários, commits)
4. **O Analyzer processa** o conteúdo com análise NLP + LLM
5. **Arquivo Idiomark gerado** com as dimensões de personalidade
6. **Usuário valida**: `idiomark validate personality.idiomark.json`

---

## Interações entre Pacotes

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

**Copyright © 2026 Idiomark Contributors**

**Licença**: MIT
EOFMK'
echo "v1/architecture.md created"
