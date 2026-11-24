# Idiomark - Runbook de Operações

> **Última atualização**: 2026-02-11
> **Mantenedor**: Equipe de Operações
> **Plantão**: @idiomark-on-call

:::note Ferramentas planejadas

A CLI operacional `idiomark-ops` descrita nesta página está **planejada, ainda não lançada**. Os comandos abaixo documentam a interface-alvo.

:::


## Sumário

1. [Visão geral](#overview)
2. [Alertas e monitoramento](#alerting--monitoring)
3. [Resposta a incidentes](#incident-response)
4. [Operações comuns](#common-operations)
5. [Implantação](#deployment)
6. [Procedimentos de escalonamento](#scaling-procedures)
7. [Backup e recuperação](#backup--recovery)
8. [Incidentes de segurança](#security-incidents)

---

## Visão geral {#overview}

Este runbook contém os procedimentos operacionais da infraestrutura da Idiomark. Foi desenhado para engenheiros de plantão respondendo a incidentes de produção.

### Componentes de infraestrutura

| Componente | Finalidade | Responsável |
|------------|-----------|--------|
| **Web API** | Endpoints de extração e análise | Equipe de Backend |
| **Pool de workers** | Processamento assíncrono de jobs | Equipe de Plataforma |
| **Camada de cache** | Cache Redis | Equipe de Dados |
| **Banco de dados** | Armazenamento de metadados | Equipe de Dados |
| **CDN** | Entrega de assets estáticos | Equipe de Infra |
| **Monitoramento** | Métricas e alertas | Equipe de SRE |

### Ambientes

| Ambiente | URL | Finalidade |
|-------------|------|---------|
| **Produção** | api.idiomark.org | Tráfego real |
| **Staging** | staging-api.idiomark.org | Testes de pré-produção |
| **Desenvolvimento** | dev.idiomark.org | Desenvolvimento de funcionalidades |

### Status dos serviços

- **Página de status**: https://status.idiomark.org
- **Painel de incidentes**: https://grafana.idiomark.org/d/incidents
- **Orçamento de erro**: https://grafana.idiomark.org/d/error-budget

---

## Alertas e monitoramento {#alerting--monitoring}

### Canais de alerta

| Canal | Finalidade | Escalação |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | Incidentes P0 | Imediata (5 min) |
| `#idiomark-alerts-high` | Incidentes P1 | 15 minutos |
| `#idiomark-alerts-info` | Incidentes P2+ | 1 hora |
| `on-call@idiomark.org` | E-mail / SMS | Apenas críticos |

### Níveis de severidade de alertas

| Severidade | Tempo de resposta | Exemplo |
|----------|---------------|----------|
| **P0 - Crítico** | 5 minutos | Interrupção completa do serviço |
| **P1 - Alto** | 15 minutos | Degradação significativa |
| **P2 - Médio** | 1 hora | Degradação parcial |
| **P3 - Baixo** | Próximo dia útil | Problemas menores |

### Métricas principais

#### Indicadores de SLO

| Métrica | SLO | Limite de alerta |
|--------|------|----------------|
| **Disponibilidade da API** | 99,9% | < 99,5% (P1) |
| **Latência da API (p95)** | < 500ms | > 1000ms (P1) |
| **Latência da API (p99)** | < 1000ms | > 2000ms (P2) |
| **Taxa de erro** | < 0,1% | > 0,5% (P1) |
| **Profundidade da fila de workers** | < 1000 | > 5000 (P2) |

#### Métricas de negócio

| Métrica | Meta | Limite de alerta |
|--------|---------|----------------|
| **Taxa de sucesso de extração** | > 95% | < 90% (P2) |
| **Precisão da análise** | > 0,8 de confiança | < 0,7 de média (P2) |
| **Saúde dos adapters** | 100% | Qualquer adapter insalubre (P2) |

### Dashboards

1. **Dashboard principal**: https://grafana.idiomark.org/d/main
   - Taxa de requisições, latência, erros
   - Saúde dos adapters
   - Profundidade da fila

2. **Uso de LLM**: https://grafana.idiomark.org/d/llm
   - Consumo de tokens
   - Acompanhamento de custos
   - Saúde dos provedores

3. **Desempenho do cache**: https://grafana.idiomark.org/d/cache
   - Taxa de acerto
   - Uso de memória
   - Taxa de evicção

---

## Resposta a incidentes {#incident-response}

### Ciclo de vida do incidente

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### Passo 1: detecção e reconhecimento

**Quando**: alerta do PagerDuty / Slack dispara

**Ações**:
1. Reconheça o alerta no Slack
2. Entre no canal do incidente: `#idiomark-incident-{timestamp}`
3. Defina o nível de severidade com base no impacto
4. Crie o ticket do incidente: https://idiomark.org/incidents/new

**Avaliação de severidade**:

| Critério | Severidade |
|----------|-----------|
| Interrupção completa do serviço, todos os usuários afetados | P0 |
| Degradação grande, maioria dos usuários afetada | P1 |
| Degradação parcial, alguns usuários afetados | P2 |
| Problema menor, alternativas disponíveis | P3 |

### Passo 2: triagem

**Meta**: entender escopo e impacto

**Checklist**:
- [ ] Verifique se o alerta não é falso positivo
- [ ] Determine os usuários afetados (todos / subconjunto)
- [ ] Verifique a página de status por mudanças recentes
- [ ] Revise a correlação do pico na taxa de erros
- [ ] Verifique implantações recentes

**Comandos**:

```bash
# Check recent deployments
idiomark-ops deployments recent

# Check error logs
idiomark-ops logs --since 1h --level error

# Check service health
idiomark-ops health --all

# Compare with baseline
idiomark-ops metrics compare --baseline 24h-ago
```

### Passo 3: resposta

**Meta**: restaurar o serviço ou implementar uma alternativa

**Árvore de decisão**:

```
Is the issue recent (< 1 hour)?
├─ Yes: Can we rollback last deployment?
│   ├─ Yes: Rollback → Verify → Document
│   └─ No: Continue investigation
└─ No: Continue investigation

Is a specific component failing?
├─ Yes: Can we restart the component?
│   ├─ Yes: Restart → Monitor → Document
│   └─ No: Check component-specific runbook
└─ No: Check dependency health

Is the issue related to external dependencies?
├─ Yes: Check provider status pages
│   ├─ Provider outage: Wait / Enable fallback
│   └─ Provider degradation: Enable caching
└─ No: Deep dive investigation required
```

**Mitigações comuns**:

```bash
# Rollback deployment
idiomark-ops deployments rollback <version>

# Restart service
idiomark-ops services restart --service api

# Enable maintenance mode
idiomark-ops maintenance enable --reason "Investigating issues"

# Scale up workers
idiomark-ops workers scale --replicas 10

# Clear cache (if cache corruption suspected)
idiomark-ops cache flush --all
```

### Passo 4: resolução

**Meta**: confirmar que o serviço foi restaurado

**Checklist de verificação**:
- [ ] Métricas principais de volta ao normal
- [ ] Taxa de erro abaixo do limite
- [ ] Nenhum alerta ativo disparando
- [ ] Requisições de amostra bem-sucedidas
- [ ] Testes de smoke internos passando

**Comandos**:

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### Passo 5: pós-incidente

**Meta**: aprender e prevenir recorrência

**Ações**:
1. Atualize o ticket do incidente com a linha do tempo
2. Redija o documento de post-mortem
3. Agende a reunião de post-mortem (se P0/P1)
4. Crie tarefas de follow-up
5. Atualize o runbook se um novo procedimento foi descoberto

**Modelo de post-mortem**:

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## Operações comuns {#common-operations}

### Health checks

#### Verificar todos os serviços

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### Verificar um serviço específico

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### Acesso a logs

#### Logs recentes

```bash
# Last 100 lines
idiomark-ops logs tail

# Filter by level
idiomark-ops logs tail --level error

# Filter by service
idiomark-ops logs tail --service api

# Since specific time
idiomark-ops logs tail --since 1h
```

#### Busca em logs

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### Acesso a métricas

#### Métricas atuais

```bash
# API metrics
idiomark-ops metrics api

# Output:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# Worker metrics
idiomark-ops metrics workers

# Output:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### Métricas históricas

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### Operações de cache

#### Ver estatísticas do cache

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### Limpar o cache

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### Aquecer o cache

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### Operações de adapters

#### Verificar a saúde dos adapters

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### Testar um adapter

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### Desativar/ativar um adapter

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## Implantação {#deployment}

### Processo de implantação

#### Checklist pré-implantação

- [ ] Todos os testes passando no CI
- [ ] Código revisado e aprovado
- [ ] Changelog atualizado
- [ ] Nenhum incidente P0/P1 ativo
- [ ] Implantação em staging verificada
- [ ] Plano de rollback documentado

#### Comandos de implantação

```bash
# Deploy to staging
idiomark-ops deploy --env staging --version 1.2.3

# Verify staging
idiomark-ops test smoke --env staging

# Deploy to production
idiomark-ops deploy --env production --version 1.2.3

# Monitor deployment
idiomark-ops deployments status --env production
```

#### Verificação da implantação

```bash
# Check version
curl https://api.idiomark.org/version

# Run smoke tests
idiomark-ops test smoke --env production

# Check error rate
idiomark-ops metrics errors --since 5m

# Rollback if issues
idiomark-ops deployments rollback --env production
```

### Estratégias de implantação

#### Implantação rolling (padrão)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**Processo**: substitui 2 réplicas por vez, verifica a saúde, continua.

**Duração**: ~5 minutos para 10 réplicas

**Rollback**: 2 minutos

#### Implantação blue-green

```bash
idiomark-ops deploy --strategy blue-green
```

**Processo**: implanta em nova infraestrutura, verifica, troca o tráfego.

**Duração**: ~10 minutos

**Rollback**: instantâneo (troca de tráfego)

#### Implantação canary

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**Processo**: implanta para 10% do tráfego, monitora, aumenta gradualmente.

**Duração**: ~30 minutos (com monitoramento)

**Rollback**: instantâneo (ajuste de porcentagem)

---

## Procedimentos de escalonamento {#scaling-procedures}

### Escalonamento horizontal

#### Escalonar servidores da API

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### Escalonar workers

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### Escalonamento vertical

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### Escalonamento do banco de dados

#### Réplicas de leitura

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### Connection pooling

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### Escalonamento do cache

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## Backup e recuperação {#backup--recovery}

### Agenda de backups

| Tipo de dado | Frequência | Retenção |
|------------|------------|------------|
| **Banco de dados** | Por hora | 30 dias |
| **Cache** | Diária | 7 dias |
| **Logs** | Contínua | 90 dias |
| **Arquivos Idiomark** | Sob demanda | Para sempre (do usuário) |

### Operações de backup

#### Criar backup

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### Listar backups

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### Procedimentos de recuperação

#### Recuperação do banco de dados

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### Recuperação do cache

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### Recuperação de desastres

**Cenário**: falha completa de uma região

```bash
# Activate DR region
idiomark-ops dr activate --region eu-west-1

# Verify DR environment
idiomark-ops health check --region eu-west-1

# Switch DNS
idiomark-ops dns switch --region eu-west-1

# Monitor
idiomark-ops metrics watch --region eu-west-1
```

---

## Incidentes de segurança {#security-incidents}

### Classificação de incidentes

| Tipo | Tempo de resposta | Escalação |
|------|---------------|-------------|
| **Vazamento de dados** | Imediata | C-Suite, Jurídico |
| **Acesso não autorizado** | 15 minutos | Líder da equipe de Segurança |
| **Ataque DDoS** | 5 minutos | CTO, Líder de Infra |
| **Divulgação de vulnerabilidade** | 24 horas | Equipe de Segurança |

### Procedimentos de resposta de segurança

#### Ataque ativo

```bash
# Enable incident mode
idiomark-ops security incident-mode enable --reason "Active attack detected"

# Block malicious IPs
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# Enable rate limiting
idiomark-ops security rate-limit --threshold 10/minute

# Enable CAPTCHA
idiomark-ops security captcha enable

# Scale for DDoS resilience
idiomark-ops scale api --replicas 100
```

#### Resposta a vazamento de dados

1. **Contenção** (0-30 minutos)
   - Identifique os sistemas afetados
   - Isole os sistemas afetados
   - Preserve as evidências

2. **Investigação** (30 min - 24 horas)
   - Determine o escopo do vazamento
   - Identifique os dados afetados
   - Avalie o impacto

3. **Notificação** (24-72 horas)
   - Revisão jurídica
   - Notificação dos usuários
   - Registro regulatório (se exigido)

4. **Remediação** (1-7 dias)
   - Corrija vulnerabilidades
   - Aprimore o monitoramento
   - Atualize as políticas

### Auditorias de segurança

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## Manutenção do runbook

### Quando atualizar

Quando atualizar este runbook:
- Depois de qualquer incidente grande
- Quando novos procedimentos forem adicionados
- Quando a arquitetura mudar
- Revisão trimestral

### Processo de atualização:

1. Crie a branch: `runbook/update-{date}`
2. Edite as seções relevantes
3. Submeta o PR com a label `runbook`
4. Revise e aprove
5. Faça merge e implante

---

## Contatos de emergência

| Papel | Nome | Contato |
|-------|-------|----------|
| **Engenheiro de plantão** | [Nome] | +1 (555) XXX-XXXX |
| **Líder de engenharia** | [Nome] | +1 (555) XXX-XXXX |
| **CTO** | [Nome] | +1 (555) XXX-XXXX |
| **Jurídico** | legal@idiomark.org | legal@idiomark.org |

### Contatos externos

| Serviço | Contato |
|---------|----------|
| **Provedor de nuvem** | Suporte AWS: 1-800-XXX-XXXX |
| **Provedor de CDN** | Cloudflare: support@cloudflare.com |
| **Provedor de LLM - Anthropic** | support@anthropic.com |
| **Provedor de LLM - OpenAI** | support@openai.com |

---

**Para dúvidas sobre este runbook, contate:** info@idiomark.org
