# Idiomark - Documento de Requisitos do Produto

**Versão**: 1.0.0
**Status**: Rascunho
**Última atualização**: 11/02/2026
**Product Owner**: Equipe Idiomark

---

## Resumo executivo

**Idiomark** é um protocolo aberto para extrair, estruturar e padronizar a personalidade e o estilo de comunicação humanos para aplicações de IA. Posiciona-se como o "padrão que faltava" para a camada de personalidade pós-inferência — uma lacuna de mercado que se abre à medida que a inferência de IA se torna commodity.

### Declaração de visão

> Tornar-se o padrão de fato para representação de personalidade em aplicações de IA, permitindo que sistemas de IA se comuniquem com uma voz autêntica e personalizada, em vez de respostas corporativas genéricas.

### Oportunidade de mercado

```
Estado atual:                          Com Idiomark:
Usuário → Modelo de IA → Resposta genérica       Usuário → Modelo de IA → Camada Idiomark → Resposta "com a sua cara"
```

**Insight-chave**: a inferência de IA está se tornando commodity rapidamente (OpenRouter, etc.). A **camada de personalidade pós-inferência** é um mercado aberto, sem padrão estabelecido.

---

## Tabela de conteúdos

1. [Declaração do problema](#problem-statement)
2. [Visão geral do produto](#product-overview)
3. [Público-alvo](#target-audience)
4. [Requisitos do produto](#product-requirements)
5. [Arquitetura técnica](#technical-architecture)
6. [Estratégia de go-to-market](#go-to-market-strategy)
7. [Modelo de negócio](#business-model)
8. [Métricas de sucesso](#success-metrics)
9. [Roadmap](#roadmap)
10. [Riscos e mitigações](#risks--mitigations)

---

## Declaração do problema {#problem-statement}

### Dores atuais do mercado

| Dor | Descrição | Impacto |
|------------|-------------|--------|
| **Respostas genéricas de IA** | Todos os assistentes de IA soam iguais — corporativos, neutros, sem personalidade | Experiência ruim, falta de personalização |
| **Sem padrão de personalidade** | Cada app constrói sistemas de personalidade próprios | Mercado fragmentado, sem interoperabilidade |
| **Integração difícil** | Adicionar personalidade à IA exige engenharia de prompt extensa | Alto custo de desenvolvimento |
| **Sem portabilidade** | Personalidades não migram entre aplicações/modelos | Vendor lock-in |
| **Preocupações de privacidade** | Dados dos usuários espalhados por plataformas, sem controle | Riscos de segurança e conformidade |

### Solução proposta

**Idiomark** — Um padrão aberto que:
1. **Extrai** personalidade de pegadas digitais existentes (Twitter, GitHub, Reddit, etc.)
2. **Padroniza** a personalidade em um formato de arquivo `.idiomark` portátil
3. **Integra** com qualquer modelo de IA via injeção simples de prompt
4. **Protege** a privacidade do usuário com extração local-first e armazenamento criptografado opcional

---

## Visão geral do produto {#product-overview}

### Proposta de valor central

**"Sua personalidade, portátil. IA que soa como você."**

### Posicionamento do produto

| Dimensão | Posicionamento |
|-----------|-------------|
| **Categoria** | Infraestrutura de IA / Ferramenta para desenvolvedores |
| **Analogia principal** | "OAuth para personalidade" / "RSS para feeds de personalidade" |
| **Estratégia open source** | Manual da Red Hat + Docker — protocolo aberto, infraestrutura proprietária |
| **Fosso competitivo** | Efeitos de rede da adoção do padrão |

### Diferenciadores-chave

| Recurso | Idiomark | Concorrentes |
|---------|-----|-------------|
| Protocolo aberto | ✅ | ❌ |
| Extração multiplataforma | ✅ | Limitada |
| Agnóstico ao modelo | ✅ | Específico do fornecedor |
| Formato portátil | ✅ | ❌ |
| Privacidade em primeiro lugar | ✅ | Variável |
| Adaptadores da comunidade | ✅ | ❌ |

---

## Público-alvo {#target-audience}

### Segmentos primários

#### 1. Desenvolvedores individuais (40%)
- **Persona**: indie hackers, fundadores solo, entusiastas de IA
- **Necessidades**: integração fácil, ferramentas gratuitas/baratas
- **Casos de uso**: assistentes de IA pessoais, projetos paralelos, experimentação

#### 2. Pequenas e médias empresas (35%)
- **Persona**: startups, pequenas empresas de tecnologia, agências de marketing
- **Necessidades**: consistência da voz da marca, IA de suporte ao cliente
- **Casos de uso**: extração da personalidade da marca, bots de atendimento, geração de conteúdo

#### 3. Enterprise (20%)
- **Persona**: grandes empresas, agências, plataformas
- **Necessidades**: conformidade, segurança, escalabilidade, opções white-label
- **Casos de uso**: bases de conhecimento corporativas, monitoramento de marca, experiência do cliente

#### 4. Contribuidores de adaptadores (5%)
- **Persona**: desenvolvedores open source, caçadores de bounties
- **Necessidades**: documentação clara, compensação justa
- **Casos de uso**: construir adaptadores de plataforma, contribuir com o protocolo

### Personas de usuário

#### Persona 1: "Alex, o desenvolvedor indie"
- Idade: 28
- Função: fundador solo construindo apps de IA
- Objetivos: adicionar personalidade aos apps rapidamente, configuração mínima
- Dores: recursos limitados, precisa de vitórias rápidas
- Solução Idiomark: ferramenta CLI + tier gratuito

#### Persona 2: "Sarah, a líder de marketing"
- Idade: 34
- Função: marketing em uma empresa SaaS de médio porte
- Objetivos: garantir voz de marca consistente em todos os pontos de contato de IA
- Dores: várias ferramentas de IA com saídas inconsistentes
- Solução Idiomark: extração da personalidade da marca + dashboard web

#### Persona 3: "Jordan, o engenheiro de plataforma"
- Idade: 41
- Função: gerente de engenharia em uma empresa
- Objetivos: integrar personalidade à infraestrutura de IA existente
- Dores: segurança, conformidade, escala
- Solução Idiomark: opção self-hosted + SLA empresarial

---

## Requisitos do produto {#product-requirements}

### Requisitos funcionais

#### FR1: Extração de personalidade
| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| FR1.1 | Extrair do Twitter (tweets, respostas) | P0 | Planejado |
| FR1.2 | Extrair do GitHub (issues, PRs, comentários) | P0 | Planejado |
| FR1.3 | Extrair do Reddit (posts, comentários) | P0 | Planejado |
| FR1.4 | Autenticação OAuth para todas as plataformas | P0 | Planejado |
| FR1.5 | Tamanho de amostra configurável (500-10.000+ palavras) | P1 | Planejado |
| FR1.6 | Extração incremental (atualizar Idiomark existente) | P2 | Planejado |
| FR1.7 | Suporte a entrada/upload manual | P2 | Roadmap |

#### FR2: Análise de personalidade
| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| FR2.1 | Análise de voz (tom, formalidade, humor, sarcasmo) | P0 | Planejado |
| FR2.2 | Extração de padrões (tamanho de frase, uso de emojis) | P0 | Planejado |
| FR2.3 | Detecção de expertise em domínios | P0 | Planejado |
| FR2.4 | Inferência de valores/crenças | P1 | Planejado |
| FR2.5 | Extração de base de conhecimento (entidades, tópicos) | P1 | Planejado |
| FR2.6 | Pontuação de confiança para todas as métricas | P1 | Planejado |

#### FR3: Formato de arquivo e armazenamento
| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| FR3.1 | Formato de arquivo .idiomark baseado em JSON | P0 | Especificação concluída |
| FR3.2 | Versionamento e compatibilidade retroativa | P0 | Especificação concluída |
| FR3.3 | Assinatura digital para integridade | P1 | Planejado |
| FR3.4 | Suporte a criptografia para perfis sensíveis | P1 | Roadmap |
| FR3.5 | Ferramentas de validação | P1 | Planejado |

#### FR4: Integração de inferência
| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| FR4.1 | Ferramenta CLI para inferência local | P0 | Planejado |
| FR4.2 | SDKs (JavaScript, Python) | P0 | Planejado |
| FR4.3 | Geração de system prompt | P0 | Especificação concluída |
| FR4.4 | Compatibilidade agnóstica ao modelo | P0 | Especificação concluída |
| FR4.5 | Métricas de qualidade de resposta | P2 | Roadmap |
| FR4.6 | Suporte a inferência em streaming | P2 | Roadmap |

#### FR5: Experiência do desenvolvedor
| ID | Requisito | Prioridade | Status |
|----|-------------|----------|--------|
| FR5.1 | CLI com comandos extract/validate/serve | P0 | Planejado |
| FR5.2 | Dashboard web (extração sem código) | P1 | Em andamento |
| FR5.3 | Framework de adaptadores para contribuidores | P0 | Especificação concluída |
| FR5.4 | Documentação abrangente | P0 | Em andamento |
| FR5.5 | Perfis de exemplo e casos de uso | P1 | Planejado |

### Requisitos não funcionais

#### NFR1: Desempenho
| Requisito | Meta | Medição |
|-------------|--------|-------------|
| Tempo de extração | < 5 min para 1.000 posts | Tempo até o arquivo .idiomark |
| Tempo de análise | < 30 seg para o perfil | Tempo de processamento de NLP |
| Tamanho do arquivo | < 100 KB típico | JSON comprimido |
| Latência da API | < 500ms p95 | Endpoint de inferência |

#### NFR2: Segurança e privacidade
| Requisito | Especificação |
|-------------|---------------|
| Consentimento do usuário | Opt-in explícito para extração |
| Minimização de dados | Coletar apenas os dados necessários |
| Sem armazenamento bruto | Não armazenar dados brutos das plataformas permanentemente |
| Direito à exclusão | Usuários podem excluir arquivos Idiomark |
| Scopes OAuth | Permissões mínimas necessárias |
| Criptografia | Opcional para perfis armazenados |
| Conformidade | Compatível com GDPR, CCPA |

#### NFR3: Compatibilidade
| Requisito | Especificação |
|-------------|---------------|
| Node.js | >= 18.0.0 |
| Gerenciador de pacotes | pnpm >= 9.0.0 |
| Navegadores | Navegadores modernos (Chrome, Firefox, Safari, Edge) |
| Modelos de IA | GPT-4, Claude, Llama, Mistral (testados) |

#### NFR4: Confiabilidade
| Requisito | Meta |
|-------------|--------|
| Uptime (serviços hospedados) | 99,5% |
| Perda de dados | 0% |
| Tempo de recuperação | < 1 hora |

---

## Arquitetura técnica {#technical-architecture}

### Componentes do sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    ECOSSISTEMA Idiomark                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   Idiomark-CLI    │    │   Idiomark-API    │    │   Idiomark-REG    │  │
│  │   (Extract)  │───▶│   (Inference)│───▶│  (Registry)  │  │
│  │    Grátis      │    │     Pago     │    │    Freemium  │  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│         ↓                    ↓                    ↓         │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              PROTOCOLO OPEN SOURCE                   │   │
│  │     (Especificação + Implementação de referência)               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Estrutura de pacotes (monorepo)

```
idiomark/
├── packages/
│   ├── core/          # Extraction, analysis, validation logic
│   ├── cli/           # Command-line interface
│   ├── sdk/           # Developer SDKs (JS, Python)
│   ├── adapters/      # Platform adapters (Twitter, GitHub, etc.)
│   ├── inference/     # Inference integration layer
│   └── web/           # Web dashboard (Next.js)
├── docs/              # Protocol specification
├── examples/          # Example .idiomark files
└── scripts/           # Build and deployment scripts
```

### Fluxo de dados

```mermaid
sequenceDiagram
    participant User
    participant CLI as Idiomark CLI
    participant Adapter as Platform Adapter
    participant Analyzer as Personality Analyzer
    participant Output as .Idiomark File

    User->>CLI: idiomark extract --twitter
    CLI->>Adapter: OAuth authentication
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch content (N posts)
    Adapter-->>CLI: Raw data (JSON)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer->>Analyzer: Pattern extraction
    Analyzer->>Analyzer: Domain detection
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

---

## Estratégia de go-to-market {#go-to-market-strategy}

### Fase 1: Fundação (meses 1-3)

**Objetivo**: estabelecer o protocolo como padrão confiável

| Tática | Descrição | Responsável | Métrica |
|--------|-------------|--------|--------|
| Documentação | Especificação completa, guias, exemplos | Tech | 10+ docs |
| CLI v1 | Extração básica (Twitter, GitHub) | Eng | CLI funcionando |
| Bounties de adaptadores | Lançar programa de bounties | Com | 5 adaptadores |
| Construção de comunidade | GitHub, Twitter, Bluesky | Growth | 500 membros |

### Fase 2: Ecossistema (meses 4-9)

**Objetivo**: impulsionar a adoção pela experiência do desenvolvedor

| Tática | Descrição | Responsável | Métrica |
|--------|-------------|--------|--------|
| Dashboard web | Extração de personalidade sem código | Product | 1.000 usuários |
| Idiomark Registry | Compartilhar e descobrir personalidades | Product | 500 perfis |
| Lançamento de SDKs | SDKs JavaScript e Python | Eng | 100 instalações npm/semana |
| Templates de integração | Exemplos prontos para uso | DevRel | 10 templates |
| Marketing de conteúdo | Posts de blog, tutoriais, vídeos | Growth | 20K visualizações |

### Fase 3: Crescimento (meses 10-18)

**Objetivo**: escalar para adoção mainstream

| Tática | Descrição | Responsável | Métrica |
|--------|-------------|--------|--------|
| Recursos enterprise | White-label, SSO, analytics | Product | 10 clientes enterprise |
| API de inferência | Inferência de personalidade gerenciada | Eng | 10K requisições/dia |
| Parcerias | Integrar com plataformas de IA | BizDev | 5 parcerias |
| Personalidade de marca | Foco em casos de uso enterprise | Marketing | 100 estudos de caso |

### Estratégia de canais

| Canal | Tipo | Investimento | ROI esperado |
|---------|------|------------|--------------|
| GitHub (orgânico) | Open source | Alto (tempo) | Alto (credibilidade) |
| Comunidades de devs | Reddit, HN, Bluesky | Médio | Médio (early adopters) |
| Marketing de conteúdo | Blog, YouTube, X | Médio | Alto (conhecimento) |
| Relações com desenvolvedores | Conferências, workshops | Médio | Alto (adoção) |
| Anúncios pagos | Google, sites de devs | Baixo | Baixo (nicho) |
| Parcerias | Plataformas de IA | Baixo | Alto (distribuição) |

---

## Modelo de negócio {#business-model}

### Fontes de receita

#### 1. Serviços gerenciados (primária - 60%)
**Idiomark Cloud** - Extração e inferência de personalidade hospedadas

| Tier | Recursos | Preço | Alvo |
|------|----------|-------|--------|
| Free | Apenas CLI, extração local | US$ 0 | Desenvolvedores individuais |
| Pro | Dashboard web, 100 extrações/mês | US$ 29/mês | PMEs, profissionais |
| Business | 1.000 extrações/mês, acesso à API | US$ 299/mês | Startups, agências |
| Enterprise | Ilimitado, white-label, SSO | Sob consulta | Grandes empresas |

#### 2. Idiomark Registry (secundária - 25%)
**Marketplace de personalidades** - Compartilhe, descubra e licencie personalidades

| Modelo | Descrição | Receita |
|-------|-------------|---------|
| Hospedagem gratuita | Personalidades públicas | US$ 0 |
| Hospedagem privada | Armazenamento pessoal criptografado | US$ 5/mês |
| Licenciamento | Marketplace de personalidade de marcas | Taxa de 20% |

#### 3. API de inferência (terciária - 10%)
**Personalidade como Serviço** - Aplique personalidades a qualquer modelo de IA

| Preço | Descrição |
|---------|-------------|
| US$ 0,001/requisição | Cobrança por inferência |
| Descontos por volume | Tiers enterprise |

#### 4. Serviços enterprise (quaternária - 5%)
**Serviços profissionais** - Implementações personalizadas

| Serviço | Preço |
|----------|-------|
| Desenvolvimento de adaptador personalizado | US$ 5.000+ |
| Deployment on-premise | US$ 25.000+ |
| Treinamento e suporte | US$ 200/hora |

### Economia unitária

| Métrica | Meta |
|--------|--------|
| CAC (tier Pro) | US$ 50 |
| LTV (tier Pro) | US$ 350 |
| Período de payback | < 2 meses |
| Margem bruta | 80%+ |

### Filosofia de precificação

1. **Funil freemium** - CLI grátis → dashboard/API pagos
2. **Protocolo aberto** - Sem vendor lock-in, custos de troca
3. **Precificação baseada em valor** - Cobrar pela conveniência, não pelo protocolo
4. **Competitivo com build interno** - Mais barato do que construir internamente

---

## Métricas de sucesso {#success-metrics}

### Métrica North Star

**"Extrações Idiomark ativas mensais"** - mede o uso ativo do protocolo

### Métricas de produto

| Métrica | Mês 3 | Mês 6 | Mês 12 | Mês 18 |
|--------|---------|---------|----------|----------|
| MAU (extrações) | 100 | 1.000 | 10.000 | 50.000 |
| Estrelas no GitHub | 500 | 2.000 | 5.000 | 10.000 |
| Downloads semanais no NPM | 50 | 500 | 5.000 | 25.000 |
| Adaptadores de plataforma | 5 | 10 | 20 | 50 |
| Usuários pagantes | 0 | 50 | 500 | 5.000 |
| MRR | US$ 0 | US$ 1.500 | US$ 15.000 | US$ 150.000 |

### Métricas de qualidade

| Métrica | Meta |
|--------|--------|
| Precisão da personalidade (avaliação humana) | > 80% |
| Correspondência de qualidade de resposta | > 75% |
| Uptime da API | > 99,5% |
| Tempo de correção de bugs | < 48 horas |
| Cobertura da documentação | > 90% |

### Métricas de comunidade

| Métrica | Meta |
|--------|--------|
| Estrelas no GitHub | 500 (M3), 2.000 (M6), 5.000 (M12) |
| Contribuidores ativos | 10 (M6), 25 (M12), 50 (M18) |
| PRs de adaptadores/mês | 5 (M6), 10 (M12), 20 (M18) |

---

## Roadmap {#roadmap}

### Fase 1: Fundação (meses 1-3) - ✅ Em andamento

**Entregas**:
- [x] Especificação do protocolo v1.0
- [ ] Ferramenta CLI (extract, validate, serve)
- [ ] Adaptadores centrais (Twitter, GitHub, Reddit)
- [ ] Interface web básica
- [ ] Programa de bounties de adaptadores
- [ ] Documentação inicial

**Critérios de sucesso**: CLI funcionando com 3 adaptadores de plataforma

### Fase 2: Ecossistema (meses 4-9)

**Entregas**:
- [ ] Dashboard web (extração sem código)
- [ ] Idiomark Registry (compartilhar personalidades)
- [ ] SDK JavaScript v1.0
- [ ] SDK Python v1.0
- [ ] API de inferência (serviço gerenciado)
- [ ] 10+ adaptadores de plataforma
- [ ] Templates de integração

**Critérios de sucesso**: 1.000 usuários ativos, 500 personalidades no registry

### Fase 3: Enterprise (meses 10-18)

**Entregas**:
- [ ] Recursos de personalidade de marca
- [ ] Deployments white-label
- [ ] Dashboard de analytics
- [ ] Gerenciamento de equipes/personas
- [ ] SSO empresarial
- [ ] Opção on-premise
- [ ] SLAs e suporte

**Critérios de sucesso**: 10 clientes enterprise, US$ 150K MRR

### Fase 4: Padronização (meses 19+)

**Entregas**:
- [ ] Processo de RFC para mudanças no protocolo
- [ ] Modelo de governança
- [ ] Programa de certificação
- [ ] Parcerias com a indústria
- [ ] Integração com pesquisa acadêmica

**Critérios de sucesso**: padrão da indústria reconhecido

---

## Riscos e mitigações {#risks--mitigations}

### Riscos técnicos

| Risco | Impacto | Probabilidade | Mitigação |
|------|--------|-------------|-----------|
| Baixa precisão de extração | Alto | Média | Melhoria contínua de ML, avaliação humana |
| Mudanças nas APIs das plataformas | Médio | Alta | Abstração de adaptadores, manutenção da comunidade |
| Desafios de escalabilidade | Médio | Média | Arquitetura serverless, rate limiting |
| Compatibilidade de modelos | Baixo | Baixo | Design agnóstico ao modelo |

### Riscos de mercado

| Risco | Impacto | Probabilidade | Mitigação |
|------|--------|-------------|-----------|
| Padrão concorrente | Alto | Média | First-mover, open source, comunidade |
| Provedores de IA adicionarem personalidade nativa | Alto | Baixa | Parceria, integração, agregar valor |
| Baixa adoção por desenvolvedores | Alto | Média | DX excelente, bounties, conteúdo |
| Reação contrária por privacidade | Médio | Baixa | Design privacy-first, transparência |

### Riscos de negócio

| Risco | Impacto | Probabilidade | Mitigação |
|------|--------|-------------|-----------|
| Desafios de monetização | Médio | Média | Freemium, foco enterprise |
| Custos altos de infraestrutura | Médio | Baixa | Serverless, edge compute, caching |
| Atração de talentos | Médio | Média | Remote-first, salários competitivos |
| Mudanças regulatórias | Baixo | Baixa | Conformidade por design, revisão jurídica |

### Riscos de execução

| Risco | Impacto | Probabilidade | Mitigação |
|------|--------|-------------|-----------|
| Scope creep | Médio | Alta | Roadmap estrito, entrega em fases |
| Burnout | Alto | Média | Ritmo sustentável, contratações |
| Gestão de comunidade | Médio | Média | Código de conduta, moderadores |
| Vulnerabilidades de segurança | Alto | Baixa | Auditorias de segurança, bug bounties |

---

## Apêndice

### A. Análise competitiva

| Concorrente | Forças | Fraquezas | Diferenciador Idiomark |
|------------|-----------|------------|-------------------|
| Engenharia de prompt personalizada | Controle total | Alto esforço, sem portabilidade | Formato padronizado |
| Character.AI | Ótima UX | Plataforma fechada, foco no consumidor | Developer-first, aberto |
| Siloa | Abordagem de fine-tuning | Caro, específico por modelo | Agnóstico ao modelo |
| (Sem concorrente direto para protocolo aberto) | - | - | Vantagem de first-mover |

### B. Premissas-chave

1. A inferência de IA continuará se tornando commodity
2. A demanda por IA personalizada crescerá
3. Desenvolvedores preferem padrões abertos a vendor lock-in
4. As APIs das plataformas permanecerão acessíveis
5. As preocupações com privacidade aumentarão com o tempo

### C. Questões em aberto

1. **Jurídico**: dados de personalidade podem ser protegidos por copyright?
2. **Técnico**: como lidar com personalidades que evoluem?
3. **Mercado**: qual é a conversão freemium ideal?
4. **Comunidade**: como governar o protocolo a longo prazo?

### D. Definição de pronto

Um recurso está "pronto" quando:
- [ ] O código é revisado por pares e mergeado
- [ ] Os testes têm >80% de cobertura
- [ ] A documentação está completa
- [ ] Exemplos são fornecidos
- [ ] A revisão de segurança é aprovada
- [ ] Os benchmarks de desempenho são atingidos

---

## Controle do documento

| Versão | Data | Autor | Mudanças |
|---------|------|--------|---------|
| 1.0.0 | 11/02/2026 | Equipe Idiomark | PRD inicial |

**Próxima revisão**: 11/03/2026 (cadência de revisão mensal)

---

*Este PRD é um documento vivo. Ele vai evoluir conforme aprendemos mais com os usuários, o mercado e a nossa própria execução.*
