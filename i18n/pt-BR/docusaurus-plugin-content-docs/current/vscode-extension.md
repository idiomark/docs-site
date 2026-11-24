---
title: Extensão VS Code | Perfis IdiomarkD para desenvolvedores
description: Carregue e aplique perfis IdiomarkD (Idiomark para Desenvolvedores) diretamente no Visual Studio Code. Transforme o estilo de código, gere comentários e aplique a personalidade de desenvolvedor ao seu fluxo de trabalho.
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# Extensão VS Code do IdiomarkD

Carregue e aplique perfis IdiomarkD (Idiomark para Desenvolvedores) no Visual Studio Code para transformar o estilo do código, gerar comentários personalizados e aplicar traços de personalidade de desenvolvedor ao seu fluxo de trabalho de programação.

## Visão geral

A extensão VS Code do IdiomarkD permite que desenvolvedores carreguem seus perfis de personalidade diretamente no ambiente de desenvolvimento. Uma vez carregado, o perfil pode transformar o código para corresponder ao seu estilo preferido, gerar comentários que refletem a sua voz e proporcionar uma experiência de programação consistente.

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## Recursos

| Recurso | Descrição |
|---------|-------------|
| **Carregamento de perfil** | Carrega perfis IdiomarkD pelo seletor de arquivos ou pela configuração |
| **Indicador na barra de status** | Mostra o perfil de desenvolvedor ativo e seu status na barra de status |
| **Transformação de código** | Aplica preferências de estilo de código (nomenclatura, comentários, tratamento de erros) |
| **Geração de comentários** | Gera comentários no estilo do seu perfil de desenvolvedor |
| **Configuração** | Gerencia o perfil ativo e as configurações pelas configurações do VS Code |
| **Paleta de comandos** | Acesso rápido a todos os comandos do IdiomarkD via Ctrl+Shift+P |

## Instalação

### A partir do código-fonte (build de desenvolvimento)

A extensão está atualmente em desenvolvimento. Instale-a manualmente:

1. **Compile a extensão:**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **Instale no VS Code:**
   - Abra o VS Code
   - Pressione `F5` para iniciar o Extension Development Host
   - Ou instale manualmente:
     - Vá para `Extensions: Install from VSIX...` na Paleta de Comandos
     - Selecione o pacote da extensão compilado

### Instalação manual

```bash
# Clona o repositório
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark/packages/vscode-extension

# Instala as dependências
pnpm install

# Compila a extensão
pnpm run build

# Empacota como VSIX (opcional)
pnpm run package
```

Em seguida, carregue a extensão:
1. Abra o VS Code
2. Vá para Extensões (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. Clique no menu "..." no canto superior direito
4. Selecione "Install from VSIX..."
5. Escolha o arquivo `.vsix` gerado

:::note
A extensão estará disponível no Visual Studio Code Marketplace em um lançamento futuro.
:::

## Uso

### Carregando um perfil

Carregue um perfil IdiomarkD para ativá-lo no seu workspace:

1. Abra a Paleta de Comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Digite `IdiomarkD: Load Profile` e selecione
3. Escolha um arquivo `.idiomarkd.json` no seletor de arquivos
4. O perfil é carregado e a barra de status é atualizada para mostrar o perfil ativo

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### Aplicando um perfil

Aplique o perfil carregado para transformar o código no editor ativo:

1. Abra um arquivo no editor
2. (Opcional) Selecione uma parte do código, ou não selecione nada para transformar o arquivo inteiro
3. Abra a Paleta de Comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
4. Digite `IdiomarkD: Apply Active Profile` e selecione
5. O código é transformado para corresponder às preferências de estilo do seu perfil

:::tip
Se nenhuma seleção for feita, o documento inteiro será transformado. Selecione blocos de código específicos para transformar apenas essas seções.
:::

### Visualizando informações do perfil

Veja os detalhes do perfil atualmente carregado:

1. Abra a Paleta de Comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Digite `IdiomarkD: Show Active Profile` e selecione
3. Um novo documento Markdown abre com os detalhes do seu perfil:

```markdown
## IdiomarkD Profile

**Developer:** Your Name
**Version:** 1.1.0

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE
```

### Limpando um perfil

Remova o perfil ativo:

1. Abra a Paleta de Comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`)
2. Digite `IdiomarkD: Clear Profile` e selecione
3. O perfil é descarregado e a barra de status é atualizada

## Referência de comandos

| Comando | Descrição | Atalho de teclado |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | Carrega um perfil IdiomarkD de um arquivo | - |
| `IdiomarkD: Apply Active Profile` | Aplica o perfil carregado ao editor ativo | - |
| `IdiomarkD: Show Active Profile` | Exibe os detalhes do perfil em um novo documento | - |
| `IdiomarkD: Clear Profile` | Remove o perfil ativo | - |

## Configuração

Configure a extensão nas Configurações do VS Code (`Ctrl+,` ou `Cmd+,`). Busque por "IdiomarkD" para encontrar todas as configurações disponíveis:

### Referência de configurações

| Configuração | Tipo | Padrão | Descrição |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | Caminho para o arquivo de perfil IdiomarkD ativo. Defina para carregar automaticamente um perfil na inicialização. |
| `idiomarkd.showStatusBar` | `boolean` | `true` | Mostra o indicador IdiomarkD na barra de status |
| `idiomarkd.autoApply` | `boolean` | `false` | Aplica automaticamente o perfil a código novo (experimental) |

### Configurando via JSON

Adicione estas entradas ao seu `settings.json`:

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### Configurações do workspace

Para consistência da equipe, adicione as configurações do IdiomarkD ao `.vscode/settings.json`:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## Estrutura do perfil

Perfis IdiomarkD são arquivos JSON com `profile_type: "developer"`. Eles capturam o seu estilo de programação, preferências e padrões comportamentais.

### Campos obrigatórios

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Your Name"
    }
  },
  "behavioral": {
    // ... traços comportamentais
  }
}
```

### Exemplo completo de perfil

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Jane Developer",
      "handle": "@janedev"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "code_generation": {
      "include_explanations": "always",
      "comment_style": "why_not_what"
    }
  }
}
```

### Referência de traços comportamentais

| Categoria de traço | Propriedades | Valores |
|----------------|------------|--------|
| **Estilo cognitivo** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **Estrutura de código** | `functional_preference` | `0.0` - `1.0` (imperativo a funcional) |
| | `max_function_length` | Número (linhas) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **Nomenclatura** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **Tratamento de erros** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## Atalhos de teclado

A extensão não define atalhos de teclado padrão. Você pode adicionar keybindings personalizados:

1. Abra Keyboard Shortcuts (`Ctrl+K Ctrl+S` ou `Cmd+K Cmd+S`)
2. Busque por "IdiomarkD"
3. Clique no botão + para adicionar o atalho que preferir

### Atalhos recomendados

```json
// keybindings.json
[
  {
    "key": "ctrl+alt+l",
    "command": "idiomarkd.loadProfile"
  },
  {
    "key": "ctrl+alt+a",
    "command": "idiomarkd.applyProfile"
  },
  {
    "key": "ctrl+alt+s",
    "command": "idiomarkd.showActiveProfile"
  }
]
```

## Solução de problemas

### Perfil não carrega

**Sintomas:** Mensagem de erro ao tentar carregar um perfil.

**Soluções:**
1. Verifique se o arquivo é um JSON válido (use um validador de JSON)
2. Confira se `profile_type` está definido como `"developer"`
3. Garanta que todos os campos obrigatórios estejam presentes
4. Verifique o painel Output do VS Code para mensagens de erro detalhadas

```
Error: Not a IdiomarkD (developer) profile
```

Esse erro significa que o arquivo de perfil existe, mas não tem `profile_type: "developer"`.

### Transformação de código não funciona

**Sintomas:** O comando Apply Profile não transforma o código.

**Soluções:**
1. Garanta que um perfil esteja carregado (verifique a barra de status)
2. Verifique se o editor tem um arquivo aberto
3. Confira o console por erros (`Help > Toggle Developer Tools`)
4. Tente recarregar a janela do VS Code (`Developer: Reload Window`)

### Barra de status não aparece

**Sintomas:** Nenhum indicador IdiomarkD na barra de status.

**Soluções:**
1. Confira se `idiomarkd.showStatusBar` está definido como `true`
2. Recarregue a janela do VS Code
3. Verifique se a extensão está ativada (confira o painel de Extensões)

### Perfil é limpo ao reiniciar

**Sintomas:** O perfil precisa ser recarregado depois que o VS Code reinicia.

**Solução:**
Defina a configuração `idiomarkd.activeProfile` com o caminho do seu perfil:

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

Ou use um caminho relativo ao workspace:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## Arquitetura

A extensão usa a interface de integração agnóstica de plataforma do `@idiomark/core`:

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### Componentes principais

| Componente | Descrição |
|-----------|-------------|
| `IdiomarkDStateManager` | Gerencia o estado da extensão, o carregamento de perfis e a barra de status |
| `EditorIntegration` | Interface padrão para carregar e aplicar perfis |
| `DevBehavior` | Tipo TypeScript que representa um perfil de desenvolvedor carregado |
| `CodeTransformation` | Resultado da transformação de estilo de código |

### Ativação da extensão

A extensão é ativada na inicialização do VS Code (`onStartup`). Na ativação, ela:

1. Cria a instância do `IdiomarkDStateManager`
2. Registra todos os comandos
3. Cria o item da barra de status
4. Carrega qualquer perfil especificado na configuração

## Limitações

:::warning Limitações atuais

- **Transformação de código**: implementação básica focada em convenções de nomenclatura e comentários
- **Sem transformação em tempo real**: o perfil precisa ser aplicado manualmente
- **Sem integração de IA**: apenas carregamento de perfil; sem geração direta de código
- **Perfil único**: apenas um perfil pode estar ativo por vez
- **Sem language server**: sem autocompletar ou validação em tempo real

:::

## Melhorias futuras

Os seguintes recursos estão planejados para lançamentos futuros:

- [ ] Integração com Language Server para autocompletar em tempo real
- [ ] Transformação de código em tempo real conforme você digita
- [ ] Suporte a múltiplos perfis com troca rápida
- [ ] Validação de perfis e feedback de erros
- [ ] Integração com GitHub Copilot, Cursor e outras ferramentas de IA
- [ ] Compartilhamento e sincronização de perfis de equipe
- [ ] Publicação no Visual Studio Code Marketplace

## Desenvolvimento

### Compilando a partir do código-fonte

```bash
# Navega até o diretório da extensão
cd packages/vscode-extension

# Instala as dependências
pnpm install

# Compila a extensão
pnpm run build

# Modo watch para desenvolvimento
pnpm run watch

# Executa os testes
pnpm test

# Empacota para lançamento
pnpm run package
```

### Depuração

1. Abra a pasta da extensão no VS Code
2. Pressione `F5` para iniciar o Extension Development Host
3. A extensão roda em uma nova janela do VS Code com depuração habilitada
4. Defina breakpoints no código-fonte conforme necessário

### Estrutura do projeto

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # Main extension code
├── out/                   # Compiled output
├── package.json           # Extension manifest
├── tsconfig.json          # TypeScript configuration
└── tsup.config.ts         # Build configuration
```

## Documentação relacionada

- [Especificação do formato Idiomark](/format) - Conheça o formato de arquivo Idiomark
- [Primeiros passos](/getting-started) - Crie o seu primeiro perfil
- [Referência da CLI](/cli) - Use a CLI do Idiomark para gerenciar perfis
- [Referência do SDK](/sdk) - Construa integrações personalizadas

## Contribuindo

Contribuições para a extensão VS Code são bem-vindas! Veja:

- [Guia de contribuição](/contributing) - Diretrizes gerais de contribuição
- [Repositório GitHub](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - Código-fonte

## Licença

BUSL 1.1 - Veja [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE) para detalhes.
