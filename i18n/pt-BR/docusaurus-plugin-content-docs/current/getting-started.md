---
title: Introdução | Idiomark
description: Aprenda a instalar e usar o Idiomark para criar, armazenar e sincronizar perfis de personalidade de IA entre plataformas e dispositivos.
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark — Guia de Introdução

Bem-vindo ao Idiomark! Este guia vai ajudar você a começar a usar perfis que carregam personalidade para aplicações de IA.

---

## O que é o Idiomark?

O Idiomark (Personality-Carrying Protocol) é um padrão universal para armazenar, sincronizar e usar perfis de personalidade de IA. Um arquivo Idiomark contém:

- **Voz** — como a pessoa fala (tom, estilo)
- **Padrões** — hábitos de comunicação (uso de emojis, comprimento de frases, pontuação)
- **Domínios** — áreas de especialidade (programação, design, etc.)
- **Valores** — crenças e associações
- **Conhecimento** — tópicos e menções frequentes

### Por que usar o Idiomark?

| Caso de uso | Benefício |
|----------|---------|
| **Chatbots de IA** | Voz de marca consistente em todos os canais |
| **NPCs de jogos** | Personagens memoráveis com estilos de diálogo únicos |
| **Assistentes virtuais** | IA personalizada que conhece as suas preferências |
| **Criação de conteúdo** | Gere artigos, posts e e-mails com a sua voz |
| **Gêmeos digitais** | Preserve e interaja com perfis de personalidade |

---

## Instalação

:::note Pré-requisitos
Antes de instalar o Idiomark, certifique-se de ter:
- **Node.js 18+** instalado (verifique com `node --version`)
- **pnpm 9+** ou npm (verifique com `pnpm --version`)
- Uma **chave de API da OpenAI** ou um provedor de LLM compatível para os recursos de geração
:::

### Opção 1: Usando o CLI (recomendado para a primeira vez)

:::tip Recomendado para iniciantes
O CLI é a forma mais fácil de explorar o Idiomark. Ele fornece comandos interativos para extrair, visualizar e usar perfis de personalidade sem escrever nenhum código.
:::

```bash
# Install Idiomark CLI globally
npm install -g @idiomark/cli

# Or using pnpm
pnpm add -g @idiomark/cli

# Verify installation
idiomark --version
```

### Opção 2: Usando no seu projeto

```bash
# Install core package
npm install @idiomark/core

# Or with pnpm
pnpm add @idiomark/core
```

---

## O seu primeiro arquivo Idiomark

Vamos criar o seu primeiro perfil de personalidade!

### Passo 1: Extraia uma personalidade

```bash
# Extract from Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extract from GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extract from raw text
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### Passo 2: Veja o seu arquivo Idiomark

```bash
idiomark view your-profile.idiomark
```

Isso exibirá o seu perfil de personalidade em um formato legível:

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Usando a sua personalidade

### Gere respostas

```bash
# Interactive chat mode
idiomark chat your-profile.idiomark

# Single prompt
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### No seu código

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Load personality
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generate response
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## Armazenamento em nuvem e sincronização

### Armazene na nuvem

```bash
# Configure API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Upload your personality
idiomark push your-profile.idiomark
```

### Sincronize entre dispositivos

```bash
# Enable sync
idiomark sync enable

# Pull latest changes
idiomark pull

# Push your changes
idiomark push
```

---

## Integração móvel

### App iOS

```swift
import IdiomarkSDK

// Load personality
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generate response
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### App Android

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Load personality
val file = IdiomarkSDK.load("your-profile-id")

// Generate response
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## Próximos passos

### Saiba mais

- 📖 [Documentação completa](./intro.md)
- 🔌 [Referência da API](./api-reference.md)
- 📱 [Guia do SDK](./sdk.md)

### Explore

- 🔗 **Exemplos**: navegue pelo diretório [examples/](examples/)
- 🌐 **Comunidade**: entre no nosso [Discord](https://discord.gg/idiomark)

### Construa

- 🏗️ **Adapters de plataforma**: crie adapters para as suas plataformas favoritas
- 🔌 **Integrações**: adicione o Idiomark às suas ferramentas existentes
- 🎮 **Aplicações**: construa apps e jogos movidos pelo Idiomark

---

## Fluxos de trabalho comuns

### Fluxo 1: Criar e usar uma personalidade

```bash
# 1. Extract personality
idiomark extract twitter --handle @user --output user.idiomark

# 2. Upload to cloud
idiomark push user.idiomark

# 3. Use in your app
idiomark ask user.idiomark "Introduce yourself"
```

### Fluxo 2: Colaboração em equipe

```bash
# 1. Create a team
idiomark teams create "My Team" --tier pro

# 2. Invite members
idiomark teams invite user@example.com --role admin

# 3. Share personality
idiomark teams share user.idiomark --scope team

# 4. Members can now use it
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### Fluxo 3: Verificar identidade

```bash
# 1. Generate identity keys
idiomark identity generate

# 2. Issue ownership claim
idiomark identity claim twitter --handle @user

# 3. Verify claim
idiomark identity verify claim-id

# 4. Check trust score
idiomark identity trust your-did
```

---

## Solução de problemas

:::warning Problemas comuns e soluções
A maioria dos problemas de instalação é causada por configuração do PATH ou dependências ausentes. Se você encontrar erros, tente estes passos em ordem:
1. Verifique se o Node.js e o pnpm estão corretamente instalados
2. Use `npx @idiomark/cli` como alternativa à instalação global
3. Confira se as suas chaves de API estão corretas com `idiomark config get apiKey`
:::

### "Command not found: idiomark"

```bash
# Install CLI globally
npm install -g @idiomark/cli

# Or use npx
npx @idiomark/cli --help
```

### "Invalid API key"

```bash
# Set your API key
idiomark config set apiKey YOUR_API_KEY

# Verify
idiomark config get apiKey
```

### "Personality not found"

```bash
# Check available personalities
idiomark list

# Make sure you're using the correct ID
idiomark view personality-id
```

---

## Onde obter ajuda

- 📖 [Documentação](./intro.md)
- 💬 [Comunidade no Discord](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [Suporte por e-mail](mailto:support@idiomark.protocol)

---

**Bom trabalho de personalidades! 🎉**
