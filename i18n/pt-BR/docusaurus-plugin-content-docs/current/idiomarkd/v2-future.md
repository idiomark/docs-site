# IdiomarkD v2 - Padrões de Evolução (trabalho futuro)

**Status:** Planejado - Não Implementado

Este documento descreve os recursos planejados para a v2 de análise da **evolução** do código ao longo do tempo via histórico do git.

---

## v1 vs. v2

| Recurso | v1 (atual) | v2 (planejado) |
|---------|--------------|-------------|
| **Entrada** | Arquivos de código estáticos | Histórico do git, commits, PRs |
| **Análise** | Como você escreve código | Como você altera código |
| **Métricas** | Tamanho de funções, nomenclatura | Churn, tamanho de PRs, tempo de resposta |
| **Caso de uso** | Perfil comportamental | Padrão de evolução |

---

## Recursos planejados

### 1. Detecção de padrões de commits

Como um desenvolvedor estrutura seus commits ao longo do tempo.

**Métricas:**
- **Iterativo vs. Big-Bang** - Commits pequenos e incrementais vs. monolíticos
- **Frequência de Commits** - Commits por dia/semana
- **Padrões de Horário** - Quando eles fazem commits?
- **Estilo de Mensagem** - Mensagens de commit descritivas vs. breves

**Padrões de exemplo:**
```typescript
{
  "commit_style": {
    "approach": "iterative_refinement",  // ou "big_bang", "mixed"
    "avg_commits_per_pr": 8,
    "avg_files_per_commit": 2.3,
    "message_length": "brief",  // ou "descriptive", "verbose"
  }
}
```

### 2. Análise de churn

Com que frequência desenvolvedores modificam arquivos.

**Métricas:**
- **Arquivos Alterados por Commit** - Focado vs. disperso
- **Frequência de Reverts** - Com que frequência revertem
- **Re-edição no Mesmo Dia** - Padrões "conserto depois"
- **Hotspots de Arquivos** - Quais arquivos são mais tocados

**Padrões de exemplo:**
```typescript
{
  "churn_analysis": {
    "avg_files_changed": 2.3,
    "focus_score": 0.75,  // 1 = sempre os mesmos arquivos, 0 = aleatório
    "revert_frequency": "low",  // ou "medium", "high"
    "hotspot_files": ["README.md", "config.ts"]
  }
}
```

### 3. Estilo de colaboração em PRs/issues

Como desenvolvedores interagem em revisões de código e rastreamento de issues.

**Métricas:**
- **Tamanho dos PRs** - Linhas alteradas por PR
- **Responsividade em Revisões** - Tempo para responder a comentários
- **Proporção de Auto-Revisão** - Com que frequência revisam seus próprios PRs
- **Frequência de PRs Draft** - Trabalho-em-público vs. draft primeiro

**Padrões de exemplo:**
```typescript
{
  "collaboration_style": {
    "avg_pr_size_kb": 45,
    "review_responsiveness": "fast",  // ou "moderate", "slow"
    "self_review_ratio": 0.3,
    "draft_frequency": "occasional"  // ou "never", "often"
  }
}
```

### 4. Tempo de correção

Com que rapidez desenvolvedores tratam issues e bugs.

**Métricas:**
- **Tempo até a Primeira Resposta** - Velocidade de reconhecimento
- **Tempo até a Resolução** - Velocidade da correção completa
- **Taxa de Reabertura de Bugs** - Qualidade das correções
- **Deriva de Prioridade** - Eles atacam issues de alto impacto primeiro?

**Padrões de exemplo:**
```typescript
{
  "fix_patterns": {
    "avg_first_response_hours": 2.3,
    "avg_resolution_hours": 18,
    "reopen_rate": 0.08,
    "priority_correlation": 0.65  // 1 = sempre ataca alta prioridade primeiro
  }
}
```

### 5. Evolução da revisão de código

Como o estilo de revisão evolui ao longo do tempo.

**Métricas:**
- **Minuciosidade das Revisões** - Comentários por revisão ao longo do tempo
- **Mudança de Tom** - Ficando mais ou menos rígido?
- **Nit Picks** - Problemas comuns levantados
- **Reconhecimento de Padrões** - Eles percebem problemas recorrentes?

**Padrões de exemplo:**
```typescript
{
  "review_evolution": {
    "thoroughness_trend": "increasing",  // ou "decreasing", "stable"
    "tone_shift": "becoming_stricter",  // ou "more_lenient", "stable"
    "common_nits": ["no_tests", "magic_numbers", "inconsistency"],
    "pattern_detection_rate": 0.72
  }
}
```

---

## Implementação técnica

### Dependências necessárias

```json
{
  "dependencies": {
    "isomorphic-git": "^0.25.0",
    "simple-git": "^1.150.0"
  }
}
```

### Nova PEP: `@idiomark/idiomarkd-evolution`

```bash
packages/
├── idiomarkd-api/           # v1 (static analysis)
└── idiomarkd-evolution/     # v2 (evolution patterns)
```

### Endpoint da API

```typescript
// POST /api/v2/analyze-evolution
{
  "repository_url": "https://github.com/user/repo",
  "timeframe_days": 90,
  "include_branches": ["main", "develop"],
  "include_prs": true
}
```

---

## Fontes de dados

| Fonte | Método de Acesso | O que Fornece |
|--------|---------------|------------------|
| **Git Log** | `git log --pretty=format:` | Histórico de commits, timestamps |
| **Git Diff** | `git show` | Alterações de arquivos por commit |
| **API do GitHub** | `/repos/{owner}/{repo}/pulls` | Metadados de PRs, revisões |
| **Issues do GitHub** | `/repos/{owner}/{repo}/issues` | Atividade de issues |

---

## Privacidade e permissões

**Escopo:** Analisa apenas a atividade **pública** de repositórios públicos.

**O que NÃO é analisado:**
- Repositórios privados (sem acesso sem autenticação)
- Branches/PRs deletados (limitação histórica)
- Conteúdo de commits de contribuidores não públicos
- Dados sensíveis em mensagens de commit (e-mails, tokens)

**Opt-out:** Usuários podem excluir repositórios ou períodos específicos.

---

## Caminho de migração da v1

```typescript
// v1: Apenas análise estática
const v1Result = await analyzeDeveloperBehavior(codeSamples)

// v2: Estático + evolução
const v2Result = {
  behavioral: await analyzeDeveloperBehavior(codeSamples),
  evolution: await analyzeEvolutionPatterns(gitHistory)
}
```

---

## Cronograma

**Alvo:** Depois que a v1 for lançada e validada (Q2 2026)

**Pré-requisitos:**
1. API da v1 estável e em produção
2. Feedback dos usuários sobre a precisão comportamental da v1
3. Estratégia de limite de taxa da API do GitHub validada
4. Decisões de armazenamento para cache de histórico do git

---

## Veja também

- [Documentação da v1](./) - Recursos atuais de análise estática
- [Referência da API](/packages/idiomarkd/API_REFERENCE)
- Plano de Pesquisa (em andamento)
