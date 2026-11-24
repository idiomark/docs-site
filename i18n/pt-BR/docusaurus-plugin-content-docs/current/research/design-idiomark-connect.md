# Documento de Design do Idiomark Connect

**Data:** 2026-02-12
**Status:** Visão / Exploração de Design
**Autor:** Idiomark Team

## Resumo Executivo

Idiomark Connect é um protocolo de "sync de personalidade" - atualize sua personalidade digital uma vez, propague para todos os lugares. Pense nele como "OAuth para personalidades" - tecnologia em nível de infraestrutura que se torna um padrão para como a IA representa e gerencia perfis de personalidade de forma portátil.

## O Problema

### Para Desenvolvedores
- Você implanta 10 agentes em diferentes plataformas
- Cada um precisa de configuração de personalidade
- Você quer atualizar a voz da marca UMA VEZ e ter a mudança propagada para todos os lugares

### Para Humanos
- Sua personalidade evolui
- Seu conhecimento se atualiza
- Suas preferências mudam
- Por que atualizar manualmente 50 serviços de IA diferentes?

## A Solução

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## Arquitetura do Produto

### Três Camadas

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### Componentes Centrais

**1. Idiomark Registry** (O "GitHub das Personalidades")
- Hospedar arquivos .idiomark pública ou privadamente
- Histórico de versões (personality_v1, personality_v2...)
- Descobribilidade (busca, navegação, categorias)
- Webhooks notificam apps conectados quando a personalidade é atualizada

**2. Idiomark Sync** (O "Dropbox das Personalidades")
- Push em tempo real para todos os apps conectados quando você atualiza seu .idiomark
- Opcional - não é exigido pelo protocolo central
- API simples: `POST /sync` → todos os subscritores recebem a atualização

**3. SDKs do Idiomark Connect**
- Integração de 5 minutos para qualquer app
- JavaScript, Python, Go, Rust
- Hooks em frameworks de IA populares (LangChain, Vercel AI SDK, etc.)

## O Recurso "Me Use, Aqui Está Meu Dinheiro"

### Idiomark Connect - Sync de Personalidade ao Vivo

**Antes:**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**Depois:**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### Integração para Desenvolvedores (5 minutos)

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## Camada Social - Idiomark Social (Gratuito, Motor de Crescimento Viral)

Os recursos sociais servem como o tier gratuito que impulsiona a adoção.

### Círculos e Permissões

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### Casos de Uso

**Presenteação**
- Veja o que seus amigos realmente querem com base nas preferências em evolução deles
- Evite presentes que não combinam com os valores deles
- Conheça os interesses atuais deles (não de 3 anos atrás)

**Listas de Eventos de Vida**
- Listas de chá de bebê que combinam com o estilo de vida e valores
- Listas de casamento que não são genéricas
- Listas de formatura para objetivos de carreira reais

**Planejamento de Eventos**
- Planeje festas de aniversário que combinem com a vibe deles
- Viajem juntos sem fazer 100 perguntas
- Preparação para colaboração antes de kickoffs de projeto

## Estratégia de Monetização

**Abordagem:** Estilo Elon - construir algo útil, cobrar diretamente. Sem anúncios. Sem venda de dados.

| Tier | Preço | Recursos |
|------|-------|----------|
| **Free** | US$ 0 | Arquivos .idiomark manuais, apenas CLI, recursos sociais |
| **Connect** | US$ 20/mês | Sync, webhooks, registry, versionamento |
| **Teams** | US$ 99/mês | Múltiplos perfis, analytics, colaboração de equipe |
| **Enterprise** | Personalizado | SSO, SLA, opções self-hosted |

## Mercados-Alvo

### Primário: Desenvolvedores
- Construtores de agentes
- Desenvolvedores de games (personalidades de NPCs)
- Desenvolvedores de aplicações de IA
- Times de marca gerenciando presença de IA

### Secundário: Autores e Criadores
- Escritores de ficção construindo vozes de personagens consistentes
- Devs de games desenhando NPCs
- Criadores de conteúdo gerenciando voz de marca

### Terciário: Usuários Sociais
- Presenteadores que querem ser atenciosos
- Planejadores de eventos
- Pessoas que se importam com personalização

## Requisitos Técnicos

### Para o Idiomark (Já Existe)
- ✅ Formato de arquivo (.idiomark)
- ✅ Extração de redes sociais
- ✅ Validação
- ✅ Framework de adaptadores

### Para o Idiomark Connect (A Construir)
- Serviço de registry (hospedagem, versionamento)
- Serviço de sync (webhooks, atualizações em tempo real)
- SDKs (JS, Python, Go, Rust)
- Autenticação e permissões

### Para o Idiomark Social (A Construir)
- Grafo social (círculos, permissões)
- Recursos de descoberta (busca, navegação)
- Integrações de registry (presentes, eventos)

## Métricas de Sucesso

- Adoção por desenvolvedores (instalações de SDK)
- Arquivos .idiomark em circulação (contagem no registry)
- Aplicações conectadas (integrações)
- Engajamento social (círculos, compartilhamentos)
- Receita (assinaturas Connect)

## Próximos Passos

1. **MVP**: Registry + sync básico + SDK JS
2. **Integrações**: 2-3 apps vitrine (Cursor, plugin do ChatGPT, game engine)
3. **Camada social**: Círculos, permissões, sugestões de presentes
4. **Recursos enterprise**: SSO, self-hosted, SLAs

## Declaração de Visão

> "Estamos construindo um pedaço de infraestrutura que vai nos sobreviver - um protocolo que se torna o padrão para como a IA representa e gerencia personalidade. Como o TCP/IP para identidade, o Idiomark se torna a camada fundamental que todas as aplicações de IA assumem que existe."

---

*Este documento captura a visão inicial e a exploração de design do Idiomark Connect. Os detalhes de implementação serão refinados conforme o projeto avança.*
