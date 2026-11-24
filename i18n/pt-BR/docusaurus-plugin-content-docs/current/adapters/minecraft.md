---
title: Minecraft
sidebar_label: Minecraft
---

# Adaptador Minecraft

Adaptador do Idiomark para extrair dados de personalidade de logs de servidores Minecraft e interações de jogadores.

## Recursos

- 🎮 **Suporte a múltiplos formatos de log** - Vanilla, Bukkit, Spigot, Paper, Forge
- 💬 **Análise de chat** - Extrai mensagens de jogadores e padrões de comunicação
- 🏆 **Rastreamento de conquistas** - Faz o parsing de achievements e advancements
- 📊 **Estatísticas de jogadores** - Analisa estilo de jogo, atividades e preferências
- 🌍 **Rastreamento de mundos** - Detecta quais mundos e dimensões os jogadores preferem
- 🎯 **Análise de combate** - Entende tendências PvP vs PvE

## Instalação

```bash
npm install @idiomark/adapter-minecraft
```

## Uso

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### Usando com a CLI

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## Suporte a Formatos de Log

### Vanilla Minecraft

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### Formato Log4j Moderno (1.14+)

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## Sinais de Personalidade Extraídos

### Voz & Comunicação
- Frases comuns e uso de gírias
- Padrões de uso de emojis
- Tamanho médio das mensagens
- Frequência de uso de comandos

### Interesses & Atividades
- Itens favoritos (mencionados no chat)
- Mobs/criaturas favoritas
- Foco em construção vs. mineração vs. PvP
- Preferências de mundos e dimensões

### Estilo de Jogo
- Detecção de estilo de jogo (construtor, lutador, explorador, redstoner, social)
- Horário preferido para jogar
- Mundos mais jogados
- Áreas de foco em conquistas

### Valores
- **Cooperação** - Ajudar os outros, trabalho em equipe
- **Liderança** - Orientar jogadores, comandos de servidor
- **Criatividade** - Construir, projetar
- **Exploração** - Descobrir novas áreas
- **Tendência a PvP** - Foco em combate vs. jogo pacífico

## Configuração

### Caminho do Log

O adaptador requer acesso aos arquivos de log do Minecraft:

- **Logs de servidor**: `logs/latest.log`
- **Logs de jogador**: `logs/username.log` (se disponível)

### Opções

| Opção | Tipo | Padrão | Descrição |
|--------|------|----------|-------------|
| `logPath` | string | required | Caminho para o arquivo de log |
| `username` | string | undefined | Filtra por um jogador específico |
| `serverType` | string | 'vanilla' | Detecção do formato de servidor |
| `limit` | number | 1000 | Máximo de mensagens a fazer parsing |
| `includeSystemMessages` | boolean | true | Inclui entradas, saídas, mortes |
| `playerFilter` | string | undefined | Inclui apenas mensagens deste jogador |

## Rate Limits

Sem rate limits de API — processa apenas arquivos de log locais.

## Exemplos

### Analisar Comportamento do Jogador

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### Comparar Múltiplos Jogadores

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## Licença

BUSL 1.1
