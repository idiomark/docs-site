---
sidebar_position: 3
---

# Instalação

Coloque o Idiomark para funcionar na sua máquina.

---

## Pré-requisitos

- **Node.js** 20.0 ou superior
- **pnpm**, **npm** ou **yarn**

---

## Instale o CLI

### Instalação global (recomendada)

Instale o CLI do Idiomark globalmente para usar o comando `idiomark` em qualquer lugar:

```bash npm2yarn
npm install -g @idiomark/cli
```

Verifique a instalação:

```bash
idiomark --version
```

### Instalação no projeto

Instale como dependência do projeto:

```bash npm2yarn
npm install @idiomark/cli
```

E execute com:

```bash
npx idiomark --version
```

---

## Instale o SDK Core

Para uso programático, instale o pacote core:

```bash npm2yarn
npm install @idiomark/core
```

---

## Pacotes de adapters

O Idiomark usa adapters para extrair personalidade de diferentes plataformas. Instale-os conforme necessário:

| Adapter | Pacote | Descrição |
|---------|---------|-------------|
| Twitter | `@idiomark/adapter-twitter` | Extrai de tweets |
| GitHub | `@idiomark/adapter-github` | Extrai de issues, PRs, comentários |
| Reddit | `@idiomark/adapter-reddit` | Extrai de posts e comentários |
| Customizado | Veja o [Guia de Adapters](adapters-guide.md) | Construa o seu próprio |

```bash npm2yarn
npm install @idiomark/adapter-twitter @idiomark/adapter-github
```

---

## Próximos passos

- [Guia de Início Rápido](quickstart.md) — a sua primeira extração de personalidade
- [Referência do CLI](cli.md) — todos os comandos do CLI
- [Guia do SDK](sdk.md) — uso programático
- [Adapters](adapters-guide.md) — construção de adapters customizados

---

## Solução de problemas

### `idiomark: command not found`

1. Certifique-se de ter instalado globalmente: `npm install -g @idiomark/cli`
2. Verifique se o diretório global bin do npm está no seu PATH
3. Tente `npx @idiomark/cli --version` para testar sem instalação

### Erros de permissão

Em sistemas Unix, pode ser necessário `sudo` para instalações globais:

```bash
sudo npm install -g @idiomark/cli
```

Ou use um gerenciador de versões do node como `nvm` ou `fnm` para evitar o sudo.
