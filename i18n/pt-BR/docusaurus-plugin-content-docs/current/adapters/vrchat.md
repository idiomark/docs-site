---
title: Vrchat
sidebar_label: Vrchat
---

# Adaptador VRChat

Adaptador do Idiomark para extrair dados de personalidade de perfis de usuários, mundos e interações sociais do VRChat.

## Recursos

- 🥽 **Perfis de usuário** - Extrai bio e informações de perfil
- 🌍 **Histórico de mundos** - Analisa mundos visitados e preferências
- 💬 **Análise de chat** - Processa mensagens de chat e padrões de comunicação
- 👥 **Atividade de amigos** - Rastreia conexões sociais
- 🎭 **Interesses de avatares** - Entende a expressão criativa através de avatares
- 📊 **Insights de personalidade** - Estilo de jogo, social vs. solo, criatividade

## Instalação

```bash
npm install @idiomark/adapter-vrchat
```

## Uso

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Usando com a CLI

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## Autenticação

### Auth Token

1. Faça login no VRChat no seu navegador
2. Abra Developer Tools → Application → Local Storage
3. Encontre o valor `authToken`
4. Copie o valor do token

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### Nota de Segurança

**Aviso**: Trate seu auth token do VRChat como uma senha. Nunca o versione em controle de versão.

## Sinais de Personalidade Extraídos

### Análise de Estilo de Jogo

| Estilo | Indicadores |
|--------|-------------|
| **Social** | Mundos sociais, instâncias de encontro |
| **Gamer** | Mundos de jogos, instâncias competitivas |
| **Explorer** | Alta diversidade de mundos, exploração |
| **Entusiasta de Avatares** | Mudanças frequentes de avatar, mundos de avatares |

### Análise de Valores

- **Sociabilidade** - Baseada na contagem de amigos e visitas a mundos sociais
- **Criatividade** - Personalização de avatares e criação de mundos
- **Liderança** - Organização comunitária, eventos
- **Exploração** - Diversidade e descoberta de mundos
- **Jogo Técnico** - Hardware de VR e discussões técnicas

### Interesses

- Gêneros de mundos favoritos
- Mundos mais visitados
- Preferências de avatares
- Conexões sociais

## Opções de Configuração

| Opção | Tipo | Padrão | Descrição |
|--------|------|----------|-------------|
| `authToken` | string | required | Auth token da VRChat API |
| `apiKey` | string | undefined | Chave de API opcional |
| `limit` | number | 100 | Máximo de atividades a buscar |
| `includeWorlds` | boolean | true | Inclui histórico de visitas a mundos |
| `includeFriends` | boolean | false | Inclui atividade de amigos |
| `includeChat` | boolean | false | Inclui histórico de chat |
| `startDate` | Date | undefined | Filtra atividades a partir desta data |
| `endDate` | Date | undefined | Filtra atividades até esta data |

## Exemplos

### Analisar Preferências de Mundos

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### Entender Jogo Social vs. Solo

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Rate Limits

- **100 requisições por minuto**
- Repetição automática com backoff exponencial quando limitado

## Licença

BUSL 1.1
