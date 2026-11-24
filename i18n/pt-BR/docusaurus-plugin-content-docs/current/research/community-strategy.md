# Estratégia de Comunidade e Plataforma do Idiomark

**Data:** 2025-02-12
**Status:** Draft
**Responsável:** Idiomark Team

---

## Princípio Central: Infraestrutura, Não Clube Social

O Idiomark é **infraestrutura**. Desenvolvedores o integram, constroem sobre ele e lançam. Não estamos construindo uma comunidade pela comunidade - estamos construindo um protocolo que funciona.

**Sinal acima de ruído. Código acima de conversa.**

---

## Estratégia de Plataforma: Async Primeiro

Encontramos os desenvolvedores onde eles já estão. Não criamos novos lugares para eles estarem.

| Plataforma | Propósito | Compromisso | Estratégia |
|----------|---------|-----------|----------|
| **GitHub** | Código, bugs, features, discussions | 2-3 h/semana | Casa primária de toda interação técnica |
| **YouTube** | Educação, conscientização | 3-5 h/semana | Comunicação unilateral, escala via vídeo |
| **Twitter/X** | Anúncios, conversas rápidas | 15 min/dia | Amplificação de sinal, não suporte |
| **Discord** | **Nenhum. Ainda não.** | 0 h | Lançar apenas quando a comunidade exigir |

**Compromisso semanal total: no máximo 6-9 horas**

---

## A Questão do Discord: Por Que Não Temos Um (Ainda)

### A Verdade Honesta

A maioria dos projetos de infraestrutura não precisa de Discord. A Anthropic não mantém um Discord. A Vercel não mantém um Discord. O time do Postgres não mantém um Discord.

Eles não precisam porque tratam seus produtos como **infraestrutura**, não comunidades.

### Para Que o Discord É Bom
- Produtos de consumo (games, apps, plataformas sociais)
- Startups em estágio inicial construindo *com* usuários
- Colaboração em tempo real em projetos ativos
- Audiências nativas do Discord (web3, gaming)

### Para Que o Discord NÃO É Bom
- Protocolos de infraestrutura
- Fundadores solo com tempo limitado
- Projetos onde as expectativas superam a capacidade
- Ferramentas B2B para desenvolvedores

### O Problema da Taxa

Cada canal de Discord cria:
- Uma expectativa de resposta em tempo real
- Uma compulsão de "dar uma olhada" constantemente
- Ruído que abafa o sinal
- Culpa quando ignorado

Como operador solo construindo múltiplos produtos, você não pode pagar essa taxa.

---

## Nossa Abordagem Async-First

### GitHub: A Única Fonte da Verdade

**Issues** - Bugs, pedidos de feature, breaking changes
- Tags de resposta: `bug`, `enhancement`, `question`
- Triagem semanal, não diária
- Deixar a comunidade se ajudar

**Discussions** - Arquitetura, show-and-tell, ideias
- Categoria "Show Your Adapter"
- Propostas de design
- Mostras da comunidade

**Pull Requests** - Onde a colaboração real acontece
- Code review é o nosso "chat"
- Contribuições são o nosso "engajamento"

**Docs** - Suporte self-serve (investe uma vez, beneficia para sempre)
- Guias abrangentes
- FAQ para perguntas comuns
- Exemplos de código

### YouTube: Comunicação Unilateral

- Conteúdo educacional que escala
- Comentários proporcionam engajamento (responda quando quiser)
- Sem expectativa de interação em tempo real
- O vídeo atende 1.000 espectadores tão facilmente quanto 10

### Twitter/X: Amplificação de Sinal

- Anunciar lançamentos
- Compartilhar casos de uso interessantes
- Destacar trabalho da comunidade
- Conversas rápidas (DMs ou respostas)

---

## Quando NÓS Vamos Lançar o Discord

Lance o Discord **apenas quando** a comunidade exigir. O sinal será óbvio.

### Métricas-Gatilho (Todas precisam ser verdade)

- ✅ 500+ estrelas no GitHub
- ✅ Pessoas pedindo repetidamente um espaço de chat
- ✅ 5+ adaptadores comunitários ativos
- ✅ Múltiplos contribuidores regulares
- ✅ Você tem banda para se comprometer com 3+ h/semana

### Por Que Esses Limiares?

**500 estrelas** = Usuários suficientes para que alguns ajudem uns aos outros organicamente
**Pedidos repetidos** = Necessidade genuína, não presumida
**5+ adaptadores** = Ecossistema suficiente para colaboração significativa
**Múltiplos contribuidores** = A comunidade pode se sustentar sem você
**Banda** = Você pode realmente estar presente

---

## Config Discord-Lite (Quando Lançarmos)

Quando lançarmos o Discord, ele será **mínimo por design**.

### Estrutura

```
Idiomark
├── 📢 announcements      (read-only, you only)
├── 💻 show-your-work     (community posts adapters)
├── ❓ support            (redirects to GitHub - auto-response)
└── 🔒 locked             (all other channels)
```

### Regras de Engajamento

1. **Cheque uma vez por semana** - Respostas em lote, não viva nele
2. **Fixe em todos os lugares** - "Suporte acontece no GitHub Issues"
3. **Ignore perguntas de baixo esforço** - Deixe a comunidade responder ou deixe-as sumir
4. **Responda apenas sinal de alto valor** - Discussões de arquitetura, relatórios de bugs, mostras
5. **Sem chat geral** - Isto não é um ponto de convivência

### Alternativa Somente-Suporte

Ainda mais mínimo: o Discord existe **apenas** para suporte em tempo real durante horários definidos, ou usa um bot que enfileira perguntas para respostas em lote.

---

## Filosofia de Comunicação

### Como Nos Apresentamos

Não estamos desesperados por engajamento. Estamos construindo infraestrutura real.

```
"We don't run a Discord. We run a protocol.

Support: GitHub Issues
Discussions: GitHub Discussions
Contributing: CONTRIBUTING.md
```

Isso sinaliza maturidade. Você não é uma startup implorando por engajamento - você está construindo infraestrutura séria.

### O Que Valorizamos

- Código acima de conversa
- Docs acima de DMs
- Issues acima de mensagens instantâneas
- Async acima de sync
- Longo prazo acima de curto prazo

---

## Orçamento de Tempo: Realidade do Operador Solo

### Alocação Semanal (6-9 horas no total)

| Atividade | Tempo | Notas |
|----------|------|-------|
| Triagem de GitHub Issues | 2 h | Em lote uma ou duas vezes por semana |
| GitHub Discussions | 1 h | Responder threads de alto sinal |
| Atualizações de docs | 2 h | Respostas de FAQ, esclarecimentos |
| Produção de YouTube | 3-5 h | Roteiros, gravação, edição |
| Twitter/X | 1,5 h | Distribuído diariamente (15 min) |
| Discord | 0 h | Ainda não lançando |

### Revisões Mensais

No fim de cada mês, revise:
- Contagem de estrelas do GitHub
- Contribuidores ativos
- Contagem de adaptadores comunitários
- Tempo gasto com a comunidade
- Pedidos por Discord/chat em tempo real

**Lance o Discord quando** as métricas e a prontidão se alinharem.

---

## Anti-Padrões a Evitar

| Anti-Padrão | Por Quê | Alternativa |
|--------------|-----|-------------|
| Lançar Discord "porque deveria" | Cria expectativa que você não pode cumprir | Espere até a demanda ser óbvia |
| Responder tudo instantaneamente | Estabelece precedente insustentável | Respostas em lote, estabeleça limites |
| Culpa por mensagens "perdidas" | Nem toda mensagem merece resposta | Foque em interações de alto sinal |
| Expandir a pegada de plataformas | Cada nova plataforma = mais obrigação | Menos plataformas, investimento mais profundo |
| Medir sucesso por "engajamento" | Ruído ≠ progresso | Contribuições, estrelas, adaptadores |

---

## Métricas de Sucesso

### Indicadores Principais
- Taxa de crescimento de estrelas do GitHub
- Tempo de resposta a issues (em lote é aceitável)
- PRs da comunidade
- Tráfego de docs e consultas de busca

### Indicadores Secundários
- Adaptadores comunitários construídos
- Uso em produção (downloads no NPM)
- Citações/referências em outros projetos
- Visualizações e retenção no YouTube

### Anti-Métrica (NÃO otimize)
- Contagem de membros do Discord (não significa nada sem qualidade)
- Volume de mensagens (ruído ≠ valor)
- "Engajamento" pelo engajamento

---

## Próximos Passos

### Imediato (Agora)
- [x] Documentar esta estratégia
- [ ] Adicionar seção "Community" ao README com abordagem async-first
- [ ] Configurar categorias do GitHub Discussions
- [ ] Criar docs de FAQ para perguntas comuns

### Curto Prazo (0-3 meses)
- [ ] Ser responsivo no GitHub Issues
- [ ] Construir biblioteca de conteúdo no YouTube
- [ ] Monitorar pedidos de Discord da comunidade
- [ ] Rastrear métricas mensalmente

### Longo Prazo (Quando as métricas atingirem os limiares)
- [ ] Revisitar a decisão do Discord
- [ ] Se sim: Lançar com configuração mínima
- [ ] Estabelecer expectativas claras de tempo de resposta
- [ ] Fixar redirecionamento para o GitHub para suporte

---

## Template de Mensageria

Para quem perguntar "Por que não há Discord?":

> Somos um time async-first. Toda discussão técnica acontece no GitHub, onde é pesquisável, referenciável e permanente.
>
> - **Bugs & Features:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
> - **Discussões:** [GitHub Discussions](https://github.com/idiomark/idiomarkengine/discussions)
> - **Mostre Seu Trabalho:** Mencione-nos ou use #IdiomarkProtocol
> - **Atualizações:** pelo site do projeto
>
> Lançaremos o Discord quando a comunidade demonstrar necessidade de chat em tempo real. Até lá: código fala mais alto que conversa.

---

**Documentos Relacionados:**
- [Estratégia de Canal do YouTube](./youtube-channel-strategy.md)
- [Diretrizes de Contribuição](../contributing.md)
- [Padrões de Engenharia](../engineering/standards.md)
