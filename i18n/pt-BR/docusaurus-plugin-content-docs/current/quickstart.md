---
title: Início rápido | Idiomark
description: Coloque o Idiomark para funcionar em 5 minutos. Extraia, crie e use perfis de personalidade de IA com nossa CLI e SDK.
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Início rápido do Idiomark

Coloque o Idiomark para funcionar em 5 minutos.

## Pré-requisitos

:::note Antes de começar
Certifique-se de ter instalado:
- **Node.js 18+** (recomendado LTS)
- **pnpm 9+** (ou npm equivalente)

Você pode verificar com: `node --version && pnpm --version`
:::

## Instalação

```bash
# Instala a CLI globalmente
npm install -g @idiomark/cli

# Ou use com pnpm
pnpm add -g @idiomark/cli
```

## Seu primeiro arquivo Idiomark

<Tabs>
  <TabItem value="demo" label="Usar arquivo de demonstração" default>

```bash
# Clone o repositório (ou baixe o demo.idiomark)
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Valide o arquivo de demonstração
idiomark validate examples/demo.idiomark

# Veja as informações de personalidade
idiomark info examples/demo.idiomark

# Inicie o servidor de inferência
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="Extraia o seu">

```bash
# Extraia das suas plataformas
idiomark extract --twitter --github --output me.idiomark

# Veja a sua personalidade
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="Extensão de navegador ⭐">

:::tip Sem código necessário!
A extensão de navegador é a forma mais rápida de experimentar o Idiomark. Injete personalidades diretamente no ChatGPT e no Claude sem escrever nenhum código - perfeito para experimentação rápida!
:::

```bash
# Compile a extensão
cd packages/browser-extension
pnpm install
pnpm run build

# Carregar no Chrome: chrome://extensions/ → Modo do desenvolvedor → Carregar sem compactação → selecione "dist"
# Carregar no Firefox: about:debugging → Carregar extensão temporária → selecione "dist/manifest.json"
```

Em seguida:
1. Acesse [chat.openai.com](https://chat.openai.com) ou [claude.ai](https://claude.ai)
2. Clique no ícone da extensão Idiomark
3. Selecione uma personalidade (ou importe seu arquivo .idiomark)
4. Comece a conversar - as respostas da sua IA agora têm personalidade!

Consulte o [Guia da extensão de navegador](browser-extension.md) para a documentação completa.

  </TabItem>
</Tabs>

## Teste o servidor de inferência

```bash
# Inicie o servidor
idiomark serve examples/demo.idiomark

# Em outro terminal, teste-o
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# Verifique a saúde
curl http://localhost:3000/health

# Veja a personalidade carregada
curl http://localhost:3000/personality
```

## Uso do SDK

```bash
# Crie um novo projeto
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# Instale o SDK
pnpm add @idiomark/sdk

# Crie o index.js
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# Execute
node index.js
```

## Próximos passos

- Leia a [Referência da CLI](cli.md)
- Confira o [Guia do SDK](sdk.md)
- Entenda o [formato de arquivo Idiomark](format.md)
- Aprenda a [construir adaptadores](./adapters-guide.md)

## Solução de problemas

:::warning Correções rápidas para erros comuns
Se algo der errado, estas são as soluções mais prováveis:
- **Comando não encontrado**: instale globalmente com `npm install -g @idiomark/cli` ou use `npx @idiomark/cli`
- **Erros de módulo**: execute `pnpm install` na raiz do monorepo para vincular os workspaces
- **Falhas de validação**: use `idiomark validate --strict` para mensagens de erro detalhadas
- **Conflitos de porta**: se a porta 3000 estiver em uso, especifique outra: `idiomark serve demo.idiomark -p 3001`
:::

### "idiomark: command not found"
- Certifique-se de ter instalado globalmente: `npm install -g @idiomark/cli`
- Verifique se o seu PATH está configurado corretamente
- Tente `npx idiomark` em vez disso

### "Cannot find module '@idiomark/core'"
- Certifique-se de estar na raiz do monorepo
- Execute `pnpm install` para vincular os workspaces

### Erros de validação
- Execute `idiomark validate --strict` para mensagens de erro detalhadas
- Confira se o seu arquivo .idiomark segue a [especificação](spec.md)
