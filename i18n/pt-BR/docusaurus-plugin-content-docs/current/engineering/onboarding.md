# Idiomark - Guia de Onboarding de Desenvolvedores

> **Última atualização**: 2026-02-11
> **Bem-vindo à equipe Idiomark!**

## Sumário

1. [Boas-vindas](#welcome)
2. [Dia 1: configuração](#day-1-setup)
3. [Semana 1: fundamentos](#week-1-foundation)
4. [Semana 2: primeira contribuição](#week-2-first-contribution)
5. [Mês 1: proficiência](#month-1-proficiency)
6. [Recursos](#resources)
7. [Como obter ajuda](#getting-help)

---

## Boas-vindas {#welcome}

Estamos animados em ter você na equipe Idiomark! Este guia vai ajudá-lo a se atualizar de forma rápida e tranquila.

### O que é a Idiomark?

A Idiomark é um padrão aberto para representar personalidade e estilo de comunicação humanos para aplicações de IA. Pense nela como:

- **"OAuth para personalidade"** - uma maneira padrão de representar personalidade
- **"RSS para feeds de personalidade"** - perfis de personalidade portáveis
- **"ActivityPub para personalidade"** - dados de personalidade federados

### Nossa missão

> "Democratizar a modelagem de personalidade para aplicações de IA"

Acreditamos que a personalidade deve ser:

- **Portável** - leve sua personalidade entre serviços de IA
- **Transparente** - entenda como a IA percebe você
- **Controlável** - decida o que compartilhar e com quem

### Nossa cultura

| Valor                    | O que significa                             |
| ------------------------ | ------------------------------------------- |
| **Aberto por padrão**      | Construir para uso público, não só para ferramentas internas    |
| **Entregar com confiança** | Testes, docs e polimento antes de fazer merge      |
| **Aprender em público**      | Compartilhar progressos, falhas e aprendizados     |
| **Respeitar a autonomia do usuário**  | Privacidade e controle do usuário são inegociáveis |

---

## Dia 1: configuração {#day-1-setup}

### 1. Configuração do ambiente (30 minutos)

#### Pré-requisitos

Certifique-se de ter:

| Ferramenta        | Versão mínima | Verifique com       |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | Mais recente          | `code --version` |

#### Instale o pnpm (se ainda não tiver)

```bash
npm install -g pnpm
```

### 2. Clone o repositório (5 minutos)

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. Ambiente de desenvolvimento (15 minutos)

#### Instale extensões do VS Code

Instale estas extensões para a melhor experiência de desenvolvimento:

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Configure os git hooks

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. Primeiro build (10 minutos)

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. Execute os testes (5 minutos)

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. Configure as chaves de API (5 minutos)

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ Checklist do Dia 1

- [ ] Ambiente de desenvolvimento configurado
- [ ] Repositório clonado e dependências instaladas
- [ ] Todos os pacotes compilam com sucesso
- [ ] Todos os testes passam
- [ ] Extensões do VS Code instaladas
- [ ] Entrou no Slack
- [ ] Acesso ao GitHub confirmado

---

## Semana 1: fundamentos {#week-1-foundation}

### Meta: entender a arquitetura do codebase

### Dia 1: visão geral da arquitetura

**Leitura** (1 hora):

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - Visão geral do projeto
2. [PRD.md](../prd.md) - Requisitos do produto
3. [adapter-framework.md](../adapter-framework.md) - Como os adapters funcionam

**Atividade** (1 hora):

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**Entregável**: crie um diagrama mostrando a relação entre os pacotes.

### Dia 2: aprofundamento no pacote core

**Leitura** (1 hora):

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Estruturas de dados
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - Lógica principal de extração
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - Integração com LLM

**Atividade** (2 horas):

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**Exercício**: crie uma extração simples a partir de texto:

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

Execute: `node --loader ts-node/esm test-file.ts`

### Dia 3: framework de adapters

**Leitura** (1 hora):

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - Classe base
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - Implementação de exemplo
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - Descoberta

**Atividade** (2 horas):

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**Exercício**: adicione logs de depuração ao adapter do GitHub:

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### Dia 4: uso da CLI

**Leitura** (30 minutos):

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - Documentação da CLI
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - Implementação dos comandos

**Atividade** (2,5 horas):

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**Exercício**: crie um perfil próprio:

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### Dia 5: interface web

**Leitura** (30 minutos):

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - Visão geral do app web
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - Componentes de UI

**Atividade** (1 hora):

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**Exercício**: faça uma mudança na UI:

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ Checklist da Semana 1

- [ ] Arquitetura entendida (diagrama criado)
- [ ] Código do pacote core revisado
- [ ] Framework de adapters entendido
- [ ] Comandos da CLI testados
- [ ] Interface web explorada
- [ ] Primeira mudança de código feita e testada

---

## Semana 2: primeira contribuição {#week-2-first-contribution}

### Meta: fazer sua primeira contribuição significativa

### Dia 1: escolha uma issue

**Good First Issues**:

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**Critérios para a primeira issue**:

- Escopo pequeno (concluível em menos de 4 horas)
- Requisitos bem definidos
- Tem critérios de aceitação
- Não está no caminho crítico

### Dias 2-3: implementação

**Fluxo de trabalho**:

1. **Crie a branch**

```bash
git checkout -b feature/your-issue-number
```

2. **Faça as mudanças**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **Execute os testes**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **Verificação de tipos**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### Dia 4: code review

**Antes de submeter**:

- [ ] Todos os testes passam
- [ ] Cobertura não diminuiu
- [ ] Sem erros de lint
- [ ] Documentação atualizada (se necessário)
- [ ] Changelog atualizado

**Crie o PR**:

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### Dia 5: enderece o feedback

**Processo**:

1. Revise o feedback nos comentários do PR
2. Faça as mudanças solicitadas
3. Envie para a mesma branch
4. Solicite nova revisão
5. Enderece qualquer feedback restante

**Merge!** 🎉

### ✅ Checklist da Semana 2

- [ ] Issue selecionada e entendida
- [ ] Implementação concluída
- [ ] Testes adicionados/atualizados
- [ ] PR criado e aprovado
- [ ] Mudanças mescladas

---

## Mês 1: proficiência {#month-1-proficiency}

### Meta: tornar-se um contribuidor produtivo

### Semanas 3-4: aprofunde o conhecimento

#### Escolha uma área de foco

**Foco da equipe Core**:

- Integração com LLM e engenharia de prompts
- Melhorias na precisão das análises
- Otimização de desempenho

**Foco da equipe de Adapters**:

- Implementações de novos adapters
- Confiabilidade dos adapters
- Tratamento de limites de taxa

**Foco da equipe Web**:

- Melhorias de UI/UX
- Atualizações em tempo real
- Visualização

**Foco da equipe de Plataforma**:

- Escalabilidade de infraestrutura
- Automação de implantação
- Monitoramento e alertas

#### Planejamento de sprint

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### Metas do Mês 1

#### Habilidades técnicas

- [ ] Confortável para navegar no monorepo
- [ ] Entende a arquitetura de adapters
- [ ] Consegue implementar novas funcionalidades
- [ ] Consegue depurar problemas de forma independente

#### Habilidades de processo

- [ ] Cria PRs de alta qualidade
- [ ] Revisa PRs de outras pessoas
- [ ] Participa de discussões de design
- [ ] Documenta decisões

#### Entregáveis

- [ ] 3-5 issues concluídas
- [ ] 1-2 issues revisadas
- [ ] 1 ADR criado (se aplicável)
- [ ] 1 post de blog ou dev log (opcional)

---

## Recursos {#resources}

### Documentação

| Documento                  | Finalidade                | Local                                                     |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | Requisitos do produto   | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | Desenvolvimento de adapters    | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | Referência de API          | [docs/engineering/API.md](./api.md)                          |
| **Padrões de Engenharia** | Qualidade de código           | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | Decisões de arquitetura | [docs/engineering/ADRS.md](./adr.md)                         |

### Ferramentas

| Ferramenta                   | Finalidade             | Link                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | Hospedagem de código        | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | Rastreamento de issues      | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Perguntas e discussões    | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | Comunicação diária | [your-org].slack.com                                 |
| **Notion**             | Documentação       | https://notion.so/idiomark                       |
| **Figma**              | Mockups de design      | https://figma.com/file/idiomark                  |

### Recursos de aprendizado

**Recursos externos**:

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Documentação do React](https://react.dev/)
- [Documentação do Next.js](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## Como obter ajuda {#getting-help}

### Quando perguntar

| Tipo de pergunta             | Onde perguntar      | Resposta esperada    |
| ------------------------- | ----------------- | -------------------- |
| **Dúvida rápida de sintaxe** | Slack #dev        | < 1 hora             |
| **Dúvida de arquitetura** | GitHub Discussion | < 24 horas           |
| **Relato de bug**            | GitHub Issue      | Triagem em 48 horas   |
| **Solicitação de funcionalidade**       | GitHub Discussion | Discussão da comunidade |
| **Bloqueio de onboarding**    | Slack #onboarding | < 2 horas            |
| **Problema de produção**      | Engenheiro de plantão  | < 15 minutos         |

### Como fazer boas perguntas

**Modelo**:

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### Office hours

| Sessão                          | Horário                 | Tópico              |
| -------------------------------- | -------------------- | ------------------ |
| **New Contributor Office Hours** | Quartas, 14h-15h (PT)  | Ajuda com onboarding    |
| **Architecture Office Hours**    | Quintas, 10h-11h (PT) | Discussões de design |
| **Bug Triage**                   | Sextas, 9h-10h (PT)    | Triagem de issues       |

### Programa de mentoria

**Para novos contribuidores**:

1. Solicite um mentor em `#onboarding`
2. Agende sessões 1:1
3. Receba apoio de code review
4. Checkpoints de progresso em 2 semanas, 1 mês e 3 meses

**Para mentores**:

- Encontre-se semanalmente com o mentorado
- Revise juntos os primeiros PRs
- Ajude a navegar no codebase
- Dê feedback de crescimento

---

## Fluxo de desenvolvimento

### Fluxo diário

1. **Manhã**
   - Verifique as notificações no Slack
   - Revise as issues do GitHub atribuídas a você
   - Planeje o trabalho do dia

2. **Desenvolvimento**
   - Crie/checkout da branch de feature
   - Escreva código + testes
   - Execute os testes com frequência

3. **Antes do fim do dia**
   - Envie o trabalho para o GitHub
   - Crie/atualize o PR se estiver pronto
   - Atualize o status da issue

### Fluxo Git

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### Formato de mensagem de commit

```
<type>: <subject>

<body>

<footer>
```

**Tipos**: feat, fix, docs, refactor, test, chore

**Exemplos**:

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## Tarefas comuns

### Executando o projeto

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### Depuração

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### Trabalhando com adapters

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## Próximos passos

Depois do onboarding, você deve:

1. **Entrar em uma equipe** - Core, Adapter, Web ou Platform
2. **Escolher uma área de foco** - aprofunde a expertise em uma área
3. **Contribuir regularmente** - busque 1-2 PRs por semana
4. **Participar das discussões** - arquitetura, design, planejamento
5. **Mentorar outras pessoas** - ajude novos contribuidores (após 3 meses)

---

## Crescimento de carreira

### Progressão

| Nível            | Critérios                                   | Prazo   |
| ---------------- | ------------------------------------------ | ---------- |
| **Contribuidor**  | 1+ PRs mesclados                              | -          |
| **Colaborador** | 5+ PRs mesclados, revisor ativo             | 3 meses   |
| **Mantenedor**   | 20+ PRs mesclados, autor de ADR, revisor       | 6 meses   |
| **Líder**         | Especialista em domínio, tech lead em funcionalidades grandes | 12+ meses |

### Desenvolvimento de habilidades

**Habilidades técnicas**:

- Proficiência em TypeScript
- Boas práticas de Node.js
- Integração com LLM
- Design de APIs
- Design de sistemas

**Habilidades interpessoais**:

- Escrita técnica
- Code review
- Mentoria
- Comunicação
- Liderança

---

**Bem-vindo novamente! Estamos felizes em tê-lo aqui.** 🚀

**Dúvidas?** Fale em `#onboarding` ou envie e-mail para eng@idiomark.org
