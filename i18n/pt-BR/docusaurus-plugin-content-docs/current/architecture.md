# Idiomark — Documentação de Arquitetura

Um mergulho profundo na arquitetura do sistema Idiomark, nos fluxos de dados e nas decisões de design.

---

## Sumário

1. [Arquitetura do sistema](#system-architecture)
2. [Design de componentes](#component-design)
3. [Fluxos de dados](#data-flows)
4. [Modelo de segurança](#security-model)
5. [Considerações de escalabilidade](#scalability-considerations)
6. [Decisões de design](#design-decisions)

---

## Visão geral do fluxo de dados

O Idiomark processa os dados do usuário por meio de um pipeline estruturado, transformando conteúdo bruto de várias plataformas em perfis de personalidade prontos para IA.

```mermaid
---
title: Idiomark Data Flow
---
flowchart LR
    subgraph Sources["Data Sources"]
        direction TB
        A1["Twitter/X"]
        A2["GitHub"]
        A3["Reddit"]
        A4["Discord"]
        A5["Bluesky"]
    end

    subgraph Adapters["Platform Adapters"]
        direction TB
        B1["Twitter Adapter"]
        B2["GitHub Adapter"]
        B3["Reddit Adapter"]
        B4["Discord Adapter"]
        B5["Bluesky Adapter"]
    end

    subgraph Core["Idiomark Core"]
        direction TB
        C1["Extractor"]
        C2["Analyzer"]
        C3["Generator"]
    end

    subgraph Output["Output"]
        direction TB
        D1["Idiomark File"]
        E1["Inference Engine"]
        F1["AI Response"]
    end

    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    A5 --> B5

    B1 & B2 & B3 & B4 & B5 --> C1

    C1 --> C2
    C2 --> C3
    C3 --> D1

    D1 --> E1
    E1 --> F1

    style Sources fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style Adapters fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Core fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Output fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

### Etapas principais

| Etapa | Descrição |
|-------|-------------|
| **Fontes de dados** | Conteúdo do usuário de plataformas sociais, repositórios de código, fóruns e apps de mensageria |
| **Adapters** | Conectores específicos por plataforma que normalizam os dados para um formato comum |
| **Extractor** | Processa o conteúdo bruto e extrai sinais relevantes de personalidade |
| **Analyzer** | Executa análise de NLP, detecção de padrões e identificação de traços |
| **Generator** | Cria arquivos Idiomark estruturados com perfis de personalidade validados |
| **Inference Engine** | Carrega arquivos Idiomark e gera respostas de IA com consciência de contexto |

---

## Arquitetura do sistema {#system-architecture}

### Visão de alto nível

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Applications                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Web App    │  │   iOS App    │  │ Android App  │  │    CLI       │  │
│  │   (Next.js)  │  │   (Swift)    │  │  (Kotlin)    │  │   (Node.js)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │                 │
          └─────────────────┴─────────────────┴─────────────────┘
                                    │
          ┌───────────────────────────────────────────────────┐
          │              Idiomark Layer (Monorepo)        │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │  Core   │  │Storage  │  │  Sync   │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │Adapters │  │Identity │  │  Teams  │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │ Mobile  │  │Version  │  │ Browser │  │ ... │  │
          │  │  SDKs   │  │ History │  │Extension│  │     │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          └──────────────────────────┬────────────────────────────┘
                                     │
          ┌──────────────────────────┴────────────────────────────┐
          │                   External Services                     │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐   │
          │  │   AWS   │  │Cloudflare│  │  OpenAI  │  │ ... │   │
          │  │   S3    │  │    R2    │  │  Anthropic│ │     │   │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘   │
          └──────────────────────────────────────────────────────┘
```

### Dependências entre pacotes

```
@idiomark/core
  └── (no internal dependencies)

@idiomark/adapters
  └── @idiomark/core

@idiomark/storage
  ├── @idiomark/core
  ├── @aws-sdk/client-s3
  └── @cloudflare/workers-types

@idiomark/sync
  ├── @idiomark/storage
  └── ws (WebSocket)

@idiomark/identity
  └── @idiomark/core
  ├── tweetnacl (crypto)
  ├── @noble/curves (crypto)
  └── uuid

@idiomark/teams
  ├── @idiomark/core
  ├── @idiomark/storage
  └── zod (validation)

@idiomark/mobile-sdk-ios
  ├── @idiomark/storage
  ├── @idiomark/sync
  └── @idiomark/inference

@idiomark/mobile-sdk-android
  ├── @idiomark/storage
  ├── @idiomark/sync
  ├── @idiomark/inference
  └── okhttp3 (networking)
```

---

## Design de componentes {#component-design}

### 1. Core (@idiomark/core)

**Propósito**: extração, validação e geração de arquivos Idiomark.

**Classes principais**:

```typescript
IdiomarkExtractor     // Extract personality from content
IdiomarkGenerator     // Generate Idiomark file from personality
IdiomarkValidator     // Validate Idiomark file structure
IdiomarkReader        // Consume personality for inference
```

**Princípios de design**:
- Programação funcional pura para transformações de dados
- Estruturas de dados imutáveis
- Zod para validação em tempo de execução
- Padrão adapter para extensibilidade

### 2. Storage (@idiomark/storage)

**Propósito**: armazenamento em nuvem multi-provider com cache e criptografia.

**Arquitetura**:

```
┌──────────────────────────────────────────────┐
│              IdiomarkStorage (Manager)             │
│  ┌─────────────────────────────────────────┐  │
│  │     AbstractStorageAdapter (Base)      │  │
│  │  - Event emission                       │  │
│  │  - Retry logic with exponential backoff  │  │
│  │  - In-memory caching with TTL            │  │
│  │  - Rate limiting                         │  │
│  └─────────────────────────────────────────┘  │
│                     │                        │
│  ┌──────────────┐   ┌──────────────┐        │
│  │ S3Adapter    │   │ R2Adapter    │   ...   │
│  └──────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
```

**Padrões de design**:
- **Padrão Adapter**: base abstrata com implementações específicas por provider
- **Padrão Strategy**: diferentes estratégias de armazenamento (cache-first, write-through)
- **Padrão Observer**: emissão de eventos para hooks de ciclo de vida

### 3. Sync (@idiomark/sync)

**Propósito**: sincronização em tempo real baseada em WebSocket.

**Arquitetura**:

```
┌─────────────────────────────────────────────────────┐
│                    Sync Server                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Server (ws library)          │  │
│  │  - Connection manager                        │  │
│  │  - JWT authentication                        │  │
│  │  - Broadcast engine                           │  │
│  │  - Heartbeat monitor                         │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ Channel:     │  │ Channel:     │                │
│  │ idiomark:{fileId}  │  │ user:{userId} │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    Sync Client                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Client                         │  │
│  │  - Auto-reconnection                          │  │
│  │  - Offline event queue                       │  │
│  │  - Message routing                            │  │
│  │  - Subscription management                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │        Offline Queue                         │   │
│  │  - Stores events when disconnected          │   │
│  │  - Flushes on reconnect                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Padrões de design**:
- **Publisher-Subscriber**: mensageria baseada em canais
- **Padrão Command**: ações encapsuladas em tipos de mensagem
- **Padrão State**: gerenciamento do estado de conexão

### 4. Identity (@idiomark/identity)

**Propósito**: verificação de identidade com preservação de privacidade usando provas ZK.

**Arquitetura**:

```
┌─────────────────────────────────────────────────────┐
│                 Identity Verification                 │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │   Crypto     │  │    Claims   │  │Verifier │  │
│  │  - Keys      │  │  - Issue     │  │- Verify │  │
│  │  - Sign      │  │  - Revoke    │  │- Score  │  │
│  │  - DID       │  │  - Validate  │  │         │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │     Zero-Knowledge Proof System             │   │
│  │  - Ownership proofs                         │   │
│  │  - Timestamp proofs                         │   │
│  │  - Authorship proofs                         │   │
│  │  - Membership proofs                        │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Padrões de design**:
- **Padrão Builder**: construção fluente de claims
- **Padrão Strategy**: diferentes tipos de prova
- **Padrão Factory**: geração de chaves e claims

### 5. Teams (@idiomark/teams)

**Propósito**: colaboração em equipe com RBAC.

**Arquitetura**:

```
┌─────────────────────────────────────────────────────┐
│                   Team Collaboration                   │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ TeamManager  │  │MemberManager │  │Resource │  │
│  │ - CRUD       │  │ - Add/Remove  │  │Manager │  │
│  │ - Stats      │  │ - Roles      │  │- Share  │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Permission Checker (RBAC)           │   │
│  │  - Role-based access control                │   │
│  │  - Resource ownership checks                │   │
│  │  - Permission conditions                    │   │
│  └─────────────────────────────────────────────┘   │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Invitation Manager                   │   │
│  │  - Token-based invites                     │   │
│  │  - Email delivery                          │   │
│  │  - Expiration handling                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Padrões de design**:
- **Padrão ACL**: Listas de Controle de Acesso com herança de papéis
- **Padrão Specification**: condições de permissão
- **Padrão Repository**: abstração de acesso a dados

### 6. SDKs móveis

#### SDK iOS

```
┌─────────────────────────────────────────────┐
│              IdiomarkSDK (Swift)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - @Published properties                │  │
│  │  - ObservableObject protocol           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Swift Concurrency               │  │
│  │  - async/await                         │  │
│  │  - Actor pattern                        │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

#### SDK Android

```
┌─────────────────────────────────────────────┐
│             IdiomarkSDK (Kotlin)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - StateFlow                            │  │
│  │  - Coroutines                           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Android Architecture           │  │
│  │  - Singleton object                    │  │
│  │  - Lazy initialization                  │  │
│  │  - OkHttp networking                   │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## Fluxos de dados {#data-flows}

### Fluxo 1: Extração de personalidade

```
User Content (Tweets, Posts, Code)
        ↓
┌─────────────────────────────────────────────────┐
│              Platform Adapters                  │
│  - TwitterAdapter                            │
│  - GitHubAdapter                             │
│  - RedditAdapter                             │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│               IdiomarkAnalyzer                     │
│  - NLP processing                            │
│  - Pattern extraction                        │
│  - Domain detection                          │
│  - Value analysis                            │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkGenerator                     │
│  - Structure validation                      │
│  - File creation                            │
│  - Signature generation                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌─────┴─────┐
        │ Idiomark File │
        └─────────┘
```

### Fluxo 2: Armazenamento em nuvem

```
┌─────────────────────────────────────────────────┐
│               Application                      │
│  - Web, iOS, Android, CLI                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkStorage                        │
│  - Encryption (AES-256-GCM)                   │
│  - Compression                               │
│  - ETag calculation                          │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌───────┴────────┐
        │ Storage Adapter │
        │  (S3, R2, FS)  │
        └────────────────┘
               │
               ↓
        ┌─────────────────┐
        │  Cloud Storage   │
        │  (S3, R2, etc.) │
        └─────────────────┘
```

### Fluxo 3: Sincronização em tempo real

```
┌──────────────────────┐         ┌──────────────────────┐
│    Client A          │         │    Client B          │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  Local Storage │  │         │  │  Local Storage │  │
│  └───────┬────────┘  │         │  └───────┬────────┘  │
└────────┼───────────┘         └────────┼───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │ WebSocket
                    ↓
         ┌──────────────────────┐
         │   Sync Server        │
         │  - Broadcast engine  │
         │  - Presence tracker │
         └──────────────────────┘
```

### Fluxo 4: Verificação de identidade

```
┌──────────────────────┐
│      User            │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Generate Keys       │
│  - ed25519 keypair  │
│  - DID generation   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Issue Claim         │
│  - Platform link     │
│  - ZK proof         │
│  - Signature        │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Verify Claim        │
│  - Proof validation │
│  - Signature check  │
│  - Trust scoring    │
└──────────────────────┘
```

---

## Modelo de segurança {#security-model}

### Estratégia de criptografia

1. **Criptografia no lado do cliente**
   - Arquivos criptografados antes do upload
   - Criptografia AES-256-GCM
   - Chaves armazenadas com segurança (Keychain/Keystore)

2. **Provas de conhecimento zero**
   - Provar posse sem revelar dados privados
   - zk-SNARKs para provas compactas
   - Contratos verificadores on-chain

3. **Autenticação**
   - Autenticação de API baseada em JWT
   - Rotação e renovação de tokens
   - Suporte a autenticação multifator

### Privacidade dos dados

| Tipo de dado | Armazenamento | Criptografia | Acesso |
|-----------|---------|------------|--------|
| Arquivos Idiomark | Criptografados em repouso | AES-256-GCM | Proprietário + usuários com compartilhamento |
| Chaves de identidade | Criptografadas | Com suporte de hardware | Apenas o proprietário |
| Tokens de sync | Efêmeros | TLS em trânsito | Usuários autenticados |
| Logs de auditoria | Criptografados | AES-256 | Admins da equipe |

---

## Considerações de escalabilidade {#scalability-considerations}

### Escala do armazenamento

- **S3/R2**: projetado para escalabilidade horizontal infinita
- **Cache em CDN**: arquivos públicos armazenados em cache na borda
- **Cache por ETag**: reduz transferências desnecessárias
- **Paginação**: todas as operações de listagem suportam paginação

### Escala do sync

- **Connection Pooling**: o servidor WebSocket escala horizontalmente
- **Sharding de canais**: broadcast para subconjuntos de canais
- **Filas de mensagens**: filas offline para confiabilidade
- **Heartbeat**: keep-alive com ping-pong

### Rate limits da API

| Plano | Requisições/min | Concorrentes | Burst |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## Decisões de design {#design-decisions}

### Por que um monorepo?

- **Tipos compartilhados**: modelos consistentes em todos os pacotes
- **Testes unificados**: testes de integração entre pacotes
- **Releases simplificados**: versionamento de todos os pacotes em conjunto
- **Compartilhamento de código**: utilitários comuns em um só lugar

### Por que TypeScript?

- **Segurança de tipos**: captura erros em tempo de compilação
- **Ótimo suporte em IDEs**: autocomplete, refatoração
- **Adoção fácil**: familiar para a maioria dos desenvolvedores
- **Multiplataforma**: roda em Node.js, navegadores e mobile

### Por que pacotes separados?

- **Tree Shaking**: importe apenas o que precisa
- **Releases independentes**: versionamento de pacotes separadamente
- **Fronteiras claras**: cada pacote tem uma única responsabilidade
- **Flexibilidade**: combine conforme necessário

### Por que SDKs móveis?

- **Desempenho nativo**: melhor que web views
- **Suporte offline**: cache local e sincronização
- **Notificações push**: atualizações em tempo real
- **Recursos da plataforma**: componentes de UI nativos

---

## Otimização de desempenho

### Otimização da extração

- **Chunking**: conteúdo grande dividido em partes
- **Processamento paralelo**: múltiplas fontes processadas concorrentemente
- **Cache**: reutilização de extrações anteriores
- **Atualizações incrementais**: atualiza apenas o conteúdo alterado

### Otimização do armazenamento

- **Compressão**: compressão Gzip antes do upload
- **Operações em lote**: combinação de múltiplas operações
- **Lazy Loading**: carrega apenas o necessário
- **Indexação**: busca rápida por ID, tags e metadados

### Otimização do sync

- **Delta Sync**: sincroniza apenas os dados alterados
- **Compressão**: compressão de mensagens WebSocket
- **Connection Pooling**: reutilização de conexões
- **Reconexão inteligente**: backoff exponencial

---

**Fim da documentação de arquitetura**
