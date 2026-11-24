# Idiomark - Runbook des opérations

> **Dernière mise à jour** : 11/02/2026
> **Mainteneur** : Operations Team
> **Astreinte** : @idiomark-on-call

:::note Planned tooling

La CLI opérationnelle `idiomark-ops` décrite sur cette page est **planifiée, pas encore publiée**. Les commandes ci-dessous documentent l'interface cible.

:::


## Table des matières

1. [Vue d'ensemble](#overview)
2. [Alertes et supervision](#alerting--monitoring)
3. [Réponse aux incidents](#incident-response)
4. [Opérations courantes](#common-operations)
5. [Déploiement](#deployment)
6. [Procédures de scalabilité](#scaling-procedures)
7. [Sauvegarde et récupération](#backup--recovery)
8. [Incidents de sécurité](#security-incidents)

---

## Vue d'ensemble {#overview}

Ce runbook contient les procédures opérationnelles de l'infrastructure Idiomark. Il est conçu pour les ingénieurs d'astreinte répondant aux incidents de production.

### Composants d'infrastructure

| Composant | Utilité | Responsable |
|------------|-----------|--------|
| **API Web** | Points de terminaison d'extraction et d'analyse | Backend Team |
| **Pool de workers** | Traitement des tâches asynchrones | Platform Team |
| **Couche de cache** | Mise en cache Redis | Data Team |
| **Base de données** | Stockage des métadonnées | Data Team |
| **CDN** | Livraison des ressources statiques | Infra Team |
| **Supervision** | Métriques et alertes | SRE Team |

### Environnements

| Environnement | URL | Utilité |
|-------------|------|---------|
| **Production** | api.idiomark.org | Trafic réel |
| **Staging** | staging-api.idiomark.org | Tests de pré-production |
| **Développement** | dev.idiomark.org | Développement de fonctionnalités |

### Statut des services

- **Page de statut** : https://status.idiomark.org
- **Tableau de bord des incidents** : https://grafana.idiomark.org/d/incidents
- **Budget d'erreur** : https://grafana.idiomark.org/d/error-budget

---

## Alertes et supervision {#alerting--monitoring}

### Canaux d'alerte

| Canal | Utilité | Escalade |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | Incidents P0 | Immédiate (5 min) |
| `#idiomark-alerts-high` | Incidents P1 | 15 minutes |
| `#idiomark-alerts-info` | Incidents P2+ | 1 heure |
| `on-call@idiomark.org` | E-mail / SMS | Critique uniquement |

### Niveaux de gravité des alertes

| Gravité | Temps de réponse | Exemple |
|----------|---------------|----------|
| **P0 - Critique** | 5 minutes | Interruption complète du service |
| **P1 - Élevé** | 15 minutes | Dégradation significative |
| **P2 - Moyen** | 1 heure | Dégradation partielle |
| **P3 - Faible** | Prochain jour ouvré | Problèmes mineurs |

### Métriques clés

#### Indicateurs SLO

| Métrique | SLO | Seuil d'alerte |
|--------|------|----------------|
| **Disponibilité API** | 99,9 % | &lt; 99,5 % (P1) |
| **Latence API (p95)** | &lt; 500 ms | &gt; 1000 ms (P1) |
| **Latence API (p99)** | &lt; 1000 ms | &gt; 2000 ms (P2) |
| **Taux d'erreur** | &lt; 0,1 % | &gt; 0,5 % (P1) |
| **Profondeur de file des workers** | &lt; 1000 | &gt; 5000 (P2) |

#### Métriques métier

| Métrique | Objectif | Seuil d'alerte |
|--------|---------|----------------|
| **Taux de succès d'extraction** | &gt; 95 % | &lt; 90 % (P2) |
| **Précision de l'analyse** | &gt; 0,8 de confiance | &lt; 0,7 en moyenne (P2) |
| **Santé des adapters** | 100 % | Tout adapter en mauvais état (P2) |

### Tableaux de bord

1. **Tableau de bord principal** : https://grafana.idiomark.org/d/main
   - Taux de requêtes, latence, erreurs
   - Santé des adapters
   - Profondeur de file

2. **Usage LLM** : https://grafana.idiomark.org/d/llm
   - Consommation de tokens
   - Suivi des coûts
   - Santé des fournisseurs

3. **Performance du cache** : https://grafana.idiomark.org/d/cache
   - Taux de hits
   - Utilisation mémoire
   - Taux d'éviction

---

## Réponse aux incidents {#incident-response}

### Cycle de vie d'un incident

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### Étape 1 : détection et prise en charge

**Quand** : alerte PagerDuty / Slack déclenchée

**Actions** :
1. Acquitter l'alerte dans Slack
2. Rejoindre le canal d'incident : `#idiomark-incident-{timestamp}`
3. Définir le niveau de gravité selon l'impact
4. Créer le ticket d'incident : https://idiomark.org/incidents/new

**Évaluation de la gravité** :

| Critère | Gravité |
|----------|-----------|
| Interruption complète du service, tous les utilisateurs affectés | P0 |
| Dégradation majeure, la plupart des utilisateurs affectés | P1 |
| Dégradation partielle, certains utilisateurs affectés | P2 |
| Problème mineur, contournements disponibles | P3 |

### Étape 2 : triage

**Objectif** : comprendre la portée et l'impact

**Liste de vérification** :
- [ ] Vérifier que l'alerte n'est pas un faux positif
- [ ] Déterminer les utilisateurs affectés (tous / sous-ensemble)
- [ ] Consulter la page de statut pour les changements récents
- [ ] Examiner la corrélation du pic de taux d'erreur
- [ ] Vérifier les déploiements récents

**Commandes** :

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

### Étape 3 : réponse

**Objectif** : rétablir le service ou mettre en place un contournement

**Arbre de décision** :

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

**Atténuations courantes** :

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

### Étape 4 : résolution

**Objectif** : confirmer que le service est rétabli

**Liste de vérification** :
- [ ] Les métriques principales sont revenues à la normale
- [ ] Le taux d'erreur est sous le seuil
- [ ] Aucune alerte active en cours
- [ ] Les requêtes d'échantillon aboutissent
- [ ] Les smoke tests internes passent

**Commandes** :

```bash
# Run smoke tests
idiomark-ops test smoke

# Verify health endpoints
curl https://api.idiomark.org/health

# Check recent logs for errors
idiomark-ops logs --since 5m --level error
```

### Étape 5 : post-incident

**Objectif** : apprendre et prévenir la récurrence

**Actions** :
1. Mettre à jour le ticket d'incident avec la chronologie
2. Rédiger le document post-mortem
3. Planifier la réunion post-mortem (si P0/P1)
4. Créer les tâches de suivi
5. Mettre à jour le runbook si une nouvelle procédure a été découverte

**Modèle de post-mortem** :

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

## Opérations courantes {#common-operations}

### Health checks

#### Vérifier tous les services

```bash
idiomark-ops health check --all

# Output example:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### Vérifier un service spécifique

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### Accès aux journaux

#### Journaux récents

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

#### Recherche dans les journaux

```bash
# Search for errors
idiomark-ops logs search "ERROR"

# Search with context
idiomark-ops logs search "timeout" --context 5

# Search time range
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### Accès aux métriques

#### Métriques actuelles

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

#### Métriques historiques

```bash
# Compare with baseline
idiomark-ops metrics compare --baseline yesterday

# Custom time range
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# Top errors
idiomark-ops metrics errors --top 10
```

### Opérations sur le cache

#### Consulter les statistiques du cache

```bash
idiomark-ops cache stats

# Output:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### Vider le cache

```bash
# Flush all cache
idiomark-ops cache flush --all

# Flush specific pattern
idiomark-ops cache flush --pattern "github:*"

# Flush expired only
idiomark-ops cache flush --expired
```

#### Préchauffer le cache

```bash
# Pre-load common queries
idiomark-ops cache warm --sources github,twitter --samples 100
```

### Opérations sur les adapters

#### Vérifier la santé des adapters

```bash
idiomark-ops adapters health

# Output:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### Tester un adapter

```bash
idiomark-ops adapters test github --auth token=xxx

# Output:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### Désactiver/activer un adapter

```bash
# Disable adapter globally
idiomark-ops adapters disable github --reason "Rate limit issues"

# Enable adapter
idiomark-ops adapters enable github

# View disabled adapters
idiomark-ops adapters list --disabled
```

---

## Déploiement {#deployment}

### Processus de déploiement

#### Liste de vérification avant déploiement

- [ ] Tous les tests passent en CI
- [ ] Code relu et approuvé
- [ ] Changelog mis à jour
- [ ] Aucun incident P0/P1 actif
- [ ] Déploiement staging vérifié
- [ ] Plan de rollback documenté

#### Commandes de déploiement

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

#### Vérification du déploiement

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

### Stratégies de déploiement

#### Déploiement rolling (défaut)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**Processus** : remplacer 2 réplicas à la fois, vérifier la santé, continuer.

**Durée** : ~5 minutes pour 10 réplicas

**Rollback** : 2 minutes

#### Déploiement blue-green

```bash
idiomark-ops deploy --strategy blue-green
```

**Processus** : déployer sur une nouvelle infrastructure, vérifier, basculer le trafic.

**Durée** : ~10 minutes

**Rollback** : instantané (bascule du trafic)

#### Déploiement canary

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**Processus** : déployer sur 10 % du trafic, surveiller, augmenter progressivement.

**Durée** : ~30 minutes (avec supervision)

**Rollback** : instantané (ajustement du pourcentage)

---

## Procédures de scalabilité {#scaling-procedures}

### Scalabilité horizontale

#### Scaler les serveurs API

```bash
# Scale to specific replica count
idiomark-ops scale api --replicas 20

# Auto-scale based on CPU
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### Scaler les workers

```bash
# Scale worker pool
idiomark-ops scale workers --replicas 50

# Scale based on queue depth
idiomark-ops scale workers --auto --queue-threshold 1000
```

### Scalabilité verticale

```bash
# Upgrade instance type
idiomark-ops instances upgrade --service api --type m5.2xlarge

# Apply changes
idiomark-ops instances apply --rolling
```

### Scalabilité de la base de données

#### Réplicas de lecture

```bash
# Add read replica
idiomark-ops database add-replica --region us-west-2

# Promote replica to primary
idiomark-ops database promote --replica replica-2
```

#### Pooling de connexions

```bash
# Update connection limits
idiomark-ops database config --max-connections 500 --pool-size 100
```

### Scalabilité du cache

```bash
# Scale Redis cluster
idiomark-ops cache scale --cluster-mode replication --shards 8

# Add Redis node
idiomark-ops cache add-node --region eu-west-1
```

---

## Sauvegarde et récupération {#backup--recovery}

### Calendrier de sauvegarde

| Type de données | Fréquence | Rétention |
|------------|------------|------------|
| **Base de données** | Horaire | 30 jours |
| **Cache** | Quotidienne | 7 jours |
| **Journaux** | Continue | 90 jours |
| **Fichiers Idiomark** | À la demande | Pour toujours (propriété de l'utilisateur) |

### Opérations de sauvegarde

#### Créer une sauvegarde

```bash
# Database backup
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# Cache backup
idiomark-ops backup cache

# Configuration backup
idiomark-ops backup config --include-secrets
```

#### Lister les sauvegardes

```bash
idiomark-ops backup list

# Output:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### Procédures de récupération

#### Récupération de la base de données

```bash
# List available backups
idiomark-ops backup list --type database

# Restore specific backup
idiomark-ops backup restore backup-20250211-001 --env staging

# Point-in-time recovery
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### Récupération du cache

```bash
# Cache is ephemeral - flush and rebuild
idiomark-ops cache flush --all

# Warm cache from common queries
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### Reprise après sinistre

**Scénario** : défaillance complète d'une région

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

## Incidents de sécurité {#security-incidents}

### Classification des incidents

| Type | Temps de réponse | Escalade |
|------|---------------|-------------|
| **Fuite de données** | Immédiate | Direction, juridique |
| **Accès non autorisé** | 15 minutes | Responsable de l'équipe sécurité |
| **Attaque DDoS** | 5 minutes | CTO, responsable infra |
| **Divulgation de vulnérabilité** | 24 heures | Équipe sécurité |

### Procédures de réponse de sécurité

#### Attaque active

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

#### Réponse à une fuite de données

1. **Confinement** (0-30 minutes)
   - Identifier les systèmes affectés
   - Isoler les systèmes affectés
   - Préserver les preuves

2. **Investigation** (30 min - 24 heures)
   - Déterminer la portée de la fuite
   - Identifier les données affectées
   - Évaluer l'impact

3. **Notification** (24-72 heures)
   - Revue juridique
   - Notification des utilisateurs
   - Dépôt réglementaire (si requis)

4. **Remédiation** (1-7 jours)
   - Corriger les vulnérabilités
   - Renforcer la supervision
   - Mettre à jour les politiques

### Audits de sécurité

```bash
# Run security scan
idiomark-ops security scan --type vulnerability

# Check for secrets in code
idiomark-ops security scan --type secrets

# Compliance check
idiomark-ops security compliance --standard SOC2
```

---

## Maintenance du runbook

### Quand mettre à jour

Quand mettre à jour ce runbook :
- Après tout incident majeur
- Lors de l'ajout de nouvelles procédures
- Lors d'un changement d'architecture
- Revue trimestrielle

### Processus de mise à jour :

1. Créer une branche : `runbook/update-{date}`
2. Modifier les sections concernées
3. Soumettre une PR avec le label `runbook`
4. Relire et approuver
5. Merger et déployer

---

## Contacts d'urgence

| Rôle | Nom | Contact |
|-------|-------|----------|
| **Ingénieur d'astreinte** | [Name] | +1 (555) XXX-XXXX |
| **Responsable ingénierie** | [Name] | +1 (555) XXX-XXXX |
| **CTO** | [Name] | +1 (555) XXX-XXXX |
| **Juridique** | legal@idiomark.org | legal@idiomark.org |

### Contacts externes

| Service | Contact |
|---------|----------|
| **Fournisseur cloud** | AWS Support : 1-800-XXX-XXXX |
| **Fournisseur CDN** | Cloudflare : support@cloudflare.com |
| **Fournisseur LLM - Anthropic** | support@anthropic.com |
| **Fournisseur LLM - OpenAI** | support@openai.com |

---

**Pour toute question sur ce runbook, contactez :** info@idiomark.org
