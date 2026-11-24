# CLI Gerador de Adapters do Idiomark — Guia do Usuário

## Visão geral

O CLI Gerador de Adapters do Idiomark é uma ferramenta de linha de comando totalmente funcional que gera novos adapters com o mínimo de trabalho manual. O usuário executa um comando e obtém um esqueleto de adapter funcional.

## Instalação

O CLI faz parte do pacote `@idiomark/cli`:

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## Comandos disponíveis

### 1. Criar novo adapter

```bash
idiomark adapter create <name> [options]
```

**Opções:**
- `-t, --template <type>` - Template de adapter (rest, graphql, scrape, rss, email, forum)
- `-a, --auth <type>` - Tipo de autenticação (oauth2, bearer, apikey, none)
- `-b, --base-url <url>` - URL base da API
- `-d, --docs <url>` - URL da documentação da API
- `-o, --output <path>` - Diretório de saída
- `-D, --description <text>` - Descrição do adapter
- `-i, --interactive` - Modo interativo com perguntas

**Exemplo:**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**O que ele gera:**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. Validar adapter

```bash
idiomark adapter validate <name>
```

**Opções:**
- `-s, --strict` - Modo de validação estrita

**Verificações:**
- Implementa a interface BaseAdapter corretamente
- Possui tipos TypeScript adequados
- Exporta as funções necessárias
- O README está completo
- Compila com sucesso

### 3. Testar adapter

```bash
idiomark adapter test <name> [options]
```

**Opções:**
- `-m, --mock` - Usar dados mock (padrão)
- `-l, --live` - Fazer chamadas reais à API
- `-u, --username <user>` - Testar com um usuário específico

### 4. Listar adapters

```bash
idiomark adapter list
```

**Exibe:**
- Todos os adapters instalados
- Seus status (working, deprecated, experimental)
- Disponibilidade da API
- Informações de rate limit

### 5. Informações do adapter

```bash
idiomark adapter info <name>
```

**Exibe informações detalhadas:**
- Descrição
- Links da documentação da API
- Configuração de autenticação
- Rate limits
- Exemplo de uso

## Templates de adapters

### API REST
Ideal para APIs REST tradicionais com endpoints.

### GraphQL
Ideal para APIs GraphQL com suporte a query/mutation.

### Web Scraper
Ideal para plataformas sem APIs públicas. Inclui medidas anti-detecção.

### Feed RSS/Atom
Ideal para blogs, sites de notícias e feeds.

### E-mail/Newsletter
Ideal para servidores de e-mail e newsletters (IMAP/POP3).

### Fórum/Comunidade
Ideal para fóruns de discussão e plataformas comunitárias.

## Exemplo de fluxo de trabalho

1. **Criar um novo adapter:**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **Navegar até o adapter:**
```bash
cd packages/adapters/reddit
```

3. **Instalar as dependências:**
```bash
npm install
```

4. **Implementar os métodos do adapter em `src/index.ts`**

5. **Compilar o adapter:**
```bash
npm run build
```

6. **Validar o adapter:**
```bash
idiomark adapter validate reddit
```

7. **Testar o adapter:**
```bash
idiomark adapter test reddit --live
```

## Recursos do código gerado

Todos os adapters gerados incluem:
- Suporte completo a TypeScript com definições de tipos
- Tratamento de erros adequado
- Rate limiting (quando aplicável)
- Suporte a cache
- Tratamento de autenticação (OAuth2, Bearer, API Key ou nenhuma)
- Exemplo de uso no README
- Configuração de build com tsup
- Templates de arquivos de teste

## Modo interativo

Para uma experiência guiada, use a flag interativa:

```bash
idiomark adapter create myadapter --interactive
```

Você receberá perguntas sobre:
- O tipo de template do adapter
- O tipo de autenticação
- A URL base da API
- A URL da documentação
- A descrição
- O diretório de saída

## Estrutura do projeto

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## Contribuição

Para adicionar um novo template de adapter:

1. Crie um novo arquivo de gerador em `src/generators/`
2. Implemente a função `generate[Template]Adapter`
3. Adicione-a ao objeto generators em `commands/adapter.ts`
4. Atualize o texto de ajuda do CLI

## Licença

BUSL 1.1
