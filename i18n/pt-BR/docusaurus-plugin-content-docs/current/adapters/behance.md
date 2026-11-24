---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Adaptador Behance para extração do Idiomark usando web scraping.

## Observação Importante

**A Behance não possui uma API pública.** Este adaptador usa web scraping para extrair sinais relevantes de personalidade de perfis públicos da Behance. O adaptador:

- Usa rate limiting conservador para evitar bloqueios
- Implementa cache inteligente para minimizar requisições
- Trata o parsing de HTML com fallbacks para mudanças de estrutura
- Respeita o robots.txt e as melhores práticas

Use com responsabilidade e esteja ciente de que scraping pode violar os Termos de Serviço da Behance. Este adaptador destina-se apenas a fins educacionais e de pesquisa.

## Recursos

- **Perfil do Usuário**: Nome de exibição, bio, localização, habilidades, informações de emprego
- **Projetos**: Trabalhos criativos com descrições, tags, ferramentas, áreas e estilos
- **Comentários**: Feedback e discussões em projetos
- **Coleções**: Coleções de projetos curadas com temas
- **Métricas de Engajamento**: Visualizações, apreciações, comentários, seguidores
- **Sinais Criativos**: Preferências de cor, uso de ferramentas, padrões de estilo
- **Dados de Colaboração**: Análise de projetos em equipe vs. trabalho solo

## Autenticação

O adaptador Behance usa autenticação baseada em nome de usuário (apenas perfis públicos).

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie for authenticated requests
})
```

## Rate Limits

Como a Behance não tem API oficial, o adaptador implementa rate limiting conservador:

- **Padrão**: 30 requisições por minuto
- **Configurável**: Ajuste via opção `requestsPerMinute`
- **Espera automática**: Pausa ao se aproximar dos limites
- **Respeita respostas 429**: Aguarda e repete em erros de rate limit

**Aviso**: Scraping agressivo pode resultar em banimento de IP ou restrições de conta. Sempre use a taxa mínima necessária.

## Uso

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Conservative limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authenticate (verifies profile exists)
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })

// Extract personality signals specifically from Behance data
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## Opções de Configuração

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Default: 3
  retryDelay?: number        // Default: 1000ms
  requestTimeout?: number    // Default: 30000ms
  userAgent?: string        // Custom user agent
  respectRateLimit?: boolean // Default: true
  requestsPerMinute?: number // Default: 30
  cacheEnabled?: boolean     // Default: true
}
```

## Tipos de Dados

| Tipo | Descrição |
|------|-------------|
| `profile` | Informações do perfil do usuário, bio, habilidades |
| `project` | Projetos criativos com descrições e metadados |
| `comment` | Comentários e discussões em projetos |
| `collection` | Coleções de projetos curadas |

## Sinais de Personalidade

O adaptador extrai sinais de personalidade específicos relevantes para profissionais criativos:

### Indicadores de Criatividade
- **Tags & Áreas**: Domínios de especialização (UI/UX, Ilustração, Branding, etc.)
- **Ferramentas**: Proficiência em software (Photoshop, Illustrator, Figma, etc.)
- **Estilos**: Preferências de estilo visual
- **Preferências de Cor**: Cores dominantes nos trabalhos

### Estilo de Trabalho
- **Freelance vs. Empresa**: Preferência de emprego
- **Proporção de Colaboração**: Projetos em equipe vs. solo
- **Volume de Projetos**: Frequência de produção
- **Engajamento**: Como o público responde aos trabalhos

### Análise de Habilidades
- **Habilidades Principais**: Principais domínios de especialização
- **Proficiência em Ferramentas**: Expertise em software
- **Domínios Criativos**: Especializações de mercado

### Presença Social
- **Contagem de Seguidores**: Tamanho da audiência
- **Taxa de Engajamento**: Visualizações/Apreciações por projeto
- **Atividade de Comentários**: Interação com a comunidade

## Métodos da API

### Métodos Principais
- `authenticate()` - Verifica se o perfil existe e está acessível
- `fetchData(options)` - Busca todos os dados relevantes para análise de personalidade
- `normalize(raw)` - Normaliza o conteúdo bruto para o formato padrão

### Busca de Dados
- `fetchUserProfile()` - Busca informações do perfil do usuário
- `fetchProjects(options)` - Busca os projetos criativos do usuário
- `fetchProjectComments(options)` - Busca comentários em projetos
- `fetchCollections(options)` - Busca coleções curadas
- `extractPersonalitySignals()` - Extrai dados de personalidade específicos da Behance

### Utilitários
- `extractRawText(options)` - Extrai texto bruto para análise
- `healthCheck()` - Verifica se o perfil está acessível
- `reset()` - Limpa o cache e reinicia o estado
- `getMetrics()` - Obtém estatísticas de requisições/cache
- `dispose()` - Libera os recursos

## Limitações

1. **Sem API Oficial**: Todos os dados são extraídos de páginas públicas
2. **Sensível a Taxa**: Pode ser bloqueado se usado de forma agressiva
3. **Mudanças de Estrutura**: Mudanças na estrutura do HTML podem quebrar o scraping
4. **Conteúdo Autenticado**: Conteúdo privado/adulto não é acessível
5. **Conteúdo Dinâmico**: Parte do conteúdo carrega via JavaScript e pode ser perdido

## Boas Práticas

1. **Use Limites Conservadores**: Comece com 10-20 requisições por minuto
2. **Ative o Cache**: Reduza requisições duplicadas
3. **Trate Erros com Elegância**: Perfis podem ser privados ou excluídos
4. **Monitore Bloqueios**: Fique atento a respostas 429 ou 403
5. **Respeite a Privacidade**: Extraia dados apenas de perfis públicos
6. **Adicione Atrasos**: Distribua as requisições ao longo do tempo

## Aviso Legal

Web scraping pode violar os Termos de Serviço da Behance. Este adaptador é fornecido para:

- Fins educacionais
- Pesquisa sobre dados publicamente disponíveis
- Uso pessoal no seu próprio perfil

**Sempre:**
- Consulte os ToS da Behance antes de usar
- Respeite o robots.txt
- Use os rate limits mínimos necessários
- Considere usar APIs oficiais quando disponíveis

## Exemplo: Fluxo Completo

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Check accessibility
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Extract personality signals
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Analyze creative style
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Fetch detailed content
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Extract text for NLP analysis
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## Privacidade de Dados

Este adaptador acessa apenas:
- Informações públicas do perfil
- Projetos compartilhados publicamente
- Comentários e discussões públicos

Nenhum conteúdo privado ou autenticado é acessado.

## Solução de Problemas

### Perfil Não Encontrado
- Verifique se o nome de usuário está correto
- Confira se o perfil é público
- Confirme que a conta está ativa

### Rate Limiting
- Reduza `requestsPerMinute`
- Ative o cache
- Adicione atrasos entre lotes

### Dados Faltando
- Parte do conteúdo carrega dinamicamente (JavaScript)
- Conteúdo adulto/privado é inacessível
- A estrutura do HTML pode ter mudado

### Problemas de Build
```bash
cd packages/adapters/behance
npm install
npm run build
```

## Licença

BUSL 1.1

## Contribuindo

Ao modificar este adaptador:

1. Teste o comportamento do rate limiting
2. Verifique o parsing de HTML com múltiplos perfis
3. Adicione fallbacks para mudanças de estrutura
4. Atualize a documentação para novos recursos
5. Teste com perfis ativos e inativos

## Recursos

- [Behance](https://www.behance.net/)
- [Termos do Adobe Behance](https://www.behance.net/terms)
- [Docs do Idiomark](/)

## Adaptadores Relacionados

- `@idiomark/adapter-dribbble` - Plataforma criativa similar
- `@idiomark/adapter-github` - Para portfólios de desenvolvedores
- `@idiomark/adapter-linkedin` - Para perfis profissionais
