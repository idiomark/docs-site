---
title: Roblox
sidebar_label: Roblox
---

# Adaptador Roblox

Adaptador do Idiomark para extrair dados de personalidade de perfis de usuários, jogos e atividades do Roblox.

## Recursos

- 🎮 **Perfis de usuário** - Extrai descrições do usuário e informações de bio
- 🕹️ **Histórico de jogos** - Analisa jogos jogados e tempo de jogo
- 👥 **Atividade de amigos** - Rastreia interações com amigos
- 📊 **Análise de estilo de jogo** - Detecção de construtor, lutador, explorador, jogador social
- 🏆 **Rastreamento de conquistas** - Entende preferências e metas de jogo

## Instalação

```bash
npm install @idiomark/adapter-roblox
```

## Uso

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// Basic usage
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### Usando com a CLI

```bash
# Extract from Roblox profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# With options
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## Autenticação

### Cookie (.ROBLOSECURITY)

1. Faça login no Roblox no seu navegador
2. Abra Developer Tools → Application → Cookies
3. Encontre o cookie `.ROBLOSECURITY`
4. Copie o valor do cookie

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### Nota de Segurança

**Aviso**: Trate seu cookie `.ROBLOSECURITY` como uma senha. Nunca o versione em controle de versão.

## Sinais de Personalidade Extraídos

### Análise de Estilo de Jogo

| Estilo | Indicadores |
|--------|-------------|
| **Construtor** | Jogos de tycoon, construção, cidade |
| **Lutador** | Jogos de batalha, guerra, tiro |
| **Explorador** | Jogos de aventura, sobrevivência |
| **Social** | Jogos de roleplay, encontro, chat |
| **Criador** | Jogos de studio, design, criação |

### Análise de Valores

- **Sociabilidade** - Baseada na contagem de amigos e atividade
- **Criatividade** - Jogos de construção, design e criação
- **Liderança** - Jogos de clã, militar e equipe
- **Competitividade** - Jogos PvP e baseados em ranking
- **Exploração** - Tendências de aventura e sobrevivência

### Interesses

- Gêneros de jogos favoritos (ex.: Adventure, Obby, Tycoon)
- Jogos mais jogados
- Criadores/desenvolvedores favoritos
- Participação em grupos

## Opções de Configuração

| Opção | Tipo | Padrão | Descrição |
|--------|------|----------|-------------|
| `cookie` | string | required | Token de cookie `.ROBLOSECURITY` |
| `apiKey` | string | undefined | Chave de API opcional |
| `limit` | number | 100 | Máximo de atividades a buscar |
| `includeGames` | boolean | true | Inclui histórico de jogos |
| `includeFriends` | boolean | false | Inclui atividade de amigos |
| `includeChat` | boolean | false | Inclui histórico de chat |
| `startDate` | Date | undefined | Filtra atividades a partir desta data |
| `endDate` | Date | undefined | Filtra atividades até esta data |

## Exemplos

### Analisar Preferências de Jogo

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'social']

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['Tycoon', 'Building', 'Adventure']
```

### Comparar Jogo Social vs. Solo

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## Rate Limits

- **60 requisições por minuto**
- Repetição automática com backoff exponencial quando limitado

## Licença

BUSL 1.1
