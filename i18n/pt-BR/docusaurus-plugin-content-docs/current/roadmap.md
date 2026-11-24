# Roadmap do Idiomark

**Versão**: 1.1.0 | **Última atualização**: 2026-02-12

---

## Visão

O Idiomark aims to become the universal standard for AI personality representation - o "OAuth da personalidade" que permite aos sistemas de IA se comunicarem de maneiras autênticas e personalizadas. Nosso objetivo é fazer com que cada interação com IA pareça uma conversa com uma pessoa real, não com um assistente corporativo genérico.

**Objetivo de longo prazo**: o Idiomark se torna o padrão de facto para injeção de personalidade em todas as plataformas de IA, provedores de modelos e aplicativos.

---

## Versão 1.0 - Fundação ✅ (Concluída)

**Status**: Lançada | **Lançamento**: 2026-02

### Concluído

- [x] Especificação do protocolo (docs/spec.md)
- [x] Motor de extração central
- [x] Formato de arquivo Idiomark v1.0
- [x] **60 adaptadores de plataforma** em 10 categorias:
  - **Redes sociais** (12): Twitter, Reddit, Mastodon, Bluesky, Pinterest, Instagram, TikTok, Threads, Tumblr, Snapchat, Facebook, Ask.fm
  - **Desenvolvimento** (7): GitHub, GitLab, Bitbucket, Codeberg, DEV.to, Codewars, LeetCode
  - **Fóruns** (6): Stack Exchange, Hacker News, Discourse, phpBB, XenForo, Quora
  - **Chat e mensageria** (5): Discord, Telegram, Slack, WhatsApp, Signal
  - **Plataformas de conteúdo** (12): YouTube, Flickr, Medium, Twitch, Vimeo, SoundCloud, Spotify, WordPress, Substack, Goodreads, Letterboxd, TripAdvisor
  - **Profissional** (3): LinkedIn, Behance, Yelp
  - **Games** (7): Minecraft, Roblox, VRChat, Fortnite, Steam, Xbox, Epic Games
  - **Email** (2): Gmail, Outlook
  - **Saúde e fitness** (4): Strava, Oura Ring, Whoop, Fitbit
  - **Produtividade** (1): Notion
- [x] Ferramenta CLI com comandos:
  - [x] `idiomark extract` - Extrair personalidade de plataformas
  - [x] `idiomark validate` - Validar arquivos Idiomark
  - [x] `idiomark serve` - Servidor de inferência local
  - [x] `idiomark info` - Exibir informações do arquivo Idiomark
  - [x] `idiomark chat` - Chat interativo de personalidade
  - [x] `idiomark apply` - Aplicar personalidade a prompts
- [x] SDK para desenvolvedores (TypeScript)
- [x] Interface web com página de resultados de demonstração
- [x] Templates de prompt para inferência de personalidade
- [x] Site de documentação multilíngue (8 idiomas)
- [x] Registro de adaptadores com suporte a OAuth/Bot/API key
- [x] Formato de personalidade V2 com traços avançados

### Em andamento

- [ ] Conclusão do fluxo de autenticação OAuth (alguns adaptadores)
- [ ] Pipeline de análise NLP aprimorado
- [ ] Suíte de testes abrangente
- [ ] Extensão de navegador
- [ ] SDKs móveis (iOS/Android)

### Limitações conhecidas

- Configuração de autenticação manual necessária para a maioria das plataformas
- O fluxo OAuth precisa de polimento de UI/UX
- Ainda não há serviço hospedado disponível
- Análise avançada de personalidade (sentimento/contexto) em desenvolvimento

---

## Versão 1.1 - Expansão de plataforma (Atual)

**Status**: Beta | **Lançamento previsto**: 2026-05

### Expansão de plataforma (quase completa ✅)

Com 60 adaptadores já implementados, nossa meta de cobertura de plataformas foi amplamente superada. Trabalho restante:

- [ ] Adaptador genérico de feeds RSS/Atom
- [ ] Plataformas de nicho adicionais (pedidos da comunidade)
- [ ] Gerador de templates de adaptadores para adições rápidas de plataformas

### OAuth e autenticação

- [ ] Implementação completa do fluxo OAuth 2.0 com UI
- [ ] Armazenamento e renovação segura de tokens (armazenamento local criptografado)
- [ ] Gerenciamento de sessões multiusuário
- [ ] Tratamento de revogação
- [ ] Servidor de callback OAuth para desenvolvimento local

### Experiência do desenvolvedor

- [ ] SDK Python (alfa)
- [ ] SDK Go (planejado)
- [ ] SDK Rust (interesse da comunidade)
- [ ] Playground web interativo
- [ ] CLI de desenvolvimento de adaptadores (`idiomark adapter:create`)

### Infraestrutura de hospedagem

- [ ] Implantação em nuvem (Vercel/AWS)
- [ ] API de serviço de extração gerenciado
- [ ] Gerenciamento de rate limiting e cotas
- [ ] Dashboard básico de análises
- [ ] Opção de implantação Docker auto-hospedada

---

## Versão 1.2 - Camada de inteligência (3-6 meses)

**Lançamento previsto**: 2026-08

### Parcerias com modelos de IA

- [ ] Integração com OpenRouter
- [ ] API da Anthropic Claude
- [ ] OpenAI GPT-4/GPT-5
- [ ] Suporte a modelos open source (Llama, Mistral)
- [ ] Endpoints de fine-tuning personalizados

### Análise avançada

- [ ] Acompanhamento da evolução temporal da personalidade
- [ ] Detecção de tom consciente do contexto
- [ ] Suporte a múltiplos idiomas
- [ ] Detecção de sarcasmo e ironia
- [ ] Classificação de estilo de humor
- [ ] Extração de hierarquia de valores

### Métricas de qualidade

- [ ] Pontuação de correspondência de personalidade
- [ ] Avaliação de qualidade de respostas
- [ ] Framework de testes A/B
- [ ] Coleta de feedback dos usuários

### Mobile e navegador

- [ ] App móvel iOS (prévia de personalidade)
- [ ] App móvel Android
- [ ] Extensão de navegador (Chrome, Firefox)
- [ ] Injeção de personalidade com um clique

---

## Versão 2.0 - Ecossistema (6-12 meses)

**Lançamento previsto**: 2026-11 - 2027-02

### Recursos empresariais

- [ ] Extração de personalidade de marca
- [ ] Personas de equipe e organização
- [ ] Opções de implantação white-label
- [ ] SLA e suporte prioritário
- [ ] Fine-tuning de modelos personalizado
- [ ] Implantação on-premise

### Registro do Idiomark

- [ ] Registro público de personalidades (estilo GitHub)
- [ ] Perfis de personalidade verificados
- [ ] Templates de personalidade da comunidade
- [ ] Fork e remix de personalidades
- [ ] Histórico de versões e diffs

### Plataforma de análises

- [ ] Dashboard de evolução de personalidade
- [ ] Análise de sentimento da audiência
- [ ] Métricas de desempenho de conteúdo
- [ ] Resultados de testes A/B
- [ ] Exportação e relatórios

### Marketplace

- [ ] Templates de personalidade
- [ ] Extratores de domínio personalizados
- [ ] Plugins de análise premium
- [ ] Serviços de consultoria
- [ ] Rateio de receita para criadores

### Recursos avançados

- [ ] Atualizações de personalidade em tempo real
- [ ] Fusão de personalidade entre plataformas
- [ ] Extração com preservação de privacidade
- [ ] Arquivos Idiomark criptografados
- [ ] Integração de identidade descentralizada

---

## Versão 3.0 - Padronização (12+ meses)

**Lançamento previsto**: 2027+

### Padronização do protocolo

- [ ] Publicação de RFC
- [ ] Proposta de grupo de trabalho W3C
- [ ] Submissão de padrão ISO/IEC
- [ ] Compatibilidade entre fornecedores

### Integração ao ecossistema

- [ ] Suporte aos principais provedores de modelos de IA
- [ ] Integração com plataformas de IA populares
- [ ] Certificações de ferramentas de terceiros
- [ ] Programa de certificação de desenvolvedores

### Iniciativas de pesquisa

- [ ] Parcerias de pesquisa acadêmica
- [ ] Validação por psicologia da personalidade
- [ ] Estudos longitudinais
- [ ] Diretrizes de IA ética

---

## Comunidade e governança

### Como contribuir

Aceitamos contribuições nas seguintes áreas:

1. **Adaptadores de plataforma** - Adicione suporte para novas plataformas
2. **SDKs de linguagens** - Construa SDKs na sua linguagem favorita
3. **Melhorias de análise** - Aprimore a extração de personalidade
4. **Documentação** - Melhore guias e exemplos
5. **Relatórios de bugs** - Ajude-nos a encontrar e corrigir problemas

Consulte [contributing.md](./contributing.md) para diretrizes detalhadas.

### Modelo de governança

**Estágio atual**: Ditadura benevolente

À medida que o projeto amadurece, planejamos transicionar para:

1. **Comitê técnico** - Mantenedores centrais com direito a voto
2. **Grupos de trabalho** - Equipes focadas (adaptadores, SDKs, docs)
3. **Processo RFC** - Mudanças de especificação orientadas pela comunidade
4. **Fundação** - Supervisão sem fins lucrativos (longo prazo)

### Tomada de decisão

- **Mudanças na especificação**: Requerem RFC + aprovação do comitê técnico
- **Mudanças de implementação**: Revisão de PR por mantenedores
- **Correções de bugs**: Qualquer contribuidor aprovado
- **Documentação**: Edição pela comunidade via PR

### Plataformas da comunidade

- **GitHub**: [github.com/idiomark](https://github.com/idiomark)
- **Discord**: [em breve]
- **Blog**: [blog.idiomark.org](https://blog.idiomark.org)

---

## Resumo de marcos

| Marco | Status | Entregas principais |
|-----------|--------|------------------|
| **v1.0** | ✅ Concluída (fev 2026) | Fundação, CLI, 60 adaptadores de plataforma, docs multilíngues |
| **v1.1** | 🚧 Em andamento (mai 2026) | OAuth UI, SDK Python, hospedagem, playground |
| **v1.2** | 📋 Planejada (ago 2026) | Parcerias de IA, apps móveis, análise avançada |
| **v2.0** | 📋 Planejada (nov 2026) | Empresarial, registro, análises, marketplace |
| **v3.0** | 📋 Planejada (2027+) | Padronização, ecossistema, pesquisa |

---

## Métricas de sucesso

Acompanhamos as seguintes métricas para medir o progresso:

| Métrica | Atual (v1.0) | Meta v1.1 | Meta v2.0 |
|--------|----------------|-------------|-------------|
| Adaptadores de plataforma | 60 | 65 | 75+ |
| SDKs de linguagens | 1 (TypeScript) | 3 | 8+ |
| Usuários ativos mensais | - | 100 | 10.000+ |
| Personalidades registradas | - | - | 100.000+ |
| Integrações de modelos | OpenRouter | 4+ | Todos os principais |
| Idiomas da documentação | 8 | 10 | 15+ |

---

## Riscos e desafios

### Técnicos

- **Mudanças nas APIs de plataformas**: Manutenção contínua necessária à medida que as plataformas atualizam suas APIs
- **Rate limiting**: Velocidade de extração limitada pelas cotas das plataformas
- **Preocupações de privacidade**: O manuseio de dados do usuário deve ser transparente e seguro

### Negócio

- **Barreiras de adoção**: É necessária massa crítica de usuários e plataformas
- **Concorrência**: Grandes empresas de tecnologia podem construir soluções proprietárias
- **Monetização**: Equilibrar o protocolo aberto com um negócio sustentável

### Regulatório

- **Proteção de dados**: Requisitos de conformidade GDPR, CCPA
- **Regulação de IA**: Frameworks emergentes de governança de IA
- **Termos das plataformas**: Restrições de uso de OAuth e APIs

---

## Participe

Pronto para ajudar a construir o futuro da personalidade em IA?

1. **Dê uma estrela ao repositório** - Mostre seu apoio
2. **Entre no Discord** - Conecte-se com a comunidade
3. **Construa um adaptador** - Adicione sua plataforma favorita
4. **Compartilhe seu Idiomark** - Ajude-nos a melhorar
5. **Divulgue** - Conte aos seus amigos

---

**Feito com paixão pela comunidade Idiomark**

*Última atualização: 2026-02-12*
