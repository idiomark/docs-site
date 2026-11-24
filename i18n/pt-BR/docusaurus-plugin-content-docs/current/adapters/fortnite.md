---
title: Fortnite
sidebar_label: Fortnite
---

# Adaptador Fortnite

Adaptador do Idiomark para extrair dados de personalidade de estatísticas de jogadores e histórico de partidas do Fortnite.

## Recursos

- 🎯 **Estatísticas do jogador** — Razão K/D, taxa de vitória, partidas jogadas
- 🏆 **Histórico de partidas** — Partidas recentes com colocação e desempenho
- 📊 **Análise de estilo de jogo** — Agressivo, estratégico, construtor, etc.
- 🎮 **Preferências de modo** — Preferências Solo, Duo, Esquadrão
- ⏱️ **Padrões de tempo** — Quando e quanto o jogador joga
- 💡 **Insights de personalidade** — Trabalho em equipe, persistência, criatividade, competitividade

## Instalação

```bash
npm install @idiomark/adapter-fortnite
```

## Uso

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### Usando com a CLI

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## Autenticação

### Chave de API

O adaptador Fortnite usa APIs de trackers de terceiros, já que a Epic Games não fornece uma API pública de estatísticas.

Opções populares:

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. Registre-se para obter uma chave de API no tracker escolhido
2. Use a chave de API ao criar o adaptador

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### Nota de Segurança

**Aviso**: Trate sua chave de API do Fortnite como uma senha. Nunca a versione em controle de versão.

## Sinais de Personalidade Extraídos

### Análise de Estilo de Jogo

| Estilo          | Faixa K/D | Indicadores                    |
| -------------- | --------- | ----------------------------- |
| **Agressivo** | 3.0+      | Muitas eliminações, pouco tempo de sobrevivência |
| **Estratégico**  | &lt;1.5   | Boas colocações, poucas mortes    |
| **Construtor**    | 1.5-3.0   | Padrões criativos de construção    |
| **Equilibrado**   | 1.5-3.0   | Mistura de combate e construção |

### Análise de Valores

- **Competitividade** - Baseada na razão K/D e taxa de vitória
- **Trabalho em Equipe** - Taxa de vitória em Duo/Esquadrão vs. Solo
- **Pensamento Estratégico** - Consistência em colocações no top 10
- **Persistência** - Total de partidas jogadas e horas registradas
- **Criatividade** - Atividade de construção/edição detectada

### Interesses

- Modos de jogo favoritos (Solo, Duo, Esquadrão)
- Preferências de armas (Rifle, Shotgun, Sniper, etc.)
- Preferências de mapa
- Interesses de playlists

## Opções de Configuração

| Opção            | Tipo    | Padrão   | Descrição                       |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | required  | Chave de API do serviço de tracker      |
| `accountName`     | string  | required  | Nome de usuário do jogador ou Epic ID        |
| `platform`        | string  | 'epic'    | 'epic', 'psn', 'xbl', ou 'switch' |
| `trackerUrl`      | string  | undefined | URL personalizada da API do tracker            |
| `limit`           | number  | 100       | Máximo de partidas a buscar              |
| `includeMatches`  | boolean | false     | Incluir histórico de partidas             |
| `includeSolo`     | boolean | true      | Incluir estatísticas do modo solo           |
| `includeDuo`      | boolean | true      | Incluir estatísticas do modo duo            |
| `includeSquad`    | boolean | true      | Incluir estatísticas do modo esquadrão            |
| `includeCreative` | boolean | false     | Incluir estatísticas do modo criativo       |
| `startDate`       | Date    | undefined | Filtrar partidas a partir desta data     |
| `endDate`         | Date    | undefined | Filtrar partidas até esta data    |

## Exemplos

### Analisar Desempenho do Jogador

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### Comparar Jogo Solo vs. em Equipe

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## Rate Limits

- **60 requisições por minuto** (varia por API de tracker)
- Repetição automática com backoff exponencial quando limitado

## Notas

- A Epic Games não fornece uma API pública para estatísticas de jogadores
- Este adaptador usa APIs de trackers de terceiros que podem ter seus próprios rate limits
- A disponibilidade do histórico de partidas depende do serviço de tracker
- Algumas plataformas (PSN, XBL) podem ter acesso limitado a dados

## Licença

BUSL 1.1
