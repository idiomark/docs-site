# Framework de Adapters de Gaming

Adapters do Idiomark para extrair dados de personalidade de plataformas de gaming e jogos.

## Visão geral

O framework de gaming fornece adapters para analisar comportamento de jogador, padrões de comunicação e preferências de jogo em várias plataformas:

| Plataforma | Categoria | Fontes de dados | Status |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | Sandbox | Logs do servidor, chat, estatísticas | ✅ Estável |
| [Roblox](./adapters/roblox.md) | MMO | Perfil do usuário, jogos, amigos | ✅ Estável |
| [VRChat](./adapters/vrchat.md) | VR/Social | Perfil, mundos, chat | ✅ Estável |
| [Fortnite](./adapters/fortnite.md) | Battle Royale | Estatísticas do jogador, histórico de partidas | ✅ Estável |

## Sinais de personalidade extraídos

Todos os adapters de gaming extraem sinais de personalidade consistentes:

### Análise de estilo de jogo

| Estilo | Descrição | Plataformas |
|--------|-------------|------------|
| **Builder** | Construção criativa, foco em design | Minecraft, Roblox |
| **Fighter** | Orientado a combate, competitivo | Fortnite, Minecraft (PvP) |
| **Explorer** | Descoberta, foco em aventura | Minecraft, VRChat |
| **Social** | Multiplayer, orientado à comunidade | Roblox, VRChat, Minecraft |
| **Creator** | Criação de conteúdo, avatares, mundos | Roblox, VRChat, Minecraft |

### Dimensões de valores

| Valor | Indicadores | Caso de uso |
|-------|-----------|----------|
| **Cooperação** | Ajudar os outros, trabalho em equipe, compartilhar | Comportamento em jogos multiplayer |
| **Criatividade** | Construir, desenhar, customizar | Escolha de avatar, criação de mundos |
| **Liderança** | Guiar os outros, organizar | Liderança de squad, organização de eventos |
| **Exploração** | Descoberta, variedade | Jogos novos, diversidade de mundos |
| **Competitividade** | Taxa de vitória, razão K/D | Jogo focado em desempenho |
| **Pensamento estratégico** | Planejamento, táticas | Consistência em colocações altas |

### Análise de comunicação

- **Frases comuns** — expressões e terminologia recorrentes
- **Uso de emojis** — preferências e frequência de emojis
- **Detecção de gírias** — terminologia específica de jogos (ex.: "oof", "gg", "EZ")
- **Padrões de mensagens** — taxa de início de conversa, tempo de resposta, comprimento médio

### Perfil de interesses

- **Jogos/modos favoritos** — conteúdo mais jogado
- **Preferências de plataforma** — preferências de gênero e tipo
- **Conexões sociais** — amigos, grupos, comunidades
- **Interesses de criadores** — desenvolvedores e criadores seguidos

## Instalação

```bash
# Install all gaming adapters
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# Or install individually
npm install @idiomark/adapter-minecraft
```

## Exemplos de uso

### Análise multiplataforma

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// Extract from multiple gaming platforms
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// Combine for comprehensive gaming personality profile
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### Uso via CLI

```bash
# Minecraft - Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - Extract user profile
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - Extract profile and worlds
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - Extract player stats
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## Notas específicas por plataforma

### Minecraft
- **Fonte de dados**: arquivos de log do servidor (local)
- **Autenticação**: acesso por caminho de arquivo
- **Rate limits**: nenhum (parsing de arquivo local)
- **Sinais únicos**: estilo de jogo (builder, fighter, explorer), cooperação, criatividade, tendência a PvP

### Roblox
- **Fonte de dados**: Roblox Web API
- **Autenticação**: cookie `.ROBLOSECURITY`
- **Rate limits**: 60 requisições/minuto
- **Sinais únicos**: preferências de gênero de jogo, social vs solo, interesses de avatar

### VRChat
- **Fonte de dados**: VRChat API
- **Autenticação**: auth token
- **Rate limits**: 100 requisições/minuto
- **Sinais únicos**: diversidade de mundos, customização de avatar, preferências sociais

### Fortnite
- **Fonte de dados**: APIs de rastreadores de terceiros (a Epic não fornece API pública)
- **Autenticação**: chave de API de um serviço de rastreamento
- **Rate limits**: 60 requisições/minuto (varia por rastreador)
- **Sinais únicos**: análise de K/D, competitividade, trabalho em equipe (dupla/squad), estilo de jogo

## Integração com o Idiomark

Todos os adapters de gaming seguem a interface de adapter do Idiomark:

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

A saída é compatível com a extração core do Idiomark:

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## Estendendo o framework de gaming

Para adicionar um novo adapter de gaming:

1. **Crie o pacote do adapter**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **Implemente a extração de sinais de personalidade**
   - Estilo de jogo (builder, fighter, explorer, etc.)
   - Valores (cooperação, competitividade, etc.)
   - Padrões de comunicação
   - Perfil de interesses

3. **Siga as convenções de nomenclatura**
   - Pacote: `@idiomark/adapter-{game}`
   - Classe: `{Game}Adapter`
   - Tipos: `{Game}Auth`, `{Game}User`, etc.

4. **Atualize o registry**
   Adicione uma entrada em `packages/adapters/registry.json`

## Matriz de comparação

| Recurso | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| Análise de chat | ✅ | ⚠️ Limitado | ✅ | ❌ N/A |
| Histórico de jogo | ✅ Mundos jogados | ✅ Lista de jogos | ✅ Visitas a mundos | ✅ Partidas |
| Estatísticas do jogador | ✅ Inferidas | ✅ Públicas | ✅ Públicas | ✅ Estatísticas completas |
| Dados de amigos | ✅ Se registrados | ✅ Completos | ✅ Completos | ❌ N/A |
| Dados de conquistas | ✅ Parsing de logs | ⚠️ Limitado | ⚠️ Limitado | ✅ Dados de temporada |
| Tempo real | ❌ | ❌ | ✅ Parcial | ❌ |
| Acesso via API | ❌ (baseado em arquivo) | ✅ | ✅ | ✅ (via rastreador) |

## Contribuição

Veja [contributing.md](./contributing.md) para as diretrizes gerais de contribuição.

Ao contribuir com adapters de gaming:
- Teste com dados reais de jogo sempre que possível
- Respeite os rate limits das APIs
- Trate falhas de autenticação de forma graceful
- Documente as peculiaridades específicas de cada plataforma
- Inclua exemplos no README do adapter

## Licença

BUSL 1.1

## Veja também

- [Documentação do Framework de Adapters](adapter-framework.md)
- [Diretrizes de Qualidade de Adapters](adapter-quality.md)
- [Guia da Comunidade](community-guide.md)
